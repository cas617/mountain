(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ba="175",Lh=0,sl=1,Fh=2,Hc=1,Vc=2,Vn=3,$n=0,on=1,Oe=2,oi=0,es=1,qn=2,ol=3,rl=4,Nh=5,Mi=100,Uh=101,kh=102,Bh=103,zh=104,Oh=200,Gh=201,Hh=202,Vh=203,qr=204,Yr=205,Wh=206,Xh=207,qh=208,Yh=209,$h=210,Zh=211,Jh=212,Kh=213,jh=214,$r=0,Zr=1,Jr=2,is=3,Kr=4,jr=5,Qr=6,ta=7,Wc=0,Qh=1,tu=2,ri=0,eu=1,nu=2,iu=3,Xc=4,su=5,ou=6,ru=7,qc=300,ss=301,os=302,ea=303,na=304,Ko=306,yi=1e3,_i=1001,ia=1002,dn=1003,au=1004,js=1005,An=1006,ar=1007,si=1008,Zn=1009,Yc=1010,$c=1011,Os=1012,za=1013,wi=1014,Ln=1015,Zs=1016,Oa=1017,Ga=1018,Gs=1020,Zc=35902,Jc=1021,Kc=1022,Cn=1023,jc=1024,Qc=1025,Hs=1026,Vs=1027,Ha=1028,Va=1029,th=1030,Wa=1031,Xa=1033,Fo=33776,No=33777,Uo=33778,ko=33779,sa=35840,oa=35841,ra=35842,aa=35843,la=36196,ca=37492,ha=37496,ua=37808,da=37809,fa=37810,pa=37811,ma=37812,ga=37813,va=37814,Ma=37815,xa=37816,ya=37817,_a=37818,Sa=37819,wa=37820,ba=37821,Bo=36492,Ta=36494,Ea=36495,eh=36283,Aa=36284,Ca=36285,Ra=36286,lu=3200,cu=3201,nh=0,hu=1,In="",$e="srgb",rs="srgb-linear",Vo="linear",we="srgb",Di=7680,al=519,uu=512,du=513,fu=514,ih=515,pu=516,mu=517,gu=518,vu=519,Pa=35044,ll="300 es",Xn=2e3,Wo=2001;class us{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,t);t.target=null}}}const Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let cl=1234567;const Ls=Math.PI/180,as=180/Math.PI;function Fn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[s&255]+Ke[s>>8&255]+Ke[s>>16&255]+Ke[s>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function he(s,t,e){return Math.max(t,Math.min(e,s))}function qa(s,t){return(s%t+t)%t}function Mu(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function xu(s,t,e){return s!==t?(e-s)/(t-s):0}function Fs(s,t,e){return(1-e)*s+e*t}function yu(s,t,e,n){return Fs(s,t,1-Math.exp(-e*n))}function _u(s,t=1){return t-Math.abs(qa(s,t*2)-t)}function Su(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function wu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function bu(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Tu(s,t){return s+Math.random()*(t-s)}function Eu(s){return s*(.5-Math.random())}function Au(s){s!==void 0&&(cl=s);let t=cl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Cu(s){return s*Ls}function Ru(s){return s*as}function Pu(s){return(s&s-1)===0&&s!==0}function Du(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Iu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Lu(s,t,e,n,i){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),u=r((t+n)/2),d=o((t-n)/2),p=r((t-n)/2),f=o((n-t)/2),g=r((n-t)/2);switch(i){case"XYX":s.set(a*u,c*d,c*p,a*l);break;case"YZY":s.set(c*p,a*u,c*d,a*l);break;case"ZXZ":s.set(c*d,c*p,a*u,a*l);break;case"XZX":s.set(a*u,c*g,c*f,a*l);break;case"YXY":s.set(c*f,a*u,c*g,a*l);break;case"ZYZ":s.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Tn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function _e(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ns={DEG2RAD:Ls,RAD2DEG:as,generateUUID:Fn,clamp:he,euclideanModulo:qa,mapLinear:Mu,inverseLerp:xu,lerp:Fs,damp:yu,pingpong:_u,smoothstep:Su,smootherstep:wu,randInt:bu,randFloat:Tu,randFloatSpread:Eu,seededRandom:Au,degToRad:Cu,radToDeg:Ru,isPowerOfTwo:Pu,ceilPowerOfTwo:Du,floorPowerOfTwo:Iu,setQuaternionFromProperEuler:Lu,normalize:_e,denormalize:Tn};class Ct{constructor(t=0,e=0){Ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*i+t.x,this.y=o*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class oe{constructor(t,e,n,i,o,r,a,c,l){oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,c,l)}set(t,e,n,i,o,r,a,c,l){const u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=o,u[5]=c,u[6]=n,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],p=n[2],f=n[5],g=n[8],v=i[0],m=i[3],h=i[6],x=i[1],M=i[4],_=i[7],E=i[2],w=i[5],A=i[8];return o[0]=r*v+a*x+c*E,o[3]=r*m+a*M+c*w,o[6]=r*h+a*_+c*A,o[1]=l*v+u*x+d*E,o[4]=l*m+u*M+d*w,o[7]=l*h+u*_+d*A,o[2]=p*v+f*x+g*E,o[5]=p*m+f*M+g*w,o[8]=p*h+f*_+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*r*u-e*a*l-n*o*u+n*a*c+i*o*l-i*r*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=u*r-a*l,p=a*c-u*o,f=l*o-r*c,g=e*d+n*p+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(i*l-u*n)*v,t[2]=(a*n-i*r)*v,t[3]=p*v,t[4]=(u*e-i*c)*v,t[5]=(i*o-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-i*l,i*c,-i*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(lr.makeScale(t,e)),this}rotate(t){return this.premultiply(lr.makeRotation(-t)),this}translate(t,e){return this.premultiply(lr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const lr=new oe;function sh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ws(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Fu(){const s=Ws("canvas");return s.style.display="block",s}const hl={};function zo(s){s in hl||(hl[s]=!0,console.warn(s))}function Nu(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Uu(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ku(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ul=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dl=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bu(){const s={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(i,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===we&&(i.r=Yn(i.r),i.g=Yn(i.g),i.b=Yn(i.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===we&&(i.r=ns(i.r),i.g=ns(i.g),i.b=ns(i.b))),i},fromWorkingColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},toWorkingColorSpace:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===In?Vo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,r){return i.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[rs]:{primaries:t,whitePoint:n,transfer:Vo,toXYZ:ul,fromXYZ:dl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:we,toXYZ:ul,fromXYZ:dl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),s}const me=Bu();function Yn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ns(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ii;class zu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ii===void 0&&(Ii=Ws("canvas")),Ii.width=t.width,Ii.height=t.height;const i=Ii.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ii}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ws("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=Yn(o[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ou=0;class Ya{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=Fn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(cr(i[r].image)):o.push(cr(i[r]))}else o=cr(i);n.url=o}return e||(t.images[this.uuid]=n),n}}function cr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?zu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gu=0;class Ze extends us{constructor(t=Ze.DEFAULT_IMAGE,e=Ze.DEFAULT_MAPPING,n=_i,i=_i,o=An,r=si,a=Cn,c=Zn,l=Ze.DEFAULT_ANISOTROPY,u=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=Fn(),this.name="",this.source=new Ya(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yi:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yi:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=qc;Ze.DEFAULT_ANISOTROPY=1;class be{constructor(t=0,e=0,n=0,i=1){be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o;const c=t.elements,l=c[0],u=c[4],d=c[8],p=c[1],f=c[5],g=c[9],v=c[2],m=c[6],h=c[10];if(Math.abs(u-p)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,_=(f+1)/2,E=(h+1)/2,w=(u+p)/4,A=(d+v)/4,T=(g+m)/4;return M>_&&M>E?M<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(M),i=w/n,o=A/n):_>E?_<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(_),n=w/i,o=T/i):E<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(E),n=A/o,i=T/o),this.set(n,i,o,e),this}let x=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(p-u)*(p-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-v)/x,this.z=(p-u)/x,this.w=Math.acos((l+f+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hu extends us{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Ze(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ya(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bi extends Hu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class oh extends Ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=dn,this.minFilter=dn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vu extends Ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=dn,this.minFilter=dn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,r,a){let c=n[i+0],l=n[i+1],u=n[i+2],d=n[i+3];const p=o[r+0],f=o[r+1],g=o[r+2],v=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=p,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(d!==v||c!==p||l!==f||u!==g){let m=1-a;const h=c*p+l*f+u*g+d*v,x=h>=0?1:-1,M=1-h*h;if(M>Number.EPSILON){const E=Math.sqrt(M),w=Math.atan2(E,h*x);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E}const _=a*x;if(c=c*m+p*_,l=l*m+f*_,u=u*m+g*_,d=d*m+v*_,m===1-a){const E=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=E,l*=E,u*=E,d*=E}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,o,r){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],d=o[r],p=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+u*d+c*f-l*p,t[e+1]=c*g+u*p+l*d-a*f,t[e+2]=l*g+u*f+a*p-c*d,t[e+3]=u*g-a*d-c*p-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),d=a(o/2),p=c(n/2),f=c(i/2),g=c(o/2);switch(r){case"XYZ":this._x=p*u*d+l*f*g,this._y=l*f*d-p*u*g,this._z=l*u*g+p*f*d,this._w=l*u*d-p*f*g;break;case"YXZ":this._x=p*u*d+l*f*g,this._y=l*f*d-p*u*g,this._z=l*u*g-p*f*d,this._w=l*u*d+p*f*g;break;case"ZXY":this._x=p*u*d-l*f*g,this._y=l*f*d+p*u*g,this._z=l*u*g+p*f*d,this._w=l*u*d-p*f*g;break;case"ZYX":this._x=p*u*d-l*f*g,this._y=l*f*d+p*u*g,this._z=l*u*g-p*f*d,this._w=l*u*d+p*f*g;break;case"YZX":this._x=p*u*d+l*f*g,this._y=l*f*d+p*u*g,this._z=l*u*g-p*f*d,this._w=l*u*d-p*f*g;break;case"XZY":this._x=p*u*d-l*f*g,this._y=l*f*d-p*u*g,this._z=l*u*g+p*f*d,this._w=l*u*d+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],u=e[6],d=e[10],p=n+a+d;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-c)*f,this._y=(o-l)*f,this._z=(r-i)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(o+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(o-l)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(r-i)/f,this._x=(o+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+r*a+i*l-o*c,this._y=i*u+r*c+o*a-n*l,this._z=o*u+r*l+n*c-i*a,this._w=r*u-n*a-i*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-e)*u)/l,p=Math.sin(e*u)/l;return this._w=r*d+this._w*p,this._x=n*d+this._x*p,this._y=i*d+this._y*p,this._z=o*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*i-a*n),u=2*(a*e-o*i),d=2*(o*n-r*e);return this.x=e+c*l+r*d-a*u,this.y=n+c*u+a*l-o*d,this.z=i+c*d+o*u-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=i*c-o*a,this.y=o*r-n*c,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hr.copy(this).projectOnVector(t),this.sub(hr)}reflect(t){return this.sub(hr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const hr=new I,fl=new Mn;class Ci{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Sn):Sn.fromBufferAttribute(o,r),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qs.copy(n.boundingBox)),Qs.applyMatrix4(t.matrixWorld),this.union(Qs)}const i=t.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gs),to.subVectors(this.max,gs),Li.subVectors(t.a,gs),Fi.subVectors(t.b,gs),Ni.subVectors(t.c,gs),jn.subVectors(Fi,Li),Qn.subVectors(Ni,Fi),li.subVectors(Li,Ni);let e=[0,-jn.z,jn.y,0,-Qn.z,Qn.y,0,-li.z,li.y,jn.z,0,-jn.x,Qn.z,0,-Qn.x,li.z,0,-li.x,-jn.y,jn.x,0,-Qn.y,Qn.x,0,-li.y,li.x,0];return!ur(e,Li,Fi,Ni,to)||(e=[1,0,0,0,1,0,0,0,1],!ur(e,Li,Fi,Ni,to))?!1:(eo.crossVectors(jn,Qn),e=[eo.x,eo.y,eo.z],ur(e,Li,Fi,Ni,to))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const kn=[new I,new I,new I,new I,new I,new I,new I,new I],Sn=new I,Qs=new Ci,Li=new I,Fi=new I,Ni=new I,jn=new I,Qn=new I,li=new I,gs=new I,to=new I,eo=new I,ci=new I;function ur(s,t,e,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){ci.fromArray(s,o);const a=i.x*Math.abs(ci.x)+i.y*Math.abs(ci.y)+i.z*Math.abs(ci.z),c=t.dot(ci),l=e.dot(ci),u=n.dot(ci);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Wu=new Ci,vs=new I,dr=new I;class ds{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Wu.setFromPoints(t).getCenter(n);let i=0;for(let o=0,r=t.length;o<r;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vs.subVectors(t,this.center);const e=vs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(vs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vs.copy(t.center).add(dr)),this.expandByPoint(vs.copy(t.center).sub(dr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bn=new I,fr=new I,no=new I,ti=new I,pr=new I,io=new I,mr=new I;class rh{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){fr.copy(t).add(e).multiplyScalar(.5),no.copy(e).sub(t).normalize(),ti.copy(this.origin).sub(fr);const o=t.distanceTo(e)*.5,r=-this.direction.dot(no),a=ti.dot(this.direction),c=-ti.dot(no),l=ti.lengthSq(),u=Math.abs(1-r*r);let d,p,f,g;if(u>0)if(d=r*c-a,p=r*a-c,g=o*u,d>=0)if(p>=-g)if(p<=g){const v=1/u;d*=v,p*=v,f=d*(d+r*p+2*a)+p*(r*d+p+2*c)+l}else p=o,d=Math.max(0,-(r*p+a)),f=-d*d+p*(p+2*c)+l;else p=-o,d=Math.max(0,-(r*p+a)),f=-d*d+p*(p+2*c)+l;else p<=-g?(d=Math.max(0,-(-r*o+a)),p=d>0?-o:Math.min(Math.max(-o,-c),o),f=-d*d+p*(p+2*c)+l):p<=g?(d=0,p=Math.min(Math.max(-o,-c),o),f=p*(p+2*c)+l):(d=Math.max(0,-(r*o+a)),p=d>0?o:Math.min(Math.max(-o,-c),o),f=-d*d+p*(p+2*c)+l);else p=r>0?-o:o,d=Math.max(0,-(r*p+a)),f=-d*d+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(fr).addScaledVector(no,p),f}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);const n=Bn.dot(this.direction),i=Bn.dot(Bn)-n*n,o=t.radius*t.radius;if(i>o)return null;const r=Math.sqrt(o-i),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,r,a,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,i=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,i=(t.min.x-p.x)*l),u>=0?(o=(t.min.y-p.y)*u,r=(t.max.y-p.y)*u):(o=(t.max.y-p.y)*u,r=(t.min.y-p.y)*u),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),d>=0?(a=(t.min.z-p.z)*d,c=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,c=(t.min.z-p.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,i,o){pr.subVectors(e,t),io.subVectors(n,t),mr.crossVectors(pr,io);let r=this.direction.dot(mr),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ti.subVectors(this.origin,t);const c=a*this.direction.dot(io.crossVectors(ti,io));if(c<0)return null;const l=a*this.direction.dot(pr.cross(ti));if(l<0||c+l>r)return null;const u=-a*ti.dot(mr);return u<0?null:this.at(u/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,n,i,o,r,a,c,l,u,d,p,f,g,v,m){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,c,l,u,d,p,f,g,v,m)}set(t,e,n,i,o,r,a,c,l,u,d,p,f,g,v,m){const h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=i,h[1]=o,h[5]=r,h[9]=a,h[13]=c,h[2]=l,h[6]=u,h[10]=d,h[14]=p,h[3]=f,h[7]=g,h[11]=v,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ui.setFromMatrixColumn(t,0).length(),o=1/Ui.setFromMatrixColumn(t,1).length(),r=1/Ui.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const p=r*u,f=r*d,g=a*u,v=a*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=f+g*l,e[5]=p-v*l,e[9]=-a*c,e[2]=v-p*l,e[6]=g+f*l,e[10]=r*c}else if(t.order==="YXZ"){const p=c*u,f=c*d,g=l*u,v=l*d;e[0]=p+v*a,e[4]=g*a-f,e[8]=r*l,e[1]=r*d,e[5]=r*u,e[9]=-a,e[2]=f*a-g,e[6]=v+p*a,e[10]=r*c}else if(t.order==="ZXY"){const p=c*u,f=c*d,g=l*u,v=l*d;e[0]=p-v*a,e[4]=-r*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*u,e[9]=v-p*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const p=r*u,f=r*d,g=a*u,v=a*d;e[0]=c*u,e[4]=g*l-f,e[8]=p*l+v,e[1]=c*d,e[5]=v*l+p,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const p=r*c,f=r*l,g=a*c,v=a*l;e[0]=c*u,e[4]=v-p*d,e[8]=g*d+f,e[1]=d,e[5]=r*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*d+g,e[10]=p-v*d}else if(t.order==="XZY"){const p=r*c,f=r*l,g=a*c,v=a*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=p*d+v,e[5]=r*u,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*u,e[10]=v*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xu,t,qu)}lookAt(t,e,n){const i=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),ei.crossVectors(n,hn),ei.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),ei.crossVectors(n,hn)),ei.normalize(),so.crossVectors(hn,ei),i[0]=ei.x,i[4]=so.x,i[8]=hn.x,i[1]=ei.y,i[5]=so.y,i[9]=hn.y,i[2]=ei.z,i[6]=so.z,i[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],p=n[9],f=n[13],g=n[2],v=n[6],m=n[10],h=n[14],x=n[3],M=n[7],_=n[11],E=n[15],w=i[0],A=i[4],T=i[8],S=i[12],y=i[1],P=i[5],k=i[9],U=i[13],q=i[2],B=i[6],Y=i[10],N=i[14],R=i[3],G=i[7],V=i[11],H=i[15];return o[0]=r*w+a*y+c*q+l*R,o[4]=r*A+a*P+c*B+l*G,o[8]=r*T+a*k+c*Y+l*V,o[12]=r*S+a*U+c*N+l*H,o[1]=u*w+d*y+p*q+f*R,o[5]=u*A+d*P+p*B+f*G,o[9]=u*T+d*k+p*Y+f*V,o[13]=u*S+d*U+p*N+f*H,o[2]=g*w+v*y+m*q+h*R,o[6]=g*A+v*P+m*B+h*G,o[10]=g*T+v*k+m*Y+h*V,o[14]=g*S+v*U+m*N+h*H,o[3]=x*w+M*y+_*q+E*R,o[7]=x*A+M*P+_*B+E*G,o[11]=x*T+M*k+_*Y+E*V,o[15]=x*S+M*U+_*N+E*H,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],u=t[2],d=t[6],p=t[10],f=t[14],g=t[3],v=t[7],m=t[11],h=t[15];return g*(+o*c*d-i*l*d-o*a*p+n*l*p+i*a*f-n*c*f)+v*(+e*c*f-e*l*p+o*r*p-i*r*f+i*l*u-o*c*u)+m*(+e*l*d-e*a*f-o*r*d+n*r*f+o*a*u-n*l*u)+h*(-i*a*u-e*c*d+e*a*p+i*r*d-n*r*p+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=t[9],p=t[10],f=t[11],g=t[12],v=t[13],m=t[14],h=t[15],x=d*m*l-v*p*l+v*c*f-a*m*f-d*c*h+a*p*h,M=g*p*l-u*m*l-g*c*f+r*m*f+u*c*h-r*p*h,_=u*v*l-g*d*l+g*a*f-r*v*f-u*a*h+r*d*h,E=g*d*c-u*v*c-g*a*p+r*v*p+u*a*m-r*d*m,w=e*x+n*M+i*_+o*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return t[0]=x*A,t[1]=(v*p*o-d*m*o-v*i*f+n*m*f+d*i*h-n*p*h)*A,t[2]=(a*m*o-v*c*o+v*i*l-n*m*l-a*i*h+n*c*h)*A,t[3]=(d*c*o-a*p*o-d*i*l+n*p*l+a*i*f-n*c*f)*A,t[4]=M*A,t[5]=(u*m*o-g*p*o+g*i*f-e*m*f-u*i*h+e*p*h)*A,t[6]=(g*c*o-r*m*o-g*i*l+e*m*l+r*i*h-e*c*h)*A,t[7]=(r*p*o-u*c*o+u*i*l-e*p*l-r*i*f+e*c*f)*A,t[8]=_*A,t[9]=(g*d*o-u*v*o-g*n*f+e*v*f+u*n*h-e*d*h)*A,t[10]=(r*v*o-g*a*o+g*n*l-e*v*l-r*n*h+e*a*h)*A,t[11]=(u*a*o-r*d*o-u*n*l+e*d*l+r*n*f-e*a*f)*A,t[12]=E*A,t[13]=(u*v*i-g*d*i+g*n*p-e*v*p-u*n*m+e*d*m)*A,t[14]=(g*a*i-r*v*i-g*n*c+e*v*c+r*n*m-e*a*m)*A,t[15]=(r*d*i-u*a*i+u*n*c-e*d*c-r*n*p+e*a*p)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,u=o*a;return this.set(l*r+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*r,0,l*c-i*a,u*c+i*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,r){return this.set(1,n,o,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,u=r+r,d=a+a,p=o*l,f=o*u,g=o*d,v=r*u,m=r*d,h=a*d,x=c*l,M=c*u,_=c*d,E=n.x,w=n.y,A=n.z;return i[0]=(1-(v+h))*E,i[1]=(f+_)*E,i[2]=(g-M)*E,i[3]=0,i[4]=(f-_)*w,i[5]=(1-(p+h))*w,i[6]=(m+x)*w,i[7]=0,i[8]=(g+M)*A,i[9]=(m-x)*A,i[10]=(1-(p+v))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let o=Ui.set(i[0],i[1],i[2]).length();const r=Ui.set(i[4],i[5],i[6]).length(),a=Ui.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),t.x=i[12],t.y=i[13],t.z=i[14],wn.copy(this);const l=1/o,u=1/r,d=1/a;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=u,wn.elements[5]*=u,wn.elements[6]*=u,wn.elements[8]*=d,wn.elements[9]*=d,wn.elements[10]*=d,e.setFromRotationMatrix(wn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,i,o,r,a=Xn){const c=this.elements,l=2*o/(e-t),u=2*o/(n-i),d=(e+t)/(e-t),p=(n+i)/(n-i);let f,g;if(a===Xn)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===Wo)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,o,r,a=Xn){const c=this.elements,l=1/(e-t),u=1/(n-i),d=1/(r-o),p=(e+t)*l,f=(n+i)*u;let g,v;if(a===Xn)g=(r+o)*d,v=-2*d;else if(a===Wo)g=o*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ui=new I,wn=new le,Xu=new I(0,0,0),qu=new I(1,1,1),ei=new I,so=new I,hn=new I,pl=new le,ml=new Mn;class ln{constructor(t=0,e=0,n=0,i=ln.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,o=i[0],r=i[4],a=i[8],c=i[1],l=i[5],u=i[9],d=i[2],p=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(he(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-he(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ml.setFromEuler(this),this.setFromQuaternion(ml,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ln.DEFAULT_ORDER="XYZ";class ah{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Yu=0;const gl=new I,ki=new Mn,zn=new le,oo=new I,Ms=new I,$u=new I,Zu=new Mn,vl=new I(1,0,0),Ml=new I(0,1,0),xl=new I(0,0,1),yl={type:"added"},Ju={type:"removed"},Bi={type:"childadded",child:null},gr={type:"childremoved",child:null};class Le extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Le.DEFAULT_UP.clone();const t=new I,e=new ln,n=new Mn,i=new I(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new le},normalMatrix:{value:new oe}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ah,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.multiply(ki),this}rotateOnWorldAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.premultiply(ki),this}rotateX(t){return this.rotateOnAxis(vl,t)}rotateY(t){return this.rotateOnAxis(Ml,t)}rotateZ(t){return this.rotateOnAxis(xl,t)}translateOnAxis(t,e){return gl.copy(t).applyQuaternion(this.quaternion),this.position.add(gl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vl,t)}translateY(t){return this.translateOnAxis(Ml,t)}translateZ(t){return this.translateOnAxis(xl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oo.copy(t):oo.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Ms,oo,this.up):zn.lookAt(oo,Ms,this.up),this.quaternion.setFromRotationMatrix(zn),i&&(zn.extractRotation(i.matrixWorld),ki.setFromRotationMatrix(zn),this.quaternion.premultiply(ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yl),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ju),gr.child=t,this.dispatchEvent(gr),gr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yl),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,t,$u),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,Zu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];o(t.shapes,d)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));i.material=a}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),u=r(t.images),d=r(t.shapes),p=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Le.DEFAULT_UP=new I(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new I,On=new I,vr=new I,Gn=new I,zi=new I,Oi=new I,_l=new I,Mr=new I,xr=new I,yr=new I,_r=new be,Sr=new be,wr=new be;class vn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),bn.subVectors(t,e),i.cross(bn);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){bn.subVectors(i,e),On.subVectors(n,e),vr.subVectors(t,e);const r=bn.dot(bn),a=bn.dot(On),c=bn.dot(vr),l=On.dot(On),u=On.dot(vr),d=r*l-a*a;if(d===0)return o.set(0,0,0),null;const p=1/d,f=(l*c-a*u)*p,g=(r*u-a*c)*p;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,i,o,r,a,c){return this.getBarycoord(t,e,n,i,Gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Gn.x),c.addScaledVector(r,Gn.y),c.addScaledVector(a,Gn.z),c)}static getInterpolatedAttribute(t,e,n,i,o,r){return _r.setScalar(0),Sr.setScalar(0),wr.setScalar(0),_r.fromBufferAttribute(t,e),Sr.fromBufferAttribute(t,n),wr.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(_r,o.x),r.addScaledVector(Sr,o.y),r.addScaledVector(wr,o.z),r}static isFrontFacing(t,e,n,i){return bn.subVectors(n,e),On.subVectors(t,e),bn.cross(On).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),bn.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return vn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return vn.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,o=this.c;let r,a;zi.subVectors(i,n),Oi.subVectors(o,n),Mr.subVectors(t,n);const c=zi.dot(Mr),l=Oi.dot(Mr);if(c<=0&&l<=0)return e.copy(n);xr.subVectors(t,i);const u=zi.dot(xr),d=Oi.dot(xr);if(u>=0&&d<=u)return e.copy(i);const p=c*d-u*l;if(p<=0&&c>=0&&u<=0)return r=c/(c-u),e.copy(n).addScaledVector(zi,r);yr.subVectors(t,o);const f=zi.dot(yr),g=Oi.dot(yr);if(g>=0&&f<=g)return e.copy(o);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Oi,a);const m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return _l.subVectors(o,i),a=(d-u)/(d-u+(f-g)),e.copy(i).addScaledVector(_l,a);const h=1/(m+v+p);return r=v*h,a=p*h,e.copy(n).addScaledVector(zi,r).addScaledVector(Oi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},ro={h:0,s:0,l:0};function br(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class z{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=me.workingColorSpace){if(t=qa(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=br(r,o,t+1/3),this.g=br(r,o,t),this.b=br(r,o,t-1/3)}return me.toWorkingColorSpace(this,i),this}setStyle(t,e=$e){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const n=lh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return me.fromWorkingColorSpace(je.copy(this),t),Math.round(he(je.r*255,0,255))*65536+Math.round(he(je.g*255,0,255))*256+Math.round(he(je.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(je.copy(this),e);const n=je.r,i=je.g,o=je.b,r=Math.max(n,i,o),a=Math.min(n,i,o);let c,l;const u=(a+r)/2;if(a===r)c=0,l=0;else{const d=r-a;switch(l=u<=.5?d/(r+a):d/(2-r-a),r){case n:c=(i-o)/d+(i<o?6:0);break;case i:c=(o-n)/d+2;break;case o:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=$e){me.fromWorkingColorSpace(je.copy(this),t);const e=je.r,n=je.g,i=je.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(ro);const n=Fs(ni.h,ro.h,e),i=Fs(ni.s,ro.s,e),o=Fs(ni.l,ro.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const je=new z;z.NAMES=lh;let Ku=0;class Ri extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=Fn(),this.name="",this.type="Material",this.blending=es,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qr,this.blendDst=Yr,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new z(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=al,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Di,this.stencilZFail=Di,this.stencilZPass=Di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qr&&(n.blendSrc=this.blendSrc),this.blendDst!==Yr&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==al&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=i(t.textures),r=i(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Rn extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new z(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=Wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Be=new I,ao=new Ct;let ju=0;class ue{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ju++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pa,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix3(t),this.setXY(e,ao.x,ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Tn(e,this.array)),e}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Tn(e,this.array)),e}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Tn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Tn(e,this.array)),e}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array),o=_e(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pa&&(t.usage=this.usage),t}}class ch extends ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class hh extends ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ee extends ue{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Qu=0;const mn=new le,Tr=new Le,Gi=new I,un=new Ci,xs=new Ci,qe=new I;class Ce extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sh(t)?hh:ch)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new oe().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,n){return mn.makeTranslation(t,e,n),this.applyMatrix4(mn),this}scale(t,e,n){return mn.makeScale(t,e,n),this.applyMatrix4(mn),this}lookAt(t){return Tr.lookAt(t),Tr.updateMatrix(),this.applyMatrix4(Tr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,o=t.length;i<o;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ee(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const o=e[n];un.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];xs.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(un.min,xs.min),un.expandByPoint(qe),qe.addVectors(un.max,xs.max),un.expandByPoint(qe)):(un.expandByPoint(xs.min),un.expandByPoint(xs.max))}un.getCenter(n);let i=0;for(let o=0,r=t.count;o<r;o++)qe.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(qe));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)qe.fromBufferAttribute(a,l),c&&(Gi.fromBufferAttribute(t,l),qe.add(Gi)),i=Math.max(i,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ue(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new I,c[T]=new I;const l=new I,u=new I,d=new I,p=new Ct,f=new Ct,g=new Ct,v=new I,m=new I;function h(T,S,y){l.fromBufferAttribute(n,T),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,y),p.fromBufferAttribute(o,T),f.fromBufferAttribute(o,S),g.fromBufferAttribute(o,y),u.sub(l),d.sub(l),f.sub(p),g.sub(p);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(P),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(P),a[T].add(v),a[S].add(v),a[y].add(v),c[T].add(m),c[S].add(m),c[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let T=0,S=x.length;T<S;++T){const y=x[T],P=y.start,k=y.count;for(let U=P,q=P+k;U<q;U+=3)h(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const M=new I,_=new I,E=new I,w=new I;function A(T){E.fromBufferAttribute(i,T),w.copy(E);const S=a[T];M.copy(S),M.sub(E.multiplyScalar(E.dot(S))).normalize(),_.crossVectors(w,S);const P=_.dot(c[T])<0?-1:1;r.setXYZW(T,M.x,M.y,M.z,P)}for(let T=0,S=x.length;T<S;++T){const y=x[T],P=y.start,k=y.count;for(let U=P,q=P+k;U<q;U+=3)A(t.getX(U+0)),A(t.getX(U+1)),A(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);const i=new I,o=new I,r=new I,a=new I,c=new I,l=new I,u=new I,d=new I;if(t)for(let p=0,f=t.count;p<f;p+=3){const g=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);i.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),u.subVectors(r,o),d.subVectors(i,o),u.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,f=e.count;p<f;p+=3)i.fromBufferAttribute(e,p+0),o.fromBufferAttribute(e,p+1),r.fromBufferAttribute(e,p+2),u.subVectors(r,o),d.subVectors(i,o),u.cross(d),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,d=a.normalized,p=new l.constructor(c.length*u);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*u;for(let h=0;h<u;h++)p[g++]=l[f++]}return new ue(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let u=0,d=l.length;u<d;u++){const p=l[u],f=t(p,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,p=l.length;d<p;d++){const f=l[d];u.push(f.toJSON(t.data))}u.length>0&&(i[c]=u,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(e))}const o=t.morphAttributes;for(const l in o){const u=[],d=o[l];for(let p=0,f=d.length;p<f;p++)u.push(d[p].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,u=r.length;l<u;l++){const d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sl=new le,hi=new rh,lo=new ds,wl=new I,co=new I,ho=new I,uo=new I,Er=new I,fo=new I,bl=new I,po=new I;class ft extends Le{constructor(t=new Ce,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(o&&a){fo.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const u=a[c],d=o[c];u!==0&&(Er.fromBufferAttribute(d,t),r?fo.addScaledVector(Er,u):fo.addScaledVector(Er.sub(e),u))}e.add(fo)}return e}raycast(t,e){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(o),hi.copy(t.ray).recast(t.near),!(lo.containsPoint(hi.origin)===!1&&(hi.intersectSphere(lo,wl)===null||hi.origin.distanceToSquared(wl)>(t.far-t.near)**2))&&(Sl.copy(o).invert(),hi.copy(t.ray).applyMatrix4(Sl),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hi)))}_computeIntersections(t,e,n){let i;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,d=o.attributes.normal,p=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=p.length;g<v;g++){const m=p[g],h=r[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,E=M;_<E;_+=3){const w=a.getX(_),A=a.getX(_+1),T=a.getX(_+2);i=mo(this,h,t,n,l,u,d,w,A,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,h=v;m<h;m+=3){const x=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);i=mo(this,r,t,n,l,u,d,x,M,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=p.length;g<v;g++){const m=p[g],h=r[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,E=M;_<E;_+=3){const w=_,A=_+1,T=_+2;i=mo(this,h,t,n,l,u,d,w,A,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,h=v;m<h;m+=3){const x=m,M=m+1,_=m+2;i=mo(this,r,t,n,l,u,d,x,M,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function td(s,t,e,n,i,o,r,a){let c;if(t.side===on?c=n.intersectTriangle(r,o,i,!0,a):c=n.intersectTriangle(i,o,r,t.side===$n,a),c===null)return null;po.copy(a),po.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(po);return l<e.near||l>e.far?null:{distance:l,point:po.clone(),object:s}}function mo(s,t,e,n,i,o,r,a,c,l){s.getVertexPosition(a,co),s.getVertexPosition(c,ho),s.getVertexPosition(l,uo);const u=td(s,t,e,n,co,ho,uo,bl);if(u){const d=new I;vn.getBarycoord(bl,co,ho,uo,d),i&&(u.uv=vn.getInterpolatedAttribute(i,a,c,l,d,new Ct)),o&&(u.uv1=vn.getInterpolatedAttribute(o,a,c,l,d,new Ct)),r&&(u.normal=vn.getInterpolatedAttribute(r,a,c,l,d,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new I,materialIndex:0};vn.getNormal(co,ho,uo,p.normal),u.face=p,u.barycoord=d}return u}class It extends Ce{constructor(t=1,e=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};const a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],u=[],d=[];let p=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,o,4),g("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(c),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(d,2));function g(v,m,h,x,M,_,E,w,A,T,S){const y=_/A,P=E/T,k=_/2,U=E/2,q=w/2,B=A+1,Y=T+1;let N=0,R=0;const G=new I;for(let V=0;V<Y;V++){const H=V*P-U;for(let L=0;L<B;L++){const K=L*y-k;G[v]=K*x,G[m]=H*M,G[h]=q,l.push(G.x,G.y,G.z),G[v]=0,G[m]=0,G[h]=w>0?1:-1,u.push(G.x,G.y,G.z),d.push(L/A),d.push(1-V/T),N+=1}}for(let V=0;V<T;V++)for(let H=0;H<A;H++){const L=p+H+B*V,K=p+H+B*(V+1),W=p+(H+1)+B*(V+1),Z=p+(H+1)+B*V;c.push(L,K,Z),c.push(K,W,Z),R+=6}a.addGroup(f,R,S),f+=R,p+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new It(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ls(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function nn(s){const t={};for(let e=0;e<s.length;e++){const n=ls(s[e]);for(const i in n)t[i]=n[i]}return t}function ed(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function uh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}const nd={clone:ls,merge:nn};var id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qe extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=id,this.fragmentShader=sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=ed(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class dh extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ii=new I,Tl=new Ct,El=new Ct;class an extends dh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=as*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return as*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ii.x,ii.y).multiplyScalar(-t/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-t/ii.z)}getViewSize(t,e){return this.getViewBounds(t,Tl,El),e.subVectors(El,Tl)}setViewOffset(t,e,n,i,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ls*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*i/c,e-=r.offsetY*n/l,i*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Hi=-90,Vi=1;class od extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new an(Hi,Vi,t,e);i.layers=this.layers,this.add(i);const o=new an(Hi,Vi,t,e);o.layers=this.layers,this.add(o);const r=new an(Hi,Vi,t,e);r.layers=this.layers,this.add(r);const a=new an(Hi,Vi,t,e);a.layers=this.layers,this.add(a);const c=new an(Hi,Vi,t,e);c.layers=this.layers,this.add(c);const l=new an(Hi,Vi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,u]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,o),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(d,p,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class fh extends Ze{constructor(t=[],e=ss,n,i,o,r,a,c,l,u){super(t,e,n,i,o,r,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class rd extends bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new fh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:An}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new It(5,5,5),o=new Qe({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:oi});o.uniforms.tEquirect.value=e;const r=new ft(i,o),a=e.minFilter;return e.minFilter===si&&(e.minFilter=An),new od(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(o)}}class se extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ad={type:"move"};class Ar{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),h=this._getHandJoint(l,v);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&p>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ad)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class $a{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new z(t),this.density=e}clone(){return new $a(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ph extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ld{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pa,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,o=this.stride;i<o;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const en=new I;class Xo{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Tn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Tn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Tn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Tn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array),o=_e(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return new ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Xo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class qo extends Ri{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new z(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Wi;const ys=new I,Xi=new I,qi=new I,Yi=new Ct,_s=new Ct,mh=new le,go=new I,Ss=new I,vo=new I,Al=new Ct,Cr=new Ct,Cl=new Ct;class Ps extends Le{constructor(t=new qo){if(super(),this.isSprite=!0,this.type="Sprite",Wi===void 0){Wi=new Ce;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ld(e,5);Wi.setIndex([0,1,2,0,2,3]),Wi.setAttribute("position",new Xo(n,3,0,!1)),Wi.setAttribute("uv",new Xo(n,2,3,!1))}this.geometry=Wi,this.material=t,this.center=new Ct(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xi.setFromMatrixScale(this.matrixWorld),mh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xi.multiplyScalar(-qi.z);const n=this.material.rotation;let i,o;n!==0&&(o=Math.cos(n),i=Math.sin(n));const r=this.center;Mo(go.set(-.5,-.5,0),qi,r,Xi,i,o),Mo(Ss.set(.5,-.5,0),qi,r,Xi,i,o),Mo(vo.set(.5,.5,0),qi,r,Xi,i,o),Al.set(0,0),Cr.set(1,0),Cl.set(1,1);let a=t.ray.intersectTriangle(go,Ss,vo,!1,ys);if(a===null&&(Mo(Ss.set(-.5,.5,0),qi,r,Xi,i,o),Cr.set(0,1),a=t.ray.intersectTriangle(go,vo,Ss,!1,ys),a===null))return;const c=t.ray.origin.distanceTo(ys);c<t.near||c>t.far||e.push({distance:c,point:ys.clone(),uv:vn.getInterpolation(ys,go,Ss,vo,Al,Cr,Cl,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Mo(s,t,e,n,i,o){Yi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(_s.x=o*Yi.x-i*Yi.y,_s.y=i*Yi.x+o*Yi.y):_s.copy(Yi),s.copy(t),s.x+=_s.x,s.y+=_s.y,s.applyMatrix4(mh)}class cd extends Ze{constructor(t=null,e=1,n=1,i,o,r,a,c,l=dn,u=dn,d,p){super(null,r,a,c,l,u,i,o,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rl extends ue{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const $i=new le,Pl=new le,xo=[],Dl=new Ci,hd=new le,ws=new ft,bs=new ds;class gn extends ft{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,hd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$i),Dl.copy(t.boundingBox).applyMatrix4($i),this.boundingBox.union(Dl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ds),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$i),bs.copy(t.boundingSphere).applyMatrix4($i),this.boundingSphere.union(bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(n),t.ray.intersectsSphere(bs)!==!1))for(let o=0;o<i;o++){this.getMatrixAt(o,$i),Pl.multiplyMatrices(n,$i),ws.matrixWorld=Pl,ws.raycast(t,xo);for(let r=0,a=xo.length;r<a;r++){const c=xo[r];c.instanceId=o,c.object=this,e.push(c)}xo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Rl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new cd(new Float32Array(i*this.count),i,this.count,Ha,Ln));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=i*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Rr=new I,ud=new I,dd=new oe;class gi{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Rr.subVectors(n,e).cross(ud.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Rr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||dd.getNormalMatrix(t),i=this.coplanarPoint(Rr).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ui=new ds,yo=new I;class Za{constructor(t=new gi,e=new gi,n=new gi,i=new gi,o=new gi,r=new gi){this.planes=[t,e,n,i,o,r]}set(t,e,n,i,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn){const n=this.planes,i=t.elements,o=i[0],r=i[1],a=i[2],c=i[3],l=i[4],u=i[5],d=i[6],p=i[7],f=i[8],g=i[9],v=i[10],m=i[11],h=i[12],x=i[13],M=i[14],_=i[15];if(n[0].setComponents(c-o,p-l,m-f,_-h).normalize(),n[1].setComponents(c+o,p+l,m+f,_+h).normalize(),n[2].setComponents(c+r,p+u,m+g,_+x).normalize(),n[3].setComponents(c-r,p-u,m-g,_-x).normalize(),n[4].setComponents(c-a,p-d,m-v,_-M).normalize(),e===Xn)n[5].setComponents(c+a,p+d,m+v,_+M).normalize();else if(e===Wo)n[5].setComponents(a,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(t){return ui.center.set(0,0,0),ui.radius=.7071067811865476,ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(yo.x=i.normal.x>0?t.max.x:t.min.x,yo.y=i.normal.y>0?t.max.y:t.min.y,yo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(yo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class fd extends Ri{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new z(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Yo=new I,$o=new I,Il=new le,Ts=new rh,_o=new ds,Pr=new I,Ll=new I;class pd extends Le{constructor(t=new Ce,e=new fd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,o=e.count;i<o;i++)Yo.fromBufferAttribute(e,i-1),$o.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Yo.distanceTo($o);t.setAttribute("lineDistance",new Ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(i),_o.radius+=o,t.ray.intersectsSphere(_o)===!1)return;Il.copy(i).invert(),Ts.copy(t.ray).applyMatrix4(Il);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){const f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=l){const h=u.getX(v),x=u.getX(v+1),M=So(this,t,Ts,c,h,x,v);M&&e.push(M)}if(this.isLineLoop){const v=u.getX(g-1),m=u.getX(f),h=So(this,t,Ts,c,v,m,g-1);h&&e.push(h)}}else{const f=Math.max(0,r.start),g=Math.min(p.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=l){const h=So(this,t,Ts,c,v,v+1,v);h&&e.push(h)}if(this.isLineLoop){const v=So(this,t,Ts,c,g-1,f,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function So(s,t,e,n,i,o,r){const a=s.geometry.attributes.position;if(Yo.fromBufferAttribute(a,i),$o.fromBufferAttribute(a,o),e.distanceSqToSegment(Yo,$o,Pr,Ll)>n)return;Pr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Pr);if(!(l<t.near||l>t.far))return{distance:l,point:Ll.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}const Fl=new I,Nl=new I;class md extends pd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,o=e.count;i<o;i+=2)Fl.fromBufferAttribute(e,i),Nl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Fl.distanceTo(Nl);t.setAttribute("lineDistance",new Ee(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ge extends Ze{constructor(t,e,n,i,o,r,a,c,l){super(t,e,n,i,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class gh extends Ze{constructor(t,e,n=wi,i,o,r,a=dn,c=dn,l,u=Hs){if(u!==Hs&&u!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,i,o,r,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ya(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Un{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(i),e.push(o),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===r)return i/(o-1);const u=n[i],p=n[i+1]-u,f=(r-u)/p;return(i+f)/(o-1)}getTangent(t,e){let i=t-1e-4,o=t+1e-4;i<0&&(i=0),o>1&&(o=1);const r=this.getPoint(i),a=this.getPoint(o),c=e||(r.isVector2?new Ct:new I);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,i=[],o=[],r=[],a=new I,c=new le;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new I)}o[0]=new I,r[0]=new I;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),d=Math.abs(i[0].y),p=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],a),r[0].crossVectors(i[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(he(i[f-1].dot(i[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,g))}r[f].crossVectors(i[f],o[f])}if(e===!0){let f=Math.acos(he(o[0].dot(o[t]),-1,1));f/=t,i[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),r[g].crossVectors(i[g],o[g])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ja extends Un{constructor(t=0,e=0,n=1,i=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ct){const n=e,i=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(r?o=0:o=i),this.aClockwise===!0&&!r&&(o===i?o=-i:o=o-i);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*u-f*d+this.aX,l=p*d+f*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class gd extends Ja{constructor(t,e,n,i,o,r){super(t,e,n,n,i,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Ka(){let s=0,t=0,e=0,n=0;function i(o,r,a,c){s=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){i(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,u,d){let p=(r-o)/l-(a-o)/(l+u)+(a-r)/u,f=(a-r)/u-(c-r)/(u+d)+(c-a)/d;p*=u,f*=u,i(r,a,p,f)},calc:function(o){const r=o*o,a=r*o;return s+t*o+e*r+n*a}}}const wo=new I,Dr=new Ka,Ir=new Ka,Lr=new Ka;class vd extends Un{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){const n=e,i=this.points,o=i.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%o]:(wo.subVectors(i[0],i[1]).add(i[0]),l=wo);const d=i[a%o],p=i[(a+1)%o];if(this.closed||a+2<o?u=i[(a+2)%o]:(wo.subVectors(i[o-1],i[o-2]).add(i[o-1]),u=wo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Dr.initNonuniformCatmullRom(l.x,d.x,p.x,u.x,g,v,m),Ir.initNonuniformCatmullRom(l.y,d.y,p.y,u.y,g,v,m),Lr.initNonuniformCatmullRom(l.z,d.z,p.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Dr.initCatmullRom(l.x,d.x,p.x,u.x,this.tension),Ir.initCatmullRom(l.y,d.y,p.y,u.y,this.tension),Lr.initCatmullRom(l.z,d.z,p.z,u.z,this.tension));return n.set(Dr.calc(c),Ir.calc(c),Lr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ul(s,t,e,n,i){const o=(n-t)*.5,r=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*s+e}function Md(s,t){const e=1-s;return e*e*t}function xd(s,t){return 2*(1-s)*s*t}function yd(s,t){return s*s*t}function Us(s,t,e,n){return Md(s,t)+xd(s,e)+yd(s,n)}function _d(s,t){const e=1-s;return e*e*e*t}function Sd(s,t){const e=1-s;return 3*e*e*s*t}function wd(s,t){return 3*(1-s)*s*s*t}function bd(s,t){return s*s*s*t}function ks(s,t,e,n,i){return _d(s,t)+Sd(s,e)+wd(s,n)+bd(s,i)}class vh extends Un{constructor(t=new Ct,e=new Ct,n=new Ct,i=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Ct){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ks(t,i.x,o.x,r.x,a.x),ks(t,i.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Td extends Un{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ks(t,i.x,o.x,r.x,a.x),ks(t,i.y,o.y,r.y,a.y),ks(t,i.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Mh extends Un{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ed extends Un{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xh extends Un{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(Us(t,i.x,o.x,r.x),Us(t,i.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ad extends Un{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(Us(t,i.x,o.x,r.x),Us(t,i.y,o.y,r.y),Us(t,i.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yh extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){const n=e,i=this.points,o=(i.length-1)*t,r=Math.floor(o),a=o-r,c=i[r===0?r:r-1],l=i[r],u=i[r>i.length-2?i.length-1:r+1],d=i[r>i.length-3?i.length-1:r+2];return n.set(Ul(a,c.x,l.x,u.x,d.x),Ul(a,c.y,l.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Ct().fromArray(i))}return this}}var Da=Object.freeze({__proto__:null,ArcCurve:gd,CatmullRomCurve3:vd,CubicBezierCurve:vh,CubicBezierCurve3:Td,EllipseCurve:Ja,LineCurve:Mh,LineCurve3:Ed,QuadraticBezierCurve:xh,QuadraticBezierCurve3:Ad,SplineCurve:yh});class Cd extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Da[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let o=0;for(;o<i.length;){if(i[o]>=n){const r=i[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,o=this.curves;i<o.length;i++){const r=o[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Da[i.type]().fromJSON(i))}return this}}class Ia extends Cd{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Mh(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const o=new xh(this.currentPoint.clone(),new Ct(t,e),new Ct(n,i));return this.curves.push(o),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,o,r){const a=new vh(this.currentPoint.clone(),new Ct(t,e),new Ct(n,i),new Ct(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new yh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,o,r),this}absarc(t,e,n,i,o,r){return this.absellipse(t,e,n,n,i,o,r),this}ellipse(t,e,n,i,o,r,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,i,o,r,a,c),this}absellipse(t,e,n,i,o,r,a,c){const l=new Ja(t,e,n,i,o,r,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class de extends Ce{constructor(t=1,e=1,n=1,i=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),o=Math.floor(o);const u=[],d=[],p=[],f=[];let g=0;const v=[],m=n/2;let h=0;x(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Ee(d,3)),this.setAttribute("normal",new Ee(p,3)),this.setAttribute("uv",new Ee(f,2));function x(){const _=new I,E=new I;let w=0;const A=(e-t)/n;for(let T=0;T<=o;T++){const S=[],y=T/o,P=y*(e-t)+t;for(let k=0;k<=i;k++){const U=k/i,q=U*c+a,B=Math.sin(q),Y=Math.cos(q);E.x=P*B,E.y=-y*n+m,E.z=P*Y,d.push(E.x,E.y,E.z),_.set(B,A,Y).normalize(),p.push(_.x,_.y,_.z),f.push(U,1-y),S.push(g++)}v.push(S)}for(let T=0;T<i;T++)for(let S=0;S<o;S++){const y=v[S][T],P=v[S+1][T],k=v[S+1][T+1],U=v[S][T+1];(t>0||S!==0)&&(u.push(y,P,U),w+=3),(e>0||S!==o-1)&&(u.push(P,k,U),w+=3)}l.addGroup(h,w,0),h+=w}function M(_){const E=g,w=new Ct,A=new I;let T=0;const S=_===!0?t:e,y=_===!0?1:-1;for(let k=1;k<=i;k++)d.push(0,m*y,0),p.push(0,y,0),f.push(.5,.5),g++;const P=g;for(let k=0;k<=i;k++){const q=k/i*c+a,B=Math.cos(q),Y=Math.sin(q);A.x=S*Y,A.y=m*y,A.z=S*B,d.push(A.x,A.y,A.z),p.push(0,y,0),w.x=B*.5+.5,w.y=Y*.5*y+.5,f.push(w.x,w.y),g++}for(let k=0;k<i;k++){const U=E+k,q=P+k;_===!0?u.push(q,q+1,U):u.push(q+1,q,U),T+=3}l.addGroup(h,T,_===!0?1:2),h+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new de(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zo extends de{constructor(t=1,e=1,n=32,i=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Zo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class jo extends Ce{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const o=[],r=[];a(i),l(n),u(),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(o.slice(),3)),this.setAttribute("uv",new Ee(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const M=new I,_=new I,E=new I;for(let w=0;w<e.length;w+=3)f(e[w+0],M),f(e[w+1],_),f(e[w+2],E),c(M,_,E,x)}function c(x,M,_,E){const w=E+1,A=[];for(let T=0;T<=w;T++){A[T]=[];const S=x.clone().lerp(_,T/w),y=M.clone().lerp(_,T/w),P=w-T;for(let k=0;k<=P;k++)k===0&&T===w?A[T][k]=S:A[T][k]=S.clone().lerp(y,k/P)}for(let T=0;T<w;T++)for(let S=0;S<2*(w-T)-1;S++){const y=Math.floor(S/2);S%2===0?(p(A[T][y+1]),p(A[T+1][y]),p(A[T][y])):(p(A[T][y+1]),p(A[T+1][y+1]),p(A[T+1][y]))}}function l(x){const M=new I;for(let _=0;_<o.length;_+=3)M.x=o[_+0],M.y=o[_+1],M.z=o[_+2],M.normalize().multiplyScalar(x),o[_+0]=M.x,o[_+1]=M.y,o[_+2]=M.z}function u(){const x=new I;for(let M=0;M<o.length;M+=3){x.x=o[M+0],x.y=o[M+1],x.z=o[M+2];const _=m(x)/2/Math.PI+.5,E=h(x)/Math.PI+.5;r.push(_,1-E)}g(),d()}function d(){for(let x=0;x<r.length;x+=6){const M=r[x+0],_=r[x+2],E=r[x+4],w=Math.max(M,_,E),A=Math.min(M,_,E);w>.9&&A<.1&&(M<.2&&(r[x+0]+=1),_<.2&&(r[x+2]+=1),E<.2&&(r[x+4]+=1))}}function p(x){o.push(x.x,x.y,x.z)}function f(x,M){const _=x*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){const x=new I,M=new I,_=new I,E=new I,w=new Ct,A=new Ct,T=new Ct;for(let S=0,y=0;S<o.length;S+=9,y+=6){x.set(o[S+0],o[S+1],o[S+2]),M.set(o[S+3],o[S+4],o[S+5]),_.set(o[S+6],o[S+7],o[S+8]),w.set(r[y+0],r[y+1]),A.set(r[y+2],r[y+3]),T.set(r[y+4],r[y+5]),E.copy(x).add(M).add(_).divideScalar(3);const P=m(E);v(w,y+0,x,P),v(A,y+2,M,P),v(T,y+4,_,P)}}function v(x,M,_,E){E<0&&x.x===1&&(r[M]=x.x-1),_.x===0&&_.z===0&&(r[M]=E/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function h(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jo(t.vertices,t.indices,t.radius,t.details)}}class Si extends jo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Si(t.radius,t.detail)}}class cs extends Ia{constructor(t){super(t),this.uuid=Fn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Ia().fromJSON(i))}return this}}function Rd(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let o=_h(s,0,i,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l;if(n&&(o=Fd(s,t,o,e)),s.length>80*e){a=1/0,c=1/0;let u=-1/0,d=-1/0;for(let p=e;p<i;p+=e){const f=s[p],g=s[p+1];f<a&&(a=f),g<c&&(c=g),f>u&&(u=f),g>d&&(d=g)}l=Math.max(u-a,d-c),l=l!==0?32767/l:0}return Xs(o,r,e,a,c,l,0),r}function _h(s,t,e,n,i){let o;if(i===Xd(s,t,e,n)>0)for(let r=t;r<e;r+=n)o=kl(r/n|0,s[r],s[r+1],o);else for(let r=e-n;r>=t;r-=n)o=kl(r/n|0,s[r],s[r+1],o);return o&&hs(o,o.next)&&(Ys(o),o=o.next),o}function Ti(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(hs(e,e.next)||Pe(e.prev,e,e.next)===0)){if(Ys(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xs(s,t,e,n,i,o,r){if(!s)return;!r&&o&&zd(s,n,i,o);let a=s;for(;s.prev!==s.next;){const c=s.prev,l=s.next;if(o?Dd(s,n,i,o):Pd(s)){t.push(c.i,s.i,l.i),Ys(s),s=l.next,a=l.next;continue}if(s=l,s===a){r?r===1?(s=Id(Ti(s),t),Xs(s,t,e,n,i,o,2)):r===2&&Ld(s,t,e,n,i,o):Xs(Ti(s),t,e,n,i,o,1);break}}}function Pd(s){const t=s.prev,e=s,n=s.next;if(Pe(t,e,n)>=0)return!1;const i=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(i,o,r),d=Math.min(a,c,l),p=Math.max(i,o,r),f=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=p&&g.y>=d&&g.y<=f&&Ds(i,a,o,c,r,l,g.x,g.y)&&Pe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Dd(s,t,e,n){const i=s.prev,o=s,r=s.next;if(Pe(i,o,r)>=0)return!1;const a=i.x,c=o.x,l=r.x,u=i.y,d=o.y,p=r.y,f=Math.min(a,c,l),g=Math.min(u,d,p),v=Math.max(a,c,l),m=Math.max(u,d,p),h=La(f,g,t,e,n),x=La(v,m,t,e,n);let M=s.prevZ,_=s.nextZ;for(;M&&M.z>=h&&_&&_.z<=x;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==i&&M!==r&&Ds(a,u,c,d,l,p,M.x,M.y)&&Pe(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==i&&_!==r&&Ds(a,u,c,d,l,p,_.x,_.y)&&Pe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=h;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==i&&M!==r&&Ds(a,u,c,d,l,p,M.x,M.y)&&Pe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==i&&_!==r&&Ds(a,u,c,d,l,p,_.x,_.y)&&Pe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Id(s,t){let e=s;do{const n=e.prev,i=e.next.next;!hs(n,i)&&wh(n,e,e.next,i)&&qs(n,i)&&qs(i,n)&&(t.push(n.i,e.i,i.i),Ys(e),Ys(e.next),e=s=i),e=e.next}while(e!==s);return Ti(e)}function Ld(s,t,e,n,i,o){let r=s;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Hd(r,a)){let c=bh(r,a);r=Ti(r,r.next),c=Ti(c,c.next),Xs(r,t,e,n,i,o,0),Xs(c,t,e,n,i,o,0);return}a=a.next}r=r.next}while(r!==s)}function Fd(s,t,e,n){const i=[];for(let o=0,r=t.length;o<r;o++){const a=t[o]*n,c=o<r-1?t[o+1]*n:s.length,l=_h(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Gd(l))}i.sort(Nd);for(let o=0;o<i.length;o++)e=Ud(i[o],e);return e}function Nd(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Ud(s,t){const e=kd(s,t);if(!e)return t;const n=bh(e,s);return Ti(n,n.next),Ti(e,e.next)}function kd(s,t){let e=t;const n=s.x,i=s.y;let o=-1/0,r;if(hs(s,e))return e;do{if(hs(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>o&&(o=d,r=e.x<e.next.x?e:e.next,d===n))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,c=r.x,l=r.y;let u=1/0;e=r;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Sh(i<l?n:o,i,c,l,i<l?o:n,i,e.x,e.y)){const d=Math.abs(i-e.y)/(n-e.x);qs(e,s)&&(d<u||d===u&&(e.x>r.x||e.x===r.x&&Bd(r,e)))&&(r=e,u=d)}e=e.next}while(e!==a);return r}function Bd(s,t){return Pe(s.prev,s,t.prev)<0&&Pe(t.next,s,s.next)<0}function zd(s,t,e,n){let i=s;do i.z===0&&(i.z=La(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Od(i)}function Od(s){let t,e=1;do{let n=s,i;s=null;let o=null;for(t=0;n;){t++;let r=n,a=0;for(let l=0;l<e&&(a++,r=r.nextZ,!!r);l++);let c=e;for(;a>0||c>0&&r;)a!==0&&(c===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,a--):(i=r,r=r.nextZ,c--),o?o.nextZ=i:s=i,i.prevZ=o,o=i;n=r}o.nextZ=null,e*=2}while(t>1);return s}function La(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Gd(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Sh(s,t,e,n,i,o,r,a){return(i-r)*(t-a)>=(s-r)*(o-a)&&(s-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(i-r)*(n-a)}function Ds(s,t,e,n,i,o,r,a){return!(s===r&&t===a)&&Sh(s,t,e,n,i,o,r,a)}function Hd(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Vd(s,t)&&(qs(s,t)&&qs(t,s)&&Wd(s,t)&&(Pe(s.prev,s,t.prev)||Pe(s,t.prev,t))||hs(s,t)&&Pe(s.prev,s,s.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function hs(s,t){return s.x===t.x&&s.y===t.y}function wh(s,t,e,n){const i=To(Pe(s,t,e)),o=To(Pe(s,t,n)),r=To(Pe(e,n,s)),a=To(Pe(e,n,t));return!!(i!==o&&r!==a||i===0&&bo(s,e,t)||o===0&&bo(s,n,t)||r===0&&bo(e,s,n)||a===0&&bo(e,t,n))}function bo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function To(s){return s>0?1:s<0?-1:0}function Vd(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&wh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function qs(s,t){return Pe(s.prev,s,s.next)<0?Pe(s,t,s.next)>=0&&Pe(s,s.prev,t)>=0:Pe(s,t,s.prev)<0||Pe(s,s.next,t)<0}function Wd(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,o=(s.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&i<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function bh(s,t){const e=Fa(s.i,s.x,s.y),n=Fa(t.i,t.x,t.y),i=s.next,o=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function kl(s,t,e,n){const i=Fa(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ys(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Fa(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xd(s,t,e,n){let i=0;for(let o=t,r=e-n;o<e;o+=n)i+=(s[r]-s[o])*(s[o+1]+s[r+1]),r=o;return i}class qd{static triangulate(t,e,n=2){return Rd(t,e,n)}}class Bs{static area(t){const e=t.length;let n=0;for(let i=e-1,o=0;o<e;i=o++)n+=t[i].x*t[o].y-t[o].x*t[i].y;return n*.5}static isClockWise(t){return Bs.area(t)<0}static triangulateShape(t,e){const n=[],i=[],o=[];Bl(t),zl(n,t);let r=t.length;e.forEach(Bl);for(let c=0;c<e.length;c++)i.push(r),r+=e[c].length,zl(n,e[c]);const a=qd.triangulate(n,i);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Bl(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function zl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Ei extends Ce{constructor(t=new cs([new Ct(.5,.5),new Ct(-.5,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new Ee(i,3)),this.setAttribute("uv",new Ee(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const h=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Yd;let M,_=!1,E,w,A,T;h&&(M=h.getSpacedPoints(u),_=!0,p=!1,E=h.computeFrenetFrames(u,!1),w=new I,A=new I,T=new I),p||(m=0,f=0,g=0,v=0);const S=a.extractPoints(l);let y=S.shape;const P=S.holes;if(!Bs.isClockWise(y)){y=y.reverse();for(let ut=0,pt=P.length;ut<pt;ut++){const nt=P[ut];Bs.isClockWise(nt)&&(P[ut]=nt.reverse())}}function U(ut){const nt=10000000000000001e-36;let gt=ut[0];for(let it=1;it<=ut.length;it++){const C=it%ut.length,b=ut[C],X=b.x-gt.x,st=b.y-gt.y,ct=X*X+st*st,tt=Math.max(Math.abs(b.x),Math.abs(b.y),Math.abs(gt.x),Math.abs(gt.y)),St=nt*tt*tt;if(ct<=St){ut.splice(C,1),it--;continue}gt=b}}U(y),P.forEach(U);const q=P.length,B=y;for(let ut=0;ut<q;ut++){const pt=P[ut];y=y.concat(pt)}function Y(ut,pt,nt){return pt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(pt,nt)}const N=y.length;function R(ut,pt,nt){let gt,it,C;const b=ut.x-pt.x,X=ut.y-pt.y,st=nt.x-ut.x,ct=nt.y-ut.y,tt=b*b+X*X,St=b*ct-X*st;if(Math.abs(St)>Number.EPSILON){const yt=Math.sqrt(tt),Ft=Math.sqrt(st*st+ct*ct),Jt=pt.x-X/yt,xt=pt.y+b/yt,Nt=nt.x-ct/Ft,Bt=nt.y+st/Ft,Yt=((Nt-Jt)*ct-(Bt-xt)*st)/(b*ct-X*st);gt=Jt+b*Yt-ut.x,it=xt+X*Yt-ut.y;const ht=gt*gt+it*it;if(ht<=2)return new Ct(gt,it);C=Math.sqrt(ht/2)}else{let yt=!1;b>Number.EPSILON?st>Number.EPSILON&&(yt=!0):b<-Number.EPSILON?st<-Number.EPSILON&&(yt=!0):Math.sign(X)===Math.sign(ct)&&(yt=!0),yt?(gt=-X,it=b,C=Math.sqrt(tt)):(gt=b,it=X,C=Math.sqrt(tt/2))}return new Ct(gt/C,it/C)}const G=[];for(let ut=0,pt=B.length,nt=pt-1,gt=ut+1;ut<pt;ut++,nt++,gt++)nt===pt&&(nt=0),gt===pt&&(gt=0),G[ut]=R(B[ut],B[nt],B[gt]);const V=[];let H,L=G.concat();for(let ut=0,pt=q;ut<pt;ut++){const nt=P[ut];H=[];for(let gt=0,it=nt.length,C=it-1,b=gt+1;gt<it;gt++,C++,b++)C===it&&(C=0),b===it&&(b=0),H[gt]=R(nt[gt],nt[C],nt[b]);V.push(H),L=L.concat(H)}const K=[],W=[];for(let ut=0;ut<m;ut++){const pt=ut/m,nt=f*Math.cos(pt*Math.PI/2),gt=g*Math.sin(pt*Math.PI/2)+v;for(let it=0,C=B.length;it<C;it++){const b=Y(B[it],G[it],gt);Lt(b.x,b.y,-nt),pt==0&&K.push(b)}for(let it=0,C=q;it<C;it++){const b=P[it];H=V[it];const X=[];for(let st=0,ct=b.length;st<ct;st++){const tt=Y(b[st],H[st],gt);Lt(tt.x,tt.y,-nt),pt==0&&X.push(tt)}pt==0&&W.push(X)}}const Z=Bs.triangulateShape(K,W),ot=Z.length,$=g+v;for(let ut=0;ut<N;ut++){const pt=p?Y(y[ut],L[ut],$):y[ut];_?(A.copy(E.normals[0]).multiplyScalar(pt.x),w.copy(E.binormals[0]).multiplyScalar(pt.y),T.copy(M[0]).add(A).add(w),Lt(T.x,T.y,T.z)):Lt(pt.x,pt.y,0)}for(let ut=1;ut<=u;ut++)for(let pt=0;pt<N;pt++){const nt=p?Y(y[pt],L[pt],$):y[pt];_?(A.copy(E.normals[ut]).multiplyScalar(nt.x),w.copy(E.binormals[ut]).multiplyScalar(nt.y),T.copy(M[ut]).add(A).add(w),Lt(T.x,T.y,T.z)):Lt(nt.x,nt.y,d/u*ut)}for(let ut=m-1;ut>=0;ut--){const pt=ut/m,nt=f*Math.cos(pt*Math.PI/2),gt=g*Math.sin(pt*Math.PI/2)+v;for(let it=0,C=B.length;it<C;it++){const b=Y(B[it],G[it],gt);Lt(b.x,b.y,d+nt)}for(let it=0,C=P.length;it<C;it++){const b=P[it];H=V[it];for(let X=0,st=b.length;X<st;X++){const ct=Y(b[X],H[X],gt);_?Lt(ct.x,ct.y+M[u-1].y,M[u-1].x+nt):Lt(ct.x,ct.y,d+nt)}}}dt(),bt();function dt(){const ut=i.length/3;if(p){let pt=0,nt=N*pt;for(let gt=0;gt<ot;gt++){const it=Z[gt];mt(it[2]+nt,it[1]+nt,it[0]+nt)}pt=u+m*2,nt=N*pt;for(let gt=0;gt<ot;gt++){const it=Z[gt];mt(it[0]+nt,it[1]+nt,it[2]+nt)}}else{for(let pt=0;pt<ot;pt++){const nt=Z[pt];mt(nt[2],nt[1],nt[0])}for(let pt=0;pt<ot;pt++){const nt=Z[pt];mt(nt[0]+N*u,nt[1]+N*u,nt[2]+N*u)}}n.addGroup(ut,i.length/3-ut,0)}function bt(){const ut=i.length/3;let pt=0;wt(B,pt),pt+=B.length;for(let nt=0,gt=P.length;nt<gt;nt++){const it=P[nt];wt(it,pt),pt+=it.length}n.addGroup(ut,i.length/3-ut,1)}function wt(ut,pt){let nt=ut.length;for(;--nt>=0;){const gt=nt;let it=nt-1;it<0&&(it=ut.length-1);for(let C=0,b=u+m*2;C<b;C++){const X=N*C,st=N*(C+1),ct=pt+gt+X,tt=pt+it+X,St=pt+it+st,yt=pt+gt+st;At(ct,tt,St,yt)}}}function Lt(ut,pt,nt){c.push(ut),c.push(pt),c.push(nt)}function mt(ut,pt,nt){F(ut),F(pt),F(nt);const gt=i.length/3,it=x.generateTopUV(n,i,gt-3,gt-2,gt-1);Vt(it[0]),Vt(it[1]),Vt(it[2])}function At(ut,pt,nt,gt){F(ut),F(pt),F(gt),F(pt),F(nt),F(gt);const it=i.length/3,C=x.generateSideWallUV(n,i,it-6,it-3,it-2,it-1);Vt(C[0]),Vt(C[1]),Vt(C[3]),Vt(C[1]),Vt(C[2]),Vt(C[3])}function F(ut){i.push(c[ut*3+0]),i.push(c[ut*3+1]),i.push(c[ut*3+2])}function Vt(ut){o.push(ut.x),o.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return $d(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Da[i.type]().fromJSON(i)),new Ei(n,t.options)}}const Yd={generateTopUV:function(s,t,e,n,i){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],u=t[i*3+1];return[new Ct(o,r),new Ct(a,c),new Ct(l,u)]},generateSideWallUV:function(s,t,e,n,i,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],d=t[n*3+2],p=t[i*3],f=t[i*3+1],g=t[i*3+2],v=t[o*3],m=t[o*3+1],h=t[o*3+2];return Math.abs(a-u)<Math.abs(r-l)?[new Ct(r,1-c),new Ct(l,1-d),new Ct(p,1-g),new Ct(v,1-h)]:[new Ct(a,1-c),new Ct(u,1-d),new Ct(f,1-g),new Ct(m,1-h)]}};function $d(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const o=s[n];e.shapes.push(o.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Qo extends jo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Qo(t.radius,t.detail)}}class Te extends Ce{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,d=t/a,p=e/c,f=[],g=[],v=[],m=[];for(let h=0;h<u;h++){const x=h*p-r;for(let M=0;M<l;M++){const _=M*d-o;g.push(_,-x,0),v.push(0,0,1),m.push(M/a),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let x=0;x<a;x++){const M=x+l*h,_=x+l*(h+1),E=x+1+l*(h+1),w=x+1+l*h;f.push(M,_,w),f.push(_,E,w)}this.setIndex(f),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(v,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Te(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ai extends Ce{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const u=[],d=new I,p=new I,f=[],g=[],v=[],m=[];for(let h=0;h<=n;h++){const x=[],M=h/n;let _=0;h===0&&r===0?_=.5/e:h===n&&c===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){const w=E/e;d.x=-t*Math.cos(i+w*o)*Math.sin(r+M*a),d.y=t*Math.cos(r+M*a),d.z=t*Math.sin(i+w*o)*Math.sin(r+M*a),g.push(d.x,d.y,d.z),p.copy(d).normalize(),v.push(p.x,p.y,p.z),m.push(w+_,1-M),x.push(l++)}u.push(x)}for(let h=0;h<n;h++)for(let x=0;x<e;x++){const M=u[h][x+1],_=u[h][x],E=u[h+1][x],w=u[h+1][x+1];(h!==0||r>0)&&f.push(M,_,w),(h!==n-1||c<Math.PI)&&f.push(_,E,w)}this.setIndex(f),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(v,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ai(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Js extends Ce{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],c=[],l=[],u=new I,d=new I,p=new I;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const v=g/i*o,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(d,u).normalize(),c.push(p.x,p.y,p.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,h=(i+1)*(f-1)+g,x=(i+1)*f+g;r.push(v,m,x),r.push(m,h,x)}this.setIndex(r),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Js(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class kt extends Ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new z(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Zd extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Jd extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ol={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Kd{constructor(t,e,n){const i=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,o===!1&&i.onStart!==void 0&&i.onStart(u,r,a),o=!0},this.itemEnd=function(u){r++,i.onProgress!==void 0&&i.onProgress(u,r,a),r===a&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){const d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=l.length;d<p;d+=2){const f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}}const jd=new Kd;class ja{constructor(t){this.manager=t!==void 0?t:jd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,o){n.load(t,i,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ja.DEFAULT_MATERIAL_NAME="__DEFAULT";class Qd extends ja{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Ol.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=Ws("img");function c(){u(),Ol.add(t,this),e&&e(this),o.manager.itemEnd(t)}function l(d){u(),i&&i(d),o.manager.itemError(t),o.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class tf extends ja{constructor(t){super(t)}load(t,e,n,i){const o=new Ze,r=new Qd(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,i),o}}class tr extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new z(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ef extends tr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new z(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Fr=new le,Gl=new I,Hl=new I;class Qa{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Za,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Gl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gl),Hl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hl),e.updateMatrixWorld(),Fr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class nf extends Qa{constructor(){super(new an(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=as*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||i!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=i,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class sf extends tr{constructor(t,e,n=0,i=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.distance=n,this.angle=i,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new nf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Vl=new le,Es=new I,Nr=new I;class of extends Qa{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ct(4,2),this._viewportCount=6,this._viewports=[new be(2,1,1,1),new be(0,1,1,1),new be(3,1,1,1),new be(1,1,1,1),new be(3,0,1,1),new be(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Es.setFromMatrixPosition(t.matrixWorld),n.position.copy(Es),Nr.copy(n.position),Nr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Nr),n.updateMatrixWorld(),i.makeTranslation(-Es.x,-Es.y,-Es.z),Vl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vl)}}class Na extends tr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new of}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class tl extends dh{constructor(t=-1,e=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class rf extends Qa{constructor(){super(new tl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class af extends tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new rf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class lf extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function Wl(s,t,e,n){const i=cf(n);switch(e){case Jc:return s*t;case jc:return s*t;case Qc:return s*t*2;case Ha:return s*t/i.components*i.byteLength;case Va:return s*t/i.components*i.byteLength;case th:return s*t*2/i.components*i.byteLength;case Wa:return s*t*2/i.components*i.byteLength;case Kc:return s*t*3/i.components*i.byteLength;case Cn:return s*t*4/i.components*i.byteLength;case Xa:return s*t*4/i.components*i.byteLength;case Fo:case No:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Uo:case ko:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case oa:case aa:return Math.max(s,16)*Math.max(t,8)/4;case sa:case ra:return Math.max(s,8)*Math.max(t,8)/2;case la:case ca:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ha:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ua:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case da:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case fa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case pa:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ma:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ga:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case va:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case xa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ya:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case _a:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Sa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case wa:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ba:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Bo:case Ta:case Ea:return Math.ceil(s/4)*Math.ceil(t/4)*16;case eh:case Aa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ca:case Ra:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cf(s){switch(s){case Zn:case Yc:return{byteLength:1,components:1};case Os:case $c:case Zs:return{byteLength:2,components:1};case Oa:case Ga:return{byteLength:2,components:4};case wi:case za:case Ln:return{byteLength:4,components:1};case Zc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ba}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ba);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Th(){let s=null,t=!1,e=null,n=null;function i(o,r){e(o,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function hf(s){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,d=l.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const u=c.array,d=c.updateRanges;if(s.bindBuffer(l,a),d.length===0)s.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<d.length;f++){const g=d[p],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,d[p]=v)}d.length=p+1;for(let f=0,g=d.length;f<g;f++){const v=d[f];s.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:o,update:r}}var uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,df=`#ifdef USE_ALPHAHASH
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
#endif`,ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vf=`#ifdef USE_AOMAP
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
#endif`,xf=`#ifdef USE_BATCHING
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
#endif`,yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bf=`#ifdef USE_IRIDESCENCE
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
#endif`,Tf=`#ifdef USE_BUMPMAP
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
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ff=`#define PI 3.141592653589793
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
} // validated`,Nf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Uf=`vec3 transformedNormal = objectNormal;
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
#endif`,kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Of=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jf=`#ifdef USE_GRADIENTMAP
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
}`,Qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,np=`uniform bool receiveShadow;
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
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lp=`PhysicalMaterial material;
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
#endif`,cp=`struct PhysicalMaterial {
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
}`,hp=`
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
#endif`,up=`#if defined( RE_IndirectDiffuse )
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yp=`#if defined( USE_POINTS_UV )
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
#endif`,_p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ep=`#ifdef USE_MORPHTARGETS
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
#endif`,Ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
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
#endif`,Lp=`#ifdef USE_NORMALMAP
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
#endif`,Fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Np=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$p=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zp=`float getShadowMask() {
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
}`,Jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kp=`#ifdef USE_SKINNING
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
#endif`,jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,t0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s0=`#ifdef USE_TRANSMISSION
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
#endif`,o0=`#ifdef USE_TRANSMISSION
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const h0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u0=`uniform sampler2D t2D;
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`#include <common>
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
}`,v0=`#if DEPTH_PACKING == 3200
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
}`,x0=`#define DISTANCE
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`uniform float scale;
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
}`,w0=`uniform vec3 diffuse;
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
}`,b0=`#include <common>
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
}`,T0=`uniform vec3 diffuse;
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
}`,E0=`#define LAMBERT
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
}`,A0=`#define LAMBERT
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
}`,C0=`#define MATCAP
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
}`,R0=`#define MATCAP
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
}`,P0=`#define NORMAL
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
}`,D0=`#define NORMAL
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
}`,L0=`#define PHONG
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
}`,F0=`#define STANDARD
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
}`,N0=`#define STANDARD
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
}`,U0=`#define TOON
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
}`,k0=`#define TOON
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
}`,B0=`uniform float size;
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
}`,z0=`uniform vec3 diffuse;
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
}`,O0=`#include <common>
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
}`,G0=`uniform vec3 color;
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
}`,H0=`uniform float rotation;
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
}`,V0=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:uf,alphahash_pars_fragment:df,alphamap_fragment:ff,alphamap_pars_fragment:pf,alphatest_fragment:mf,alphatest_pars_fragment:gf,aomap_fragment:vf,aomap_pars_fragment:Mf,batching_pars_vertex:xf,batching_vertex:yf,begin_vertex:_f,beginnormal_vertex:Sf,bsdfs:wf,iridescence_fragment:bf,bumpmap_pars_fragment:Tf,clipping_planes_fragment:Ef,clipping_planes_pars_fragment:Af,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:Rf,color_fragment:Pf,color_pars_fragment:Df,color_pars_vertex:If,color_vertex:Lf,common:Ff,cube_uv_reflection_fragment:Nf,defaultnormal_vertex:Uf,displacementmap_pars_vertex:kf,displacementmap_vertex:Bf,emissivemap_fragment:zf,emissivemap_pars_fragment:Of,colorspace_fragment:Gf,colorspace_pars_fragment:Hf,envmap_fragment:Vf,envmap_common_pars_fragment:Wf,envmap_pars_fragment:Xf,envmap_pars_vertex:qf,envmap_physical_pars_fragment:ip,envmap_vertex:Yf,fog_vertex:$f,fog_pars_vertex:Zf,fog_fragment:Jf,fog_pars_fragment:Kf,gradientmap_pars_fragment:jf,lightmap_pars_fragment:Qf,lights_lambert_fragment:tp,lights_lambert_pars_fragment:ep,lights_pars_begin:np,lights_toon_fragment:sp,lights_toon_pars_fragment:op,lights_phong_fragment:rp,lights_phong_pars_fragment:ap,lights_physical_fragment:lp,lights_physical_pars_fragment:cp,lights_fragment_begin:hp,lights_fragment_maps:up,lights_fragment_end:dp,logdepthbuf_fragment:fp,logdepthbuf_pars_fragment:pp,logdepthbuf_pars_vertex:mp,logdepthbuf_vertex:gp,map_fragment:vp,map_pars_fragment:Mp,map_particle_fragment:xp,map_particle_pars_fragment:yp,metalnessmap_fragment:_p,metalnessmap_pars_fragment:Sp,morphinstance_vertex:wp,morphcolor_vertex:bp,morphnormal_vertex:Tp,morphtarget_pars_vertex:Ep,morphtarget_vertex:Ap,normal_fragment_begin:Cp,normal_fragment_maps:Rp,normal_pars_fragment:Pp,normal_pars_vertex:Dp,normal_vertex:Ip,normalmap_pars_fragment:Lp,clearcoat_normal_fragment_begin:Fp,clearcoat_normal_fragment_maps:Np,clearcoat_pars_fragment:Up,iridescence_pars_fragment:kp,opaque_fragment:Bp,packing:zp,premultiplied_alpha_fragment:Op,project_vertex:Gp,dithering_fragment:Hp,dithering_pars_fragment:Vp,roughnessmap_fragment:Wp,roughnessmap_pars_fragment:Xp,shadowmap_pars_fragment:qp,shadowmap_pars_vertex:Yp,shadowmap_vertex:$p,shadowmask_pars_fragment:Zp,skinbase_vertex:Jp,skinning_pars_vertex:Kp,skinning_vertex:jp,skinnormal_vertex:Qp,specularmap_fragment:t0,specularmap_pars_fragment:e0,tonemapping_fragment:n0,tonemapping_pars_fragment:i0,transmission_fragment:s0,transmission_pars_fragment:o0,uv_pars_fragment:r0,uv_pars_vertex:a0,uv_vertex:l0,worldpos_vertex:c0,background_vert:h0,background_frag:u0,backgroundCube_vert:d0,backgroundCube_frag:f0,cube_vert:p0,cube_frag:m0,depth_vert:g0,depth_frag:v0,distanceRGBA_vert:M0,distanceRGBA_frag:x0,equirect_vert:y0,equirect_frag:_0,linedashed_vert:S0,linedashed_frag:w0,meshbasic_vert:b0,meshbasic_frag:T0,meshlambert_vert:E0,meshlambert_frag:A0,meshmatcap_vert:C0,meshmatcap_frag:R0,meshnormal_vert:P0,meshnormal_frag:D0,meshphong_vert:I0,meshphong_frag:L0,meshphysical_vert:F0,meshphysical_frag:N0,meshtoon_vert:U0,meshtoon_frag:k0,points_vert:B0,points_frag:z0,shadow_vert:O0,shadow_frag:G0,sprite_vert:H0,sprite_frag:V0},zt={common:{diffuse:{value:new z(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new z(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new z(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new z(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Dn={basic:{uniforms:nn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:nn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new z(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:nn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new z(0)},specular:{value:new z(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:nn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:nn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new z(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:nn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:nn([zt.points,zt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:nn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:nn([zt.common,zt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:nn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:nn([zt.sprite,zt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:nn([zt.common,zt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:nn([zt.lights,zt.fog,{color:{value:new z(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Dn.physical={uniforms:nn([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new z(0)},specularColor:{value:new z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};const Eo={r:0,b:0,g:0},di=new ln,W0=new le;function X0(s,t,e,n,i,o,r){const a=new z(0);let c=o===!0?0:1,l,u,d=null,p=0,f=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function v(M){let _=!1;const E=g(M);E===null?h(a,c):E&&E.isColor&&(h(E,1),_=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(M,_){const E=g(_);E&&(E.isCubeTexture||E.mapping===Ko)?(u===void 0&&(u=new ft(new It(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:ls(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),di.copy(_.backgroundRotation),di.x*=-1,di.y*=-1,di.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(W0.makeRotationFromEuler(di)),u.material.toneMapped=me.getTransfer(E.colorSpace)!==we,(d!==E||p!==E.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,d=E,p=E.version,f=s.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new ft(new Te(2,2),new Qe({name:"BackgroundMaterial",uniforms:ls(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=me.getTransfer(E.colorSpace)!==we,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||p!==E.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,d=E,p=E.version,f=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function h(M,_){M.getRGB(Eo,uh(s)),n.buffers.color.setClear(Eo.r,Eo.g,Eo.b,_,r)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,h(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,h(a,c)},render:v,addToRenderList:m,dispose:x}}function q0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null);let o=i,r=!1;function a(y,P,k,U,q){let B=!1;const Y=d(U,k,P);o!==Y&&(o=Y,l(o.object)),B=f(y,U,k,q),B&&g(y,U,k,q),q!==null&&t.update(q,s.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,_(y,P,k,U),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function u(y){return s.deleteVertexArray(y)}function d(y,P,k){const U=k.wireframe===!0;let q=n[y.id];q===void 0&&(q={},n[y.id]=q);let B=q[P.id];B===void 0&&(B={},q[P.id]=B);let Y=B[U];return Y===void 0&&(Y=p(c()),B[U]=Y),Y}function p(y){const P=[],k=[],U=[];for(let q=0;q<e;q++)P[q]=0,k[q]=0,U[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:U,object:y,attributes:{},index:null}}function f(y,P,k,U){const q=o.attributes,B=P.attributes;let Y=0;const N=k.getAttributes();for(const R in N)if(N[R].location>=0){const V=q[R];let H=B[R];if(H===void 0&&(R==="instanceMatrix"&&y.instanceMatrix&&(H=y.instanceMatrix),R==="instanceColor"&&y.instanceColor&&(H=y.instanceColor)),V===void 0||V.attribute!==H||H&&V.data!==H.data)return!0;Y++}return o.attributesNum!==Y||o.index!==U}function g(y,P,k,U){const q={},B=P.attributes;let Y=0;const N=k.getAttributes();for(const R in N)if(N[R].location>=0){let V=B[R];V===void 0&&(R==="instanceMatrix"&&y.instanceMatrix&&(V=y.instanceMatrix),R==="instanceColor"&&y.instanceColor&&(V=y.instanceColor));const H={};H.attribute=V,V&&V.data&&(H.data=V.data),q[R]=H,Y++}o.attributes=q,o.attributesNum=Y,o.index=U}function v(){const y=o.newAttributes;for(let P=0,k=y.length;P<k;P++)y[P]=0}function m(y){h(y,0)}function h(y,P){const k=o.newAttributes,U=o.enabledAttributes,q=o.attributeDivisors;k[y]=1,U[y]===0&&(s.enableVertexAttribArray(y),U[y]=1),q[y]!==P&&(s.vertexAttribDivisor(y,P),q[y]=P)}function x(){const y=o.newAttributes,P=o.enabledAttributes;for(let k=0,U=P.length;k<U;k++)P[k]!==y[k]&&(s.disableVertexAttribArray(k),P[k]=0)}function M(y,P,k,U,q,B,Y){Y===!0?s.vertexAttribIPointer(y,P,k,q,B):s.vertexAttribPointer(y,P,k,U,q,B)}function _(y,P,k,U){v();const q=U.attributes,B=k.getAttributes(),Y=P.defaultAttributeValues;for(const N in B){const R=B[N];if(R.location>=0){let G=q[N];if(G===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(G=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(G=y.instanceColor)),G!==void 0){const V=G.normalized,H=G.itemSize,L=t.get(G);if(L===void 0)continue;const K=L.buffer,W=L.type,Z=L.bytesPerElement,ot=W===s.INT||W===s.UNSIGNED_INT||G.gpuType===za;if(G.isInterleavedBufferAttribute){const $=G.data,dt=$.stride,bt=G.offset;if($.isInstancedInterleavedBuffer){for(let wt=0;wt<R.locationSize;wt++)h(R.location+wt,$.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let wt=0;wt<R.locationSize;wt++)m(R.location+wt);s.bindBuffer(s.ARRAY_BUFFER,K);for(let wt=0;wt<R.locationSize;wt++)M(R.location+wt,H/R.locationSize,W,V,dt*Z,(bt+H/R.locationSize*wt)*Z,ot)}else{if(G.isInstancedBufferAttribute){for(let $=0;$<R.locationSize;$++)h(R.location+$,G.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let $=0;$<R.locationSize;$++)m(R.location+$);s.bindBuffer(s.ARRAY_BUFFER,K);for(let $=0;$<R.locationSize;$++)M(R.location+$,H/R.locationSize,W,V,H*Z,H/R.locationSize*$*Z,ot)}}else if(Y!==void 0){const V=Y[N];if(V!==void 0)switch(V.length){case 2:s.vertexAttrib2fv(R.location,V);break;case 3:s.vertexAttrib3fv(R.location,V);break;case 4:s.vertexAttrib4fv(R.location,V);break;default:s.vertexAttrib1fv(R.location,V)}}}}x()}function E(){T();for(const y in n){const P=n[y];for(const k in P){const U=P[k];for(const q in U)u(U[q].object),delete U[q];delete P[k]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const k in P){const U=P[k];for(const q in U)u(U[q].object),delete U[q];delete P[k]}delete n[y.id]}function A(y){for(const P in n){const k=n[P];if(k[y.id]===void 0)continue;const U=k[y.id];for(const q in U)u(U[q].object),delete U[q];delete k[y.id]}}function T(){S(),r=!0,o!==i&&(o=i,l(o.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Y0(s,t,e){let n;function i(l){n=l}function o(l,u){s.drawArrays(n,l,u),e.update(u,n,1)}function r(l,u,d){d!==0&&(s.drawArraysInstanced(n,l,u,d),e.update(u,n,d))}function a(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];e.update(f,n,1)}function c(l,u,d,p){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],u[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,p,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v]*p[v];e.update(g,n,1)}}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function $0(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){return!(A!==Cn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const T=A===Zs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Zn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ln&&!T)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),h=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:E,maxSamples:w}}function Z0(s){const t=this;let e=null,n=0,i=!1,o=!1;const r=new gi,a=new oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const f=d.length!==0||p||n!==0||i;return i=p,n=d.length,f},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,p){e=u(d,p,0)},this.setState=function(d,p,f){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,h=s.get(d);if(!i||g===null||g.length===0||o&&!m)o?u(null):l();else{const x=o?0:n,M=x*4;let _=h.clippingState||null;c.value=_,_=u(g,p,M,f);for(let E=0;E!==M;++E)_[E]=e[E];h.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,p,f,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const h=f+v*4,x=p.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<h)&&(m=new Float32Array(h));for(let M=0,_=f;M!==v;++M,_+=4)r.copy(d[M]).applyMatrix4(x,a),r.normal.toArray(m,_),m[_+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function J0(s){let t=new WeakMap;function e(r,a){return a===ea?r.mapping=ss:a===na&&(r.mapping=os),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===ea||a===na)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new rd(c.height);return l.fromEquirectangularTexture(s,r),t.set(r,l),r.addEventListener("dispose",i),e(l.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const ts=4,Xl=[.125,.215,.35,.446,.526,.582],xi=20,Ur=new tl,ql=new z;let kr=null,Br=0,zr=0,Or=!1;const vi=(1+Math.sqrt(5))/2,Zi=1/vi,Yl=[new I(-vi,Zi,0),new I(vi,Zi,0),new I(-Zi,0,vi),new I(Zi,0,vi),new I(0,vi,-Zi),new I(0,vi,Zi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],K0=new I;class $l{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,o={}){const{size:r=256,position:a=K0}=o;kr=this._renderer.getRenderTarget(),Br=this._renderer.getActiveCubeFace(),zr=this._renderer.getActiveMipmapLevel(),Or=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(kr,Br,zr),this._renderer.xr.enabled=Or,t.scissorTest=!1,Ao(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ss||t.mapping===os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kr=this._renderer.getRenderTarget(),Br=this._renderer.getActiveCubeFace(),zr=this._renderer.getActiveMipmapLevel(),Or=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:Zs,format:Cn,colorSpace:rs,depthBuffer:!1},i=Zl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zl(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=j0(o)),this._blurMaterial=Q0(o,t,e)}return i}_compileMaterial(t){const e=new ft(this._lodPlanes[0],t);this._renderer.compile(e,Ur)}_sceneToCubeUV(t,e,n,i,o){const c=new an(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,f=d.toneMapping;d.getClearColor(ql),d.toneMapping=ri,d.autoClear=!1;const g=new Rn({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),v=new ft(new It,g);let m=!1;const h=t.background;h?h.isColor&&(g.color.copy(h),t.background=null,m=!0):(g.color.copy(ql),m=!0);for(let x=0;x<6;x++){const M=x%3;M===0?(c.up.set(0,l[x],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+u[x],o.y,o.z)):M===1?(c.up.set(0,0,l[x]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+u[x],o.z)):(c.up.set(0,l[x],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+u[x]));const _=this._cubeSize;Ao(i,M*_,x>2?_:0,_,_),d.setRenderTarget(i),m&&d.render(v,c),d.render(t,c)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=f,d.autoClear=p,t.background=h}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ss||t.mapping===os;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jl());const o=i?this._cubemapMaterial:this._equirectMaterial,r=new ft(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Ao(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Ur)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Yl[(i-o-1)%Yl.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,i,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",o),this._halfBlur(r,t,n,n,i,"longitudinal",o)}_halfBlur(t,e,n,i,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new ft(this._lodPlanes[i],l),p=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*xi-1),v=o/g,m=isFinite(o)?1+Math.floor(u*v):xi;m>xi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xi}`);const h=[];let x=0;for(let A=0;A<xi;++A){const T=A/v,S=Math.exp(-T*T/2);h.push(S),A===0?x+=S:A<m&&(x+=2*S)}for(let A=0;A<h.length;A++)h[A]=h[A]/x;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=h,p.latitudinal.value=r==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:M}=this;p.dTheta.value=g,p.mipInt.value=M-n;const _=this._sizeLods[i],E=3*_*(i>M-ts?i-M+ts:0),w=4*(this._cubeSize-_);Ao(e,E,w,3*_,2*_),c.setRenderTarget(e),c.render(d,Ur)}}function j0(s){const t=[],e=[],n=[];let i=s;const o=s-ts+1+Xl.length;for(let r=0;r<o;r++){const a=Math.pow(2,i);e.push(a);let c=1/a;r>s-ts?c=Xl[r-s+ts-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,d=1+l,p=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,v=3,m=2,h=1,x=new Float32Array(v*g*f),M=new Float32Array(m*g*f),_=new Float32Array(h*g*f);for(let w=0;w<f;w++){const A=w%3*2/3-1,T=w>2?0:-1,S=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];x.set(S,v*g*w),M.set(p,m*g*w);const y=[w,w,w,w,w,w];_.set(y,h*g*w)}const E=new Ce;E.setAttribute("position",new ue(x,v)),E.setAttribute("uv",new ue(M,m)),E.setAttribute("faceIndex",new ue(_,h)),t.push(E),i>ts&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Zl(s,t,e){const n=new bi(s,t,e);return n.texture.mapping=Ko,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ao(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Q0(s,t,e){const n=new Float32Array(xi),i=new I(0,1,0);return new Qe({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:el(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Jl(){return new Qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:el(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Kl(){return new Qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:el(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function el(){return`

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
	`}function tm(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ea||c===na,u=c===ss||c===os;if(l||u){let d=t.get(a);const p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new $l(s)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return l&&f&&f.height>0||u&&f&&i(f)?(e===null&&(e=new $l(s)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function em(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&zo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function nm(s,t,e,n){const i={},o=new WeakMap;function r(d){const p=d.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",r),delete i[p.id];const f=o.get(p);f&&(t.remove(f),o.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(d,p){return i[p.id]===!0||(p.addEventListener("dispose",r),i[p.id]=!0,e.memory.geometries++),p}function c(d){const p=d.attributes;for(const f in p)t.update(p[f],s.ARRAY_BUFFER)}function l(d){const p=[],f=d.index,g=d.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let M=0,_=x.length;M<_;M+=3){const E=x[M+0],w=x[M+1],A=x[M+2];p.push(E,w,w,A,A,E)}}else if(g!==void 0){const x=g.array;v=g.version;for(let M=0,_=x.length/3-1;M<_;M+=3){const E=M+0,w=M+1,A=M+2;p.push(E,w,w,A,A,E)}}else return;const m=new(sh(p)?hh:ch)(p,1);m.version=v;const h=o.get(d);h&&t.remove(h),o.set(d,m)}function u(d){const p=o.get(d);if(p){const f=d.index;f!==null&&p.version<f.version&&l(d)}else l(d);return o.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function im(s,t,e){let n;function i(p){n=p}let o,r;function a(p){o=p.type,r=p.bytesPerElement}function c(p,f){s.drawElements(n,f,o,p*r),e.update(f,n,1)}function l(p,f,g){g!==0&&(s.drawElementsInstanced(n,f,o,p*r,g),e.update(f,n,g))}function u(p,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,p,0,g);let m=0;for(let h=0;h<g;h++)m+=f[h];e.update(m,n,1)}function d(p,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<p.length;h++)l(p[h]/r,f[h],v[h]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,o,p,0,v,0,g);let h=0;for(let x=0;x<g;x++)h+=f[x]*v[x];e.update(h,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function sm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=a*(o/3);break;case s.LINES:e.lines+=a*(o/2);break;case s.LINE_STRIP:e.lines+=a*(o-1);break;case s.LINE_LOOP:e.lines+=a*o;break;case s.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function om(s,t,e){const n=new WeakMap,i=new be;function o(r,a,c){const l=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let p=n.get(a);if(p===void 0||p.count!==d){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;f===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let _=a.attributes.position.count*M,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const w=new Float32Array(_*E*4*d),A=new oh(w,_,E,d);A.type=Ln,A.needsUpdate=!0;const T=M*4;for(let y=0;y<d;y++){const P=m[y],k=h[y],U=x[y],q=_*E*4*y;for(let B=0;B<P.count;B++){const Y=B*T;f===!0&&(i.fromBufferAttribute(P,B),w[q+Y+0]=i.x,w[q+Y+1]=i.y,w[q+Y+2]=i.z,w[q+Y+3]=0),g===!0&&(i.fromBufferAttribute(k,B),w[q+Y+4]=i.x,w[q+Y+5]=i.y,w[q+Y+6]=i.z,w[q+Y+7]=0),v===!0&&(i.fromBufferAttribute(U,B),w[q+Y+8]=i.x,w[q+Y+9]=i.y,w[q+Y+10]=i.z,w[q+Y+11]=U.itemSize===4?i.w:1)}}p={count:d,texture:A,size:new Ct(_,E)},n.set(a,p),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:o}}function rm(s,t,e,n){let i=new WeakMap;function o(c){const l=n.render.frame,u=c.geometry,d=t.get(c,u);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;i.get(p)!==l&&(p.update(),i.set(p,l))}return d}function r(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}const Eh=new Ze,jl=new gh(1,1),Ah=new oh,Ch=new Vu,Rh=new fh,Ql=[],tc=[],ec=new Float32Array(16),nc=new Float32Array(9),ic=new Float32Array(4);function fs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let o=Ql[i];if(o===void 0&&(o=new Float32Array(i),Ql[i]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,s[r].toArray(o,a)}return o}function He(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ve(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function er(s,t){let e=tc[t];e===void 0&&(e=new Int32Array(t),tc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function am(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;s.uniform2fv(this.addr,t),Ve(e,t)}}function cm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;s.uniform3fv(this.addr,t),Ve(e,t)}}function hm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;s.uniform4fv(this.addr,t),Ve(e,t)}}function um(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;ic.set(n),s.uniformMatrix2fv(this.addr,!1,ic),Ve(e,n)}}function dm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;nc.set(n),s.uniformMatrix3fv(this.addr,!1,nc),Ve(e,n)}}function fm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;ec.set(n),s.uniformMatrix4fv(this.addr,!1,ec),Ve(e,n)}}function pm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function mm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;s.uniform2iv(this.addr,t),Ve(e,t)}}function gm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;s.uniform3iv(this.addr,t),Ve(e,t)}}function vm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;s.uniform4iv(this.addr,t),Ve(e,t)}}function Mm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function xm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;s.uniform2uiv(this.addr,t),Ve(e,t)}}function ym(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;s.uniform3uiv(this.addr,t),Ve(e,t)}}function _m(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;s.uniform4uiv(this.addr,t),Ve(e,t)}}function Sm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(jl.compareFunction=ih,o=jl):o=Eh,e.setTexture2D(t||o,i)}function wm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ch,i)}function bm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Rh,i)}function Tm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ah,i)}function Em(s){switch(s){case 5126:return am;case 35664:return lm;case 35665:return cm;case 35666:return hm;case 35674:return um;case 35675:return dm;case 35676:return fm;case 5124:case 35670:return pm;case 35667:case 35671:return mm;case 35668:case 35672:return gm;case 35669:case 35673:return vm;case 5125:return Mm;case 36294:return xm;case 36295:return ym;case 36296:return _m;case 35678:case 36198:case 36298:case 36306:case 35682:return Sm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return Tm}}function Am(s,t){s.uniform1fv(this.addr,t)}function Cm(s,t){const e=fs(t,this.size,2);s.uniform2fv(this.addr,e)}function Rm(s,t){const e=fs(t,this.size,3);s.uniform3fv(this.addr,e)}function Pm(s,t){const e=fs(t,this.size,4);s.uniform4fv(this.addr,e)}function Dm(s,t){const e=fs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Im(s,t){const e=fs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Lm(s,t){const e=fs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Fm(s,t){s.uniform1iv(this.addr,t)}function Nm(s,t){s.uniform2iv(this.addr,t)}function Um(s,t){s.uniform3iv(this.addr,t)}function km(s,t){s.uniform4iv(this.addr,t)}function Bm(s,t){s.uniform1uiv(this.addr,t)}function zm(s,t){s.uniform2uiv(this.addr,t)}function Om(s,t){s.uniform3uiv(this.addr,t)}function Gm(s,t){s.uniform4uiv(this.addr,t)}function Hm(s,t,e){const n=this.cache,i=t.length,o=er(e,i);He(n,o)||(s.uniform1iv(this.addr,o),Ve(n,o));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||Eh,o[r])}function Vm(s,t,e){const n=this.cache,i=t.length,o=er(e,i);He(n,o)||(s.uniform1iv(this.addr,o),Ve(n,o));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Ch,o[r])}function Wm(s,t,e){const n=this.cache,i=t.length,o=er(e,i);He(n,o)||(s.uniform1iv(this.addr,o),Ve(n,o));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Rh,o[r])}function Xm(s,t,e){const n=this.cache,i=t.length,o=er(e,i);He(n,o)||(s.uniform1iv(this.addr,o),Ve(n,o));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Ah,o[r])}function qm(s){switch(s){case 5126:return Am;case 35664:return Cm;case 35665:return Rm;case 35666:return Pm;case 35674:return Dm;case 35675:return Im;case 35676:return Lm;case 5124:case 35670:return Fm;case 35667:case 35671:return Nm;case 35668:case 35672:return Um;case 35669:case 35673:return km;case 5125:return Bm;case 36294:return zm;case 36295:return Om;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Hm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Wm;case 36289:case 36303:case 36311:case 36292:return Xm}}class Ym{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Em(e.type)}}class $m{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qm(e.type)}}class Zm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let o=0,r=i.length;o!==r;++o){const a=i[o];a.setValue(t,e[a.id],n)}}}const Gr=/(\w+)(\])?(\[|\.)?/g;function sc(s,t){s.seq.push(t),s.map[t.id]=t}function Jm(s,t,e){const n=s.name,i=n.length;for(Gr.lastIndex=0;;){const o=Gr.exec(n),r=Gr.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===i){sc(e,l===void 0?new Ym(a,s,t):new $m(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new Zm(a),sc(e,d)),e=d}}}class Oo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=t.getActiveUniform(e,i),r=t.getUniformLocation(e,o.name);Jm(o,r,this)}}setValue(t,e,n,i){const o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,o=t.length;i!==o;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function oc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Km=37297;let jm=0;function Qm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=i;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const rc=new oe;function tg(s){me._getMatrix(rc,me.workingColorSpace,s);const t=`mat3( ${rc.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(s)){case Vo:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ac(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const o=/ERROR: 0:(\d+)/.exec(i);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+i+`

`+Qm(s.getShaderSource(t),r)}else return i}function eg(s,t){const e=tg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ng(s,t){let e;switch(t){case eu:e="Linear";break;case nu:e="Reinhard";break;case iu:e="Cineon";break;case Xc:e="ACESFilmic";break;case ou:e="AgX";break;case ru:e="Neutral";break;case su:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Co=new I;function ig(){me.getLuminanceCoefficients(Co);const s=Co.x.toFixed(4),t=Co.y.toFixed(4),e=Co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function og(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function rg(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(t,i),r=o.name;let a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:s.getAttribLocation(t,r),locationSize:a}}return e}function Is(s){return s!==""}function lc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ua(s){return s.replace(ag,cg)}const lg=new Map;function cg(s,t){let e=re[t];if(e===void 0){const n=lg.get(t);if(n!==void 0)e=re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ua(e)}const hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hc(s){return s.replace(hg,ug)}function ug(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function uc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function dg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Hc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Vc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function fg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ss:case os:t="ENVMAP_TYPE_CUBE";break;case Ko:t="ENVMAP_TYPE_CUBE_UV";break}return t}function pg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case os:t="ENVMAP_MODE_REFRACTION";break}return t}function mg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Wc:t="ENVMAP_BLENDING_MULTIPLY";break;case Qh:t="ENVMAP_BLENDING_MIX";break;case tu:t="ENVMAP_BLENDING_ADD";break}return t}function gg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function vg(s,t,e,n){const i=s.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=dg(e),l=fg(e),u=pg(e),d=mg(e),p=gg(e),f=sg(e),g=og(o),v=i.createProgram();let m,h,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Is).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Is).join(`
`),h.length>0&&(h+=`
`)):(m=[uc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),h=[uc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?re.tonemapping_pars_fragment:"",e.toneMapping!==ri?ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,eg("linearToOutputTexel",e.outputColorSpace),ig(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Is).join(`
`)),r=Ua(r),r=lc(r,e),r=cc(r,e),a=Ua(a),a=lc(a,e),a=cc(a,e),r=hc(r),a=hc(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",e.glslVersion===ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const M=x+m+r,_=x+h+a,E=oc(i,i.VERTEX_SHADER,M),w=oc(i,i.FRAGMENT_SHADER,_);i.attachShader(v,E),i.attachShader(v,w),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(P){if(s.debug.checkShaderErrors){const k=i.getProgramInfoLog(v).trim(),U=i.getShaderInfoLog(E).trim(),q=i.getShaderInfoLog(w).trim();let B=!0,Y=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,E,w);else{const N=ac(i,E,"vertex"),R=ac(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+N+`
`+R)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(U===""||q==="")&&(Y=!1);Y&&(P.diagnostics={runnable:B,programLog:k,vertexShader:{log:U,prefix:m},fragmentShader:{log:q,prefix:h}})}i.deleteShader(E),i.deleteShader(w),T=new Oo(i,v),S=rg(i,v)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(v,Km)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=w,this}let Mg=0;class xg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new yg(t),e.set(t,n)),n}}class yg{constructor(t){this.id=Mg++,this.code=t,this.usedTimes=0}}function _g(s,t,e,n,i,o,r){const a=new ah,c=new xg,l=new Set,u=[],d=i.logarithmicDepthBuffer,p=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,y,P,k,U){const q=k.fog,B=U.geometry,Y=S.isMeshStandardMaterial?k.environment:null,N=(S.isMeshStandardMaterial?e:t).get(S.envMap||Y),R=N&&N.mapping===Ko?N.image.height:null,G=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const V=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,H=V!==void 0?V.length:0;let L=0;B.morphAttributes.position!==void 0&&(L=1),B.morphAttributes.normal!==void 0&&(L=2),B.morphAttributes.color!==void 0&&(L=3);let K,W,Z,ot;if(G){const Zt=Dn[G];K=Zt.vertexShader,W=Zt.fragmentShader}else K=S.vertexShader,W=S.fragmentShader,c.update(S),Z=c.getVertexShaderID(S),ot=c.getFragmentShaderID(S);const $=s.getRenderTarget(),dt=s.state.buffers.depth.getReversed(),bt=U.isInstancedMesh===!0,wt=U.isBatchedMesh===!0,Lt=!!S.map,mt=!!S.matcap,At=!!N,F=!!S.aoMap,Vt=!!S.lightMap,ut=!!S.bumpMap,pt=!!S.normalMap,nt=!!S.displacementMap,gt=!!S.emissiveMap,it=!!S.metalnessMap,C=!!S.roughnessMap,b=S.anisotropy>0,X=S.clearcoat>0,st=S.dispersion>0,ct=S.iridescence>0,tt=S.sheen>0,St=S.transmission>0,yt=b&&!!S.anisotropyMap,Ft=X&&!!S.clearcoatMap,Jt=X&&!!S.clearcoatNormalMap,xt=X&&!!S.clearcoatRoughnessMap,Nt=ct&&!!S.iridescenceMap,Bt=ct&&!!S.iridescenceThicknessMap,Yt=tt&&!!S.sheenColorMap,ht=tt&&!!S.sheenRoughnessMap,Dt=!!S.specularMap,Rt=!!S.specularColorMap,Gt=!!S.specularIntensityMap,O=St&&!!S.transmissionMap,vt=St&&!!S.thicknessMap,J=!!S.gradientMap,j=!!S.alphaMap,Mt=S.alphaTest>0,_t=!!S.alphaHash,Ut=!!S.extensions;let Wt=ri;S.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Wt=s.toneMapping);const ee={shaderID:G,shaderType:S.type,shaderName:S.name,vertexShader:K,fragmentShader:W,defines:S.defines,customVertexShaderID:Z,customFragmentShaderID:ot,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:wt,batchingColor:wt&&U._colorsTexture!==null,instancing:bt,instancingColor:bt&&U.instanceColor!==null,instancingMorph:bt&&U.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:$===null?s.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:rs,alphaToCoverage:!!S.alphaToCoverage,map:Lt,matcap:mt,envMap:At,envMapMode:At&&N.mapping,envMapCubeUVHeight:R,aoMap:F,lightMap:Vt,bumpMap:ut,normalMap:pt,displacementMap:p&&nt,emissiveMap:gt,normalMapObjectSpace:pt&&S.normalMapType===hu,normalMapTangentSpace:pt&&S.normalMapType===nh,metalnessMap:it,roughnessMap:C,anisotropy:b,anisotropyMap:yt,clearcoat:X,clearcoatMap:Ft,clearcoatNormalMap:Jt,clearcoatRoughnessMap:xt,dispersion:st,iridescence:ct,iridescenceMap:Nt,iridescenceThicknessMap:Bt,sheen:tt,sheenColorMap:Yt,sheenRoughnessMap:ht,specularMap:Dt,specularColorMap:Rt,specularIntensityMap:Gt,transmission:St,transmissionMap:O,thicknessMap:vt,gradientMap:J,opaque:S.transparent===!1&&S.blending===es&&S.alphaToCoverage===!1,alphaMap:j,alphaTest:Mt,alphaHash:_t,combine:S.combine,mapUv:Lt&&v(S.map.channel),aoMapUv:F&&v(S.aoMap.channel),lightMapUv:Vt&&v(S.lightMap.channel),bumpMapUv:ut&&v(S.bumpMap.channel),normalMapUv:pt&&v(S.normalMap.channel),displacementMapUv:nt&&v(S.displacementMap.channel),emissiveMapUv:gt&&v(S.emissiveMap.channel),metalnessMapUv:it&&v(S.metalnessMap.channel),roughnessMapUv:C&&v(S.roughnessMap.channel),anisotropyMapUv:yt&&v(S.anisotropyMap.channel),clearcoatMapUv:Ft&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:ht&&v(S.sheenRoughnessMap.channel),specularMapUv:Dt&&v(S.specularMap.channel),specularColorMapUv:Rt&&v(S.specularColorMap.channel),specularIntensityMapUv:Gt&&v(S.specularIntensityMap.channel),transmissionMapUv:O&&v(S.transmissionMap.channel),thicknessMapUv:vt&&v(S.thicknessMap.channel),alphaMapUv:j&&v(S.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(pt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(Lt||j),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:dt,skinning:U.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:L,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Wt,decodeVideoTexture:Lt&&S.map.isVideoTexture===!0&&me.getTransfer(S.map.colorSpace)===we,decodeVideoTextureEmissive:gt&&S.emissiveMap.isVideoTexture===!0&&me.getTransfer(S.emissiveMap.colorSpace)===we,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Oe,flipSided:S.side===on,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ut&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&S.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function h(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)y.push(P),y.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(x(y,S),M(y,S),y.push(s.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function x(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const y=g[S.type];let P;if(y){const k=Dn[y];P=nd.clone(k.uniforms)}else P=S.uniforms;return P}function E(S,y){let P;for(let k=0,U=u.length;k<U;k++){const q=u[k];if(q.cacheKey===y){P=q,++P.usedTimes;break}}return P===void 0&&(P=new vg(s,y,S,o),u.push(P)),P}function w(S){if(--S.usedTimes===0){const y=u.indexOf(S);u[y]=u[u.length-1],u.pop(),S.destroy()}}function A(S){c.remove(S)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:_,acquireProgram:E,releaseProgram:w,releaseShaderCache:A,programs:u,dispose:T}}function Sg(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,c){s.get(r)[a]=c}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function wg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function dc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function fc(){const s=[];let t=0;const e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function r(d,p,f,g,v,m){let h=s[t];return h===void 0?(h={id:d.id,object:d,geometry:p,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},s[t]=h):(h.id=d.id,h.object=d,h.geometry=p,h.material=f,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=v,h.group=m),t++,h}function a(d,p,f,g,v,m){const h=r(d,p,f,g,v,m);f.transmission>0?n.push(h):f.transparent===!0?i.push(h):e.push(h)}function c(d,p,f,g,v,m){const h=r(d,p,f,g,v,m);f.transmission>0?n.unshift(h):f.transparent===!0?i.unshift(h):e.unshift(h)}function l(d,p){e.length>1&&e.sort(d||wg),n.length>1&&n.sort(p||dc),i.length>1&&i.sort(p||dc)}function u(){for(let d=t,p=s.length;d<p;d++){const f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:a,unshift:c,finish:u,sort:l}}function bg(){let s=new WeakMap;function t(n,i){const o=s.get(n);let r;return o===void 0?(r=new fc,s.set(n,[r])):i>=o.length?(r=new fc,o.push(r)):r=o[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function Tg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new z};break;case"SpotLight":e={position:new I,direction:new I,color:new z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new z,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new z,groundColor:new z};break;case"RectAreaLight":e={color:new z,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function Eg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Ag=0;function Cg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Rg(s){const t=new Tg,e=Eg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const i=new I,o=new le,r=new le;function a(l){let u=0,d=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,h=0,x=0,M=0,_=0,E=0,w=0,A=0;l.sort(Cg);for(let S=0,y=l.length;S<y;S++){const P=l[S],k=P.color,U=P.intensity,q=P.distance,B=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=k.r*U,d+=k.g*U,p+=k.b*U;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(P.sh.coefficients[Y],U);A++}else if(P.isDirectionalLight){const Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const N=P.shadow,R=e.get(P);R.shadowIntensity=N.intensity,R.shadowBias=N.bias,R.shadowNormalBias=N.normalBias,R.shadowRadius=N.radius,R.shadowMapSize=N.mapSize,n.directionalShadow[f]=R,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=P.shadow.matrix,x++}n.directional[f]=Y,f++}else if(P.isSpotLight){const Y=t.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(k).multiplyScalar(U),Y.distance=q,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[v]=Y;const N=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,N.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[v]=N.matrix,P.castShadow){const R=e.get(P);R.shadowIntensity=N.intensity,R.shadowBias=N.bias,R.shadowNormalBias=N.normalBias,R.shadowRadius=N.radius,R.shadowMapSize=N.mapSize,n.spotShadow[v]=R,n.spotShadowMap[v]=B,_++}v++}else if(P.isRectAreaLight){const Y=t.get(P);Y.color.copy(k).multiplyScalar(U),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=Y,m++}else if(P.isPointLight){const Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){const N=P.shadow,R=e.get(P);R.shadowIntensity=N.intensity,R.shadowBias=N.bias,R.shadowNormalBias=N.normalBias,R.shadowRadius=N.radius,R.shadowMapSize=N.mapSize,R.shadowCameraNear=N.camera.near,R.shadowCameraFar=N.camera.far,n.pointShadow[g]=R,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=P.shadow.matrix,M++}n.point[g]=Y,g++}else if(P.isHemisphereLight){const Y=t.get(P);Y.skyColor.copy(P.color).multiplyScalar(U),Y.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[h]=Y,h++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=p;const T=n.hash;(T.directionalLength!==f||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==m||T.hemiLength!==h||T.numDirectionalShadows!==x||T.numPointShadows!==M||T.numSpotShadows!==_||T.numSpotMaps!==E||T.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,T.directionalLength=f,T.pointLength=g,T.spotLength=v,T.rectAreaLength=m,T.hemiLength=h,T.numDirectionalShadows=x,T.numPointShadows=M,T.numSpotShadows=_,T.numSpotMaps=E,T.numLightProbes=A,n.version=Ag++)}function c(l,u){let d=0,p=0,f=0,g=0,v=0;const m=u.matrixWorldInverse;for(let h=0,x=l.length;h<x;h++){const M=l[h];if(M.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(M.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),r.identity(),o.copy(M.matrixWorld),o.premultiply(m),r.extractRotation(o),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const _=n.point[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function pc(s){const t=new Rg(s),e=[],n=[];function i(u){l.camera=u,e.length=0,n.length=0}function o(u){e.push(u)}function r(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Pg(s){let t=new WeakMap;function e(i,o=0){const r=t.get(i);let a;return r===void 0?(a=new pc(s),t.set(i,[a])):o>=r.length?(a=new pc(s),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Dg=`void main() {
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
}`;function Lg(s,t,e){let n=new Za;const i=new Ct,o=new Ct,r=new be,a=new Zd({depthPacking:cu}),c=new Jd,l={},u=e.maxTextureSize,d={[$n]:on,[on]:$n,[Oe]:Oe},p=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:Dg,fragmentShader:Ig}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ce;g.setAttribute("position",new ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ft(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hc;let h=this.type;this.render=function(w,A,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const S=s.getRenderTarget(),y=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),k=s.state;k.setBlending(oi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const U=h!==Vn&&this.type===Vn,q=h===Vn&&this.type!==Vn;for(let B=0,Y=w.length;B<Y;B++){const N=w[B],R=N.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;i.copy(R.mapSize);const G=R.getFrameExtents();if(i.multiply(G),o.copy(R.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(o.x=Math.floor(u/G.x),i.x=o.x*G.x,R.mapSize.x=o.x),i.y>u&&(o.y=Math.floor(u/G.y),i.y=o.y*G.y,R.mapSize.y=o.y)),R.map===null||U===!0||q===!0){const H=this.type!==Vn?{minFilter:dn,magFilter:dn}:{};R.map!==null&&R.map.dispose(),R.map=new bi(i.x,i.y,H),R.map.texture.name=N.name+".shadowMap",R.camera.updateProjectionMatrix()}s.setRenderTarget(R.map),s.clear();const V=R.getViewportCount();for(let H=0;H<V;H++){const L=R.getViewport(H);r.set(o.x*L.x,o.y*L.y,o.x*L.z,o.y*L.w),k.viewport(r),R.updateMatrices(N,H),n=R.getFrustum(),_(A,T,R.camera,N,this.type)}R.isPointLightShadow!==!0&&this.type===Vn&&x(R,T),R.needsUpdate=!1}h=this.type,m.needsUpdate=!1,s.setRenderTarget(S,y,P)};function x(w,A){const T=t.update(v);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new bi(i.x,i.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(A,null,T,p,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(A,null,T,f,v,null)}function M(w,A,T,S){let y=null;const P=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)y=P;else if(y=T.isPointLight===!0?c:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const k=y.uuid,U=A.uuid;let q=l[k];q===void 0&&(q={},l[k]=q);let B=q[U];B===void 0&&(B=y.clone(),q[U]=B,A.addEventListener("dispose",E)),y=B}if(y.visible=A.visible,y.wireframe=A.wireframe,S===Vn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:d[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,T.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const k=s.properties.get(y);k.light=T}return y}function _(w,A,T,S,y){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Vn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);const U=t.update(w),q=w.material;if(Array.isArray(q)){const B=U.groups;for(let Y=0,N=B.length;Y<N;Y++){const R=B[Y],G=q[R.materialIndex];if(G&&G.visible){const V=M(w,G,S,y);w.onBeforeShadow(s,w,A,T,U,V,R),s.renderBufferDirect(T,null,U,V,w,R),w.onAfterShadow(s,w,A,T,U,V,R)}}}else if(q.visible){const B=M(w,q,S,y);w.onBeforeShadow(s,w,A,T,U,B,null),s.renderBufferDirect(T,null,U,B,w,null),w.onAfterShadow(s,w,A,T,U,B,null)}}const k=w.children;for(let U=0,q=k.length;U<q;U++)_(k[U],A,T,S,y)}function E(w){w.target.removeEventListener("dispose",E);for(const T in l){const S=l[T],y=w.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const Fg={[$r]:Zr,[Jr]:Qr,[Kr]:ta,[is]:jr,[Zr]:$r,[Qr]:Jr,[ta]:Kr,[jr]:is};function Ng(s,t){function e(){let O=!1;const vt=new be;let J=null;const j=new be(0,0,0,0);return{setMask:function(Mt){J!==Mt&&!O&&(s.colorMask(Mt,Mt,Mt,Mt),J=Mt)},setLocked:function(Mt){O=Mt},setClear:function(Mt,_t,Ut,Wt,ee){ee===!0&&(Mt*=Wt,_t*=Wt,Ut*=Wt),vt.set(Mt,_t,Ut,Wt),j.equals(vt)===!1&&(s.clearColor(Mt,_t,Ut,Wt),j.copy(vt))},reset:function(){O=!1,J=null,j.set(-1,0,0,0)}}}function n(){let O=!1,vt=!1,J=null,j=null,Mt=null;return{setReversed:function(_t){if(vt!==_t){const Ut=t.get("EXT_clip_control");_t?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),vt=_t;const Wt=Mt;Mt=null,this.setClear(Wt)}},getReversed:function(){return vt},setTest:function(_t){_t?$(s.DEPTH_TEST):dt(s.DEPTH_TEST)},setMask:function(_t){J!==_t&&!O&&(s.depthMask(_t),J=_t)},setFunc:function(_t){if(vt&&(_t=Fg[_t]),j!==_t){switch(_t){case $r:s.depthFunc(s.NEVER);break;case Zr:s.depthFunc(s.ALWAYS);break;case Jr:s.depthFunc(s.LESS);break;case is:s.depthFunc(s.LEQUAL);break;case Kr:s.depthFunc(s.EQUAL);break;case jr:s.depthFunc(s.GEQUAL);break;case Qr:s.depthFunc(s.GREATER);break;case ta:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}j=_t}},setLocked:function(_t){O=_t},setClear:function(_t){Mt!==_t&&(vt&&(_t=1-_t),s.clearDepth(_t),Mt=_t)},reset:function(){O=!1,J=null,j=null,Mt=null,vt=!1}}}function i(){let O=!1,vt=null,J=null,j=null,Mt=null,_t=null,Ut=null,Wt=null,ee=null;return{setTest:function(Zt){O||(Zt?$(s.STENCIL_TEST):dt(s.STENCIL_TEST))},setMask:function(Zt){vt!==Zt&&!O&&(s.stencilMask(Zt),vt=Zt)},setFunc:function(Zt,ce,ne){(J!==Zt||j!==ce||Mt!==ne)&&(s.stencilFunc(Zt,ce,ne),J=Zt,j=ce,Mt=ne)},setOp:function(Zt,ce,ne){(_t!==Zt||Ut!==ce||Wt!==ne)&&(s.stencilOp(Zt,ce,ne),_t=Zt,Ut=ce,Wt=ne)},setLocked:function(Zt){O=Zt},setClear:function(Zt){ee!==Zt&&(s.clearStencil(Zt),ee=Zt)},reset:function(){O=!1,vt=null,J=null,j=null,Mt=null,_t=null,Ut=null,Wt=null,ee=null}}}const o=new e,r=new n,a=new i,c=new WeakMap,l=new WeakMap;let u={},d={},p=new WeakMap,f=[],g=null,v=!1,m=null,h=null,x=null,M=null,_=null,E=null,w=null,A=new z(0,0,0),T=0,S=!1,y=null,P=null,k=null,U=null,q=null;const B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,N=0;const R=s.getParameter(s.VERSION);R.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(R)[1]),Y=N>=1):R.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),Y=N>=2);let G=null,V={};const H=s.getParameter(s.SCISSOR_BOX),L=s.getParameter(s.VIEWPORT),K=new be().fromArray(H),W=new be().fromArray(L);function Z(O,vt,J,j){const Mt=new Uint8Array(4),_t=s.createTexture();s.bindTexture(O,_t),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ut=0;Ut<J;Ut++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(vt,0,s.RGBA,1,1,j,0,s.RGBA,s.UNSIGNED_BYTE,Mt):s.texImage2D(vt+Ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Mt);return _t}const ot={};ot[s.TEXTURE_2D]=Z(s.TEXTURE_2D,s.TEXTURE_2D,1),ot[s.TEXTURE_CUBE_MAP]=Z(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[s.TEXTURE_2D_ARRAY]=Z(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ot[s.TEXTURE_3D]=Z(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),$(s.DEPTH_TEST),r.setFunc(is),ut(!1),pt(sl),$(s.CULL_FACE),F(oi);function $(O){u[O]!==!0&&(s.enable(O),u[O]=!0)}function dt(O){u[O]!==!1&&(s.disable(O),u[O]=!1)}function bt(O,vt){return d[O]!==vt?(s.bindFramebuffer(O,vt),d[O]=vt,O===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=vt),O===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=vt),!0):!1}function wt(O,vt){let J=f,j=!1;if(O){J=p.get(vt),J===void 0&&(J=[],p.set(vt,J));const Mt=O.textures;if(J.length!==Mt.length||J[0]!==s.COLOR_ATTACHMENT0){for(let _t=0,Ut=Mt.length;_t<Ut;_t++)J[_t]=s.COLOR_ATTACHMENT0+_t;J.length=Mt.length,j=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,j=!0);j&&s.drawBuffers(J)}function Lt(O){return g!==O?(s.useProgram(O),g=O,!0):!1}const mt={[Mi]:s.FUNC_ADD,[Uh]:s.FUNC_SUBTRACT,[kh]:s.FUNC_REVERSE_SUBTRACT};mt[Bh]=s.MIN,mt[zh]=s.MAX;const At={[Oh]:s.ZERO,[Gh]:s.ONE,[Hh]:s.SRC_COLOR,[qr]:s.SRC_ALPHA,[$h]:s.SRC_ALPHA_SATURATE,[qh]:s.DST_COLOR,[Wh]:s.DST_ALPHA,[Vh]:s.ONE_MINUS_SRC_COLOR,[Yr]:s.ONE_MINUS_SRC_ALPHA,[Yh]:s.ONE_MINUS_DST_COLOR,[Xh]:s.ONE_MINUS_DST_ALPHA,[Zh]:s.CONSTANT_COLOR,[Jh]:s.ONE_MINUS_CONSTANT_COLOR,[Kh]:s.CONSTANT_ALPHA,[jh]:s.ONE_MINUS_CONSTANT_ALPHA};function F(O,vt,J,j,Mt,_t,Ut,Wt,ee,Zt){if(O===oi){v===!0&&(dt(s.BLEND),v=!1);return}if(v===!1&&($(s.BLEND),v=!0),O!==Nh){if(O!==m||Zt!==S){if((h!==Mi||_!==Mi)&&(s.blendEquation(s.FUNC_ADD),h=Mi,_=Mi),Zt)switch(O){case es:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qn:s.blendFunc(s.ONE,s.ONE);break;case ol:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case rl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case es:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case ol:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case rl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}x=null,M=null,E=null,w=null,A.set(0,0,0),T=0,m=O,S=Zt}return}Mt=Mt||vt,_t=_t||J,Ut=Ut||j,(vt!==h||Mt!==_)&&(s.blendEquationSeparate(mt[vt],mt[Mt]),h=vt,_=Mt),(J!==x||j!==M||_t!==E||Ut!==w)&&(s.blendFuncSeparate(At[J],At[j],At[_t],At[Ut]),x=J,M=j,E=_t,w=Ut),(Wt.equals(A)===!1||ee!==T)&&(s.blendColor(Wt.r,Wt.g,Wt.b,ee),A.copy(Wt),T=ee),m=O,S=!1}function Vt(O,vt){O.side===Oe?dt(s.CULL_FACE):$(s.CULL_FACE);let J=O.side===on;vt&&(J=!J),ut(J),O.blending===es&&O.transparent===!1?F(oi):F(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),o.setMask(O.colorWrite);const j=O.stencilWrite;a.setTest(j),j&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),gt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?$(s.SAMPLE_ALPHA_TO_COVERAGE):dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ut(O){y!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),y=O)}function pt(O){O!==Lh?($(s.CULL_FACE),O!==P&&(O===sl?s.cullFace(s.BACK):O===Fh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):dt(s.CULL_FACE),P=O}function nt(O){O!==k&&(Y&&s.lineWidth(O),k=O)}function gt(O,vt,J){O?($(s.POLYGON_OFFSET_FILL),(U!==vt||q!==J)&&(s.polygonOffset(vt,J),U=vt,q=J)):dt(s.POLYGON_OFFSET_FILL)}function it(O){O?$(s.SCISSOR_TEST):dt(s.SCISSOR_TEST)}function C(O){O===void 0&&(O=s.TEXTURE0+B-1),G!==O&&(s.activeTexture(O),G=O)}function b(O,vt,J){J===void 0&&(G===null?J=s.TEXTURE0+B-1:J=G);let j=V[J];j===void 0&&(j={type:void 0,texture:void 0},V[J]=j),(j.type!==O||j.texture!==vt)&&(G!==J&&(s.activeTexture(J),G=J),s.bindTexture(O,vt||ot[O]),j.type=O,j.texture=vt)}function X(){const O=V[G];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function st(){try{s.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ct(){try{s.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{s.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function St(){try{s.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function yt(){try{s.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ft(){try{s.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Jt(){try{s.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xt(){try{s.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Nt(){try{s.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Bt(){try{s.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Yt(O){K.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),K.copy(O))}function ht(O){W.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),W.copy(O))}function Dt(O,vt){let J=l.get(vt);J===void 0&&(J=new WeakMap,l.set(vt,J));let j=J.get(O);j===void 0&&(j=s.getUniformBlockIndex(vt,O.name),J.set(O,j))}function Rt(O,vt){const j=l.get(vt).get(O);c.get(vt)!==j&&(s.uniformBlockBinding(vt,j,O.__bindingPointIndex),c.set(vt,j))}function Gt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},G=null,V={},d={},p=new WeakMap,f=[],g=null,v=!1,m=null,h=null,x=null,M=null,_=null,E=null,w=null,A=new z(0,0,0),T=0,S=!1,y=null,P=null,k=null,U=null,q=null,K.set(0,0,s.canvas.width,s.canvas.height),W.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:$,disable:dt,bindFramebuffer:bt,drawBuffers:wt,useProgram:Lt,setBlending:F,setMaterial:Vt,setFlipSided:ut,setCullFace:pt,setLineWidth:nt,setPolygonOffset:gt,setScissorTest:it,activeTexture:C,bindTexture:b,unbindTexture:X,compressedTexImage2D:st,compressedTexImage3D:ct,texImage2D:Nt,texImage3D:Bt,updateUBOMapping:Dt,uniformBlockBinding:Rt,texStorage2D:Jt,texStorage3D:xt,texSubImage2D:tt,texSubImage3D:St,compressedTexSubImage2D:yt,compressedTexSubImage3D:Ft,scissor:Yt,viewport:ht,reset:Gt}}function Ug(s,t,e,n,i,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ct,u=new WeakMap;let d;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return f?new OffscreenCanvas(C,b):Ws("canvas")}function v(C,b,X){let st=1;const ct=it(C);if((ct.width>X||ct.height>X)&&(st=X/Math.max(ct.width,ct.height)),st<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const tt=Math.floor(st*ct.width),St=Math.floor(st*ct.height);d===void 0&&(d=g(tt,St));const yt=b?g(tt,St):d;return yt.width=tt,yt.height=St,yt.getContext("2d").drawImage(C,0,0,tt,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+tt+"x"+St+")."),yt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),C;return C}function m(C){return C.generateMipmaps}function h(C){s.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(C,b,X,st,ct=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let tt=b;if(b===s.RED&&(X===s.FLOAT&&(tt=s.R32F),X===s.HALF_FLOAT&&(tt=s.R16F),X===s.UNSIGNED_BYTE&&(tt=s.R8)),b===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(tt=s.R8UI),X===s.UNSIGNED_SHORT&&(tt=s.R16UI),X===s.UNSIGNED_INT&&(tt=s.R32UI),X===s.BYTE&&(tt=s.R8I),X===s.SHORT&&(tt=s.R16I),X===s.INT&&(tt=s.R32I)),b===s.RG&&(X===s.FLOAT&&(tt=s.RG32F),X===s.HALF_FLOAT&&(tt=s.RG16F),X===s.UNSIGNED_BYTE&&(tt=s.RG8)),b===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(tt=s.RG8UI),X===s.UNSIGNED_SHORT&&(tt=s.RG16UI),X===s.UNSIGNED_INT&&(tt=s.RG32UI),X===s.BYTE&&(tt=s.RG8I),X===s.SHORT&&(tt=s.RG16I),X===s.INT&&(tt=s.RG32I)),b===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(tt=s.RGB8UI),X===s.UNSIGNED_SHORT&&(tt=s.RGB16UI),X===s.UNSIGNED_INT&&(tt=s.RGB32UI),X===s.BYTE&&(tt=s.RGB8I),X===s.SHORT&&(tt=s.RGB16I),X===s.INT&&(tt=s.RGB32I)),b===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(tt=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(tt=s.RGBA16UI),X===s.UNSIGNED_INT&&(tt=s.RGBA32UI),X===s.BYTE&&(tt=s.RGBA8I),X===s.SHORT&&(tt=s.RGBA16I),X===s.INT&&(tt=s.RGBA32I)),b===s.RGB&&X===s.UNSIGNED_INT_5_9_9_9_REV&&(tt=s.RGB9_E5),b===s.RGBA){const St=ct?Vo:me.getTransfer(st);X===s.FLOAT&&(tt=s.RGBA32F),X===s.HALF_FLOAT&&(tt=s.RGBA16F),X===s.UNSIGNED_BYTE&&(tt=St===we?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(tt=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(tt=s.RGB5_A1)}return(tt===s.R16F||tt===s.R32F||tt===s.RG16F||tt===s.RG32F||tt===s.RGBA16F||tt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(C,b){let X;return C?b===null||b===wi||b===Gs?X=s.DEPTH24_STENCIL8:b===Ln?X=s.DEPTH32F_STENCIL8:b===Os&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===wi||b===Gs?X=s.DEPTH_COMPONENT24:b===Ln?X=s.DEPTH_COMPONENT32F:b===Os&&(X=s.DEPTH_COMPONENT16),X}function E(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==dn&&C.minFilter!==An?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function w(C){const b=C.target;b.removeEventListener("dispose",w),T(b),b.isVideoTexture&&u.delete(b)}function A(C){const b=C.target;b.removeEventListener("dispose",A),y(b)}function T(C){const b=n.get(C);if(b.__webglInit===void 0)return;const X=C.source,st=p.get(X);if(st){const ct=st[b.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&S(C),Object.keys(st).length===0&&p.delete(X)}n.remove(C)}function S(C){const b=n.get(C);s.deleteTexture(b.__webglTexture);const X=C.source,st=p.get(X);delete st[b.__cacheKey],r.memory.textures--}function y(C){const b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(b.__webglFramebuffer[st]))for(let ct=0;ct<b.__webglFramebuffer[st].length;ct++)s.deleteFramebuffer(b.__webglFramebuffer[st][ct]);else s.deleteFramebuffer(b.__webglFramebuffer[st]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[st])}else{if(Array.isArray(b.__webglFramebuffer))for(let st=0;st<b.__webglFramebuffer.length;st++)s.deleteFramebuffer(b.__webglFramebuffer[st]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let st=0;st<b.__webglColorRenderbuffer.length;st++)b.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[st]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const X=C.textures;for(let st=0,ct=X.length;st<ct;st++){const tt=n.get(X[st]);tt.__webglTexture&&(s.deleteTexture(tt.__webglTexture),r.memory.textures--),n.remove(X[st])}n.remove(C)}let P=0;function k(){P=0}function U(){const C=P;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),P+=1,C}function q(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function B(C,b){const X=n.get(C);if(C.isVideoTexture&&nt(C),C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){const st=C.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(X,C,b);return}}e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+b)}function Y(C,b){const X=n.get(C);if(C.version>0&&X.__version!==C.version){W(X,C,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+b)}function N(C,b){const X=n.get(C);if(C.version>0&&X.__version!==C.version){W(X,C,b);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+b)}function R(C,b){const X=n.get(C);if(C.version>0&&X.__version!==C.version){Z(X,C,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+b)}const G={[yi]:s.REPEAT,[_i]:s.CLAMP_TO_EDGE,[ia]:s.MIRRORED_REPEAT},V={[dn]:s.NEAREST,[au]:s.NEAREST_MIPMAP_NEAREST,[js]:s.NEAREST_MIPMAP_LINEAR,[An]:s.LINEAR,[ar]:s.LINEAR_MIPMAP_NEAREST,[si]:s.LINEAR_MIPMAP_LINEAR},H={[uu]:s.NEVER,[vu]:s.ALWAYS,[du]:s.LESS,[ih]:s.LEQUAL,[fu]:s.EQUAL,[gu]:s.GEQUAL,[pu]:s.GREATER,[mu]:s.NOTEQUAL};function L(C,b){if(b.type===Ln&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===An||b.magFilter===ar||b.magFilter===js||b.magFilter===si||b.minFilter===An||b.minFilter===ar||b.minFilter===js||b.minFilter===si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,G[b.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,G[b.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,G[b.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,V[b.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,V[b.minFilter]),b.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,H[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===dn||b.minFilter!==js&&b.minFilter!==si||b.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function K(C,b){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",w));const st=b.source;let ct=p.get(st);ct===void 0&&(ct={},p.set(st,ct));const tt=q(b);if(tt!==C.__cacheKey){ct[tt]===void 0&&(ct[tt]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,X=!0),ct[tt].usedTimes++;const St=ct[C.__cacheKey];St!==void 0&&(ct[C.__cacheKey].usedTimes--,St.usedTimes===0&&S(b)),C.__cacheKey=tt,C.__webglTexture=ct[tt].texture}return X}function W(C,b,X){let st=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(st=s.TEXTURE_3D);const ct=K(C,b),tt=b.source;e.bindTexture(st,C.__webglTexture,s.TEXTURE0+X);const St=n.get(tt);if(tt.version!==St.__version||ct===!0){e.activeTexture(s.TEXTURE0+X);const yt=me.getPrimaries(me.workingColorSpace),Ft=b.colorSpace===In?null:me.getPrimaries(b.colorSpace),Jt=b.colorSpace===In||yt===Ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let xt=v(b.image,!1,i.maxTextureSize);xt=gt(b,xt);const Nt=o.convert(b.format,b.colorSpace),Bt=o.convert(b.type);let Yt=M(b.internalFormat,Nt,Bt,b.colorSpace,b.isVideoTexture);L(st,b);let ht;const Dt=b.mipmaps,Rt=b.isVideoTexture!==!0,Gt=St.__version===void 0||ct===!0,O=tt.dataReady,vt=E(b,xt);if(b.isDepthTexture)Yt=_(b.format===Vs,b.type),Gt&&(Rt?e.texStorage2D(s.TEXTURE_2D,1,Yt,xt.width,xt.height):e.texImage2D(s.TEXTURE_2D,0,Yt,xt.width,xt.height,0,Nt,Bt,null));else if(b.isDataTexture)if(Dt.length>0){Rt&&Gt&&e.texStorage2D(s.TEXTURE_2D,vt,Yt,Dt[0].width,Dt[0].height);for(let J=0,j=Dt.length;J<j;J++)ht=Dt[J],Rt?O&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,ht.width,ht.height,Nt,Bt,ht.data):e.texImage2D(s.TEXTURE_2D,J,Yt,ht.width,ht.height,0,Nt,Bt,ht.data);b.generateMipmaps=!1}else Rt?(Gt&&e.texStorage2D(s.TEXTURE_2D,vt,Yt,xt.width,xt.height),O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,xt.width,xt.height,Nt,Bt,xt.data)):e.texImage2D(s.TEXTURE_2D,0,Yt,xt.width,xt.height,0,Nt,Bt,xt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Rt&&Gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,vt,Yt,Dt[0].width,Dt[0].height,xt.depth);for(let J=0,j=Dt.length;J<j;J++)if(ht=Dt[J],b.format!==Cn)if(Nt!==null)if(Rt){if(O)if(b.layerUpdates.size>0){const Mt=Wl(ht.width,ht.height,b.format,b.type);for(const _t of b.layerUpdates){const Ut=ht.data.subarray(_t*Mt/ht.data.BYTES_PER_ELEMENT,(_t+1)*Mt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,_t,ht.width,ht.height,1,Nt,Ut)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,ht.width,ht.height,xt.depth,Nt,ht.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,Yt,ht.width,ht.height,xt.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?O&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,ht.width,ht.height,xt.depth,Nt,Bt,ht.data):e.texImage3D(s.TEXTURE_2D_ARRAY,J,Yt,ht.width,ht.height,xt.depth,0,Nt,Bt,ht.data)}else{Rt&&Gt&&e.texStorage2D(s.TEXTURE_2D,vt,Yt,Dt[0].width,Dt[0].height);for(let J=0,j=Dt.length;J<j;J++)ht=Dt[J],b.format!==Cn?Nt!==null?Rt?O&&e.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,ht.width,ht.height,Nt,ht.data):e.compressedTexImage2D(s.TEXTURE_2D,J,Yt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?O&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,ht.width,ht.height,Nt,Bt,ht.data):e.texImage2D(s.TEXTURE_2D,J,Yt,ht.width,ht.height,0,Nt,Bt,ht.data)}else if(b.isDataArrayTexture)if(Rt){if(Gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,vt,Yt,xt.width,xt.height,xt.depth),O)if(b.layerUpdates.size>0){const J=Wl(xt.width,xt.height,b.format,b.type);for(const j of b.layerUpdates){const Mt=xt.data.subarray(j*J/xt.data.BYTES_PER_ELEMENT,(j+1)*J/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,j,xt.width,xt.height,1,Nt,Bt,Mt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Nt,Bt,xt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Yt,xt.width,xt.height,xt.depth,0,Nt,Bt,xt.data);else if(b.isData3DTexture)Rt?(Gt&&e.texStorage3D(s.TEXTURE_3D,vt,Yt,xt.width,xt.height,xt.depth),O&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Nt,Bt,xt.data)):e.texImage3D(s.TEXTURE_3D,0,Yt,xt.width,xt.height,xt.depth,0,Nt,Bt,xt.data);else if(b.isFramebufferTexture){if(Gt)if(Rt)e.texStorage2D(s.TEXTURE_2D,vt,Yt,xt.width,xt.height);else{let J=xt.width,j=xt.height;for(let Mt=0;Mt<vt;Mt++)e.texImage2D(s.TEXTURE_2D,Mt,Yt,J,j,0,Nt,Bt,null),J>>=1,j>>=1}}else if(Dt.length>0){if(Rt&&Gt){const J=it(Dt[0]);e.texStorage2D(s.TEXTURE_2D,vt,Yt,J.width,J.height)}for(let J=0,j=Dt.length;J<j;J++)ht=Dt[J],Rt?O&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,Nt,Bt,ht):e.texImage2D(s.TEXTURE_2D,J,Yt,Nt,Bt,ht);b.generateMipmaps=!1}else if(Rt){if(Gt){const J=it(xt);e.texStorage2D(s.TEXTURE_2D,vt,Yt,J.width,J.height)}O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Nt,Bt,xt)}else e.texImage2D(s.TEXTURE_2D,0,Yt,Nt,Bt,xt);m(b)&&h(st),St.__version=tt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Z(C,b,X){if(b.image.length!==6)return;const st=K(C,b),ct=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+X);const tt=n.get(ct);if(ct.version!==tt.__version||st===!0){e.activeTexture(s.TEXTURE0+X);const St=me.getPrimaries(me.workingColorSpace),yt=b.colorSpace===In?null:me.getPrimaries(b.colorSpace),Ft=b.colorSpace===In||St===yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);const Jt=b.isCompressedTexture||b.image[0].isCompressedTexture,xt=b.image[0]&&b.image[0].isDataTexture,Nt=[];for(let j=0;j<6;j++)!Jt&&!xt?Nt[j]=v(b.image[j],!0,i.maxCubemapSize):Nt[j]=xt?b.image[j].image:b.image[j],Nt[j]=gt(b,Nt[j]);const Bt=Nt[0],Yt=o.convert(b.format,b.colorSpace),ht=o.convert(b.type),Dt=M(b.internalFormat,Yt,ht,b.colorSpace),Rt=b.isVideoTexture!==!0,Gt=tt.__version===void 0||st===!0,O=ct.dataReady;let vt=E(b,Bt);L(s.TEXTURE_CUBE_MAP,b);let J;if(Jt){Rt&&Gt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,vt,Dt,Bt.width,Bt.height);for(let j=0;j<6;j++){J=Nt[j].mipmaps;for(let Mt=0;Mt<J.length;Mt++){const _t=J[Mt];b.format!==Cn?Yt!==null?Rt?O&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt,0,0,_t.width,_t.height,Yt,_t.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt,Dt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt,0,0,_t.width,_t.height,Yt,ht,_t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt,Dt,_t.width,_t.height,0,Yt,ht,_t.data)}}}else{if(J=b.mipmaps,Rt&&Gt){J.length>0&&vt++;const j=it(Nt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,vt,Dt,j.width,j.height)}for(let j=0;j<6;j++)if(xt){Rt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Nt[j].width,Nt[j].height,Yt,ht,Nt[j].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Dt,Nt[j].width,Nt[j].height,0,Yt,ht,Nt[j].data);for(let Mt=0;Mt<J.length;Mt++){const Ut=J[Mt].image[j].image;Rt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt+1,0,0,Ut.width,Ut.height,Yt,ht,Ut.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt+1,Dt,Ut.width,Ut.height,0,Yt,ht,Ut.data)}}else{Rt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Yt,ht,Nt[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Dt,Yt,ht,Nt[j]);for(let Mt=0;Mt<J.length;Mt++){const _t=J[Mt];Rt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt+1,0,0,Yt,ht,_t.image[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt+1,Dt,Yt,ht,_t.image[j])}}}m(b)&&h(s.TEXTURE_CUBE_MAP),tt.__version=ct.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ot(C,b,X,st,ct,tt){const St=o.convert(X.format,X.colorSpace),yt=o.convert(X.type),Ft=M(X.internalFormat,St,yt,X.colorSpace),Jt=n.get(b),xt=n.get(X);if(xt.__renderTarget=b,!Jt.__hasExternalTextures){const Nt=Math.max(1,b.width>>tt),Bt=Math.max(1,b.height>>tt);ct===s.TEXTURE_3D||ct===s.TEXTURE_2D_ARRAY?e.texImage3D(ct,tt,Ft,Nt,Bt,b.depth,0,St,yt,null):e.texImage2D(ct,tt,Ft,Nt,Bt,0,St,yt,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),pt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,ct,xt.__webglTexture,0,ut(b)):(ct===s.TEXTURE_2D||ct>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,ct,xt.__webglTexture,tt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function $(C,b,X){if(s.bindRenderbuffer(s.RENDERBUFFER,C),b.depthBuffer){const st=b.depthTexture,ct=st&&st.isDepthTexture?st.type:null,tt=_(b.stencilBuffer,ct),St=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=ut(b);pt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,yt,tt,b.width,b.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,yt,tt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,tt,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,St,s.RENDERBUFFER,C)}else{const st=b.textures;for(let ct=0;ct<st.length;ct++){const tt=st[ct],St=o.convert(tt.format,tt.colorSpace),yt=o.convert(tt.type),Ft=M(tt.internalFormat,St,yt,tt.colorSpace),Jt=ut(b);X&&pt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Jt,Ft,b.width,b.height):pt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Jt,Ft,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Ft,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function dt(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const st=n.get(b.depthTexture);st.__renderTarget=b,(!st.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),B(b.depthTexture,0);const ct=st.__webglTexture,tt=ut(b);if(b.depthTexture.format===Hs)pt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ct,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ct,0);else if(b.depthTexture.format===Vs)pt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ct,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function bt(C){const b=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const st=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),st){const ct=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,st.removeEventListener("dispose",ct)};st.addEventListener("dispose",ct),b.__depthDisposeCallback=ct}b.__boundDepthTexture=st}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");dt(b.__webglFramebuffer,C)}else if(X){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]===void 0)b.__webglDepthbuffer[st]=s.createRenderbuffer(),$(b.__webglDepthbuffer[st],C,!1);else{const ct=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),$(b.__webglDepthbuffer,C,!1);else{const st=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function wt(C,b,X){const st=n.get(C);b!==void 0&&ot(st.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&bt(C)}function Lt(C){const b=C.texture,X=n.get(C),st=n.get(b);C.addEventListener("dispose",A);const ct=C.textures,tt=C.isWebGLCubeRenderTarget===!0,St=ct.length>1;if(St||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=b.version,r.memory.textures++),tt){X.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer[yt]=[];for(let Ft=0;Ft<b.mipmaps.length;Ft++)X.__webglFramebuffer[yt][Ft]=s.createFramebuffer()}else X.__webglFramebuffer[yt]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer=[];for(let yt=0;yt<b.mipmaps.length;yt++)X.__webglFramebuffer[yt]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(St)for(let yt=0,Ft=ct.length;yt<Ft;yt++){const Jt=n.get(ct[yt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=s.createTexture(),r.memory.textures++)}if(C.samples>0&&pt(C)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let yt=0;yt<ct.length;yt++){const Ft=ct[yt];X.__webglColorRenderbuffer[yt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[yt]);const Jt=o.convert(Ft.format,Ft.colorSpace),xt=o.convert(Ft.type),Nt=M(Ft.internalFormat,Jt,xt,Ft.colorSpace,C.isXRRenderTarget===!0),Bt=ut(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Bt,Nt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,X.__webglColorRenderbuffer[yt])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),$(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(tt){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),L(s.TEXTURE_CUBE_MAP,b);for(let yt=0;yt<6;yt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ft=0;Ft<b.mipmaps.length;Ft++)ot(X.__webglFramebuffer[yt][Ft],C,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ft);else ot(X.__webglFramebuffer[yt],C,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(b)&&h(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let yt=0,Ft=ct.length;yt<Ft;yt++){const Jt=ct[yt],xt=n.get(Jt);e.bindTexture(s.TEXTURE_2D,xt.__webglTexture),L(s.TEXTURE_2D,Jt),ot(X.__webglFramebuffer,C,Jt,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,0),m(Jt)&&h(s.TEXTURE_2D)}e.unbindTexture()}else{let yt=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(yt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(yt,st.__webglTexture),L(yt,b),b.mipmaps&&b.mipmaps.length>0)for(let Ft=0;Ft<b.mipmaps.length;Ft++)ot(X.__webglFramebuffer[Ft],C,b,s.COLOR_ATTACHMENT0,yt,Ft);else ot(X.__webglFramebuffer,C,b,s.COLOR_ATTACHMENT0,yt,0);m(b)&&h(yt),e.unbindTexture()}C.depthBuffer&&bt(C)}function mt(C){const b=C.textures;for(let X=0,st=b.length;X<st;X++){const ct=b[X];if(m(ct)){const tt=x(C),St=n.get(ct).__webglTexture;e.bindTexture(tt,St),h(tt),e.unbindTexture()}}}const At=[],F=[];function Vt(C){if(C.samples>0){if(pt(C)===!1){const b=C.textures,X=C.width,st=C.height;let ct=s.COLOR_BUFFER_BIT;const tt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=n.get(C),yt=b.length>1;if(yt)for(let Ft=0;Ft<b.length;Ft++)e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ft,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ft,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Ft=0;Ft<b.length;Ft++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ct|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ct|=s.STENCIL_BUFFER_BIT)),yt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,St.__webglColorRenderbuffer[Ft]);const Jt=n.get(b[Ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Jt,0)}s.blitFramebuffer(0,0,X,st,0,0,X,st,ct,s.NEAREST),c===!0&&(At.length=0,F.length=0,At.push(s.COLOR_ATTACHMENT0+Ft),C.depthBuffer&&C.resolveDepthBuffer===!1&&(At.push(tt),F.push(tt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,F)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,At))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),yt)for(let Ft=0;Ft<b.length;Ft++){e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ft,s.RENDERBUFFER,St.__webglColorRenderbuffer[Ft]);const Jt=n.get(b[Ft]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ft,s.TEXTURE_2D,Jt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const b=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function ut(C){return Math.min(i.maxSamples,C.samples)}function pt(C){const b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function nt(C){const b=r.render.frame;u.get(C)!==b&&(u.set(C,b),C.update())}function gt(C,b){const X=C.colorSpace,st=C.format,ct=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==rs&&X!==In&&(me.getTransfer(X)===we?(st!==Cn||ct!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),b}function it(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=k,this.setTexture2D=B,this.setTexture2DArray=Y,this.setTexture3D=N,this.setTextureCube=R,this.rebindTextures=wt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=pt}function kg(s,t){function e(n,i=In){let o;const r=me.getTransfer(i);if(n===Zn)return s.UNSIGNED_BYTE;if(n===Oa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ga)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Zc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Yc)return s.BYTE;if(n===$c)return s.SHORT;if(n===Os)return s.UNSIGNED_SHORT;if(n===za)return s.INT;if(n===wi)return s.UNSIGNED_INT;if(n===Ln)return s.FLOAT;if(n===Zs)return s.HALF_FLOAT;if(n===Jc)return s.ALPHA;if(n===Kc)return s.RGB;if(n===Cn)return s.RGBA;if(n===jc)return s.LUMINANCE;if(n===Qc)return s.LUMINANCE_ALPHA;if(n===Hs)return s.DEPTH_COMPONENT;if(n===Vs)return s.DEPTH_STENCIL;if(n===Ha)return s.RED;if(n===Va)return s.RED_INTEGER;if(n===th)return s.RG;if(n===Wa)return s.RG_INTEGER;if(n===Xa)return s.RGBA_INTEGER;if(n===Fo||n===No||n===Uo||n===ko)if(r===we)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Fo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===No)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Uo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ko)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Fo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===No)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Uo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ko)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sa||n===oa||n===ra||n===aa)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===sa)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oa)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ra)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===aa)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===la||n===ca||n===ha)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===la||n===ca)return r===we?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===ha)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===va||n===Ma||n===xa||n===ya||n===_a||n===Sa||n===wa||n===ba)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===ua)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===da)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fa)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pa)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ma)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ga)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===va)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ma)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xa)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ya)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_a)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sa)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wa)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ba)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bo||n===Ta||n===Ea)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Bo)return r===we?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ta)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ea)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===eh||n===Aa||n===Ca||n===Ra)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Bo)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Aa)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ra)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Bg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zg=`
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

}`;class Og{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ze,o=t.properties.get(i);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Qe({vertexShader:Bg,fragmentShader:zg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ft(new Te(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Gg extends us{constructor(t,e){super();const n=this;let i=null,o=1,r=null,a="local-floor",c=1,l=null,u=null,d=null,p=null,f=null,g=null;const v=new Og,m=e.getContextAttributes();let h=null,x=null;const M=[],_=[],E=new Ct;let w=null;const A=new an;A.viewport=new be;const T=new an;T.viewport=new be;const S=[A,T],y=new lf;let P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Z=M[W];return Z===void 0&&(Z=new Ar,M[W]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(W){let Z=M[W];return Z===void 0&&(Z=new Ar,M[W]=Z),Z.getGripSpace()},this.getHand=function(W){let Z=M[W];return Z===void 0&&(Z=new Ar,M[W]=Z),Z.getHandSpace()};function U(W){const Z=_.indexOf(W.inputSource);if(Z===-1)return;const ot=M[Z];ot!==void 0&&(ot.update(W.inputSource,W.frame,l||r),ot.dispatchEvent({type:W.type,data:W.inputSource}))}function q(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",B);for(let W=0;W<M.length;W++){const Z=_[W];Z!==null&&(_[W]=null,M[W].disconnect(Z))}P=null,k=null,v.reset(),t.setRenderTarget(h),f=null,p=null,d=null,i=null,x=null,K.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(h=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",q),i.addEventListener("inputsourceschange",B),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,$=null,dt=null;m.depth&&(dt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=m.stencil?Vs:Hs,$=m.stencil?Gs:wi);const bt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:o};d=new XRWebGLBinding(i,e),p=d.createProjectionLayer(bt),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),x=new bi(p.textureWidth,p.textureHeight,{format:Cn,type:Zn,depthTexture:new gh(p.textureWidth,p.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const ot={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(i,e,ot),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new bi(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await i.requestReferenceSpace(a),K.setContext(i),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(W){for(let Z=0;Z<W.removed.length;Z++){const ot=W.removed[Z],$=_.indexOf(ot);$>=0&&(_[$]=null,M[$].disconnect(ot))}for(let Z=0;Z<W.added.length;Z++){const ot=W.added[Z];let $=_.indexOf(ot);if($===-1){for(let bt=0;bt<M.length;bt++)if(bt>=_.length){_.push(ot),$=bt;break}else if(_[bt]===null){_[bt]=ot,$=bt;break}if($===-1)break}const dt=M[$];dt&&dt.connect(ot)}}const Y=new I,N=new I;function R(W,Z,ot){Y.setFromMatrixPosition(Z.matrixWorld),N.setFromMatrixPosition(ot.matrixWorld);const $=Y.distanceTo(N),dt=Z.projectionMatrix.elements,bt=ot.projectionMatrix.elements,wt=dt[14]/(dt[10]-1),Lt=dt[14]/(dt[10]+1),mt=(dt[9]+1)/dt[5],At=(dt[9]-1)/dt[5],F=(dt[8]-1)/dt[0],Vt=(bt[8]+1)/bt[0],ut=wt*F,pt=wt*Vt,nt=$/(-F+Vt),gt=nt*-F;if(Z.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(gt),W.translateZ(nt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),dt[10]===-1)W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const it=wt+nt,C=Lt+nt,b=ut-gt,X=pt+($-gt),st=mt*Lt/C*it,ct=At*Lt/C*it;W.projectionMatrix.makePerspective(b,X,st,ct,it,C),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function G(W,Z){Z===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Z.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let Z=W.near,ot=W.far;v.texture!==null&&(v.depthNear>0&&(Z=v.depthNear),v.depthFar>0&&(ot=v.depthFar)),y.near=T.near=A.near=Z,y.far=T.far=A.far=ot,(P!==y.near||k!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,k=y.far),A.layers.mask=W.layers.mask|2,T.layers.mask=W.layers.mask|4,y.layers.mask=A.layers.mask|T.layers.mask;const $=W.parent,dt=y.cameras;G(y,$);for(let bt=0;bt<dt.length;bt++)G(dt[bt],$);dt.length===2?R(y,A,T):y.projectionMatrix.copy(A.projectionMatrix),V(W,y,$)};function V(W,Z,ot){ot===null?W.matrix.copy(Z.matrixWorld):(W.matrix.copy(ot.matrixWorld),W.matrix.invert(),W.matrix.multiply(Z.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=as*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(W){c=W,p!==null&&(p.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let H=null;function L(W,Z){if(u=Z.getViewerPose(l||r),g=Z,u!==null){const ot=u.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let $=!1;ot.length!==y.cameras.length&&(y.cameras.length=0,$=!0);for(let wt=0;wt<ot.length;wt++){const Lt=ot[wt];let mt=null;if(f!==null)mt=f.getViewport(Lt);else{const F=d.getViewSubImage(p,Lt);mt=F.viewport,wt===0&&(t.setRenderTargetTextures(x,F.colorTexture,F.depthStencilTexture),t.setRenderTarget(x))}let At=S[wt];At===void 0&&(At=new an,At.layers.enable(wt),At.viewport=new be,S[wt]=At),At.matrix.fromArray(Lt.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(Lt.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(mt.x,mt.y,mt.width,mt.height),wt===0&&(y.matrix.copy(At.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),$===!0&&y.cameras.push(At)}const dt=i.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&d){const wt=d.getDepthInformation(ot[0]);wt&&wt.isValid&&wt.texture&&v.init(t,wt,i.renderState)}}for(let ot=0;ot<M.length;ot++){const $=_[ot],dt=M[ot];$!==null&&dt!==void 0&&dt.update($,Z,l||r)}H&&H(W,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}const K=new Th;K.setAnimationLoop(L),this.setAnimationLoop=function(W){H=W},this.dispose=function(){}}}const fi=new ln,Hg=new le;function Vg(s,t){function e(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,uh(s)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function i(m,h,x,M,_){h.isMeshBasicMaterial||h.isMeshLambertMaterial?o(m,h):h.isMeshToonMaterial?(o(m,h),d(m,h)):h.isMeshPhongMaterial?(o(m,h),u(m,h)):h.isMeshStandardMaterial?(o(m,h),p(m,h),h.isMeshPhysicalMaterial&&f(m,h,_)):h.isMeshMatcapMaterial?(o(m,h),g(m,h)):h.isMeshDepthMaterial?o(m,h):h.isMeshDistanceMaterial?(o(m,h),v(m,h)):h.isMeshNormalMaterial?o(m,h):h.isLineBasicMaterial?(r(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?c(m,h,x,M):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function o(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,e(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===on&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,e(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===on&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,e(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,e(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const x=t.get(h),M=x.envMap,_=x.envMapRotation;M&&(m.envMap.value=M,fi.copy(_),fi.x*=-1,fi.y*=-1,fi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),m.envMapRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(fi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,m.aoMapTransform))}function r(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,x,M){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*x,m.scale.value=M*.5,h.map&&(m.map.value=h.map,e(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function p(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function f(m,h,x){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===on&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function v(m,h){const x=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Wg(s,t,e,n){let i={},o={},r=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){const _=M.program;n.uniformBlockBinding(x,_)}function l(x,M){let _=i[x.id];_===void 0&&(g(x),_=u(x),i[x.id]=_,x.addEventListener("dispose",m));const E=M.program;n.updateUBOMapping(x,E);const w=t.render.frame;o[x.id]!==w&&(p(x),o[x.id]=w)}function u(x){const M=d();x.__bindingPointIndex=M;const _=s.createBuffer(),E=x.__size,w=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,E,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,_),_}function d(){for(let x=0;x<a;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(x){const M=i[x.id],_=x.uniforms,E=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let w=0,A=_.length;w<A;w++){const T=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,y=T.length;S<y;S++){const P=T[S];if(f(P,w,S,E)===!0){const k=P.__offset,U=Array.isArray(P.value)?P.value:[P.value];let q=0;for(let B=0;B<U.length;B++){const Y=U[B],N=v(Y);typeof Y=="number"||typeof Y=="boolean"?(P.__data[0]=Y,s.bufferSubData(s.UNIFORM_BUFFER,k+q,P.__data)):Y.isMatrix3?(P.__data[0]=Y.elements[0],P.__data[1]=Y.elements[1],P.__data[2]=Y.elements[2],P.__data[3]=0,P.__data[4]=Y.elements[3],P.__data[5]=Y.elements[4],P.__data[6]=Y.elements[5],P.__data[7]=0,P.__data[8]=Y.elements[6],P.__data[9]=Y.elements[7],P.__data[10]=Y.elements[8],P.__data[11]=0):(Y.toArray(P.__data,q),q+=N.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(x,M,_,E){const w=x.value,A=M+"_"+_;if(E[A]===void 0)return typeof w=="number"||typeof w=="boolean"?E[A]=w:E[A]=w.clone(),!0;{const T=E[A];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return E[A]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function g(x){const M=x.uniforms;let _=0;const E=16;for(let A=0,T=M.length;A<T;A++){const S=Array.isArray(M[A])?M[A]:[M[A]];for(let y=0,P=S.length;y<P;y++){const k=S[y],U=Array.isArray(k.value)?k.value:[k.value];for(let q=0,B=U.length;q<B;q++){const Y=U[q],N=v(Y),R=_%E,G=R%N.boundary,V=R+G;_+=G,V!==0&&E-V<N.storage&&(_+=E-V),k.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=N.storage}}}const w=_%E;return w>0&&(_+=E-w),x.__size=_,x.__cache={},this}function v(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){const M=x.target;M.removeEventListener("dispose",m);const _=r.indexOf(M.__bindingPointIndex);r.splice(_,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete o[M.id]}function h(){for(const x in i)s.deleteBuffer(i[x]);r=[],i={},o={}}return{bind:c,update:l,dispose:h}}class Xg{constructor(t={}){const{canvas:e=Fu(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,h=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let E=!1;this._outputColorSpace=$e;let w=0,A=0,T=null,S=-1,y=null;const P=new be,k=new be;let U=null;const q=new z(0);let B=0,Y=e.width,N=e.height,R=1,G=null,V=null;const H=new be(0,0,Y,N),L=new be(0,0,Y,N);let K=!1;const W=new Za;let Z=!1,ot=!1;const $=new le,dt=new le,bt=new I,wt=new be,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let mt=!1;function At(){return T===null?R:1}let F=n;function Vt(D,Q){return e.getContext(D,Q)}try{const D={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ba}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),F===null){const Q="webgl2";if(F=Vt(Q,D),F===null)throw Vt(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let ut,pt,nt,gt,it,C,b,X,st,ct,tt,St,yt,Ft,Jt,xt,Nt,Bt,Yt,ht,Dt,Rt,Gt,O;function vt(){ut=new em(F),ut.init(),Rt=new kg(F,ut),pt=new $0(F,ut,t,Rt),nt=new Ng(F,ut),pt.reverseDepthBuffer&&p&&nt.buffers.depth.setReversed(!0),gt=new sm(F),it=new Sg,C=new Ug(F,ut,nt,it,pt,Rt,gt),b=new J0(_),X=new tm(_),st=new hf(F),Gt=new q0(F,st),ct=new nm(F,st,gt,Gt),tt=new rm(F,ct,st,gt),Yt=new om(F,pt,C),xt=new Z0(it),St=new _g(_,b,X,ut,pt,Gt,xt),yt=new Vg(_,it),Ft=new bg,Jt=new Pg(ut),Bt=new X0(_,b,X,nt,tt,f,c),Nt=new Lg(_,tt,pt),O=new Wg(F,gt,pt,nt),ht=new Y0(F,ut,gt),Dt=new im(F,ut,gt),gt.programs=St.programs,_.capabilities=pt,_.extensions=ut,_.properties=it,_.renderLists=Ft,_.shadowMap=Nt,_.state=nt,_.info=gt}vt();const J=new Gg(_,F);this.xr=J,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const D=ut.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=ut.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(D){D!==void 0&&(R=D,this.setSize(Y,N,!1))},this.getSize=function(D){return D.set(Y,N)},this.setSize=function(D,Q,rt=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=D,N=Q,e.width=Math.floor(D*R),e.height=Math.floor(Q*R),rt===!0&&(e.style.width=D+"px",e.style.height=Q+"px"),this.setViewport(0,0,D,Q)},this.getDrawingBufferSize=function(D){return D.set(Y*R,N*R).floor()},this.setDrawingBufferSize=function(D,Q,rt){Y=D,N=Q,R=rt,e.width=Math.floor(D*rt),e.height=Math.floor(Q*rt),this.setViewport(0,0,D,Q)},this.getCurrentViewport=function(D){return D.copy(P)},this.getViewport=function(D){return D.copy(H)},this.setViewport=function(D,Q,rt,lt){D.isVector4?H.set(D.x,D.y,D.z,D.w):H.set(D,Q,rt,lt),nt.viewport(P.copy(H).multiplyScalar(R).round())},this.getScissor=function(D){return D.copy(L)},this.setScissor=function(D,Q,rt,lt){D.isVector4?L.set(D.x,D.y,D.z,D.w):L.set(D,Q,rt,lt),nt.scissor(k.copy(L).multiplyScalar(R).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(D){nt.setScissorTest(K=D)},this.setOpaqueSort=function(D){G=D},this.setTransparentSort=function(D){V=D},this.getClearColor=function(D){return D.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(D=!0,Q=!0,rt=!0){let lt=0;if(D){let et=!1;if(T!==null){const Tt=T.texture.format;et=Tt===Xa||Tt===Wa||Tt===Va}if(et){const Tt=T.texture.type,Ot=Tt===Zn||Tt===wi||Tt===Os||Tt===Gs||Tt===Oa||Tt===Ga,Xt=Bt.getClearColor(),qt=Bt.getClearAlpha(),te=Xt.r,Qt=Xt.g,Kt=Xt.b;Ot?(g[0]=te,g[1]=Qt,g[2]=Kt,g[3]=qt,F.clearBufferuiv(F.COLOR,0,g)):(v[0]=te,v[1]=Qt,v[2]=Kt,v[3]=qt,F.clearBufferiv(F.COLOR,0,v))}else lt|=F.COLOR_BUFFER_BIT}Q&&(lt|=F.DEPTH_BUFFER_BIT),rt&&(lt|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Bt.dispose(),Ft.dispose(),Jt.dispose(),it.dispose(),b.dispose(),X.dispose(),tt.dispose(),Gt.dispose(),O.dispose(),St.dispose(),J.dispose(),J.removeEventListener("sessionstart",Pt),J.removeEventListener("sessionend",ie),fe.stop()};function j(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const D=gt.autoReset,Q=Nt.enabled,rt=Nt.autoUpdate,lt=Nt.needsUpdate,et=Nt.type;vt(),gt.autoReset=D,Nt.enabled=Q,Nt.autoUpdate=rt,Nt.needsUpdate=lt,Nt.type=et}function _t(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Ut(D){const Q=D.target;Q.removeEventListener("dispose",Ut),Wt(Q)}function Wt(D){ee(D),it.remove(D)}function ee(D){const Q=it.get(D).programs;Q!==void 0&&(Q.forEach(function(rt){St.releaseProgram(rt)}),D.isShaderMaterial&&St.releaseShaderCache(D))}this.renderBufferDirect=function(D,Q,rt,lt,et,Tt){Q===null&&(Q=Lt);const Ot=et.isMesh&&et.matrixWorld.determinant()<0,Xt=xn(D,Q,rt,lt,et);nt.setMaterial(lt,Ot);let qt=rt.index,te=1;if(lt.wireframe===!0){if(qt=ct.getWireframeAttribute(rt),qt===void 0)return;te=2}const Qt=rt.drawRange,Kt=rt.attributes.position;let pe=Qt.start*te,Me=(Qt.start+Qt.count)*te;Tt!==null&&(pe=Math.max(pe,Tt.start*te),Me=Math.min(Me,(Tt.start+Tt.count)*te)),qt!==null?(pe=Math.max(pe,0),Me=Math.min(Me,qt.count)):Kt!=null&&(pe=Math.max(pe,0),Me=Math.min(Me,Kt.count));const ke=Me-pe;if(ke<0||ke===1/0)return;Gt.setup(et,lt,Xt,rt,qt);let Ie,ve=ht;if(qt!==null&&(Ie=st.get(qt),ve=Dt,ve.setIndex(Ie)),et.isMesh)lt.wireframe===!0?(nt.setLineWidth(lt.wireframeLinewidth*At()),ve.setMode(F.LINES)):ve.setMode(F.TRIANGLES);else if(et.isLine){let jt=lt.linewidth;jt===void 0&&(jt=1),nt.setLineWidth(jt*At()),et.isLineSegments?ve.setMode(F.LINES):et.isLineLoop?ve.setMode(F.LINE_LOOP):ve.setMode(F.LINE_STRIP)}else et.isPoints?ve.setMode(F.POINTS):et.isSprite&&ve.setMode(F.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)zo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))ve.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{const jt=et._multiDrawStarts,Ye=et._multiDrawCounts,xe=et._multiDrawCount,_n=qt?st.get(qt).bytesPerElement:1,Pi=it.get(lt).currentProgram.getUniforms();for(let cn=0;cn<xe;cn++)Pi.setValue(F,"_gl_DrawID",cn),ve.render(jt[cn]/_n,Ye[cn])}else if(et.isInstancedMesh)ve.renderInstances(pe,ke,et.count);else if(rt.isInstancedBufferGeometry){const jt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Ye=Math.min(rt.instanceCount,jt);ve.renderInstances(pe,ke,Ye)}else ve.render(pe,ke)};function Zt(D,Q,rt){D.transparent===!0&&D.side===Oe&&D.forceSinglePass===!1?(D.side=on,D.needsUpdate=!0,Se(D,Q,rt),D.side=$n,D.needsUpdate=!0,Se(D,Q,rt),D.side=Oe):Se(D,Q,rt)}this.compile=function(D,Q,rt=null){rt===null&&(rt=D),h=Jt.get(rt),h.init(Q),M.push(h),rt.traverseVisible(function(et){et.isLight&&et.layers.test(Q.layers)&&(h.pushLight(et),et.castShadow&&h.pushShadow(et))}),D!==rt&&D.traverseVisible(function(et){et.isLight&&et.layers.test(Q.layers)&&(h.pushLight(et),et.castShadow&&h.pushShadow(et))}),h.setupLights();const lt=new Set;return D.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;const Tt=et.material;if(Tt)if(Array.isArray(Tt))for(let Ot=0;Ot<Tt.length;Ot++){const Xt=Tt[Ot];Zt(Xt,rt,et),lt.add(Xt)}else Zt(Tt,rt,et),lt.add(Tt)}),h=M.pop(),lt},this.compileAsync=function(D,Q,rt=null){const lt=this.compile(D,Q,rt);return new Promise(et=>{function Tt(){if(lt.forEach(function(Ot){it.get(Ot).currentProgram.isReady()&&lt.delete(Ot)}),lt.size===0){et(D);return}setTimeout(Tt,10)}ut.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let ce=null;function ne(D){ce&&ce(D)}function Pt(){fe.stop()}function ie(){fe.start()}const fe=new Th;fe.setAnimationLoop(ne),typeof self<"u"&&fe.setContext(self),this.setAnimationLoop=function(D){ce=D,J.setAnimationLoop(D),D===null?fe.stop():fe.start()},J.addEventListener("sessionstart",Pt),J.addEventListener("sessionend",ie),this.render=function(D,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(Q),Q=J.getCamera()),D.isScene===!0&&D.onBeforeRender(_,D,Q,T),h=Jt.get(D,M.length),h.init(Q),M.push(h),dt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),W.setFromProjectionMatrix(dt),ot=this.localClippingEnabled,Z=xt.init(this.clippingPlanes,ot),m=Ft.get(D,x.length),m.init(),x.push(m),J.enabled===!0&&J.isPresenting===!0){const Tt=_.xr.getDepthSensingMesh();Tt!==null&&ye(Tt,Q,-1/0,_.sortObjects)}ye(D,Q,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(G,V),mt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,mt&&Bt.addToRenderList(m,D),this.info.render.frame++,Z===!0&&xt.beginShadows();const rt=h.state.shadowsArray;Nt.render(rt,D,Q),Z===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=m.opaque,et=m.transmissive;if(h.setupLights(),Q.isArrayCamera){const Tt=Q.cameras;if(et.length>0)for(let Ot=0,Xt=Tt.length;Ot<Xt;Ot++){const qt=Tt[Ot];Ne(lt,et,D,qt)}mt&&Bt.render(D);for(let Ot=0,Xt=Tt.length;Ot<Xt;Ot++){const qt=Tt[Ot];Re(m,D,qt,qt.viewport)}}else et.length>0&&Ne(lt,et,D,Q),mt&&Bt.render(D),Re(m,D,Q);T!==null&&A===0&&(C.updateMultisampleRenderTarget(T),C.updateRenderTargetMipmap(T)),D.isScene===!0&&D.onAfterRender(_,D,Q),Gt.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(h=M[M.length-1],Z===!0&&xt.setGlobalState(_.clippingPlanes,h.state.camera)):h=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function ye(D,Q,rt,lt){if(D.visible===!1)return;if(D.layers.test(Q.layers)){if(D.isGroup)rt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(Q);else if(D.isLight)h.pushLight(D),D.castShadow&&h.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||W.intersectsSprite(D)){lt&&wt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(dt);const Ot=tt.update(D),Xt=D.material;Xt.visible&&m.push(D,Ot,Xt,rt,wt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||W.intersectsObject(D))){const Ot=tt.update(D),Xt=D.material;if(lt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),wt.copy(D.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),wt.copy(Ot.boundingSphere.center)),wt.applyMatrix4(D.matrixWorld).applyMatrix4(dt)),Array.isArray(Xt)){const qt=Ot.groups;for(let te=0,Qt=qt.length;te<Qt;te++){const Kt=qt[te],pe=Xt[Kt.materialIndex];pe&&pe.visible&&m.push(D,Ot,pe,rt,wt.z,Kt)}}else Xt.visible&&m.push(D,Ot,Xt,rt,wt.z,null)}}const Tt=D.children;for(let Ot=0,Xt=Tt.length;Ot<Xt;Ot++)ye(Tt[Ot],Q,rt,lt)}function Re(D,Q,rt,lt){const et=D.opaque,Tt=D.transmissive,Ot=D.transparent;h.setupLightsView(rt),Z===!0&&xt.setGlobalState(_.clippingPlanes,rt),lt&&nt.viewport(P.copy(lt)),et.length>0&&De(et,Q,rt),Tt.length>0&&De(Tt,Q,rt),Ot.length>0&&De(Ot,Q,rt),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function Ne(D,Q,rt,lt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[lt.id]===void 0&&(h.state.transmissionRenderTarget[lt.id]=new bi(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?Zs:Zn,minFilter:si,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));const Tt=h.state.transmissionRenderTarget[lt.id],Ot=lt.viewport||P;Tt.setSize(Ot.z*_.transmissionResolutionScale,Ot.w*_.transmissionResolutionScale);const Xt=_.getRenderTarget();_.setRenderTarget(Tt),_.getClearColor(q),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),mt&&Bt.render(rt);const qt=_.toneMapping;_.toneMapping=ri;const te=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),h.setupLightsView(lt),Z===!0&&xt.setGlobalState(_.clippingPlanes,lt),De(D,rt,lt),C.updateMultisampleRenderTarget(Tt),C.updateRenderTargetMipmap(Tt),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Kt=0,pe=Q.length;Kt<pe;Kt++){const Me=Q[Kt],ke=Me.object,Ie=Me.geometry,ve=Me.material,jt=Me.group;if(ve.side===Oe&&ke.layers.test(lt.layers)){const Ye=ve.side;ve.side=on,ve.needsUpdate=!0,We(ke,rt,lt,Ie,ve,jt),ve.side=Ye,ve.needsUpdate=!0,Qt=!0}}Qt===!0&&(C.updateMultisampleRenderTarget(Tt),C.updateRenderTargetMipmap(Tt))}_.setRenderTarget(Xt),_.setClearColor(q,B),te!==void 0&&(lt.viewport=te),_.toneMapping=qt}function De(D,Q,rt){const lt=Q.isScene===!0?Q.overrideMaterial:null;for(let et=0,Tt=D.length;et<Tt;et++){const Ot=D[et],Xt=Ot.object,qt=Ot.geometry,te=Ot.group;let Qt=Ot.material;Qt.allowOverride===!0&&lt!==null&&(Qt=lt),Xt.layers.test(rt.layers)&&We(Xt,Q,rt,qt,Qt,te)}}function We(D,Q,rt,lt,et,Tt){D.onBeforeRender(_,Q,rt,lt,et,Tt),D.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),et.onBeforeRender(_,Q,rt,lt,D,Tt),et.transparent===!0&&et.side===Oe&&et.forceSinglePass===!1?(et.side=on,et.needsUpdate=!0,_.renderBufferDirect(rt,Q,lt,et,D,Tt),et.side=$n,et.needsUpdate=!0,_.renderBufferDirect(rt,Q,lt,et,D,Tt),et.side=Oe):_.renderBufferDirect(rt,Q,lt,et,D,Tt),D.onAfterRender(_,Q,rt,lt,et,Tt)}function Se(D,Q,rt){Q.isScene!==!0&&(Q=Lt);const lt=it.get(D),et=h.state.lights,Tt=h.state.shadowsArray,Ot=et.state.version,Xt=St.getParameters(D,et.state,Tt,Q,rt),qt=St.getProgramCacheKey(Xt);let te=lt.programs;lt.environment=D.isMeshStandardMaterial?Q.environment:null,lt.fog=Q.fog,lt.envMap=(D.isMeshStandardMaterial?X:b).get(D.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&D.envMap===null?Q.environmentRotation:D.envMapRotation,te===void 0&&(D.addEventListener("dispose",Ut),te=new Map,lt.programs=te);let Qt=te.get(qt);if(Qt!==void 0){if(lt.currentProgram===Qt&&lt.lightsStateVersion===Ot)return Je(D,Xt),Qt}else Xt.uniforms=St.getUniforms(D),D.onBeforeCompile(Xt,_),Qt=St.acquireProgram(Xt,qt),te.set(qt,Qt),lt.uniforms=Xt.uniforms;const Kt=lt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Kt.clippingPlanes=xt.uniform),Je(D,Xt),lt.needsLights=Ks(D),lt.lightsStateVersion=Ot,lt.needsLights&&(Kt.ambientLightColor.value=et.state.ambient,Kt.lightProbe.value=et.state.probe,Kt.directionalLights.value=et.state.directional,Kt.directionalLightShadows.value=et.state.directionalShadow,Kt.spotLights.value=et.state.spot,Kt.spotLightShadows.value=et.state.spotShadow,Kt.rectAreaLights.value=et.state.rectArea,Kt.ltc_1.value=et.state.rectAreaLTC1,Kt.ltc_2.value=et.state.rectAreaLTC2,Kt.pointLights.value=et.state.point,Kt.pointLightShadows.value=et.state.pointShadow,Kt.hemisphereLights.value=et.state.hemi,Kt.directionalShadowMap.value=et.state.directionalShadowMap,Kt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Kt.spotShadowMap.value=et.state.spotShadowMap,Kt.spotLightMatrix.value=et.state.spotLightMatrix,Kt.spotLightMap.value=et.state.spotLightMap,Kt.pointShadowMap.value=et.state.pointShadowMap,Kt.pointShadowMatrix.value=et.state.pointShadowMatrix),lt.currentProgram=Qt,lt.uniformsList=null,Qt}function Xe(D){if(D.uniformsList===null){const Q=D.currentProgram.getUniforms();D.uniformsList=Oo.seqWithValue(Q.seq,D.uniforms)}return D.uniformsList}function Je(D,Q){const rt=it.get(D);rt.outputColorSpace=Q.outputColorSpace,rt.batching=Q.batching,rt.batchingColor=Q.batchingColor,rt.instancing=Q.instancing,rt.instancingColor=Q.instancingColor,rt.instancingMorph=Q.instancingMorph,rt.skinning=Q.skinning,rt.morphTargets=Q.morphTargets,rt.morphNormals=Q.morphNormals,rt.morphColors=Q.morphColors,rt.morphTargetsCount=Q.morphTargetsCount,rt.numClippingPlanes=Q.numClippingPlanes,rt.numIntersection=Q.numClipIntersection,rt.vertexAlphas=Q.vertexAlphas,rt.vertexTangents=Q.vertexTangents,rt.toneMapping=Q.toneMapping}function xn(D,Q,rt,lt,et){Q.isScene!==!0&&(Q=Lt),C.resetTextureUnits();const Tt=Q.fog,Ot=lt.isMeshStandardMaterial?Q.environment:null,Xt=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:rs,qt=(lt.isMeshStandardMaterial?X:b).get(lt.envMap||Ot),te=lt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Qt=!!rt.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Kt=!!rt.morphAttributes.position,pe=!!rt.morphAttributes.normal,Me=!!rt.morphAttributes.color;let ke=ri;lt.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ke=_.toneMapping);const Ie=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,ve=Ie!==void 0?Ie.length:0,jt=it.get(lt),Ye=h.state.lights;if(Z===!0&&(ot===!0||D!==y)){const tn=D===y&&lt.id===S;xt.setState(lt,D,tn)}let xe=!1;lt.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==Ye.state.version||jt.outputColorSpace!==Xt||et.isBatchedMesh&&jt.batching===!1||!et.isBatchedMesh&&jt.batching===!0||et.isBatchedMesh&&jt.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&jt.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&jt.instancing===!1||!et.isInstancedMesh&&jt.instancing===!0||et.isSkinnedMesh&&jt.skinning===!1||!et.isSkinnedMesh&&jt.skinning===!0||et.isInstancedMesh&&jt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&jt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&jt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&jt.instancingMorph===!1&&et.morphTexture!==null||jt.envMap!==qt||lt.fog===!0&&jt.fog!==Tt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==xt.numPlanes||jt.numIntersection!==xt.numIntersection)||jt.vertexAlphas!==te||jt.vertexTangents!==Qt||jt.morphTargets!==Kt||jt.morphNormals!==pe||jt.morphColors!==Me||jt.toneMapping!==ke||jt.morphTargetsCount!==ve)&&(xe=!0):(xe=!0,jt.__version=lt.version);let _n=jt.currentProgram;xe===!0&&(_n=Se(lt,Q,et));let Pi=!1,cn=!1,ms=!1;const Ae=_n.getUniforms(),fn=jt.uniforms;if(nt.useProgram(_n.program)&&(Pi=!0,cn=!0,ms=!0),lt.id!==S&&(S=lt.id,cn=!0),Pi||y!==D){nt.buffers.depth.getReversed()?($.copy(D.projectionMatrix),Uu($),ku($),Ae.setValue(F,"projectionMatrix",$)):Ae.setValue(F,"projectionMatrix",D.projectionMatrix),Ae.setValue(F,"viewMatrix",D.matrixWorldInverse);const rn=Ae.map.cameraPosition;rn!==void 0&&rn.setValue(F,bt.setFromMatrixPosition(D.matrixWorld)),pt.logarithmicDepthBuffer&&Ae.setValue(F,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Ae.setValue(F,"isOrthographic",D.isOrthographicCamera===!0),y!==D&&(y=D,cn=!0,ms=!0)}if(et.isSkinnedMesh){Ae.setOptional(F,et,"bindMatrix"),Ae.setOptional(F,et,"bindMatrixInverse");const tn=et.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Ae.setValue(F,"boneTexture",tn.boneTexture,C))}et.isBatchedMesh&&(Ae.setOptional(F,et,"batchingTexture"),Ae.setValue(F,"batchingTexture",et._matricesTexture,C),Ae.setOptional(F,et,"batchingIdTexture"),Ae.setValue(F,"batchingIdTexture",et._indirectTexture,C),Ae.setOptional(F,et,"batchingColorTexture"),et._colorsTexture!==null&&Ae.setValue(F,"batchingColorTexture",et._colorsTexture,C));const pn=rt.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&Yt.update(et,rt,_n),(cn||jt.receiveShadow!==et.receiveShadow)&&(jt.receiveShadow=et.receiveShadow,Ae.setValue(F,"receiveShadow",et.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(fn.envMap.value=qt,fn.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&Q.environment!==null&&(fn.envMapIntensity.value=Q.environmentIntensity),cn&&(Ae.setValue(F,"toneMappingExposure",_.toneMappingExposure),jt.needsLights&&Jn(fn,ms),Tt&&lt.fog===!0&&yt.refreshFogUniforms(fn,Tt),yt.refreshMaterialUniforms(fn,lt,R,N,h.state.transmissionRenderTarget[D.id]),Oo.upload(F,Xe(jt),fn,C)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Oo.upload(F,Xe(jt),fn,C),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Ae.setValue(F,"center",et.center),Ae.setValue(F,"modelViewMatrix",et.modelViewMatrix),Ae.setValue(F,"normalMatrix",et.normalMatrix),Ae.setValue(F,"modelMatrix",et.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const tn=lt.uniformsGroups;for(let rn=0,rr=tn.length;rn<rr;rn++){const ai=tn[rn];O.update(ai,_n),O.bind(ai,_n)}}return _n}function Jn(D,Q){D.ambientLightColor.needsUpdate=Q,D.lightProbe.needsUpdate=Q,D.directionalLights.needsUpdate=Q,D.directionalLightShadows.needsUpdate=Q,D.pointLights.needsUpdate=Q,D.pointLightShadows.needsUpdate=Q,D.spotLights.needsUpdate=Q,D.spotLightShadows.needsUpdate=Q,D.rectAreaLights.needsUpdate=Q,D.hemisphereLights.needsUpdate=Q}function Ks(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(D,Q,rt){const lt=it.get(D);lt.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),it.get(D.texture).__webglTexture=Q,it.get(D.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:rt,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,Q){const rt=it.get(D);rt.__webglFramebuffer=Q,rt.__useDefaultFramebuffer=Q===void 0};const yn=F.createFramebuffer();this.setRenderTarget=function(D,Q=0,rt=0){T=D,w=Q,A=rt;let lt=!0,et=null,Tt=!1,Ot=!1;if(D){const qt=it.get(D);if(qt.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(F.FRAMEBUFFER,null),lt=!1;else if(qt.__webglFramebuffer===void 0)C.setupRenderTarget(D);else if(qt.__hasExternalTextures)C.rebindTextures(D,it.get(D.texture).__webglTexture,it.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Kt=D.depthTexture;if(qt.__boundDepthTexture!==Kt){if(Kt!==null&&it.has(Kt)&&(D.width!==Kt.image.width||D.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(D)}}const te=D.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Ot=!0);const Qt=it.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Qt[Q])?et=Qt[Q][rt]:et=Qt[Q],Tt=!0):D.samples>0&&C.useMultisampledRTT(D)===!1?et=it.get(D).__webglMultisampledFramebuffer:Array.isArray(Qt)?et=Qt[rt]:et=Qt,P.copy(D.viewport),k.copy(D.scissor),U=D.scissorTest}else P.copy(H).multiplyScalar(R).floor(),k.copy(L).multiplyScalar(R).floor(),U=K;if(rt!==0&&(et=yn),nt.bindFramebuffer(F.FRAMEBUFFER,et)&&lt&&nt.drawBuffers(D,et),nt.viewport(P),nt.scissor(k),nt.setScissorTest(U),Tt){const qt=it.get(D.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+Q,qt.__webglTexture,rt)}else if(Ot){const qt=it.get(D.texture),te=Q;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,qt.__webglTexture,rt,te)}else if(D!==null&&rt!==0){const qt=it.get(D.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,qt.__webglTexture,rt)}S=-1},this.readRenderTargetPixels=function(D,Q,rt,lt,et,Tt,Ot){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=it.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ot!==void 0&&(Xt=Xt[Ot]),Xt){nt.bindFramebuffer(F.FRAMEBUFFER,Xt);try{const qt=D.texture,te=qt.format,Qt=qt.type;if(!pt.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pt.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=D.width-lt&&rt>=0&&rt<=D.height-et&&F.readPixels(Q,rt,lt,et,Rt.convert(te),Rt.convert(Qt),Tt)}finally{const qt=T!==null?it.get(T).__webglFramebuffer:null;nt.bindFramebuffer(F.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(D,Q,rt,lt,et,Tt,Ot){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=it.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ot!==void 0&&(Xt=Xt[Ot]),Xt)if(Q>=0&&Q<=D.width-lt&&rt>=0&&rt<=D.height-et){nt.bindFramebuffer(F.FRAMEBUFFER,Xt);const qt=D.texture,te=qt.format,Qt=qt.type;if(!pt.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pt.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Kt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Kt),F.bufferData(F.PIXEL_PACK_BUFFER,Tt.byteLength,F.STREAM_READ),F.readPixels(Q,rt,lt,et,Rt.convert(te),Rt.convert(Qt),0);const pe=T!==null?it.get(T).__webglFramebuffer:null;nt.bindFramebuffer(F.FRAMEBUFFER,pe);const Me=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Nu(F,Me,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Kt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Tt),F.deleteBuffer(Kt),F.deleteSync(Me),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,Q=null,rt=0){const lt=Math.pow(2,-rt),et=Math.floor(D.image.width*lt),Tt=Math.floor(D.image.height*lt),Ot=Q!==null?Q.x:0,Xt=Q!==null?Q.y:0;C.setTexture2D(D,0),F.copyTexSubImage2D(F.TEXTURE_2D,rt,0,0,Ot,Xt,et,Tt),nt.unbindTexture()};const Kn=F.createFramebuffer(),Ue=F.createFramebuffer();this.copyTextureToTexture=function(D,Q,rt=null,lt=null,et=0,Tt=null){Tt===null&&(et!==0?(zo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=et,et=0):Tt=0);let Ot,Xt,qt,te,Qt,Kt,pe,Me,ke;const Ie=D.isCompressedTexture?D.mipmaps[Tt]:D.image;if(rt!==null)Ot=rt.max.x-rt.min.x,Xt=rt.max.y-rt.min.y,qt=rt.isBox3?rt.max.z-rt.min.z:1,te=rt.min.x,Qt=rt.min.y,Kt=rt.isBox3?rt.min.z:0;else{const pn=Math.pow(2,-et);Ot=Math.floor(Ie.width*pn),Xt=Math.floor(Ie.height*pn),D.isDataArrayTexture?qt=Ie.depth:D.isData3DTexture?qt=Math.floor(Ie.depth*pn):qt=1,te=0,Qt=0,Kt=0}lt!==null?(pe=lt.x,Me=lt.y,ke=lt.z):(pe=0,Me=0,ke=0);const ve=Rt.convert(Q.format),jt=Rt.convert(Q.type);let Ye;Q.isData3DTexture?(C.setTexture3D(Q,0),Ye=F.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(C.setTexture2DArray(Q,0),Ye=F.TEXTURE_2D_ARRAY):(C.setTexture2D(Q,0),Ye=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,Q.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,Q.unpackAlignment);const xe=F.getParameter(F.UNPACK_ROW_LENGTH),_n=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Pi=F.getParameter(F.UNPACK_SKIP_PIXELS),cn=F.getParameter(F.UNPACK_SKIP_ROWS),ms=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ie.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ie.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,te),F.pixelStorei(F.UNPACK_SKIP_ROWS,Qt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Kt);const Ae=D.isDataArrayTexture||D.isData3DTexture,fn=Q.isDataArrayTexture||Q.isData3DTexture;if(D.isDepthTexture){const pn=it.get(D),tn=it.get(Q),rn=it.get(pn.__renderTarget),rr=it.get(tn.__renderTarget);nt.bindFramebuffer(F.READ_FRAMEBUFFER,rn.__webglFramebuffer),nt.bindFramebuffer(F.DRAW_FRAMEBUFFER,rr.__webglFramebuffer);for(let ai=0;ai<qt;ai++)Ae&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,it.get(D).__webglTexture,et,Kt+ai),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,it.get(Q).__webglTexture,Tt,ke+ai)),F.blitFramebuffer(te,Qt,Ot,Xt,pe,Me,Ot,Xt,F.DEPTH_BUFFER_BIT,F.NEAREST);nt.bindFramebuffer(F.READ_FRAMEBUFFER,null),nt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(et!==0||D.isRenderTargetTexture||it.has(D)){const pn=it.get(D),tn=it.get(Q);nt.bindFramebuffer(F.READ_FRAMEBUFFER,Kn),nt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ue);for(let rn=0;rn<qt;rn++)Ae?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pn.__webglTexture,et,Kt+rn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pn.__webglTexture,et),fn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,tn.__webglTexture,Tt,ke+rn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,tn.__webglTexture,Tt),et!==0?F.blitFramebuffer(te,Qt,Ot,Xt,pe,Me,Ot,Xt,F.COLOR_BUFFER_BIT,F.NEAREST):fn?F.copyTexSubImage3D(Ye,Tt,pe,Me,ke+rn,te,Qt,Ot,Xt):F.copyTexSubImage2D(Ye,Tt,pe,Me,te,Qt,Ot,Xt);nt.bindFramebuffer(F.READ_FRAMEBUFFER,null),nt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else fn?D.isDataTexture||D.isData3DTexture?F.texSubImage3D(Ye,Tt,pe,Me,ke,Ot,Xt,qt,ve,jt,Ie.data):Q.isCompressedArrayTexture?F.compressedTexSubImage3D(Ye,Tt,pe,Me,ke,Ot,Xt,qt,ve,Ie.data):F.texSubImage3D(Ye,Tt,pe,Me,ke,Ot,Xt,qt,ve,jt,Ie):D.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Tt,pe,Me,Ot,Xt,ve,jt,Ie.data):D.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Tt,pe,Me,Ie.width,Ie.height,ve,Ie.data):F.texSubImage2D(F.TEXTURE_2D,Tt,pe,Me,Ot,Xt,ve,jt,Ie);F.pixelStorei(F.UNPACK_ROW_LENGTH,xe),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,_n),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Pi),F.pixelStorei(F.UNPACK_SKIP_ROWS,cn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ms),Tt===0&&Q.generateMipmaps&&F.generateMipmap(Ye),nt.unbindTexture()},this.copyTextureToTexture3D=function(D,Q,rt=null,lt=null,et=0){return zo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,Q,rt,lt,et)},this.initRenderTarget=function(D){it.get(D).__webglFramebuffer===void 0&&C.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?C.setTextureCube(D,0):D.isData3DTexture?C.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?C.setTexture2DArray(D,0):C.setTexture2D(D,0),nt.unbindTexture()},this.resetState=function(){w=0,A=0,T=null,nt.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}}function nr(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function ir(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function qg(){const s=["WULING","HEHUAN","CHILAI","TAROKO","YUSHAN","NANHU","BILU","SYUESHAN"],t=s[Math.floor(Math.random()*s.length)],e=2800+Math.floor(Math.random()*820);return`${t}-${e}`}const Ji=.8,Ki=.6;class Go{perm=new Uint8Array(512);valTable=new Float32Array(256);constructor(t){const e=ir(t),n=new Uint8Array(256);for(let i=0;i<256;i++)n[i]=i,this.valTable[i]=e()*2-1;for(let i=255;i>0;i--){const o=Math.floor(e()*(i+1)),r=n[i];n[i]=n[o],n[o]=r}for(let i=0;i<512;i++)this.perm[i]=n[i&255]}fade(t){return t*t*t*(t*(t*6-15)+10)}lerp(t,e,n){return t+n*(e-t)}grad(t,e,n){const i=t&7,o=i<4?e:n,r=i<4?n:e;return((i&1)!==0?-o:o)+((i&2)!==0?-2*r:2*r)}sample(t,e){const n=Math.floor(t),i=Math.floor(e),o=t-n,r=e-i,a=n&255,c=i&255,l=this.fade(o),u=this.fade(r),d=this.perm,p=d[d[a]+c],f=d[d[a]+c+1],g=d[d[a+1]+c],v=d[d[a+1]+c+1],m=this.lerp(this.grad(p,o,r),this.grad(g,o-1,r),l),h=this.lerp(this.grad(f,o,r-1),this.grad(v,o-1,r-1),l);return this.lerp(m,h,u)*.48}valueWithDeriv(t,e,n){const i=Math.floor(t),o=Math.floor(e),r=t-i,a=e-o,c=i&255,l=o&255,u=this.perm,d=this.valTable,p=d[u[u[c]+l]],f=d[u[u[c+1]+l]],g=d[u[u[c]+l+1]],v=d[u[u[c+1]+l+1]],m=r*r*r*(r*(r*6-15)+10),h=a*a*a*(a*(a*6-15)+10),x=30*r*r*(r*(r-2)+1),M=30*a*a*(a*(a-2)+1),_=p,E=f-p,w=g-p,A=p-f-g+v,T=_+E*m+w*h+A*m*h,S=x*(E+A*h),y=M*(w+A*m);return n?(n.v=T,n.dx=S,n.dy=y,n):{v:T,dx:S,dy:y}}fbm(t,e,n=4,i=2.03,o=.5){let r=0,a=.5,c=0,l=t,u=e;for(let d=0;d<n;d++){r+=a*this.sample(l,u),c+=a;const p=(Ji*l-Ki*u)*i,f=(Ki*l+Ji*u)*i;l=p,u=f,a*=o}return r/c}iqMountainFbm(t,e,n=5,i=.85){let o=0,r=.52,a=0,c=0,l=0,u=t,d=e;const p={v:0,dx:0,dy:0};for(let f=0;f<n;f++){this.valueWithDeriv(u,d,p),c+=p.dx,l+=p.dy;const g=1/(1+i*(c*c+l*l));o+=r*(p.v*.5+.5)*g,a+=r;const v=(Ji*u-Ki*d)*2.04+3.17,m=(Ki*u+Ji*d)*2.04-5.41;u=v,d=m,r*=.49}return at(o/(a||1),0,1)}swissRidged(t,e,n=5,i=.16){let o=0,r=.54,a=0,c=1,l=0,u=0,d=t,p=e;const f={v:0,dx:0,dy:0};for(let g=0;g<n;g++){this.valueWithDeriv(d+i*l,p+i*u,f);const v=Math.abs(f.v);let m=1-v;m=m*m;const h=f.v>=0?1:-1,x=-2*(1-v)*h*r;l+=f.dx*x,u+=f.dy*x;const M=m*c;o+=M*r,a+=r,c=at(M*1.9,.12,1);const _=(Ji*d-Ki*p)*2.06-2.31,E=(Ki*d+Ji*p)*2.06+4.83;d=_,p=E,r*=.48}return at(o/(a||1),0,1)}ridged(t,e,n=4){let i=0,o=.5,r=1,a=1,c=0;for(let l=0;l<n;l++){let u=1-Math.abs(this.sample(t*r,e*r));u=u*u*a,a=Math.min(1,Math.max(0,u*1.85)),i+=u*o,c+=o,r*=2.06,o*=.48}return i/c}erodedMountain(t,e){const n=this.fbm(t*.0021+11.4,e*.0021-7.8,3)*115,i=this.fbm(t*.0021-19.2,e*.0021+23.1,3)*115,o=t+n,r=e+i,a=this.swissRidged(o*.0022,r*.0022,4,.18),c=this.iqMountainFbm(o*.0055+4.3,r*.0055-2.9,3,.9),l=Math.abs(this.sample(o*.0135+1.7,r*.0135-3.4)),u=Math.abs(this.sample(o*.027-6.1,r*.027+8.2)),d=Ht(.28,0,l)*.72+Ht(.22,0,u)*.28,p=this.fbm(o*.032,r*.032,3),f=this.fbm(t*.0095-31.2,e*.0095+14.6,3),g=Ht(.36,.62,f);return{height:a*.72+c*.34-d*.22+p*.08,gully:d,screeScar:g,strata:p}}}function at(s,t,e){return s<t?t:s>e?e:s}function Ht(s,t,e){const n=at((e-s)/(t-s),0,1);return n*n*(3-2*n)}function Et(s,t,e){return s+(t-s)*e}class Yg{ctx=null;isStarted=!1;masterGain=null;ambientGain=null;musicGain=null;engOscA=null;engOscB=null;engFilter=null;engGain=null;tireFilter=null;tireGain=null;windFilter=null;windGain=null;rainFilter=null;rainGain=null;creekFilter=null;creekGain=null;screechFilter=null;screechGain=null;nitroFilter=null;nitroGain=null;padOscs=[];padFilter=null;padGain=null;delayNode=null;chordTimer=0;chordIndex=0;noteTimer=2.4;lastHornAt=0;muted=!1;musicEnabled=!0;masterVol=.72;ambientVol=.75;musicVol=.48;vehicleType="coupe";chords=[[146.83,220,277.18,369.99],[123.47,185,277.18,329.63],[98,196,246.94,369.99],[110,164.81,246.94,329.63]];bellScale=[587.33,659.25,739.99,880,987.77,1108.73];unlock(){if(this.isStarted){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,this.isStarted=!0;const n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=3,n.connect(e.destination),this.masterGain=e.createGain(),this.masterGain.gain.value=1e-4,this.masterGain.connect(n),this.ambientGain=e.createGain(),this.ambientGain.gain.value=this.ambientVol,this.ambientGain.connect(this.masterGain),this.musicGain=e.createGain(),this.musicGain.gain.value=this.musicEnabled?this.musicVol:0,this.musicGain.connect(this.masterGain),this.engOscA=e.createOscillator(),this.engOscB=e.createOscillator(),this.engFilter=e.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.frequency.value=240,this.engFilter.Q.value=1.6,this.engGain=e.createGain(),this.engGain.gain.value=.08,this.engOscA.connect(this.engFilter),this.engOscB.connect(this.engFilter),this.engFilter.connect(this.engGain),this.engGain.connect(this.ambientGain),this.engOscA.start(),this.engOscB.start(),this.applyVehicleVoice(this.vehicleType);const i=e.sampleRate*4,o=e.createBuffer(1,i,e.sampleRate),r=o.getChannelData(0);let a=0,c=0,l=0,u=0,d=0,p=0,f=0;for(let y=0;y<i;y++){const P=Math.random()*2-1;a=.99886*a+P*.0555179,c=.99332*c+P*.0750759,l=.969*l+P*.153852,u=.8665*u+P*.3104856,d=.55*d+P*.5329522,p=-.7616*p-P*.016898,r[y]=(a+c+l+u+d+p+f+P*.5362)*.045,f=P*.115926}const g=()=>{const y=e.createBufferSource();return y.buffer=o,y.loop=!0,y.start(),y},v=g();this.tireFilter=e.createBiquadFilter(),this.tireFilter.type="bandpass",this.tireFilter.frequency.value=180,this.tireFilter.Q.value=.85,this.tireGain=e.createGain(),this.tireGain.gain.value=.02,v.connect(this.tireFilter),this.tireFilter.connect(this.tireGain),this.tireGain.connect(this.ambientGain);const m=g();this.windFilter=e.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=520,this.windFilter.Q.value=1.8,this.windGain=e.createGain(),this.windGain.gain.value=.03,m.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.ambientGain);const h=g();this.rainFilter=e.createBiquadFilter(),this.rainFilter.type="highpass",this.rainFilter.frequency.value=1850,this.rainGain=e.createGain(),this.rainGain.gain.value=0,h.connect(this.rainFilter),this.rainFilter.connect(this.rainGain),this.rainGain.connect(this.ambientGain);const x=g();this.creekFilter=e.createBiquadFilter(),this.creekFilter.type="bandpass",this.creekFilter.frequency.value=920,this.creekFilter.Q.value=.75,this.creekGain=e.createGain(),this.creekGain.gain.value=.05,x.connect(this.creekFilter),this.creekFilter.connect(this.creekGain),this.creekGain.connect(this.ambientGain);const M=g();this.screechFilter=e.createBiquadFilter(),this.screechFilter.type="bandpass",this.screechFilter.frequency.value=1750,this.screechFilter.Q.value=7.5,this.screechGain=e.createGain(),this.screechGain.gain.value=0,M.connect(this.screechFilter),this.screechFilter.connect(this.screechGain),this.screechGain.connect(this.ambientGain);const _=g();this.nitroFilter=e.createBiquadFilter(),this.nitroFilter.type="bandpass",this.nitroFilter.frequency.value=680,this.nitroFilter.Q.value=1.3,this.nitroGain=e.createGain(),this.nitroGain.gain.value=0,_.connect(this.nitroFilter),this.nitroFilter.connect(this.nitroGain),this.nitroGain.connect(this.ambientGain),this.padFilter=e.createBiquadFilter(),this.padFilter.type="lowpass",this.padFilter.frequency.value=620,this.padFilter.Q.value=.7,this.padGain=e.createGain(),this.padGain.gain.value=.095,this.delayNode=e.createDelay(1.2),this.delayNode.delayTime.value=.54;const E=e.createGain();E.gain.value=.36;const w=e.createBiquadFilter();w.type="lowpass",w.frequency.value=1400,this.padFilter.connect(this.padGain),this.padGain.connect(this.musicGain),this.padGain.connect(this.delayNode),this.delayNode.connect(w),w.connect(E),E.connect(this.delayNode),w.connect(this.musicGain);const A=this.chords[0];this.padOscs=A.map((y,P)=>{const k=e.createOscillator();k.type=P%2===0?"sine":"triangle",k.frequency.value=y,k.detune.value=(P-1.5)*4.5;const U=e.createGain();return U.gain.value=P===0?.35:.22,k.connect(U),U.connect(this.padFilter),k.start(),k});const T=e.currentTime,S=this.muted?1e-4:this.masterVol;this.masterGain.gain.exponentialRampToValueAtTime(Math.max(1e-4,S),T+1.4)}isActive(){return this.isStarted&&this.ctx!==null&&this.ctx.state==="running"}setVehicleType(t){this.vehicleType=t,this.isStarted&&this.applyVehicleVoice(t)}applyVehicleVoice(t){!this.engOscA||!this.engOscB||(t==="moto"?(this.engOscA.type="sine",this.engOscB.type="triangle"):t==="coach"?(this.engOscA.type="sawtooth",this.engOscB.type="sine"):(this.engOscA.type="triangle",this.engOscB.type="sawtooth"))}setVolumes(t,e,n,i,o){if(this.muted=t,this.musicEnabled=e,this.masterVol=at(n,0,1),this.ambientVol=at(i,0,1),this.musicVol=at(o,0,1),!this.ctx||!this.masterGain||!this.ambientGain||!this.musicGain)return;const r=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:this.masterVol,r,.08),this.ambientGain.gain.setTargetAtTime(this.ambientVol,r,.08),this.musicGain.gain.setTargetAtTime(this.musicEnabled?this.musicVol:0,r,.25)}update(t,e,n,i,o,r=0,a=0,c=0,l=0){if(!this.ctx||!this.isStarted||this.ctx.state!=="running")return;const u=this.ctx.currentTime,d=at(e/120,0,1.2),p=at((i-2550)/700,0,1),f=1-at(a,0,1)*.88;if(this.engOscA&&this.engOscB&&this.engFilter&&this.engGain){let g=62+d*92+n*16,v=1.5,m=180+d*420+n*180,h=.065+d*.055+n*.04;this.vehicleType==="moto"?(g=115+d*195+n*24,v=1.498,m=340+d*680,h=.055+d*.05+n*.03):this.vehicleType==="coach"&&(g=44+d*58+n*12,v=2,m=135+d*220+n*95,h=.075+d*.05+n*.035),this.engOscA.frequency.setTargetAtTime(g,u,.08),this.engOscB.frequency.setTargetAtTime(g*v,u,.08),this.engFilter.frequency.setTargetAtTime(m*(1+a*.35),u,.1),this.engFilter.Q.setTargetAtTime(1.6+a*2.4,u,.14),this.engGain.gain.setTargetAtTime(h*(1+a*.32),u,.1)}if(this.tireFilter&&this.tireGain&&(this.tireFilter.frequency.setTargetAtTime(140+d*320+a*160,u,.12),this.tireFilter.Q.setTargetAtTime(.85+a*1.4,u,.14),this.tireGain.gain.setTargetAtTime(at(d*(.34+a*.2),0,.52),u,.12)),this.windFilter&&this.windGain){const g=340+d*520+p*260,v=(.04+p*.085+d*d*.2)*f;this.windFilter.frequency.setTargetAtTime(g,u,.2),this.windGain.gain.setTargetAtTime(v,u,.2)}if(this.rainGain&&this.rainGain.gain.setTargetAtTime(o*.38*f,u,.24),this.creekFilter&&this.creekGain){const g=780+r*640+Math.sin(u*1.4)*65,v=(.065+r*.28)*f;this.creekFilter.frequency.setTargetAtTime(g,u,.16),this.creekGain.gain.setTargetAtTime(v,u,.18)}if(this.screechFilter&&this.screechGain){const g=at(c,0,1),v=1480+g*640+Math.sin(u*24)*95;this.screechFilter.frequency.setTargetAtTime(v,u,.06),this.screechGain.gain.setTargetAtTime(g*.26*(1+a*.3),u,.06)}if(this.nitroFilter&&this.nitroGain){const g=at(l,0,1.35);this.nitroFilter.frequency.setTargetAtTime(520+g*680,u,.08),this.nitroGain.gain.setTargetAtTime(g*.22,u,.08)}if(this.musicEnabled&&!this.muted&&this.padOscs.length>0&&this.padFilter){if(this.chordTimer+=t,this.chordTimer>9.5){this.chordTimer=0,this.chordIndex=(this.chordIndex+1)%this.chords.length;const v=this.chords[this.chordIndex];for(let m=0;m<this.padOscs.length;m++)this.padOscs[m].frequency.setTargetAtTime(v[m],u,1.6)}const g=480+Math.sin(u*.22)*180+p*220;this.padFilter.frequency.setTargetAtTime(g,u,.4),this.noteTimer-=t,this.noteTimer<=0&&(this.noteTimer=3.2+Math.random()*4.5,this.triggerAlpineNote())}}triggerAlpineNote(){if(!this.ctx||!this.delayNode||!this.musicGain)return;const t=this.ctx.currentTime,e=this.bellScale[Math.floor(Math.random()*this.bellScale.length)],n=this.ctx.createOscillator();n.type="sine",n.frequency.value=e;const i=this.ctx.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.065,t+.04),i.gain.exponentialRampToValueAtTime(1e-4,t+3.4),n.connect(i),i.connect(this.delayNode),i.connect(this.musicGain),n.start(t),n.stop(t+3.6)}playHorn(){if(!this.ctx||!this.ambientGain||this.muted)return;const t=this.ctx.currentTime;if(t-this.lastHornAt<1.1)return;this.lastHornAt=t;const e=this.ctx.createBiquadFilter();e.type="bandpass",e.frequency.value=980,e.Q.value=1.4;const n=this.ctx.createGain();n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(.16,t+.025),n.gain.setValueAtTime(.16,t+.24),n.gain.exponentialRampToValueAtTime(1e-4,t+.36),e.connect(n),n.connect(this.ambientGain);for(const i of[415.3,523.25]){const o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.value=i,o.connect(e),o.start(t),o.stop(t+.38)}}playBoostIgnition(t){if(!this.ctx||!this.ambientGain||this.muted)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type=t==="cww"||t==="nitro"?"sawtooth":"triangle";const i=t==="cww"?180:t==="nitro"?150:210,o=t==="cww"?880:t==="nitro"?660:t==="super_mini"?540:420,r=t==="cww"||t==="nitro"?.45:.26;n.frequency.setValueAtTime(i,e),n.frequency.exponentialRampToValueAtTime(o,e+r*.72);const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(600,e),a.frequency.exponentialRampToValueAtTime(2800,e+r*.65);const c=this.ctx.createGain(),l=t==="cww"?.17:t==="nitro"?.14:.1;c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(l,e+.03),c.gain.exponentialRampToValueAtTime(1e-4,e+r),n.connect(a),a.connect(c),c.connect(this.ambientGain),n.start(e),n.stop(e+r+.04)}playNitroCharged(){if(!this.ctx||!this.ambientGain||this.muted)return;const t=this.ctx.currentTime;[880,1318.5].forEach((n,i)=>{const o=this.ctx.createOscillator();o.type="sine",o.frequency.value=n;const r=this.ctx.createGain(),a=t+i*.07;r.gain.setValueAtTime(1e-4,a),r.gain.linearRampToValueAtTime(.11,a+.015),r.gain.exponentialRampToValueAtTime(1e-4,a+.28),o.connect(r),r.connect(this.ambientGain),o.start(a),o.stop(a+.3)})}dispose(){this.ctx&&(this.ctx.close(),this.ctx=null)}}class $g{keys=new Set;callbacks;canvas;isDragging=!1;lastPointerX=0;lastPointerY=0;prevGamepadButtons=[];touchSteer=0;touchThrottle=0;touchBrake=0;touchDrift=!1;touchNitro=!1;nitroTapQueued=!1;constructor(t,e){this.canvas=t,this.callbacks=e,this.bindEvents()}triggerTouchNitro(){this.nitroTapQueued=!0}bindEvents(){window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("blur",this.handleBlur),this.canvas.addEventListener("pointerdown",this.handlePointerDown),window.addEventListener("pointermove",this.handlePointerMove),window.addEventListener("pointerup",this.handlePointerUp),this.canvas.addEventListener("wheel",this.handleWheel,{passive:!0})}isTypingInInput(t){if(!(t instanceof HTMLElement))return!1;const e=t.tagName;return e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||t.isContentEditable}handleKeyDown=t=>{if(this.isTypingInInput(t.target)){t.key==="Escape"&&(t.target.blur(),this.callbacks.onCloseDrawer());return}this.callbacks.onFirstInteraction();const e=t.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&t.preventDefault(),!t.repeat)switch(e){case"ControlLeft":case"ControlRight":case"KeyX":case"KeyF":this.nitroTapQueued=!0;break;case"KeyE":this.callbacks.onToggleAutosteer();break;case"KeyC":this.callbacks.onCycleCamera();break;case"KeyL":this.callbacks.onCycleHeadlights();break;case"KeyH":this.callbacks.onToggleHud();break;case"KeyR":this.callbacks.onResetRoad();break;case"KeyM":this.callbacks.onToggleMap();break;case"KeyN":this.callbacks.onToggleMute();break;case"KeyQ":case"Equal":this.callbacks.onAdjustCruise(5);break;case"KeyZ":case"Minus":this.callbacks.onAdjustCruise(-5);break;case"Slash":t.shiftKey&&this.callbacks.onToggleHelp();break;case"Escape":this.callbacks.onCloseDrawer();break;case"Digit1":case"Digit2":case"Digit3":case"Digit4":case"Digit5":this.callbacks.onQuickLightingPreset(Number(e.slice(5))-1);break}this.keys.add(e)};handleKeyUp=t=>{this.keys.delete(t.code)};handleBlur=()=>{this.keys.clear(),this.isDragging=!1,this.callbacks.onPointerUp()};handlePointerDown=t=>{this.callbacks.onFirstInteraction(),t.button===0&&(this.isDragging=!0,this.lastPointerX=t.clientX,this.lastPointerY=t.clientY)};handlePointerMove=t=>{if(!this.isDragging)return;const e=t.clientX-this.lastPointerX,n=t.clientY-this.lastPointerY;this.lastPointerX=t.clientX,this.lastPointerY=t.clientY,this.callbacks.onPointerDrag(e,n)};handlePointerUp=()=>{this.isDragging&&(this.isDragging=!1,this.callbacks.onPointerUp())};handleWheel=t=>{this.callbacks.onWheel(t.deltaY)};getDrivingInput(){let t=this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0,e=this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0,n=0;(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(n-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(n+=1);let i=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.keys.has("Space"),o=this.nitroTapQueued||this.touchNitro||this.keys.has("ControlLeft")||this.keys.has("ControlRight")||this.keys.has("KeyX")||this.keys.has("KeyF");this.nitroTapQueued=!1,Math.abs(this.touchSteer)>.01&&(n=this.touchSteer),this.touchThrottle>t&&(t=this.touchThrottle),this.touchBrake>e&&(e=this.touchBrake),this.touchDrift&&(i=!0);const a=(navigator.getGamepads?navigator.getGamepads():[]).find(c=>c&&c.connected);if(a){const l=Math.abs(a.axes[0]??0)>.14?a.axes[0]:0;Math.abs(l)>Math.abs(n)&&(n=l);const u=a.buttons[7]?.value??0,d=a.buttons[6]?.value??0;u>t&&(t=u),d>e&&(e=d),(a.buttons[0]?.pressed||a.buttons[4]?.pressed)&&(i=!0),a.buttons[5]?.pressed&&(o=!0);const p=(f,g)=>{const v=!!a.buttons[f]?.pressed;v&&!this.prevGamepadButtons[f]&&(this.callbacks.onFirstInteraction(),g()),this.prevGamepadButtons[f]=v};p(3,()=>this.callbacks.onCycleCamera()),p(2,()=>this.callbacks.onToggleAutosteer()),p(1,()=>this.callbacks.onCycleHeadlights())}return{throttle:t,brake:e,steer:n,handbrake:i,drift:i,nitro:o}}dispose(){window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("blur",this.handleBlur),this.canvas.removeEventListener("pointerdown",this.handlePointerDown),window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerup",this.handlePointerUp),this.canvas.removeEventListener("wheel",this.handleWheel)}}const Nn=`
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
`,sr=`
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
`;function Zg(s=2800){const i=new Float32Array(s*2*3),o=new Float32Array(s*2*3);let r=51337;const a=()=>(r=r*1664525+1013904223>>>0,r/4294967296);for(let p=0;p<s;p++){const f=(a()-.5)*68,g=(a()-.5)*44,v=(a()-.5)*68,m=.72+a()*.65,h=a(),x=p*6;i[x]=f,i[x+1]=g,i[x+2]=v,i[x+3]=f,i[x+4]=g,i[x+5]=v,o[x]=m,o[x+1]=0,o[x+2]=h,o[x+3]=m,o[x+4]=1,o[x+5]=h}const c=new Ce;c.setAttribute("position",new ue(i,3)),c.setAttribute("aRainSeed",new ue(o,3));const l={uTime:{value:0},uOpacity:{value:0},uColor:{value:new z("#cfe0ec")},uWindVec:{value:new I(-4.2,-36,-2.5)}},u=new Qe({transparent:!0,depthWrite:!1,uniforms:l,vertexShader:`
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
    `}),d=new md(c,u);return d.frustumCulled=!1,d.visible=!1,d.renderOrder=10,{mesh:d,uniforms:l,dispose:()=>{c.dispose(),u.dispose()}}}function Jg(){const s=new ph,t=new tl(-1,1,1,-1,0,1),e={uTime:{value:0},uRainIntensity:{value:0},uMistIntensity:{value:0},uSpeedFactor:{value:.4},uAspect:{value:16/9},uFogTint:{value:new z("#9ab0be")},uHeadlightGlow:{value:0}},n=new Te(2,2),i=new Qe({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:`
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
    `}),o=new ft(n,i);return s.add(o),{scene:s,camera:t,uniforms:e,dispose:()=>{n.dispose(),i.dispose()}}}const $s=[{id:"snow-pearl",name:"雪白珍珠",hex:"#EDEFF2",metalness:.25,roughness:.24},{id:"wuling-slate",name:"武嶺岩灰",hex:"#4B555E",metalness:.55,roughness:.28},{id:"fir-emerald",name:"冷杉墨綠",hex:"#234234",metalness:.45,roughness:.26},{id:"dawn-copper",name:"晨曦銅金",hex:"#B4693E",metalness:.58,roughness:.25},{id:"darksky-navy",name:"暗空深藍",hex:"#1F314D",metalness:.52,roughness:.25}],Qi={low:{id:"low",label:"流暢",maxDpr:1.25,shadowMapSize:1024,shadowsEnabled:!1,chunksAhead:9,chunksBehind:2,treeMultiplier:.55,grassMultiplier:.45,cloudPuffs:40,terrainCols:30,terrainRows:12},balanced:{id:"balanced",label:"平衡",maxDpr:1.75,shadowMapSize:2048,shadowsEnabled:!0,chunksAhead:12,chunksBehind:2,treeMultiplier:1,grassMultiplier:1,cloudPuffs:72,terrainCols:40,terrainRows:16},ultra:{id:"ultra",label:"極致",maxDpr:2,shadowMapSize:2048,shadowsEnabled:!0,chunksAhead:15,chunksBehind:3,treeMultiplier:1.35,grassMultiplier:1.5,cloudPuffs:108,terrainCols:48,terrainRows:20}};class Kg{mode="chase";baseFov=62;currentPos=new I;currentLook=new I;initialized=!1;orbitYaw=.42;orbitPitch=.24;orbitDistance=7.4;chaseGlanceYaw=0;chaseGlancePitch=0;isPointerDragging=!1;smoothedTunnelBlend=0;tmpPos=new I;tmpLook=new I;tmpUp=new I(0,1,0);setMode(t,e){this.mode=t,e.setCockpitViewMode(t==="cockpit"),t==="orbit"&&(this.orbitDistance=e.type==="coach"?13.5:e.type==="moto"?5.6:7.4),this.initialized=!1}cycleMode(t){const e=["chase","cockpit","hood","orbit"],n=e[(e.indexOf(this.mode)+1)%e.length];return this.setMode(n,t),n}onPointerDrag(t,e){this.isPointerDragging=!0;const n=.0052;this.mode==="orbit"?(this.orbitYaw-=t*n,this.orbitPitch=at(this.orbitPitch+e*n,.06,1.15)):this.mode==="chase"&&(this.chaseGlanceYaw=at(this.chaseGlanceYaw-t*n,-1.6,1.6),this.chaseGlancePitch=at(this.chaseGlancePitch+e*n,-.18,.65))}onPointerUp(){this.isPointerDragging=!1}onWheel(t){this.mode==="orbit"&&(this.orbitDistance=at(this.orbitDistance+t*.006,3.6,22))}snapToTarget(){this.initialized=!1}update(t,e,n,i,o){const r=Math.min(t,.05),a=Math.abs(o.speedMs)*3.6,c=at((a-45)*.085,0,9),l=(o.nitroTimer>.01?11.5:0)+(o.miniBoostTimer>.01?5.5:0)+(o.cwwBoostActive?4.5:0),u=this.mode==="orbit"?0:c+l,d=this.baseFov+u;if(Math.abs(n.fov-d)>.02&&(n.fov=Et(n.fov,d,1-Math.exp(-7.5*r)),n.updateProjectionMatrix()),!this.isPointerDragging&&this.mode==="chase"){const x=Math.exp(-3.2*r);this.chaseGlanceYaw*=x,this.chaseGlancePitch*=x}if(i.root.updateMatrixWorld(!0),this.mode==="cockpit"){this.tmpPos.copy(i.cockpitAnchor);const x=Math.sin(e*26)*.0022*at(a/80,0,1);this.tmpPos.y+=x,i.bodyGroup.localToWorld(this.tmpPos);const M=at(o.roadSample.curvature*140,-2.8,2.8);this.tmpLook.set(i.cockpitAnchor.x+M,i.cockpitAnchor.y-.18,i.cockpitAnchor.z-22),i.bodyGroup.localToWorld(this.tmpLook),n.position.copy(this.tmpPos);const _=i.type==="moto"?.42:.25;this.tmpUp.set(0,1,0).applyAxisAngle(new I(0,0,1),o.bodyRoll*_),this.tmpUp.applyQuaternion(o.quaternion).normalize(),n.up.copy(this.tmpUp),n.lookAt(this.tmpLook);return}if(n.up.set(0,1,0),this.mode==="hood"){this.tmpPos.copy(i.hoodAnchor),i.bodyGroup.localToWorld(this.tmpPos);const x=at(o.roadSample.curvature*160,-3.5,3.5);this.tmpLook.set(x,i.hoodAnchor.y-.2,i.hoodAnchor.z-26),i.bodyGroup.localToWorld(this.tmpLook),n.position.copy(this.tmpPos),n.lookAt(this.tmpLook);return}const f=o.roadSample.tunnelFactor>.05||o.roadSample.portalDist>-16?1:0;if(this.smoothedTunnelBlend=Et(this.smoothedTunnelBlend,f,1-Math.exp(-5.5*r)),this.mode==="orbit"){const x=o.position.clone().add(new I(0,i.type==="coach"?1.85:.95,0)),M=-o.roadSample.heading+this.orbitYaw,_=Et(this.orbitDistance,Math.min(this.orbitDistance,6.4),this.smoothedTunnelBlend),E=Et(this.orbitPitch,Math.min(this.orbitPitch,.24),this.smoothedTunnelBlend),w=Math.cos(E)*_,A=Math.sin(E)*_;if(this.tmpPos.set(x.x+Math.sin(M)*w,x.y+A,x.z+Math.cos(M)*w),this.smoothedTunnelBlend>.15){const T=o.roadSample.position.y+4.85;this.tmpPos.y>T&&(this.tmpPos.y=Et(this.tmpPos.y,T,this.smoothedTunnelBlend))}if(this.tmpLook.copy(x),!this.initialized)this.currentPos.copy(this.tmpPos),this.currentLook.copy(this.tmpLook),this.initialized=!0;else{const T=1-Math.exp(-10*r);this.currentPos.lerp(this.tmpPos,T),this.currentLook.lerp(this.tmpLook,T)}n.position.copy(this.currentPos),n.lookAt(this.currentLook);return}const g=i.chaseOffset.clone(),v=(o.nitroTimer>.01?.95:0)+(o.cwwBoostActive?.45:0);if(g.z+=v,this.smoothedTunnelBlend>.01){const x=i.type==="coach"?4.2:2.35,M=i.type==="coach"?9.6:6.2;g.y=Et(g.y,Math.min(g.y,x),this.smoothedTunnelBlend),g.z=Et(g.z,Math.min(g.z,M),this.smoothedTunnelBlend)}if(Math.abs(this.chaseGlanceYaw)>.001||Math.abs(this.chaseGlancePitch)>.001){const x=g.length(),M=Math.asin(at(g.y/x,-.9,.9)),_=at(M+this.chaseGlancePitch,.08,Et(.95,.25,this.smoothedTunnelBlend));g.set(Math.sin(this.chaseGlanceYaw)*Math.cos(_)*x,Math.sin(_)*x,Math.cos(this.chaseGlanceYaw)*Math.cos(_)*x)}const m=at(-o.roadSample.curvature*58,-1.35,1.35)*(1-this.smoothedTunnelBlend*.78),h=at(-o.driftSlipAngle*2.15,-1.35,1.35)*(1-this.smoothedTunnelBlend*.72);if(g.x+=m+h,o.nitroTimer>.01||o.miniBoostTimer>.01){const x=o.cwwBoostActive?.052:o.nitroTimer>.01?.036:.02;g.x+=Math.sin(e*58)*x,g.y+=Math.cos(e*73)*x*.7}if(this.tmpPos.copy(g).applyQuaternion(o.travelQuaternion).add(o.position),this.smoothedTunnelBlend>.2){const x=o.roadSample.position.y+4.9;this.tmpPos.y>x&&(this.tmpPos.y=Et(this.tmpPos.y,x,this.smoothedTunnelBlend))}if(this.tmpLook.copy(i.chaseLookOffset),this.tmpLook.x+=at(o.roadSample.curvature*140,-3,3)+o.driftSlipAngle*2.2,this.tmpLook.applyQuaternion(o.travelQuaternion).add(o.position),!this.initialized)this.currentPos.copy(this.tmpPos),this.currentLook.copy(this.tmpLook),this.initialized=!0;else{const x=1-Math.exp(-8.5*r),M=1-Math.exp(-11*r);this.currentPos.lerp(this.tmpPos,x),this.currentLook.lerp(this.tmpLook,M)}n.position.copy(this.currentPos),n.lookAt(this.currentLook)}}const mc={coupe:{exhausts:[new I(-.48,.36,2.26),new I(.48,.36,2.26)],rearWheels:[new I(-.88,.05,1.32),new I(.88,.05,1.32)],skidWidth:.25},moto:{exhausts:[new I(-.16,.54,1.18),new I(.16,.54,1.18)],rearWheels:[new I(0,.05,.82)],skidWidth:.22},coach:{exhausts:[new I(-.68,.52,4.92),new I(.68,.52,4.92)],rearWheels:[new I(-1.14,.06,2.55),new I(1.14,.06,2.55)],skidWidth:.34}},As=96,Cs=140,gc=140;class jg{root=new se;exhaustGroup=new se;flameOuterMeshes=[];flameCoreMeshes=[];flameOuterMat;flameCoreMat;exhaustLight;smokeMesh;sparkMesh;smokePool=[];sparkPool=[];smokeCursor=0;sparkCursor=0;smokeAccum=0;sparkAccum=0;skidGeo;skidPositions;skidAlphas;skidMesh;skidHead=0;prevWheelWorld=[null,null];skidEmitTimer=0;tmpMat=new le;tmpQuat=new Mn;tmpScale=new I;tmpPos=new I;tmpRight=new I;tmpBack=new I;cAmber=new z("#ffaa28");cCyan=new z("#32e4ff");cCww=new z("#c878ff");cCoreWarm=new z("#fff5d2");cCoreBlue=new z("#e2fbff");cSmoke=new z("#dce2e6");activeType="coupe";constructor(){const t=new Zo(.16,1.55,10,1,!0);t.translate(0,.775,0),t.rotateX(Math.PI*.5);const e=new Zo(.085,.92,8,1,!0);e.translate(0,.46,0),e.rotateX(Math.PI*.5),this.flameOuterMat=new Rn({color:"#32e4ff",transparent:!0,opacity:0,blending:qn,depthWrite:!1,side:Oe}),this.flameCoreMat=new Rn({color:"#ffffff",transparent:!0,opacity:0,blending:qn,depthWrite:!1,side:Oe});for(let u=0;u<2;u++){const d=new ft(t,this.flameOuterMat),p=new ft(e,this.flameCoreMat);this.flameOuterMeshes.push(d),this.flameCoreMeshes.push(p),this.exhaustGroup.add(d,p)}this.exhaustLight=new Na("#32e4ff",0,14,1.8),this.exhaustGroup.add(this.exhaustLight);const n=new Qo(.36,1),i=new Rn({color:"#dfe5ea",transparent:!0,opacity:.36,depthWrite:!1});this.smokeMesh=new gn(n,i,As),this.smokeMesh.frustumCulled=!1,this.smokeMesh.renderOrder=4;for(let u=0;u<As;u++)this.smokePool.push({active:!1,pos:new I(0,-9999,0),vel:new I,age:0,maxAge:.7,baseScale:1,color:this.cSmoke.clone()}),this.tmpMat.makeScale(0,0,0),this.smokeMesh.setMatrixAt(u,this.tmpMat);this.smokeMesh.instanceMatrix.needsUpdate=!0,this.root.add(this.smokeMesh);const o=new It(.055,.055,.42),r=new Rn({color:"#ffffff",transparent:!0,opacity:.95,blending:qn,depthWrite:!1});this.sparkMesh=new gn(o,r,Cs),this.sparkMesh.frustumCulled=!1,this.sparkMesh.renderOrder=5;for(let u=0;u<Cs;u++)this.sparkPool.push({active:!1,pos:new I(0,-9999,0),vel:new I,age:0,maxAge:.32,baseScale:1,color:this.cAmber.clone()}),this.tmpMat.makeScale(0,0,0),this.sparkMesh.setMatrixAt(u,this.tmpMat),this.sparkMesh.setColorAt(u,this.cAmber);this.sparkMesh.instanceMatrix.needsUpdate=!0,this.sparkMesh.instanceColor&&(this.sparkMesh.instanceColor.needsUpdate=!0),this.root.add(this.sparkMesh);const a=gc*2;this.skidPositions=new Float32Array(a*4*3),this.skidAlphas=new Float32Array(a*4);const c=[];for(let u=0;u<a;u++){const d=u*4;c.push(d,d+2,d+1,d+1,d+2,d+3)}this.skidGeo=new Ce,this.skidGeo.setAttribute("position",new ue(this.skidPositions,3)),this.skidGeo.setAttribute("aAlpha",new ue(this.skidAlphas,1)),this.skidGeo.setIndex(c);const l=new Qe({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,vertexShader:`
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
      `});this.skidMesh=new ft(this.skidGeo,l),this.skidMesh.frustumCulled=!1,this.skidMesh.renderOrder=2,this.root.add(this.skidMesh)}attachToRig(t){this.activeType=t.type;const e=mc[t.type];t.bodyGroup.add(this.exhaustGroup);for(let i=0;i<2;i++){const o=e.exhausts[Math.min(i,e.exhausts.length-1)];this.flameOuterMeshes[i].position.copy(o),this.flameCoreMeshes[i].position.copy(o)}const n=e.exhausts[0].clone().lerp(e.exhausts[e.exhausts.length-1],.5);this.exhaustLight.position.set(n.x,n.y+.12,n.z+.6),this.clearSkidHistory()}clearSkidHistory(){this.prevWheelWorld[0]=null,this.prevWheelWorld[1]=null}clearAll(){this.clearSkidHistory(),this.skidAlphas.fill(0),this.skidGeo.attributes.aAlpha.needsUpdate=!0;for(let t=0;t<As;t++)this.smokePool[t].active=!1,this.tmpMat.makeScale(0,0,0),this.smokeMesh.setMatrixAt(t,this.tmpMat);this.smokeMesh.instanceMatrix.needsUpdate=!0;for(let t=0;t<Cs;t++)this.sparkPool[t].active=!1,this.tmpMat.makeScale(0,0,0),this.sparkMesh.setMatrixAt(t,this.tmpMat);this.sparkMesh.instanceMatrix.needsUpdate=!0}update(t,e,n,i,o){const r=Math.min(t,.05),a=mc[this.activeType],c=i.nitroTimer>.01,l=i.miniBoostTimer>.01,u=c?i.cwwBoostActive?1.35:1:l?.68:0;if(this.exhaustGroup.visible=u>.01&&!o,this.exhaustGroup.visible){const m=.86+Math.sin(e*62)*.14+Math.cos(e*95)*.08,h=u*(.9+m*.45),x=(.78+u*.36)*(.92+m*.12),M=i.cwwBoostActive?this.cCww:c?this.cCyan:this.cAmber,_=c||i.cwwBoostActive?this.cCoreBlue:this.cCoreWarm;this.flameOuterMat.color.copy(M),this.flameOuterMat.opacity=at(.68*u,0,.88),this.flameCoreMat.color.copy(_),this.flameCoreMat.opacity=at(.85*u,0,.96);for(let E=0;E<2;E++){const w=.94+Math.sin(e*55+E*2.1)*.1;this.flameOuterMeshes[E].scale.set(x,x,h*w),this.flameCoreMeshes[E].scale.set(x*.9,x*.9,h*.88*w)}this.exhaustLight.color.copy(M),this.exhaustLight.intensity=u*(6.5+m*3.5)}else this.exhaustLight.intensity=0;if(this.tmpBack.set(0,0,1).applyQuaternion(i.quaternion).normalize(),this.tmpRight.set(1,0,0).applyQuaternion(i.quaternion).normalize(),i.driftIntensity>.18&&i.speedMs>9){for(this.smokeAccum+=r*Et(26,62,i.driftIntensity);this.smokeAccum>=1;){this.smokeAccum-=1;for(const x of a.rearWheels)this.tmpPos.copy(x),n.bodyGroup.localToWorld(this.tmpPos),this.spawnSmoke(this.tmpPos,this.tmpBack,this.tmpRight,i.driftDir,i.driftIntensity)}const m=i.driftTier>=2?120:i.driftTier===1?76:36;this.sparkAccum+=r*m*i.driftIntensity;const h=i.driftTier>=2?this.cCyan:this.cAmber;for(;this.sparkAccum>=1;){this.sparkAccum-=1;for(const x of a.rearWheels)this.tmpPos.copy(x),n.bodyGroup.localToWorld(this.tmpPos),this.spawnSpark(this.tmpPos,this.tmpBack,this.tmpRight,i.driftDir,h,i.speedMs)}if(this.skidEmitTimer+=r,this.skidEmitTimer>=.028){this.skidEmitTimer=0;for(let x=0;x<a.rearWheels.length;x++){const M=a.rearWheels[x].clone();n.bodyGroup.localToWorld(M),M.y=i.roadSample.position.y+.045;const _=this.prevWheelWorld[x];_&&_.distanceToSquared(M)<16&&_.distanceToSquared(M)>.04&&this.pushSkidQuad(_,M,a.skidWidth,i.driftIntensity),this.prevWheelWorld[x]=M}}}else this.clearSkidHistory(),this.smokeAccum=0,this.sparkAccum=0;let d=!1;for(let m=0;m<this.skidAlphas.length;m++)this.skidAlphas[m]>.004&&(this.skidAlphas[m]=Math.max(0,this.skidAlphas[m]-r*.09),d=!0);d&&(this.skidGeo.attributes.aAlpha.needsUpdate=!0);let p=!1;for(let m=0;m<As;m++){const h=this.smokePool[m];if(!h.active)continue;if(p=!0,h.age+=r,h.age>=h.maxAge){h.active=!1,this.tmpMat.makeScale(0,0,0),this.smokeMesh.setMatrixAt(m,this.tmpMat);continue}const x=h.age/h.maxAge;h.pos.addScaledVector(h.vel,r),h.vel.multiplyScalar(Math.exp(-2.8*r)),h.vel.y+=1.6*r;const M=h.baseScale*(.45+x*2.15)*(1-x*x*.72);this.tmpQuat.setFromEuler(new ln(x*2,x*3,0)),this.tmpScale.set(M,M*.78,M),this.tmpMat.compose(h.pos,this.tmpQuat,this.tmpScale),this.smokeMesh.setMatrixAt(m,this.tmpMat)}p&&(this.smokeMesh.instanceMatrix.needsUpdate=!0);let f=!1;const g=new I(0,1,0),v=new le;for(let m=0;m<Cs;m++){const h=this.sparkPool[m];if(!h.active)continue;if(f=!0,h.age+=r,h.age>=h.maxAge){h.active=!1,this.tmpMat.makeScale(0,0,0),this.sparkMesh.setMatrixAt(m,this.tmpMat);continue}const x=h.age/h.maxAge;h.pos.addScaledVector(h.vel,r),h.vel.y-=11.5*r;const M=h.baseScale*(1-x*.8);v.lookAt(h.pos,h.pos.clone().add(h.vel),g),this.tmpQuat.setFromRotationMatrix(v),this.tmpScale.set(M*.75,M*.75,M*1.45),this.tmpMat.compose(h.pos,this.tmpQuat,this.tmpScale),this.sparkMesh.setMatrixAt(m,this.tmpMat)}f&&(this.sparkMesh.instanceMatrix.needsUpdate=!0)}spawnSmoke(t,e,n,i,o){const r=this.smokePool[this.smokeCursor];this.smokeCursor=(this.smokeCursor+1)%As,r.active=!0,r.age=0,r.maxAge=.48+Math.random()*.34,r.baseScale=(.62+Math.random()*.55)*(.7+o*.45),r.pos.copy(t).addScaledVector(n,(Math.random()-.5)*.25),r.pos.y+=.14,r.vel.copy(e).multiplyScalar(2.4+Math.random()*2.8).addScaledVector(n,-i*(1.2+Math.random()*2.4)),r.vel.y=.65+Math.random()*1.1}spawnSpark(t,e,n,i,o,r){const a=this.sparkCursor,c=this.sparkPool[a];this.sparkCursor=(this.sparkCursor+1)%Cs,c.active=!0,c.age=0,c.maxAge=.16+Math.random()*.2,c.baseScale=.72+Math.random()*.65,c.pos.copy(t),c.pos.y+=.08,c.vel.copy(e).multiplyScalar(at(r*.42,6,18)+Math.random()*5).addScaledVector(n,-i*(2.2+Math.random()*4.5)+(Math.random()-.5)*2.4),c.vel.y=1.4+Math.random()*3.4,this.sparkMesh.setColorAt(a,o),this.sparkMesh.instanceColor&&(this.sparkMesh.instanceColor.needsUpdate=!0)}pushSkidQuad(t,e,n,i){const o=e.x-t.x,r=e.z-t.z,a=Math.hypot(o,r)||1,c=-r/a*(n*.5),l=o/a*(n*.5),u=gc*2,d=this.skidHead;this.skidHead=(this.skidHead+1)%u;const p=d*4,f=this.skidPositions,g=(m,h,x,M,_)=>{f[m*3]=h,f[m*3+1]=x,f[m*3+2]=M,this.skidAlphas[m]=_},v=at(i*.95,.25,1);g(p,t.x-c,t.y,t.z-l,v),g(p+1,t.x+c,t.y,t.z+l,v),g(p+2,e.x-c,e.y,e.z-l,v),g(p+3,e.x+c,e.y,e.z+l,v),this.skidGeo.attributes.position.needsUpdate=!0,this.skidGeo.attributes.aAlpha.needsUpdate=!0}dispose(){this.flameOuterMat.dispose(),this.flameCoreMat.dispose();for(const t of this.flameOuterMeshes)t.geometry.dispose();for(const t of this.flameCoreMeshes)t.geometry.dispose();this.smokeMesh.geometry.dispose(),this.smokeMesh.material.dispose(),this.sparkMesh.geometry.dispose(),this.sparkMesh.material.dispose(),this.skidGeo.dispose(),this.skidMesh.material.dispose()}}function vc(s,t,e){const n=$s.find(i=>i.id===t)??$s[0];return s==="moto"?tv(n,e):s==="coach"?ev(n,e):Qg(n,e)}function nl(s){const t=document.createElement("canvas");t.width=512,t.height=192;const e=t.getContext("2d"),n=new ge(t);n.colorSpace=$e;let i="";const o=(r,a,c,l,u)=>{const d=Math.round(r),p=Math.round(a),f=Math.round(l*12),g=`${d}|${p}|${c?1:0}|${f}|${u?1:0}`;if(g===i)return;i=g,e.fillStyle="#090d10",e.fillRect(0,0,512,192),e.strokeStyle="rgba(220, 232, 236, 0.14)",e.lineWidth=3,e.beginPath(),e.roundRect(8,8,496,176,36),e.stroke();const v=(m,h,x,M,_)=>{e.strokeStyle="rgba(255,255,255,0.12)",e.lineWidth=10,e.lineCap="round",e.beginPath(),e.arc(m,h,x,Math.PI*.78,Math.PI*2.22),e.stroke(),e.strokeStyle=_,e.beginPath(),e.arc(m,h,x,Math.PI*.78,Math.PI*(.78+1.44*Math.min(1,Math.max(0,M)))),e.stroke()};v(118,102,54,r/145,s),v(394,102,54,.18+l*.82,"#69b87a"),e.fillStyle="#f2f4f2",e.textAlign="center",e.textBaseline="middle",e.font='600 44px "Barlow Semi Condensed", sans-serif',e.fillText(String(d),118,96),e.fillStyle="#9aa8ae",e.font='500 15px "Barlow", sans-serif',e.fillText("KM/H",118,130),e.fillStyle="#f2f4f2",e.font='600 32px "Barlow Semi Condensed", sans-serif',e.fillText(String(p),394,96),e.fillStyle="#9aa8ae",e.font='500 15px "Barlow", sans-serif',e.fillText("ALT M",394,128),e.fillStyle="#8fa0a8",e.font='600 16px "Barlow", sans-serif',e.fillText("台14甲 · WULING",256,56),c?(e.fillStyle="rgba(232, 168, 37, 0.18)",e.strokeStyle="#e8a825",e.lineWidth=2,e.beginPath(),e.roundRect(190,82,132,34,17),e.fill(),e.stroke(),e.fillStyle="#f5c242",e.font='600 15px "Barlow", sans-serif',e.fillText("AUTOSTEER",256,100)):(e.fillStyle="rgba(240, 244, 242, 0.08)",e.beginPath(),e.roundRect(198,82,116,34,17),e.fill(),e.fillStyle="#a9b4b8",e.font='500 15px "Barlow", sans-serif',e.fillText("MANUAL",256,100)),e.fillStyle=u?"#64b8ff":"rgba(255,255,255,0.22)",e.font='600 14px "Barlow", sans-serif',e.fillText(u?"HEADLIGHTS ON":"LIGHTS AUTO",256,146),n.needsUpdate=!0};return o(0,3e3,!0,.3,!1),{texture:n,update:o}}function Ph(s,t="#f4f5f2",e="#161a1e"){const n=document.createElement("canvas");n.width=256,n.height=96;const i=n.getContext("2d");i.fillStyle=t,i.fillRect(0,0,256,96),i.strokeStyle="#20262b",i.lineWidth=5,i.strokeRect(4,4,248,88),i.fillStyle=e,i.font='700 48px "Barlow Semi Condensed", sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(s,128,52);const o=new ge(n);return o.colorSpace=$e,o}function Jo(s,t,e,n){const i=new se,o=new de(s,s,t,24);o.rotateZ(Math.PI*.5);const r=new ft(o,e);r.castShadow=!0;const a=new de(s*.64,s*.64,t+.015,16);a.rotateZ(Math.PI*.5);const c=new ft(a,n),l=new It(t+.024,s*1.12,s*.14);for(let u=0;u<3;u++){const d=new ft(l,e);d.rotation.x=u/3*Math.PI,i.add(d)}return i.add(r,c),i}function il(s,t,e,n,i){const o=new sf(16773590,0,110,Math.PI*.27,.58,1.35);o.position.set(0,1.05,-1.8);const r=new Le;r.position.set(0,-1.4,-28),s.add(o,r),o.target=r;const a=new Te(n,i);a.rotateX(-Math.PI*.5);const c=new Rn({map:t.headlightBeam,color:new z("#fff4dc"),transparent:!0,opacity:0,blending:qn,depthWrite:!1}),l=new ft(a,c);l.position.set(0,.14,-i*.5-1.45),l.renderOrder=4,s.add(l);const u=new qo({map:t.lightGlow,color:new z("#fff2d4"),transparent:!0,opacity:0,blending:qn,depthWrite:!1});for(const d of e){const p=new Ps(u);p.position.copy(d),p.scale.set(.85,.85,.85),s.add(p)}return{spot:o,beamMat:c,spriteMat:u,dispose:()=>{a.dispose(),c.dispose(),u.dispose()}}}function Qg(s,t){const e=new se,n=new se,i=new se,o=new se;e.add(n),n.add(i,o);const r=new kt({color:new z(s.hex),metalness:s.metalness,roughness:s.roughness}),a=new kt({color:"#171b1f",roughness:.55,metalness:.25}),c=new kt({color:"#1b242c",roughness:.1,metalness:.82,transparent:!0,opacity:.88}),l=new kt({color:"#1d2023",roughness:.86,metalness:.05}),u=new kt({color:"#cfd5dc",roughness:.26,metalness:.84}),d=new kt({color:"#ffffff",emissive:"#fff3d6",emissiveIntensity:.6,roughness:.15}),p=new kt({color:"#9c1616",emissive:"#ff2424",emissiveIntensity:.45,roughness:.2}),f=new cs;f.moveTo(-2.06,.34),f.lineTo(-2.12,.88),f.quadraticCurveTo(-1.85,.96,-1.1,.95),f.lineTo(.88,.92),f.quadraticCurveTo(1.6,.84,2.08,.64),f.quadraticCurveTo(2.18,.52,2.12,.32),f.lineTo(-2.06,.34);const g=new Ei(f,{depth:1.72,bevelEnabled:!0,bevelThickness:.09,bevelSize:.07,bevelSegments:4});g.translate(0,0,-.86),g.rotateY(Math.PI*.5);const v=new ft(g,r);v.castShadow=!0,v.receiveShadow=!0,i.add(v);const m=new cs;m.moveTo(-1.62,.92),m.quadraticCurveTo(-.88,1.35,-.15,1.36),m.quadraticCurveTo(.38,1.34,.86,.92),m.lineTo(-1.62,.92);const h=new Ei(m,{depth:1.24,bevelEnabled:!0,bevelThickness:.1,bevelSize:.06,bevelSegments:4});h.translate(0,0,-.62),h.rotateY(Math.PI*.5);const x=new ft(h,r);x.castShadow=!0,i.add(x);const M=new ft(new It(1.44,.28,.24),a);M.position.set(0,.38,2.14);const _=new ft(new It(1.82,.18,3.85),a);_.position.set(0,.32,.02),i.add(M,_);const E=new ft(new Te(1.12,.62),c);E.position.set(0,1.15,1.26),E.rotation.x=-.96,i.add(E);const w=new ft(new Te(1.16,.68),c);w.position.set(0,1.14,-.62),w.rotation.x=-.88,w.rotation.y=Math.PI,i.add(w);for(const $ of[-1,1]){const dt=new ft(new Te(1.52,.29),c);dt.position.set($*.725,1.12,.18),dt.rotation.y=$*Math.PI*.5,i.add(dt)}for(const $ of[-1,1]){const dt=new ft(new It(.22,.055,.12),a);dt.position.set($*.94,.96,-.52);const bt=new ft(new It(.18,.11,.15),r);bt.position.set($*1.03,.98,-.5),i.add(dt,bt)}for(const $ of[-1,1]){const dt=new ft(new It(.42,.085,.12),d);dt.position.set($*.64,.68,-2.14),dt.rotation.y=$*-.18,i.add(dt)}const A=new ft(new It(1.66,.14,.08),a);A.position.set(0,.82,2.2),i.add(A);for(const $ of[-1,1]){const dt=new ft(new It(.52,.085,.05),p);dt.position.set($*.54,.82,2.23),i.add(dt)}const T=new ft(new de(.055,.055,.03,16),u);T.rotation.x=Math.PI*.5,T.position.set(0,.82,2.24),i.add(T);const S=Ph("TW-3275","#f5d238","#15181c"),y=new kt({map:S,roughness:.42}),P=new ft(new Te(.54,.19),y);P.position.set(0,.57,2.245),i.add(P);const k=[],U=[],q=[{x:-.89,z:-1.34,front:!0},{x:.89,z:-1.34,front:!0},{x:-.9,z:1.32,front:!1},{x:.9,z:1.32,front:!1}];for(const $ of q){const dt=new se;dt.position.set($.x,.35,$.z);const bt=Jo(.35,.24,l,u);dt.add(bt),n.add(dt),$.front&&k.push(dt),U.push(bt)}const B=nl("#5bc4f5"),Y=new kt({color:"#15191d",roughness:.78}),N=new ft(new It(1.56,.34,.52),Y);N.position.set(0,.82,-.78),o.add(N);const R=new ft(new It(1.52,.06,1.05),r);R.position.set(0,.85,-1.55),R.rotation.x=.08,o.add(R);const G=new Rn({map:B.texture}),V=new ft(new Te(.42,.155),G);V.position.set(-.34,.95,-.62),V.rotation.x=-.18,o.add(V);const H=new se;H.position.set(-.34,.92,-.36),H.rotation.x=-.34;const L=new ft(new Js(.165,.02,10,28),a),K=new ft(new de(.05,.05,.035,14),a);K.rotation.x=Math.PI*.5;const W=new ft(new It(.3,.028,.02),u),Z=new ft(new It(.032,.14,.02),u);Z.position.y=-.08,H.add(L,K,W,Z),o.add(H);for(const $ of[-1,1]){const dt=new ft(new It(.065,.58,.075),a);dt.position.set($*.74,1.15,-.58),dt.rotation.x=.62,dt.rotation.z=$*.14,o.add(dt)}o.visible=!1;const ot=il(n,t,[new I(-.64,.66,-2.2),new I(.64,.66,-2.2)],7.8,38);return{type:"coupe",root:e,bodyGroup:n,cockpitGroup:o,exteriorGroup:i,steeringWheel:H,frontWheelPivots:k,spinningWheels:U,cockpitAnchor:new I(-.34,1.13,.04),hoodAnchor:new I(0,1.14,-.92),chaseOffset:new I(0,2.25,5.75),chaseLookOffset:new I(0,1.05,-8),halfWidth:1.02,setPaint:$=>{r.color.set($.hex),r.metalness=$.metalness,r.roughness=$.roughness},setLights:($,dt,bt)=>{const wt=$?1:0,Lt=.55+bt*1.15;d.emissiveIntensity=$?2.4:.25,ot.spot.intensity=wt*(24+bt*78),ot.beamMat.opacity=wt*(.28+bt*.52),ot.spriteMat.opacity=wt*(.42+bt*.45),p.emissiveIntensity=dt?3.2:$?1.25*Lt:.25},updateDashboard:B.update,setCockpitViewMode:$=>{o.visible=$,i.visible=!$},dispose:()=>{ot.dispose(),B.texture.dispose(),S.dispose()}}}function tv(s,t){const e=new se,n=new se,i=new se,o=new se;e.add(n),n.add(i,o);const r=new kt({color:new z(s.hex),metalness:s.metalness,roughness:s.roughness}),a=new kt({color:"#14181c",roughness:.48,metalness:.35}),c=new kt({color:"#121820",roughness:.08,metalness:.85,transparent:!0,opacity:.9}),l=new kt({color:"#1b1e21",roughness:.86}),u=new kt({color:"#d7dce2",roughness:.28,metalness:.82}),d=new kt({color:"#ffffff",emissive:"#fff4da",emissiveIntensity:.8}),p=new kt({color:"#9e1616",emissive:"#ff2626",emissiveIntensity:.5}),f=new cs;f.moveTo(-.96,.46),f.lineTo(-1.08,.96),f.quadraticCurveTo(-.68,1.06,-.12,1.38),f.quadraticCurveTo(.48,1.44,.92,.96),f.quadraticCurveTo(1.22,.72,1.15,.44),f.lineTo(-.96,.46);const g=new Ei(f,{depth:.44,bevelEnabled:!0,bevelThickness:.15,bevelSize:.09,bevelSegments:4});g.translate(0,0,-.22),g.rotateY(Math.PI*.5);const v=g.attributes.position;for(let G=0;G<v.count;G++){const V=v.getZ(G);if(V>.2){const H=1-Math.min(.42,(V-.2)*.36);v.setX(G,v.getX(G)*H)}}g.computeVertexNormals();const m=new ft(g,r);m.castShadow=!0,i.add(m);const h=new Ai(.42,18,14);h.scale(.88,1.04,1.52);const x=new ft(h,c);x.position.set(0,1.18,-.16),i.add(x);const M=new ft(new It(.3,.1,.08),d);M.position.set(0,.76,-1.24);const _=new ft(new It(.24,.46,.08),a);_.position.set(0,.76,1.15);const E=new ft(new It(.22,.1,.05),p);E.position.set(0,.94,1.19),i.add(M,_,E);const w=new se;w.position.set(0,.34,-.84);const A=Jo(.34,.19,l,u);w.add(A);const T=Jo(.35,.24,l,u);T.position.set(0,.35,.82),n.add(w,T);const S=nl("#38c7f4"),y=new kt({color:"#252c34",roughness:.45,metalness:.38}),P=new ft(new It(.76,.24,.22),y);P.position.set(0,.995,-.88),P.rotation.x=-.24,o.add(P);const k=new ft(new It(.72,.032,.18),y);k.position.set(0,1.115,-.84),k.rotation.x=-.14,o.add(k);const U=new Rn({map:S.texture}),q=new ft(new Te(.56,.21),U);q.position.set(0,1.03,-.755),q.rotation.x=-.2,o.add(q);const B=new kt({color:"#88a8be",emissive:"#3b5266",emissiveIntensity:.32,roughness:.08,metalness:.88});for(const G of[-1,1]){const V=new ft(new It(.32,.032,.045),y);V.position.set(G*.46,.99,-.82),V.rotation.z=G*.34;const H=new ft(new It(.19,.105,.038),y);H.position.set(G*.62,1.075,-.8),H.rotation.y=G*-.18;const L=new ft(new Te(.16,.08),B);L.position.set(G*.62,1.075,-.778),L.rotation.y=G*-.18,o.add(V,H,L)}const Y=new se;Y.position.set(0,.84,-.64);const N=new ft(new de(.018,.018,.56,10),y);N.rotation.z=Math.PI*.5,Y.add(N),o.add(Y),o.visible=!1;const R=il(n,t,[new I(0,.76,-1.3)],6.6,40);return{type:"moto",root:e,bodyGroup:n,cockpitGroup:o,exteriorGroup:i,steeringWheel:Y,frontWheelPivots:[w],spinningWheels:[A,T],cockpitAnchor:new I(0,1.21,-.1),hoodAnchor:new I(0,1.12,-.85),chaseOffset:new I(0,1.85,4.35),chaseLookOffset:new I(0,.92,-8),halfWidth:.62,setPaint:G=>{r.color.set(G.hex),r.metalness=G.metalness,r.roughness=G.roughness},setLights:(G,V,H)=>{const L=G?1:0;d.emissiveIntensity=G?2.6:.25,R.spot.intensity=L*(26+H*82),R.beamMat.opacity=L*(.34+H*.54),R.spriteMat.opacity=L*(.45+H*.45),p.emissiveIntensity=V?3.2:G?1.35:.25},updateDashboard:S.update,setCockpitViewMode:G=>{o.visible=G,i.visible=!G},dispose:()=>{R.dispose(),S.texture.dispose()}}}function ev(s,t){const e=new se,n=new se,i=new se,o=new se;e.add(n),n.add(i,o);const r=new kt({color:new z(s.hex),metalness:s.metalness*.7,roughness:s.roughness+.06}),a=new kt({color:"#1a1f24",roughness:.55}),c=new kt({color:"#1b2024",emissive:"#f5b868",emissiveIntensity:0,roughness:.1,metalness:.75}),l=new kt({color:"#1d2023",roughness:.88}),u=new kt({color:"#cfd6dc",roughness:.3,metalness:.8}),d=new kt({color:"#ffffff",emissive:"#fff2d0",emissiveIntensity:.6}),p=new kt({color:"#9c1616",emissive:"#ff2222",emissiveIntensity:.4}),f=new cs;f.moveTo(-4.7,.5),f.lineTo(-4.75,3.15),f.quadraticCurveTo(-4.65,3.35,-4.35,3.35),f.lineTo(3.95,3.35),f.quadraticCurveTo(4.65,3.32,4.78,2.55),f.lineTo(4.85,.85),f.quadraticCurveTo(4.82,.5,4.5,.5),f.lineTo(-4.7,.5);const g=new Ei(f,{depth:2.26,bevelEnabled:!0,bevelThickness:.12,bevelSize:.1,bevelSegments:3});g.translate(0,0,-1.13),g.rotateY(Math.PI*.5);const v=new ft(g,r);v.castShadow=!0,v.receiveShadow=!0,i.add(v);const m=new ft(new It(1.5,.24,3.2),r);m.position.set(0,3.52,-.4),i.add(m);const h=new ft(new It(2.34,1.85,.18),c);h.position.set(0,2.22,-4.84),h.rotation.x=.08;const x=new ft(new It(2.54,1.28,7.6),c);x.position.set(0,2.38,-.2);const M=new ft(new It(2.42,.26,9.2),a);M.position.set(0,.52,0),i.add(h,x,M);for(const V of[-1,1]){const H=new ft(new It(.16,.42,.18),a);H.position.set(V*1.42,2.35,-4.75);const L=new ft(new It(.28,.06,.08),a);L.position.set(V*1.32,2.52,-4.7),i.add(H,L)}for(const V of[-1,1]){const H=new ft(new It(.45,.14,.1),d);H.position.set(V*.84,.92,-4.92);const L=new ft(new It(.42,.22,.08),p);L.position.set(V*.92,1.15,4.84),i.add(H,L)}const _=Ph("KKB-3275","#f3f4f2","#171c22"),E=new kt({map:_,roughness:.45}),w=new ft(new Te(.62,.22),E);w.position.set(0,.88,4.86),i.add(w);const A=[],T=[],S=[{x:-1.16,z:-2.85,front:!0},{x:1.16,z:-2.85,front:!0},{x:-1.16,z:2.55,front:!1},{x:1.16,z:2.55,front:!1}];for(const V of S){const H=new se;H.position.set(V.x,.5,V.z);const L=Jo(.5,.34,l,u);H.add(L),n.add(H),V.front&&A.push(H),T.push(L)}const y=nl("#e8a825"),P=new kt({color:"#1b2024",roughness:.78}),k=new ft(new It(2.32,.38,.72),P);k.position.set(0,1.72,-4.42),o.add(k);const U=new Rn({map:y.texture}),q=new ft(new Te(.48,.18),U);q.position.set(-.62,1.92,-4.34),q.rotation.x=-.35,o.add(q);const B=new se;B.position.set(-.62,1.88,-3.96),B.rotation.x=-.78;const Y=new ft(new Js(.22,.022,10,28),a),N=new ft(new It(.42,.032,.02),a);B.add(Y,N),o.add(B);const R=new ft(new It(2.38,.18,.36),a);R.position.set(0,2.86,-4.45),o.add(R);for(const V of[-1,1]){const H=new ft(new It(.09,1.25,.09),a);H.position.set(V*1.14,2.34,-4.46),o.add(H)}o.visible=!1;const G=il(n,t,[new I(-.84,.92,-5),new I(.84,.92,-5)],9.2,44);return G.spot.position.set(0,1.25,-4.6),G.spot.target.position.set(0,-1.6,-34),{type:"coach",root:e,bodyGroup:n,cockpitGroup:o,exteriorGroup:i,steeringWheel:B,frontWheelPivots:A,spinningWheels:T,cockpitAnchor:new I(-.62,2.32,-3.55),hoodAnchor:new I(0,2.1,-4.85),chaseOffset:new I(0,4.1,10.6),chaseLookOffset:new I(0,1.9,-10),halfWidth:1.28,setPaint:V=>{r.color.set(V.hex),r.metalness=V.metalness*.7,r.roughness=V.roughness+.06},setLights:(V,H,L)=>{const K=V?1:0;d.emissiveIntensity=V?2.4:.25,G.spot.intensity=K*(30+L*88),G.beamMat.opacity=K*(.3+L*.52),G.spriteMat.opacity=K*(.45+L*.45),p.emissiveIntensity=H?3.2:V?1.3:.25,c.emissiveIntensity=V?.14+L*.34:0},updateDashboard:y.update,setCockpitViewMode:V=>{o.visible=V,i.visible=!V},dispose:()=>{G.dispose(),y.texture.dispose(),_.dispose()}}}const En=2320,Mc=Math.cos(.35),xc=Math.sin(.35),yc=.8,_c=.6,Sc=["南湖大山","中央尖山","奇萊北峰","合歡主峰","奇萊主山","畢祿山","屏風山","合歡北峰","石門山","志佳陽大山","無明山","鈴鳴山","閂山","審馬陣山","巴巴山","馬比杉山","雪山東峰","品田山","桃山","池有山","白姑大山","能高主峰","守城大山","合歡東峰"];class Dh{noise;warpNoise;detailNoise;seedInt;constructor(t){this.seedInt=nr(t),this.noise=new Go(this.seedInt),this.warpNoise=new Go(this.seedInt^1798476197),this.detailNoise=new Go(this.seedInt^739982445)}evalMusgraveMountain(t,e){let n=0,i=.54,o=0,r=1,a=t,c=e,l=0,u=0,d=0,p=0;for(let h=0;h<6;h++){const x=at(this.noise.sample(a,c)*1.48,-1,1);let M=1-Math.abs(x);M=M*M;const _=M*r;n+=_*i,o+=i,h<2?(l+=M*i,u+=i):(d+=_*i,p+=i),r=at(_*1.72+.16,.16,1);const E=(yc*a-_c*c)*2.08+7.13,w=(_c*a+yc*c)*2.08-4.37;a=E,c=w,i*=.51}const f=at(n/o,0,1),g=at(l/u,0,1),v=at(d/p,0,1),m=at(1-g,0,1);return{ridge:f,macroRidge:g,fineSpurs:v,valleyTrough:m}}sampleFast(t,e){const n=t*Mc-e*xc,i=t*xc+e*Mc,o=this.warpNoise.fbm(n*52e-5+4.7,i*44e-5-8.3,3)*380,r=this.warpNoise.fbm(n*44e-5-13.1,i*52e-5+6.9,3)*380,a=n+o,c=i+r,l=this.warpNoise.fbm(a*.00165-6.2,c*.00165+11.4,2)*84,u=this.warpNoise.fbm(a*.00165+15.8,c*.00165-5.3,2)*84,d=a+l,p=c+u,f=this.detailNoise.fbm(t*28e-5+4.3,e*28e-5-7.1,3),g=this.detailNoise.fbm(t*24e-5-14.2,e*24e-5+9.6,3),v=at(.5+f*.72,0,1),m=Ht(.06,.5,g+(.48-v)*.28),h=Ht(-.04,.45,v-.34-g*.25),x=Ht(.45,.9,1-v)*(1-m*.65),M=this.evalMusgraveMountain(d*.00138,p*86e-5),_=this.evalMusgraveMountain(d*.00172+19.4,p*.00148-11.7),E=this.detailNoise.iqMountainFbm(d*.0012-5.4,p*.0012+8.9,4,1.05),w=M.ridge*.76+_.ridge*.16+E*.14,A=M.macroRidge*.78+_.macroRidge*.22,T=Et(185,110,x)+h*42+this.detailNoise.fbm(t*38e-5-7.1,e*38e-5+5.2,2)*28,S=Math.pow(at(w,0,1.15),1.18),y=Et(395,495,v)*Et(1,1.08,m),P=Ht(.68,.96,M.valleyTrough),k=Ht(.72,.96,1-M.fineSpurs)*Ht(.25,.78,M.valleyTrough),U=P*54+k*26,q=Math.max(0,S*y-U),B=Ht(.32,.09,w)*Ht(.58,.88,M.valleyTrough),Y=Math.abs(this.noise.sample(d*.00138,p*86e-5)),N=Y*460+(1-B)*220,R=Ht(.085,.012,Y)*Ht(.18,.55,B),G=at(k*Ht(.28,.65,w)*(.42+m*.58),0,1),V=at(Math.max(R,G*.65),0,1),H=R*2.6+G*1.4,L=x*Ht(.42,.78,B)*(1-R*.6),K=T+q-H,W=at(A*.6+M.fineSpurs*.4,0,1),Z=this.detailNoise.fbm(d*.0022+13.7,p*.0022-9.4,3),ot=Ht(355,515,K)*Ht(.46,.78,w)*Ht(-.18,.28,Z),$=Ht(.1,.42,Z)*k*Ht(245,420,K),dt=at(ot*1+$*.9,0,1);return{y:K,streamMask:V,waterfallMask:G,uFactor:x,alluvialFloorMask:L,ridgeMask:W,gorgeFactor:m,alpineGrassFactor:h,screeMask:dt,majorValleyDistM:N,valleyFloorY:T}}evalDendriticGully(t,e,n,i,o,r){const a=Math.hypot(n,i),c=Ht(.16,.48,a)*(1-o*.94)*(1-r*.8);let l=0,u=0;if(c>.01&&a>.02){const p=-n/a,f=-i/a,g=-f,v=p,m=t*g+e*v,h=t*p+e*f,x=this.noise.fbm(t*.0105+3.1,e*.0105-5.7,2)*22,M=(m+x)*.092+Math.sin(h*.02)*.85,_=1-Math.abs(Math.sin(M)),E=Math.pow(1-_,1.55),w=this.noise.fbm(t*.023-11.2,e*.023+8.4,2)*9.5,A=(m*2+h*.45+w)*.105,T=1-Math.abs(Math.sin(A)),S=Math.pow(1-T,1.7)*(.35+.65*E);u=at((E*.66+S*.34)*c,0,1),l=(E*4.2+S*1.8)*c}const d=this.noise.fbm(t*.022,e*.022,2)*(1+.8*(1-o));return{depth:l,gullyMask:u,fineMicro:d}}sample(t,e){const n=this.sampleFast(t,e),i=14,o=this.sampleFast(t+i,e).y,r=this.sampleFast(t,e+i).y,a=(o-n.y)/i,c=(r-n.y)/i,l=this.evalDendriticGully(t,e,a,c,n.alluvialFloorMask,n.streamMask);return{...n,y:n.y-l.depth+l.fineMicro,gullyMask:l.gullyMask}}sampleHeight(t,e){return this.sampleFast(t,e).y}getPeaksInBounds(t,e,n,i){const o=[],a=Math.floor(t/480)-1,c=Math.floor(e/480)+1,l=Math.floor(n/480)-1,u=Math.floor(i/480)+1;for(let d=l;d<=u;d++)for(let p=a;p<=c;p++){let f=(p+.5)*480,g=(d+.5)*480,v=-1e9;for(let E=-180;E<=180;E+=90)for(let w=-180;w<=180;w+=90){const A=f+w,T=g+E,S=this.sampleFast(A,T).y;S>v&&(v=S,f=A,g=T)}let m=!0;for(let E=0;E<8;E++){const w=E/8*Math.PI*2;if(this.sampleFast(f+Math.cos(w)*110,g+Math.sin(w)*110).y>v-2.5){m=!1;break}}if(!m||f<t||f>e||g<n||g>i)continue;const h=Math.round(En+v);if(h<2700)continue;let x=!1;for(const E of o)if(Math.hypot(E.x-f,E.z-g)<340){x=!0;break}if(x)continue;const M=Math.abs(Math.imul(p,73856093)^Math.imul(d,19349663)^this.seedInt),_=Sc[M%Sc.length];o.push({id:`${p},${d}`,name:_,x:f,z:g,altitudeMeters:h})}return o}}const nv=7.4,sn=nv*.5,Wn=sn*.5,Ho=[{code:"台14甲",label:"合歡山公路",mapColor:"#38bdf8",shieldColor:"#1b5da3"},{code:"台8線",label:"中橫公路",mapColor:"#f59e0b",shieldColor:"#1b5da3"},{code:"台7甲",label:"中橫宜蘭支線",mapColor:"#34d399",shieldColor:"#1b5da3"},{code:"台21線",label:"新中橫公路",mapColor:"#fb7185",shieldColor:"#1b5da3"},{code:"投89線",label:"力行產業道路",mapColor:"#a78bfa",shieldColor:"#2d7a4f"}],Rs=["大禹嶺","梨山","武嶺","昆陽","碧綠神木","慈恩","思源埡口","松雪樓","翠峰","鳶峰","關原","洛韶","福壽山","小風口","克難關","合歡溪口","天祥","華岡","梅峰","德基","佳陽","新白楊","金馬隧道口","武陵口"],wc=["合歡隧道","碧綠隧道","大禹嶺隧道","松雪隧道","關原隧道","匡廬隧道","金馬隧道","衡山隧道","翠峰隧道","雲嶺隧道","白楊隧道","奇萊隧道"],Ge=6,iv=new I(0,1,0),Ro=256;function ji(s){let t=s;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}class sv{id;route;destinationName;startJunctionId;endJunctionId;branchSide;corridorHeading;length;minS;nodes;tunnels;minX;maxX;minZ;maxZ;startOffsetNodes;constructor(t){this.id=t.id,this.route=t.route,this.destinationName=t.destinationName,this.startJunctionId=t.startJunctionId,this.endJunctionId=t.endJunctionId,this.branchSide=t.branchSide,this.corridorHeading=t.corridorHeading,this.nodes=t.nodes,this.startOffsetNodes=t.startOffsetNodes,this.tunnels=t.tunnels,this.minS=-t.startOffsetNodes*Ge,this.length=(t.nodes.length-1-t.startOffsetNodes)*Ge;let e=1/0,n=-1/0,i=1/0,o=-1/0;for(const r of t.nodes)r.x<e&&(e=r.x),r.x>n&&(n=r.x),r.z<i&&(i=r.z),r.z>o&&(o=r.z);this.minX=e,this.maxX=n,this.minZ=i,this.maxZ=o}getHalfWidthAt(t){const e=this.length-t;if(e>=0&&e<42){const n=Ht(42,0,e);return sn+n*1.45}if(this.branchSide!=="root"&&t>=0&&t<24){const n=Ht(24,0,t);return sn+n*.7}return sn}sample(t,e){const n=at(t,this.minS,this.length),i=n/Ge+this.startOffsetNodes,o=at(Math.floor(i),0,this.nodes.length-2),r=o+1,a=at(i-o,0,1),c=this.nodes[o],l=this.nodes[r],u=this.nodes[Math.max(0,o-1)],d=this.nodes[Math.min(this.nodes.length-1,r+1)],p=a*a,f=p*a,g=Po(u.x,c.x,l.x,d.x,a,p,f),v=Po(u.y,c.y,l.y,d.y,a,p,f),m=Po(u.z,c.z,l.z,d.z,a,p,f),h=Hr(u.x,c.x,l.x,d.x,a,p),x=Hr(u.y,c.y,l.y,d.y,a,p),M=Hr(u.z,c.z,l.z,d.z,a,p),_=Math.hypot(h,M)||1,E=Math.hypot(h,x,M)||1,w=Math.atan2(h,-M),A=at(x/_,-.098,.098),T=Po(u.curvature,c.curvature,l.curvature,d.curvature,a,p,f),S=Et(c.cliffSide,l.cliffSide,a),y=Et(c.terrainY,l.terrainY,a),P=Et(c.bridgeFactor,l.bridgeFactor,a),k=Et(c.tunnelFactor,l.tunnelFactor,a),U=Et(c.portalDist,l.portalDist,a),q=Et(c.uFactor,l.uFactor,a),B=e??{edgeId:this.id,s:n,position:new I,tangent:new I,right:new I,up:new I,heading:0,curvature:0,grade:0,altitudeMeters:En,cliffSide:1,bankAngle:0,terrainY:0,bridgeFactor:0,bridgeClearance:0,tunnelFactor:0,portalDist:-999,uFactor:0,halfWidth:sn};B.edgeId=this.id,B.s=n,B.position.set(g,v,m),B.tangent.set(h/E,x/E,M/E),B.right.crossVectors(B.tangent,iv).normalize(),B.up.crossVectors(B.right,B.tangent).normalize();const Y=at(-T*2.2,-.055,.055);if(Math.abs(Y)>1e-4){const N=Math.cos(Y),R=Math.sin(Y),G=B.right.x,V=B.right.y,H=B.right.z,L=B.up.x,K=B.up.y,W=B.up.z;B.right.set(G*N+L*R,V*N+K*R,H*N+W*R).normalize(),B.up.set(L*N-G*R,K*N-V*R,W*N-H*R).normalize()}return B.heading=w,B.curvature=T,B.grade=A,B.altitudeMeters=En+v,B.cliffSide=S,B.bankAngle=Y,B.terrainY=y,B.bridgeFactor=P,B.bridgeClearance=Math.max(0,v-y),B.tunnelFactor=k,B.portalDist=U,B.uFactor=q,B.halfWidth=this.getHalfWidthAt(n),B}}class bc{tectonic;edges=new Map;junctions=new Map;rootEdgeId=0;rng;windingNoise;spatialGrid=new Map;globalSpineHeading=.25;nextEdgeId=0;nextJunctionId=1;nextTunnelId=1;junctionNameCursor=0;version=1;constructor(t){this.tectonic=new Dh(t);const e=nr(t);this.rng=ir(e^1367130551),this.windingNoise=new Go(e^49734321),this.initNetwork()}getGraphVersion(){return this.version}getEdge(t){return this.edges.get(t)??this.edges.get(this.rootEdgeId)}getJunction(t){return this.junctions.get(t)}sample(t,e,n){return this.getEdge(t).sample(e,n)}indexEdgeSpatial(t){for(let e=0;e<t.nodes.length;e+=6){const n=t.nodes[e],i=Math.floor(n.x/Ro),o=Math.floor(n.z/Ro),r=`${i},${o}`;let a=this.spatialGrid.get(r);a||(a=[],this.spatialGrid.set(r,a)),a.push({x:n.x,z:n.z,edgeId:t.id,junctionA:t.startJunctionId,junctionB:t.endJunctionId})}}initNetwork(){let t=0,e=0,n=.28,i=1/0;for(let u=-360;u<=360;u+=60)for(let d=-360;d<=360;d+=60){const p=this.tectonic.sampleFast(d,u),f=this.tectonic.sampleHeight(d-26,u),g=this.tectonic.sampleHeight(d+26,u),v=this.tectonic.sampleHeight(d,u-26),m=this.tectonic.sampleHeight(d,u+26),h=(g-f)/52,x=(m-v)/52,M=Math.hypot(h,x),_=Math.abs(M-.46)*260,E=p.y-p.valleyFloorY,w=Math.abs(E-115)*1.35,A=p.streamMask*700+p.waterfallMask*500+p.alluvialFloorMask*240,T=M>.05?Math.atan2(-x,-h):.28,S=_+w+A;S<i&&(i=S,t=d,e=u,n=T)}this.globalSpineHeading=n;const r=this.tectonic.sample(t,e).y+.4,a=this.pickJunctionName(),c=this.buildSmoothEdge({id:this.nextEdgeId++,route:Ho[0],destinationName:a,startJunctionId:null,branchSide:"root",startX:t,startY:r,startZ:e,startHeading:n,corridorHeading:n,startGrade:.012,targetLength:6240,backLeadNodes:24,initialTurnBias:0,depth:0});this.edges.set(c.id,c),this.indexEdgeSpatial(c);const l=this.junctions.get(c.endJunctionId);l&&this.expandJunction(l.id)}pickJunctionName(){const t=this.junctionNameCursor++;if(t<Rs.length)return Rs[t];const e=Rs[t%Rs.length],n=Math.floor(t/Rs.length)+1;return`${e} ${n}號口`}pickChildRoutes(t){const e=Ho.filter(i=>i.code!==t.code),n=e[Math.floor(this.rng()*e.length)];return this.rng()<.5?[t,n]:[n,t]}ensureExpandedAround(t,e,n=2e3,i=1){let o=0;const r=n*n;if(e!==void 0){const c=this.edges.get(e);if(c){const l=this.junctions.get(c.endJunctionId);l&&!l.expanded&&(l.x-t.x)**2+(l.z-t.z)**2<=r&&(this.expandJunction(l.id),o++)}}if(o>=i)return!0;const a=[];for(const c of this.junctions.values()){if(c.expanded)continue;const l=c.x-t.x,u=c.z-t.z,d=l*l+u*u;d<=r&&a.push({id:c.id,dSq:d})}a.sort((c,l)=>c.dSq-l.dSq);for(const c of a){if(o>=i)break;this.expandJunction(c.id),o++}return o>0}expandJunction(t){const e=this.junctions.get(t);if(!e||e.expanded)return;e.expanded=!0;const i=(e.parentEdgeId!==null?this.edges.get(e.parentEdgeId):void 0)?.route??Ho[0],[o,r]=this.pickChildRoutes(i),a=-(.52+this.rng()*.16),c=.52+this.rng()*.16,l=x=>{const M=ji(x-this.globalSpineHeading);return this.globalSpineHeading+at(M,-1.24,1.24)},u=l(e.corridorHeading-(.34+this.rng()*.18)),d=l(e.corridorHeading+(.34+this.rng()*.18)),p=7200+Math.floor(this.rng()*400)*Ge,f=7200+Math.floor(this.rng()*400)*Ge,g=this.pickJunctionName(),v=this.pickJunctionName(),m=this.buildSmoothEdge({id:this.nextEdgeId++,route:o,destinationName:g,startJunctionId:e.id,branchSide:"left",startX:e.x,startY:e.y,startZ:e.z,startHeading:e.inHeading,corridorHeading:u,startGrade:e.grade,targetLength:p,backLeadNodes:0,initialTurnBias:a,depth:e.depth+1});this.edges.set(m.id,m),this.indexEdgeSpatial(m),e.leftEdgeId=m.id;const h=this.buildSmoothEdge({id:this.nextEdgeId++,route:r,destinationName:v,startJunctionId:e.id,branchSide:"right",startX:e.x,startY:e.y,startZ:e.z,startHeading:e.inHeading,corridorHeading:d,startGrade:e.grade,targetLength:f,backLeadNodes:0,initialTurnBias:c,depth:e.depth+1});this.edges.set(h.id,h),this.indexEdgeSpatial(h),e.rightEdgeId=h.id,this.version++}sampleRoadRepulsion(t,e,n){let i=0;const o=240,r=Math.floor(t/Ro),a=Math.floor(e/Ro),c=n!==null?this.junctions.get(n):void 0;for(let l=-1;l<=1;l++)for(let u=-1;u<=1;u++){const d=this.spatialGrid.get(`${r+u},${a+l}`);if(d)for(let p=0;p<d.length;p++){const f=d[p];if(c&&(f.junctionB===c.id||f.junctionA===c.id)&&Math.hypot(f.x-c.x,f.z-c.z)<160)continue;const g=Math.hypot(t-f.x,e-f.z);if(g<o){const v=1-g/o;i+=v*v*320}}}return i}buildSmoothEdge(t){const i=Math.max(80,Math.round(t.targetLength/Ge)),o=[],r=[],a=Math.cos(t.corridorHeading),c=Math.sin(t.corridorHeading);if(t.backLeadNodes>0){const N=[];let R=t.startX,G=t.startY,V=t.startZ,H=0;const L=Math.sin(t.startHeading),K=Math.cos(t.startHeading),W=K,Z=L;for(let ot=1;ot<=t.backLeadNodes;ot++){R-=L*Ge,V+=K*Ge;const $=this.tectonic.sampleFast(R,V),dt=at(($.y+.4-G)/38,-.068,.068);H=Et(H,dt,.25),G+=H*Ge;const bt=this.tectonic.sampleHeight(R-W*24,V-Z*24),wt=this.tectonic.sampleHeight(R+W*24,V+Z*24);N.push({s:-ot*Ge,x:R,y:G,z:V,terrainY:$.y,heading:t.startHeading,curvature:0,grade:-H,cliffSide:at((bt-wt)/11,-1,1),bridgeFactor:Ht(2.8,5,G-$.y),tunnelFactor:0,portalDist:-999,uFactor:$.uFactor})}N.reverse(),o.push(...N)}const l=this.tectonic.sampleFast(t.startX,t.startZ),u=Math.cos(t.startHeading),d=Math.sin(t.startHeading),p=at((this.tectonic.sampleHeight(t.startX-u*24,t.startZ-d*24)-this.tectonic.sampleHeight(t.startX+u*24,t.startZ+d*24))/11,-1,1);o.push({s:0,x:t.startX,y:t.startY,z:t.startZ,terrainY:l.y,heading:t.startHeading,curvature:0,grade:at(t.startGrade,-.092,.092),cliffSide:p,bridgeFactor:0,tunnelFactor:0,portalDist:-999,uFactor:l.uFactor});const f=t.branchSide==="right"?-1:1,g=t.branchSide==="root"?0:12,v=t.startHeading+t.initialTurnBias,m=10,h=[];let x=680+this.rng()*520;for(;x<t.targetLength-700;)h.push(x),x+=1350+this.rng()*1150;let M=t.startHeading,_=this.rng()*Math.PI*2,E=0;for(let N=1;N<=i;N++){const R=o[o.length-1],G=N*Ge;R.terrainY-R.y>9.5?E++:E=0;const V=this.windingNoise.fbm(R.x*72e-5+3.7,R.z*72e-5-8.1,2),H=Ht(-.32,.34,V),L=Et(.024,.056,H),K=Et(.0028,.0072,H);let W=R.curvature,Z=R.heading;if(N<=g){const Ft=N/g,Jt=Et(t.startHeading,v,Ht(0,1,Ft)),xt=at(ji(Jt-R.heading)/22,-.022,.022);W=at(R.curvature+at(xt-R.curvature,-.0024,.0024),-.022,.022),Z=R.heading+(R.curvature+W)*.5*Ge}else if(N>i-m)W=Et(R.curvature,0,.34),Z=R.heading+(R.curvature+W)*.5*Ge;else{if(N%2===1||N===g+1){let xt=!1;for(let j=0;j<h.length;j++){const Mt=h[j];if(G>=Mt&&G<=Mt+135){xt=!0;break}}const Nt=Et(.011,.028,H);_+=Nt*(Ge*2);const Bt=Math.sin(_)*Et(.45,1.32,H)+this.windingNoise.sample(G*.0048,t.id*7.3)*Et(.28,.65,H),Yt=R.x-t.startX,ht=R.z-t.startZ,Dt=Yt*a+ht*c,Rt=at(-Dt/1350,-.48,.48),Gt=t.corridorHeading+Rt+Bt,O=E>40;let vt=R.heading,J=1/0;for(let j=-5;j<=5;j++){const Mt=j*.24,_t=R.heading+Mt,Ut=Math.sin(_t),Wt=Math.cos(_t),ee=Math.abs(ji(_t-t.corridorHeading));if(ee>2.02)continue;const Zt=R.x+Ut*30,ce=R.z-Wt*30,ne=R.x+Ut*72,Pt=R.z-Wt*72,ie=this.tectonic.sampleFast(Zt,ce),fe=this.tectonic.sampleFast(ne,Pt),ye=fe.valleyFloorY+Et(115,78,fe.uFactor)+fe.alpineGrassFactor*55,Re=O?8:xt?.35:3.4,Ne=Math.max(0,ie.y-(R.y+3.4))*Re,De=Math.max(0,fe.y-(R.y+7.2))*(Re*.52),We=Math.max(0,R.y-2.6-ie.y),Se=Math.max(0,R.y-4.8-fe.y),Xe=We*11.5+We*We*.45,Je=Se*5.8+Se*Se*.16,xn=Math.abs(ie.y-R.y)*(xt&&!O?.32:2.15),Jn=Math.abs(fe.y-Et(R.y,ye,.18))*.85,Ks=ie.streamMask*260+fe.streamMask*140+ie.waterfallMask*220+ie.alluvialFloorMask*160,yn=Wt,Kn=Ut,Ue=this.tectonic.sampleHeight(Zt-yn*18,ce-Kn*18),D=this.tectonic.sampleHeight(Zt+yn*18,ce+Kn*18),Q=Math.abs(Ue-D),rt=(Ue-D)*f>3?-22:0,lt=Math.max(Ue,D)>ie.y+3.5?-34:28,et=(Q>5.5?-28:Q<1.8?22:0)+rt+lt,Tt=Math.abs(ji(_t-Gt)),Ot=Math.max(0,ee-.72)**2*85+ee*ee*14+Tt*Tt*Et(36,78,H),Xt=!O&&xt&&fe.y-R.y>11&&fe.y-R.y<42?-75:0,qt=N>20?this.sampleRoadRepulsion(ne,Pt,t.startJunctionId):0,te=Mt*Mt*Et(30,8,H),Qt=Ne+De+Xe+Je+xn+Jn+Ks+et+Ot+Xt+qt+te;Qt<J&&(J=Qt,vt=_t)}M=vt}const Ft=ji(M-R.heading),Jt=at(Ft/Et(26,14.5,H),-L,L);W=at(R.curvature+at(Jt-R.curvature,-K,K),-L,L),Z=R.heading+(R.curvature+W)*.5*Ge}const ot=(R.heading+Z)*.5,$=R.x+Math.sin(ot)*Ge,dt=R.z-Math.cos(ot)*Ge,bt=this.tectonic.sampleFast($,dt),wt=bt.y,Lt=Math.cos(Z),mt=Math.sin(Z),At=this.tectonic.sampleHeight($-Lt*24,dt-mt*24),F=this.tectonic.sampleHeight($+Lt*24,dt+mt*24),Vt=at((At-F)/11,-1,1),ut=Et(R.cliffSide,Vt,.14),pt=this.tectonic.sampleHeight($+Math.sin(Z)*26,dt-Math.cos(Z)*26),nt=this.tectonic.sampleHeight($+Math.sin(Z)*56,dt-Math.cos(Z)*56),gt=Ht(i-16,i,N),it=Et(wt*.68+pt*.24+nt*.08+.35,wt+.35,gt*.8),C=at((it-R.y)/34,-.092,.092),b=at(R.grade+at(C-R.grade,-.0062,.0062),-.092,.092),X=R.y+b*Ge,st=at(Math.min(X,wt+4.8),90,820),ct=st-wt,St=N>10&&N<i-10?Ht(2.8,4.6,ct):0,yt=Et(R.bridgeFactor,St,.28);o.push({s:G,x:$,y:st,z:dt,terrainY:wt,heading:Z,curvature:W,grade:b,cliffSide:ut,bridgeFactor:yt,tunnelFactor:0,portalDist:-999,uFactor:bt.uFactor})}const w=t.backLeadNodes+(t.branchSide==="root"?1:2),A=o.length-3;if(A-w>6){const N=new Float64Array(o.length),R=new Float64Array(o.length),G=new Float64Array(o.length);for(let V=0;V<2;V++){for(let H=w;H<=A;H++){const L=o[H-1],K=o[H],W=o[H+1];N[H]=L.x*.2+K.x*.6+W.x*.2,R[H]=L.y*.24+K.y*.52+W.y*.24,G[H]=L.z*.2+K.z*.6+W.z*.2}for(let H=w;H<=A;H++)o[H].x=N[H],o[H].y=R[H],o[H].z=G[H]}}for(let N=w;N<=A;N++){const R=o[N],G=this.tectonic.sampleHeight(R.x,R.z);R.terrainY=G,R.y>G+5.2&&(R.y=G+5.2)}if(A-w>4){const N=new Float64Array(o.length);for(let R=w;R<=A;R++)N[R]=Math.min(o[R].terrainY+5.4,o[R-1].y*.25+o[R].y*.5+o[R+1].y*.25);for(let R=w;R<=A;R++)o[R].y=N[R]}for(let N=1;N<o.length-1;N++){const R=o[N-1],G=o[N],V=o[N+1],H=V.x-R.x,L=V.y-R.y,K=V.z-R.z,W=Math.hypot(H,K)||1;G.heading=Math.atan2(H,-K),G.grade=at(L/W,-.098,.098),G.terrainY=this.tectonic.sampleHeight(G.x,G.z);const Z=N-t.backLeadNodes,ot=Z<10||Z>i-10;G.bridgeFactor=ot?0:Ht(2.9,4.7,G.y-G.terrainY)}const T=o[o.length-1],S=o[o.length-2];T.heading=Math.atan2(T.x-S.x,-(T.z-S.z)),T.grade=at((T.y-S.y)/(Math.hypot(T.x-S.x,T.z-S.z)||1),-.075,.075),T.terrainY=this.tectonic.sampleHeight(T.x,T.z),T.bridgeFactor=0;for(let N=1;N<o.length-1;N++){const R=o[N-1],G=o[N],V=o[N+1],H=ji(V.heading-R.heading),L=Math.hypot(V.x-R.x,V.z-R.z)||Ge*2;G.curvature=at(H/L,-.056,.056)}const y=t.backLeadNodes+22,P=o.length-26;let k=-1,U=0,q=-999;for(let N=y;N<=P;N++){const R=o[N],G=R.terrainY-R.y;if(G>=9.5&&N>q+36)k<0?(k=N,U=G):G>U&&(U=G);else if(k>=0){const V=N-1;if(V-k>=9&&U>=12.5){const L=o[k].s,K=o[V].s,W=this.nextTunnelId++,Z=wc[(W-1)%wc.length];r.push({id:W,edgeId:t.id,name:Z,sEnter:L,sExit:K,length:K-L}),q=V;for(let ot=Math.max(t.backLeadNodes+6,k-6);ot<=Math.min(o.length-8,V+6);ot++){const $=o[ot];if(ot>=k&&ot<=V)$.tunnelFactor=1,$.bridgeFactor=0,$.portalDist=Math.min($.s-L,K-$.s);else if($.tunnelFactor<.5){const bt=-Math.min(Math.abs($.s-L),Math.abs(K-$.s));bt>$.portalDist&&($.portalDist=bt)}}}k=-1,U=0}}for(let N=0;N<2;N++)for(let R=t.backLeadNodes+2;R<o.length-2;R++)o[R].tunnelFactor>.5||(o[R].bridgeFactor=o[R-1].bridgeFactor*.25+o[R].bridgeFactor*.5+o[R+1].bridgeFactor*.25);const B=this.nextJunctionId++,Y={id:B,name:t.destinationName,x:T.x,y:T.y,z:T.z,inHeading:T.heading,corridorHeading:t.corridorHeading,grade:T.grade,altitudeMeters:En+T.y,parentEdgeId:t.id,leftEdgeId:null,rightEdgeId:null,expanded:!1,depth:t.depth+1};return this.junctions.set(B,Y),new sv({id:t.id,route:t.route,destinationName:t.destinationName,startJunctionId:t.startJunctionId,endJunctionId:B,branchSide:t.branchSide,corridorHeading:t.corridorHeading,nodes:o,startOffsetNodes:t.backLeadNodes,tunnels:r})}getSegmentsForTileBounds(t,e,n,i,o=64){const r=[],a=t-o,c=e+o,l=n-o,u=i+o;for(const d of this.edges.values()){if(d.maxX<a||d.minX>c||d.maxZ<l||d.minZ>u)continue;const p=d.nodes;for(let f=0;f<p.length-1;f++){const g=p[f],v=p[f+1],m=Math.min(g.x,v.x);if(Math.max(g.x,v.x)<a||m>c)continue;const x=Math.min(g.z,v.z);if(Math.max(g.z,v.z)<l||x>u)continue;const _=(g.s+v.s)*.5;r.push({x0:g.x,y0:g.y,z0:g.z,x1:v.x,y1:v.y,z1:v.z,isBridge0:g.bridgeFactor,isBridge1:v.bridgeFactor,isTunnel0:g.tunnelFactor,isTunnel1:v.tunnelFactor,portalDist0:g.portalDist,portalDist1:v.portalDist,halfWidth:d.getHalfWidthAt(_)})}}return r}getTunnelPortalsForTileBounds(t,e,n,i,o=68){const r=[],a=t-o,c=e+o,l=n-o,u=i+o;for(const d of this.edges.values())if(d.tunnels.length!==0&&!(d.maxX<a||d.minX>c||d.maxZ<l||d.minZ>u))for(const p of d.tunnels){const f=d.sample(p.sEnter);if(f.position.x>=a&&f.position.x<=c&&f.position.z>=l&&f.position.z<=u){const v=Math.hypot(f.tangent.x,f.tangent.z)||1,m=f.tangent.x/v,h=f.tangent.z/v;r.push({x:f.position.x,y:f.position.y,z:f.position.z,dirX:m,dirZ:h,rightX:-h,rightZ:m,halfWidth:f.halfWidth,tunnelLength:p.length})}const g=d.sample(p.sExit);if(g.position.x>=a&&g.position.x<=c&&g.position.z>=l&&g.position.z<=u){const v=Math.hypot(g.tangent.x,g.tangent.z)||1,m=-g.tangent.x/v,h=-g.tangent.z/v;r.push({x:g.position.x,y:g.position.y,z:g.position.z,dirX:m,dirZ:h,rightX:-h,rightZ:m,halfWidth:g.halfWidth,tunnelLength:p.length})}}return r}findNavigationPlan(t,e){const n=this.edges.get(t),i=this.junctions.get(e);if(!n||!i)return null;if(n.endJunctionId===e)return{targetJunctionId:e,targetName:i.name,edgeIds:new Set([t]),turnsByJunction:new Map};const o=[{edgeId:t,parent:null,viaJunctionId:null,turn:null}],r=new Set([t]);for(;o.length>0;){const a=o.shift(),c=this.edges.get(a.edgeId);if(!c)continue;if(c.endJunctionId===e){const u=new Set,d=new Map;let p=a;for(;p;)u.add(p.edgeId),p.viaJunctionId!==null&&p.turn!==null&&d.set(p.viaJunctionId,p.turn),p=p.parent;return{targetJunctionId:e,targetName:i.name,edgeIds:u,turnsByJunction:d}}const l=this.junctions.get(c.endJunctionId);!l||!l.expanded||(l.leftEdgeId!==null&&!r.has(l.leftEdgeId)&&(r.add(l.leftEdgeId),o.push({edgeId:l.leftEdgeId,parent:a,viaJunctionId:l.id,turn:"left"})),l.rightEdgeId!==null&&!r.has(l.rightEdgeId)&&(r.add(l.rightEdgeId),o.push({edgeId:l.rightEdgeId,parent:a,viaJunctionId:l.id,turn:"right"})))}return null}getUpcomingFork(t,e,n,i=240){const o=this.getEdge(t),r=o.length-e;if(r<-5||r>i)return null;const a=this.junctions.get(o.endJunctionId);if(!a||(a.expanded||this.expandJunction(a.id),a.leftEdgeId===null||a.rightEdgeId===null))return null;const c=this.edges.get(a.leftEdgeId),l=this.edges.get(a.rightEdgeId);return{junctionId:a.id,junctionName:a.name,distanceMeters:Math.max(0,r),leftEdgeId:c.id,leftRouteCode:c.route.code,leftDestName:c.destinationName,rightEdgeId:l.id,rightRouteCode:l.route.code,rightDestName:l.destinationName,selectedBranch:n}}sampleAhead(t,e,n,i,o){let r=this.getEdge(t),a=e+n,c=0;for(;a>r.length&&c<3;){const l=this.junctions.get(r.endJunctionId);if(!l)break;l.expanded||this.expandJunction(l.id);const u=i==="left"?l.leftEdgeId:l.rightEdgeId;if(u===null)break;a-=r.length,r=this.getEdge(u),c++}return r.sample(a,o)}getUpcomingCurve(t,e,n,i=240,o=20){const r=this.sample(t,e),a=Math.cos(r.heading),c=Math.sin(r.heading),l=[],u=this.sample(t,e);for(let d=0;d<o;d++){const p=d/(o-1)*i;this.sampleAhead(t,e,p,n,u);const f=u.position.x-r.position.x,g=u.position.z-r.position.z,v=f*a+g*c,m=f*c-g*a;l.push({x:at(v/115,-1,1),y:at(m/i,0,1)})}return l}}function Po(s,t,e,n,i,o,r){return .5*(2*t+(-s+e)*i+(2*s-5*t+4*e-n)*o+(-s+3*t-3*e+n)*r)}function Hr(s,t,e,n,i,o){return .5*(-s+e+2*(2*s-5*t+4*e-n)*i+3*(-s+3*t-3*e+n)*o)}const Tc={coupe:{maxSpeedMs:168/3.6,accel:16.5,brakeDecel:26,drag:.0029,steerRate:2.55,maxBodyRoll:.092,isLeaningMoto:!1,wheelRadius:.35,halfWidth:1.02,halfLength:2.3,driftYawBonus:1.48,driftSlipMax:.58},moto:{maxSpeedMs:178/3.6,accel:19.2,brakeDecel:27.5,drag:.0026,steerRate:2.95,maxBodyRoll:.54,isLeaningMoto:!0,wheelRadius:.34,halfWidth:.62,halfLength:1.2,driftYawBonus:1.56,driftSlipMax:.52},coach:{maxSpeedMs:134/3.6,accel:10.5,brakeDecel:18.5,drag:.0036,steerRate:1.92,maxBodyRoll:.115,isLeaningMoto:!1,wheelRadius:.5,halfWidth:1.28,halfLength:4.8,driftYawBonus:1.38,driftSlipMax:.44}},ov=2;class rv{state;spec;speedHistory=[];manualSteerHold=0;overtakingActive=!1;overtakeTargetId=-1;grazeCooldown=0;prevNitroPressed=!1;driftCounterSteerHold=0;constructor(t,e){this.spec=Tc[e];const n=t.sample(t.rootEdgeId,0);this.state={edgeId:t.rootEdgeId,roadS:0,selectedBranch:Math.random()<.5?"left":"right",lateralOffset:Wn,headingOffset:0,speedMs:68/3.6,steerAngle:0,wheelSpin:0,bodyRoll:0,bodyPitch:0,position:new I,quaternion:new Mn,travelQuaternion:new Mn,forward:new I(0,0,-1),roadSample:n,odometerMeters:0,avg5kmKmh:68,throttleApplied:.35,brakingApplied:!1,isDrifting:!1,driftDir:0,driftSlipAngle:0,driftDuration:0,driftIntensity:0,driftTier:0,nitroCharge:.35,nitroCount:1,nitroTimer:0,miniBoostTimer:0,cwwBoostActive:!1},this.syncWorldPose(t)}setVehicleType(t){this.spec=Tc[t],this.state.speedMs=Math.min(this.state.speedMs,this.spec.maxSpeedMs+22)}teleportTo(t,e,n){const i=t.getEdge(e);this.state.edgeId=i.id,this.state.roadS=at(n,i.minS,Math.max(0,i.length-12)),this.state.lateralOffset=Wn,this.state.headingOffset=0,this.state.steerAngle=0,this.state.bodyRoll=0,this.state.bodyPitch=0,this.state.isDrifting=!1,this.state.driftDir=0,this.state.driftSlipAngle=0,this.state.driftDuration=0,this.state.driftIntensity=0,this.state.driftTier=0,this.state.speedMs=Math.max(this.state.speedMs,56/3.6),this.overtakingActive=!1,this.overtakeTargetId=-1,this.syncWorldPose(t)}resetToRoad(t,e=!1){this.state.lateralOffset=Wn,this.state.headingOffset=0,this.state.steerAngle=0,this.state.bodyRoll=0,this.state.bodyPitch=0,this.state.isDrifting=!1,this.state.driftDir=0,this.state.driftSlipAngle=0,this.state.driftDuration=0,this.state.driftIntensity=0,this.state.driftTier=0,this.state.nitroTimer=0,this.state.miniBoostTimer=0,this.state.cwwBoostActive=!1,this.overtakingActive=!1,this.overtakeTargetId=-1,e?(this.state.edgeId=t.rootEdgeId,this.state.roadS=0,this.state.odometerMeters=0,this.state.speedMs=68/3.6,this.state.nitroCount=1,this.state.nitroCharge=.35,this.speedHistory=[]):this.state.speedMs=Math.max(this.state.speedMs,42/3.6),this.syncWorldPose(t)}update(t,e,n,i,o,r,a){const c=Math.min(t,.05),l=this.state,u=this.spec;let d=!1,p=null,f=!1,g=!1,v=null,m=!1;this.grazeCooldown=Math.max(0,this.grazeCooldown-c);const h=e.getEdge(l.edgeId),x=h.endJunctionId,M=h.length-l.roadS;if(r){const C=r.turnsByJunction.get(x);C&&(l.selectedBranch=C)}const _=n.drift||n.nitro;i&&(Math.abs(n.steer)>.15||_)?(this.manualSteerHold+=_?.25:c,this.manualSteerHold>.1&&(d=!0,i=!1,this.manualSteerHold=0,this.overtakingActive=!1)):this.manualSteerHold=0;const E=h.sample(l.roadS),w=n.nitro&&!this.prevNitroPressed;if(this.prevNitroPressed=n.nitro,w&&!i&&l.nitroCount>0){l.nitroCount--;const C=l.miniBoostTimer>.04;l.nitroTimer=3.4,C?(l.miniBoostTimer=Math.max(l.miniBoostTimer,1.35),l.cwwBoostActive=!0,l.speedMs=Math.max(l.speedMs+6.5,u.maxSpeedMs+12),v="cww"):(l.cwwBoostActive=!1,l.speedMs=Math.max(l.speedMs+4.2,l.speedMs*1.08),v="nitro")}l.nitroTimer=Math.max(0,l.nitroTimer-c),l.miniBoostTimer=Math.max(0,l.miniBoostTimer-c),l.nitroTimer<=0&&l.miniBoostTimer<=0&&(l.cwwBoostActive=!1);let A=0,T=n.throttle,S=n.brake;if(i){l.isDrifting=!1,l.driftDir=0,l.driftDuration=0,l.driftTier=0;const C=e.sampleAhead(l.edgeId,l.roadS,14,l.selectedBranch),b=e.sampleAhead(l.edgeId,l.roadS,30,l.selectedBranch),X=e.sampleAhead(l.edgeId,l.roadS,62,l.selectedBranch),st=Math.max(Math.abs(E.curvature),Math.abs(C.curvature),Math.abs(b.curvature),Math.abs(X.curvature)*.85),ct=at(128/(1+st*48),32,u.maxSpeedMs*3.6);let tt=Math.min(o,ct,u.maxSpeedMs*3.6)/3.6,St=Wn+at(b.curvature*10,-.24,.24);const yt=a?a.findLeadVehicle(l.edgeId,l.roadS,54):null;if(this.overtakingActive){const ht=a&&st<.018&&M>100&&E.tunnelFactor<.1&&a.isLeftLaneClearForOvertake(l.edgeId,l.roadS,16,130);let Dt=!1;if(a){for(const Rt of a.getAgents())if(Rt.id===this.overtakeTargetId&&Rt.edgeId===l.edgeId){l.roadS<Rt.roadS+Rt.halfLength+12&&(Dt=!0);break}}!ht||!Dt?(this.overtakingActive=!1,this.overtakeTargetId=-1):St=-Wn*.92}else if(yt&&yt.gapMeters<48)if(a&&yt.gapMeters<34&&yt.agent.speedMs<tt-2.2&&st<.012&&M>180&&E.tunnelFactor<.1&&a.isLeftLaneClearForOvertake(l.edgeId,l.roadS,24,165))this.overtakingActive=!0,this.overtakeTargetId=yt.agent.id,St=-Wn*.92;else{const Dt=u.halfLength+16;if(yt.gapMeters<Dt)tt=Math.min(tt,Math.max(0,yt.agent.speedMs-3.5));else{const Rt=at((yt.gapMeters-Dt)/28,0,1);tt=Math.min(tt,Et(yt.agent.speedMs,tt,Rt))}}const Ft=!this.overtakingActive&&M<55?(l.selectedBranch==="left"?-1.45:.65)*(1-M/55):0,xt=St+Ft-l.lateralOffset,Bt=at(xt*.11,-.32,.32)-l.headingOffset,Yt=(E.curvature*.65+C.curvature*.35)*21;if(A=at(Bt*2.2+Yt,-1,1),n.throttle>.05)T=n.throttle,S=0;else if(n.brake>.05)T=0,S=n.brake;else{const ht=tt-l.speedMs;ht>.35?(T=at(ht*.26,0,.85),S=0):ht<-.5?(T=0,S=at(-ht*.18,0,.72)):(T=.08,S=0)}}else{A=n.steer;const C=l.speedMs>11.2;if(!l.isDrifting)n.drift&&Math.abs(n.steer)>.12&&C&&(l.isDrifting=!0,l.driftDir=Math.sign(n.steer),l.driftDuration=0,l.driftTier=0,this.driftCounterSteerHold=0,l.headingOffset=at(l.headingOffset+l.driftDir*.075,-.82,.82));else{l.driftDuration+=c;const b=n.steer*l.driftDir<-.25;b&&!n.drift?this.driftCounterSteerHold+=c:b&&n.drift?this.driftCounterSteerHold+=c*.25:this.driftCounterSteerHold=0;const X=at(l.speedMs/35,.55,1.45),st=.75+Math.abs(l.driftSlipAngle)*1.1;if(l.nitroCharge+=c*.36*X*st,l.nitroCharge>=1&&(l.nitroCount<ov?(l.nitroCount++,l.nitroCharge-=1,m=!0):l.nitroCharge=1),l.driftTier=l.driftDuration>=1.05?2:l.driftDuration>=.34?1:0,!C||!n.drift&&l.driftDuration>.22||this.driftCounterSteerHold>.34){const tt=l.driftDuration;if(l.isDrifting=!1,l.driftDir=0,l.driftDuration=0,l.driftTier=0,this.driftCounterSteerHold=0,tt>=.34&&C){const St=tt>=1.05;l.miniBoostTimer=St?1.18:.85;const yt=St?6.8:4.6;l.speedMs+=yt,l.nitroTimer>.08?(l.cwwBoostActive=!0,v="cww"):v=St?"super_mini":"mini"}}}}const y=1-Math.exp(-(i?9.5:15)*c);l.steerAngle=Et(l.steerAngle,A,y);const P=l.speedMs,k=l.nitroTimer>.01,U=l.miniBoostTimer>.01,q=(k?15.8:0)+(U?7.2:0)+(l.cwwBoostActive?4.5:0),B=u.maxSpeedMs+q,Y=k||U?Math.max(T,.92):T,N=at(l.speedMs/B,0,1.15);let R=Y*u.accel*(1-.44*N*N);k&&(R+=15.5),U&&(R+=9.8),l.cwwBoostActive&&(R+=6.5);const G=-9.81*E.grade*.32,V=-u.drag*l.speedMs*Math.abs(l.speedMs)-.12*Math.sign(l.speedMs),H=l.isDrifting?-at(l.speedMs*.11,.8,4.2):0,L=S*u.brakeDecel;let K=R+G+V+H;l.speedMs>.05?(K-=L,l.speedMs=Math.max(0,l.speedMs+K*c)):S>.2&&!i?l.speedMs=at(l.speedMs-S*5.8*c,-9,B):l.speedMs=Math.max(0,l.speedMs+Math.max(0,R)*c),l.speedMs>B&&(l.speedMs=Et(l.speedMs,B,1-Math.exp(-2.4*c))),l.speedMs=at(l.speedMs,-9,B+8);const W=Math.abs(l.speedMs),Z=at(W/5.5,0,1)*(1-.28*at(N,0,1));let ot,$=0;if(l.isDrifting){const C=l.steerAngle*l.driftDir,b=Et(.18,u.driftYawBonus,at((C+1)*.5,0,1));ot=l.driftDir*u.steerRate*b*at(W/9,.45,1.15),$=l.driftDir*Et(u.driftSlipMax*.52,u.driftSlipMax,at((C+1)*.5,0,1))}else ot=l.steerAngle*u.steerRate*Z*Math.sign(l.speedMs||1),$=0;const dt=l.isDrifting?9.5:7.8;l.driftSlipAngle=Et(l.driftSlipAngle,$,1-Math.exp(-dt*c));const bt=l.isDrifting?at(Math.abs(l.driftSlipAngle)/(u.driftSlipMax*.72),.35,1):0;l.driftIntensity=Et(l.driftIntensity,bt,1-Math.exp(-10.5*c));const wt=l.speedMs*Math.cos(l.headingOffset)*c,Lt=l.speedMs*Math.sin(l.headingOffset)*c;if(l.roadS+=wt,l.lateralOffset+=Lt,l.headingOffset+=(ot-E.curvature*l.speedMs)*c,l.headingOffset=at(l.headingOffset,-.88,.88),!i&&!l.isDrifting&&Math.abs(n.steer)<.05&&W>4&&(l.headingOffset*=Math.exp(-1.15*c)),l.roadS>=h.length){const C=e.getJunction(h.endJunctionId);if(C){C.expanded||e.expandJunction(C.id),r&&r.targetJunctionId===C.id&&(f=!0);let b=l.selectedBranch;i||(b=l.lateralOffset+l.headingOffset*6.5<.15?"left":"right");const X=b==="left"?C.leftEdgeId:C.rightEdgeId;if(X!==null){const st=l.roadS-h.length;l.edgeId=X,l.roadS=st,this.overtakingActive=!1,this.overtakeTargetId=-1,l.selectedBranch=Math.random()<.5?"left":"right",l.lateralOffset=at(l.lateralOffset,-2.5,2.5),p=e.getEdge(X)}else l.roadS=h.length}}else if(l.roadS<h.minS)if(h.startJunctionId!==null){const C=e.getJunction(h.startJunctionId);if(C&&C.parentEdgeId!==null){const b=e.getEdge(C.parentEdgeId);l.edgeId=b.id,l.roadS=Math.max(b.minS,b.length+(l.roadS-h.minS))}else l.roadS=h.minS}else l.roadS=h.minS;const At=e.sample(l.edgeId,l.roadS).halfWidth-u.halfWidth+.25;if(l.lateralOffset>At?(l.lateralOffset=At,l.headingOffset>0&&(l.headingOffset*=.2),l.speedMs*=Math.max(.9,1-.35*c)):l.lateralOffset<-At&&(l.lateralOffset=-At,l.headingOffset<0&&(l.headingOffset*=.2),l.speedMs*=Math.max(.9,1-.35*c)),this.syncWorldPose(e),a&&this.grazeCooldown<=0){const C=a.checkPlayerGraze(l.position,l.roadSample.right,u.halfWidth,u.halfLength);C&&C.hit&&(g=!0,this.grazeCooldown=.65,l.lateralOffset=at(l.lateralOffset+C.pushLatSign*.95,-At,At),l.headingOffset=at(l.headingOffset+C.pushLatSign*.08,-.5,.5),l.speedMs=C.sameDir?Math.min(l.speedMs*.78,C.otherSpeedMs):Math.max(5,l.speedMs*.64),this.syncWorldPose(e))}const F=(l.speedMs-P)/c,Vt=l.speedMs*ot,ut=(k?.022:0)+(U?.014:0),pt=at(F*.0044+ut,-.055,.062),nt=l.isDrifting?l.driftDir*(u.isLeaningMoto?-.18:.036):0,gt=u.isLeaningMoto?at(-Vt*.042+nt,-u.maxBodyRoll,u.maxBodyRoll):at(Vt*.011+nt,-u.maxBodyRoll,u.maxBodyRoll),it=1-Math.exp(-8.5*c);for(l.bodyPitch=Et(l.bodyPitch,pt,it),l.bodyRoll=Et(l.bodyRoll,gt,it),l.wheelSpin+=l.speedMs/u.wheelRadius*c,l.odometerMeters+=Math.abs(wt),l.throttleApplied=Y,l.brakingApplied=S>.12,this.speedHistory.push({s:l.odometerMeters,speedMs:l.speedMs});this.speedHistory.length>2&&l.odometerMeters-this.speedHistory[0].s>5e3;)this.speedHistory.shift();if(this.speedHistory.length>0){let C=0;const b=Math.max(1,Math.floor(this.speedHistory.length/40));let X=0;for(let st=0;st<this.speedHistory.length;st+=b)C+=this.speedHistory[st].speedMs,X++;l.avg5kmKmh=C/Math.max(1,X)*3.6}return{disengagedAutosteer:d,enteredEdge:p,arrivedAtTarget:f,collidedWithTraffic:g,triggeredBoost:v,bankedNitroCanister:m}}syncWorldPose(t){const e=this.state,n=t.sample(e.edgeId,e.roadS);e.roadSample=n,e.position.copy(n.position).addScaledVector(n.right,e.lateralOffset).addScaledVector(n.up,.05);const i=Math.atan(n.grade),o=n.heading+e.headingOffset,r=new ln(i,-o,n.bankAngle,"YXZ");e.travelQuaternion.setFromEuler(r);const a=o+e.driftSlipAngle,c=new ln(i,-a,n.bankAngle,"YXZ");e.quaternion.setFromEuler(c),e.forward.set(0,0,-1).applyQuaternion(e.quaternion).normalize()}}function av(){const s={uTime:{value:0},uZenith:{value:new z("#1f5fc2")},uMidSky:{value:new z("#64a2e3")},uHorizon:{value:new z("#bedaf0")},uSunDir:{value:new I(.3,.5,-.8)},uSunColor:{value:new z("#fff5df")},uCloudTint:{value:new z("#ffffff")},uCloudCover:{value:.45},uRainFactor:{value:0},uFogFactor:{value:0},uStarOpacity:{value:0}};return{material:new Qe({side:on,depthWrite:!1,fog:!1,uniforms:s,vertexShader:`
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
    `}),uniforms:s}}const ka={dawn:6.15,noon:12.6,sunset:17.85,twilight:18.65,night:22.5},pi=[{hour:0,zenith:new z("#04070f"),midSky:new z("#0b1322"),horizon:new z("#182334"),sunColor:new z("#8eb0d8"),fogColor:new z("#101926"),cloudTop:new z("#303d52"),cloudShadow:new z("#131b28"),hemiSky:new z("#2a3e5e"),hemiGround:new z("#141b1e"),sunIntensity:.42,hemiIntensity:.48,exposure:1.05,sunElevationDeg:-26,sunAzimuthDeg:205,starOpacity:1,skyCloudTint:new z("#263245")},{hour:5.1,zenith:new z("#111d36"),midSky:new z("#2c3c5c"),horizon:new z("#9c6b64"),sunColor:new z("#ffaa70"),fogColor:new z("#4a4c62"),cloudTop:new z("#b58d82"),cloudShadow:new z("#363e54"),hemiSky:new z("#5a6a8c"),hemiGround:new z("#232a28"),sunIntensity:.72,hemiIntensity:.62,exposure:1.04,sunElevationDeg:-2,sunAzimuthDeg:78,starOpacity:.42,skyCloudTint:new z("#d89c7f")},{hour:6.15,zenith:new z("#285082"),midSky:new z("#6f91b4"),horizon:new z("#f4ae70"),sunColor:new z("#ffc47d"),fogColor:new z("#d4ab88"),cloudTop:new z("#ffdfc0"),cloudShadow:new z("#7484a3"),hemiSky:new z("#b4c8e2"),hemiGround:new z("#545b3e"),sunIntensity:2.75,hemiIntensity:1.06,exposure:1.06,sunElevationDeg:11.5,sunAzimuthDeg:68,starOpacity:0,skyCloudTint:new z("#ffd0a2")},{hour:9.2,zenith:new z("#2360b6"),midSky:new z("#6da4dc"),horizon:new z("#c2ddf0"),sunColor:new z("#fff4df"),fogColor:new z("#a8c9e0"),cloudTop:new z("#fafaf7"),cloudShadow:new z("#869fb8"),hemiSky:new z("#99c2ea"),hemiGround:new z("#4a5736"),sunIntensity:2.85,hemiIntensity:1,exposure:1.02,sunElevationDeg:39,sunAzimuthDeg:52,starOpacity:0,skyCloudTint:new z("#ffffff")},{hour:12.6,zenith:new z("#1d5cc0"),midSky:new z("#62a0e0"),horizon:new z("#bedaf0"),sunColor:new z("#fff9ee"),fogColor:new z("#a4c6e0"),cloudTop:new z("#fcfcfa"),cloudShadow:new z("#88a0b8"),hemiSky:new z("#9bc5ee"),hemiGround:new z("#505e3a"),sunIntensity:3.1,hemiIntensity:1.06,exposure:1,sunElevationDeg:59,sunAzimuthDeg:18,starOpacity:0,skyCloudTint:new z("#ffffff")},{hour:17.85,zenith:new z("#2d3a60"),midSky:new z("#8a5f68"),horizon:new z("#f29263"),sunColor:new z("#ff9d5c"),fogColor:new z("#c9886e"),cloudTop:new z("#ffc49a"),cloudShadow:new z("#56516b"),hemiSky:new z("#d89c88"),hemiGround:new z("#62523d"),sunIntensity:2.6,hemiIntensity:1.15,exposure:1.06,sunElevationDeg:9.8,sunAzimuthDeg:-68,starOpacity:.05,skyCloudTint:new z("#ffad84")},{hour:18.65,zenith:new z("#232542"),midSky:new z("#4c476b"),horizon:new z("#8c718c"),sunColor:new z("#b69cc8"),fogColor:new z("#5a5272"),cloudTop:new z("#887c9b"),cloudShadow:new z("#322f4a"),hemiSky:new z("#6a628a"),hemiGround:new z("#24262c"),sunIntensity:.68,hemiIntensity:.64,exposure:1.04,sunElevationDeg:-3.5,sunAzimuthDeg:-82,starOpacity:.36,skyCloudTint:new z("#997f9c")},{hour:22.5,zenith:new z("#050812"),midSky:new z("#0c1424"),horizon:new z("#192536"),sunColor:new z("#90b2da"),fogColor:new z("#111a28"),cloudTop:new z("#324056"),cloudShadow:new z("#141c29"),hemiSky:new z("#2d4264"),hemiGround:new z("#151c1f"),sunIntensity:.44,hemiIntensity:.5,exposure:1.06,sunElevationDeg:-24,sunAzimuthDeg:-135,starOpacity:1,skyCloudTint:new z("#283549")},{hour:24,zenith:new z("#04070f"),midSky:new z("#0b1322"),horizon:new z("#182334"),sunColor:new z("#8eb0d8"),fogColor:new z("#101926"),cloudTop:new z("#303d52"),cloudShadow:new z("#131b28"),hemiSky:new z("#2a3e5e"),hemiGround:new z("#141b1e"),sunIntensity:.42,hemiIntensity:.48,exposure:1.05,sunElevationDeg:-26,sunAzimuthDeg:-155,starOpacity:1,skyCloudTint:new z("#263245")}];class lv{skyMesh;sunLight;hemiLight;fog;skyMaterial;skyUniforms;out={sunDir:new I(.4,.6,-.6),sunColor:new z("#fff4df"),skyColor:new z("#9bc5ee"),groundBounceColor:new z("#425236"),cloudTopColor:new z,cloudShadowColor:new z,horizonFogColor:new z,fogDensity:55e-5,mistBaseY:420,mistBandStrength:.45,cloudBandIntensity:.65,nightFactor:0,fogFactor:0,rainFactor:0,autoHeadlightsNeeded:!1};curFogWeight=0;curRainWeight=0;curCloudSeaWeight=1;cZenith=new z;cMid=new z;cHorizon=new z;cSun=new z;cFog=new z;cSkyCloud=new z;cHemiSky=new z;cHemiGround=new z;cTaiwanRainSky=new z("#5c717f");cTaiwanRainMist=new z("#8ea5b2");cTaiwanFogMist=new z("#a8bcc6");cNightFog=new z("#131d2b");constructor(t,e){const n=new Ai(9500,44,26),{material:i,uniforms:o}=av();this.skyMaterial=i,this.skyUniforms=o,this.skyMesh=new ft(n,this.skyMaterial),this.skyMesh.frustumCulled=!1,t.add(this.skyMesh),this.sunLight=new af(16774623,2.8),this.sunLight.castShadow=e.shadowsEnabled,this.sunLight.shadow.mapSize.set(e.shadowMapSize,e.shadowMapSize),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=280;const r=66;this.sunLight.shadow.camera.left=-r,this.sunLight.shadow.camera.right=r,this.sunLight.shadow.camera.top=r,this.sunLight.shadow.camera.bottom=-r,this.sunLight.shadow.bias=-5e-4,t.add(this.sunLight),t.add(this.sunLight.target),this.hemiLight=new ef(10208750,5069371,.95),t.add(this.hemiLight),this.fog=new $a(11127523,55e-5),t.fog=this.fog}applyQuality(t){this.sunLight.castShadow=t.shadowsEnabled,this.sunLight.shadow.mapSize.width!==t.shadowMapSize&&(this.sunLight.shadow.mapSize.set(t.shadowMapSize,t.shadowMapSize),this.sunLight.shadow.map&&(this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null))}update(t,e,n,i,o,r){const a=(n%24+24)%24;let c=pi[0],l=pi[1];for(let B=0;B<pi.length-1;B++)if(a>=pi[B].hour&&a<=pi[B+1].hour){c=pi[B],l=pi[B+1];break}const u=Math.max(.001,l.hour-c.hour),d=Ht(0,1,(a-c.hour)/u),p=1-Math.exp(-2.2*Math.min(t,.1));this.curFogWeight=Et(this.curFogWeight,i==="fog"?1:0,p),this.curRainWeight=Et(this.curRainWeight,i==="rain"?1:0,p),this.curCloudSeaWeight=Et(this.curCloudSeaWeight,i==="cloudsea"?1:0,p),this.cZenith.copy(c.zenith).lerp(l.zenith,d),this.cMid.copy(c.midSky).lerp(l.midSky,d),this.cHorizon.copy(c.horizon).lerp(l.horizon,d),this.cSun.copy(c.sunColor).lerp(l.sunColor,d),this.cFog.copy(c.fogColor).lerp(l.fogColor,d),this.cSkyCloud.copy(c.skyCloudTint).lerp(l.skyCloudTint,d),this.cHemiSky.copy(c.hemiSky).lerp(l.hemiSky,d),this.cHemiGround.copy(c.hemiGround).lerp(l.hemiGround,d),this.out.cloudTopColor.copy(c.cloudTop).lerp(l.cloudTop,d),this.out.cloudShadowColor.copy(c.cloudShadow).lerp(l.cloudShadow,d);const f=Ns.degToRad(Et(c.sunElevationDeg,l.sunElevationDeg,d)),g=Ns.degToRad(Et(c.sunAzimuthDeg,l.sunAzimuthDeg,d)),v=Et(c.starOpacity,l.starOpacity,d),m=at(Ht(8,-8,Ns.radToDeg(f)),0,1),h=this.curRainWeight,x=this.curFogWeight,M=at(x*.8+h*.92,0,.96),_=this.cTaiwanRainSky.clone().lerp(this.cNightFog,m*.88),E=this.cTaiwanRainMist.clone().lerp(this.cNightFog,m*.88),w=this.cTaiwanFogMist.clone().lerp(this.cNightFog,m*.88),A=E.clone().lerp(w,x/Math.max(.001,x+h));this.cZenith.lerp(_,M*.86),this.cMid.lerp(A,M*.78),this.cHorizon.lerp(A,M*.86),this.cFog.lerp(A,M*.88),this.cHemiSky.lerp(A,M*.72),this.out.cloudTopColor.lerp(A.clone().multiplyScalar(1.08),M*.68),this.out.cloudShadowColor.lerp(_.clone().multiplyScalar(.84),M*.72);const T=f>-.05?Math.max(.08,f):.62;this.out.sunDir.set(Math.sin(g)*Math.cos(T),Math.sin(T),-Math.cos(g)*Math.cos(T)).normalize(),this.skyMesh.position.copy(o);const S=this.skyUniforms;S.uTime.value=e,S.uZenith.value.copy(this.cZenith),S.uMidSky.value.copy(this.cMid),S.uHorizon.value.copy(this.cHorizon),S.uSunDir.value.set(Math.sin(g)*Math.cos(f),Math.sin(f),-Math.cos(g)*Math.cos(f)),S.uSunColor.value.copy(this.cSun),S.uCloudTint.value.copy(this.cSkyCloud),S.uCloudCover.value=at(.32+this.curCloudSeaWeight*.28+x*.55+h*.65,.22,.98),S.uRainFactor.value=h,S.uFogFactor.value=x,S.uStarOpacity.value=v*(1-M*.9);const y=1-h*.68-x*.58;this.sunLight.color.copy(this.cSun),this.sunLight.intensity=Et(c.sunIntensity,l.sunIntensity,d)*Math.max(.22,y),this.sunLight.position.copy(o).addScaledVector(this.out.sunDir,120),this.sunLight.target.position.copy(o),this.sunLight.target.updateMatrixWorld(),this.hemiLight.color.copy(this.cHemiSky),this.hemiLight.groundColor.copy(this.cHemiGround),this.hemiLight.intensity=Et(c.hemiIntensity,l.hemiIntensity,d)*(1+h*.08-x*.06);const P=24e-5+this.curCloudSeaWeight*22e-5+h*.00285+x*.00615+m*38e-5;this.fog.color.copy(this.cFog),this.fog.density=P;const k=o.y-Et(155,-34,at(h*.92+x*1.05,0,1))-this.curCloudSeaWeight*46,U=at(.18+this.curCloudSeaWeight*.48+h*.96+x*.98,.15,1),q=at(.24+this.curCloudSeaWeight*.72+h*.88+x*.76,.15,1);return r.toneMappingExposure=Et(c.exposure,l.exposure,d)*(1-h*.06),this.out.sunColor.copy(this.cSun),this.out.skyColor.copy(this.cMid),this.out.groundBounceColor.copy(this.cHemiGround),this.out.horizonFogColor.copy(this.cFog),this.out.fogDensity=P,this.out.mistBaseY=k,this.out.mistBandStrength=U,this.out.cloudBandIntensity=q,this.out.nightFactor=m,this.out.fogFactor=x,this.out.rainFactor=h,this.out.autoHeadlightsNeeded=m>.34||x>.38||h>.36,this.out}dispose(){this.skyMesh.geometry.dispose(),this.skyMaterial.dispose()}}function cv(s){const t=[],e=new Map,n=new Map,i=new Map,o=new Map,r=new Map,a=(nt,gt=!0,it=!1)=>(nt.colorSpace=gt?$e:In,nt.anisotropy=Math.min(16,s),it&&(nt.wrapS=yi,nt.wrapT=yi),nt.needsUpdate=!0,t.push(nt),nt),{roadColor:c,roadRoughness:l,roadBump:u}=hv(a),d=uv(a),p=gv(a),f=vv(a),g=fv(a),v=mv(a),m=Ec(a,1),h=Ec(a,-1),x=xv(a),M=Sv(a),_=Tv(a),E=wv(a),w=bv(a),A=Ev(a),T=Pv(a),S=Dv(a),y=Av(a),P=Iv(a),k=Lv(a),U=Fv(a),q=Cv(a),B=Nv(a),Y=Uv(a),N=Rv(a),R=kv(a),G=new tf,V="/mountain/",H=(nt,gt)=>{const it=G.load(`${V}assets/textures/${nt}`);return it.colorSpace=gt?$e:In,it.wrapS=yi,it.wrapT=yi,it.anisotropy=Math.min(16,s),it.generateMipmaps=!0,it.minFilter=si,it.magFilter=An,t.push(it),it},L=nt=>({diff:H(`${nt}_diff.jpg`,!0),nor:H(`${nt}_nor.jpg`,!1),rough:H(`${nt}_rough.jpg`,!1)}),K=L("cliff_rock"),W=L("pale_scree"),Z=L("forest_moss"),ot=L("alpine_grass"),$=L("cypress_bark"),dt=L("hinoki_bark"),bt=L("pine_bark"),wt=L("hardwood_bark"),Lt=L("asphalt"),mt=L("concrete_moss");return{roadColor:c,roadRoughness:l,roadBump:u,roadStencil14A:d,terrainDetail:p,retainingWall:f,tunnelLiner:g,tunnelClearanceSign:v,chevronRight:m,chevronLeft:h,goreChevron:x,cloudPuff:M,mistWispAlpha:_,lightGlow:E,headlightBeam:w,firBoughAlpha:A,cypressScaleAlpha:T,pineNeedleTuftAlpha:S,broadleafCanopyAlpha:y,mapleLeafAlpha:P,beechGoldenLeafAlpha:k,rhododendronBloomAlpha:U,fernFrondAlpha:q,giantAroidLeafAlpha:B,yushanCaneMatAlpha:Y,miscanthusPlumeAlpha:N,alpineWildflowerAlpha:R,pbrCliffRock:K,pbrPaleScree:W,pbrForestMoss:Z,pbrAlpineGrass:ot,pbrCypressBark:$,pbrHinokiBark:dt,pbrPineBark:bt,pbrHardwoodBark:wt,pbrAsphalt:Lt,pbrConcreteMoss:mt,getKmSignTexture:(nt,gt="台14甲")=>{const it=`${gt}:${nt}`,C=e.get(it);if(C)return C;const b=Mv(a,nt,gt);return e.set(it,b),b},getAltitudeSignTexture:nt=>{const gt=n.get(nt);if(gt)return gt;const it=_v(a,nt);return n.set(nt,it),it},getBridgePlaqueTexture:nt=>{const gt=i.get(nt);if(gt)return gt;const it=dv(a,nt);return i.set(nt,it),it},getTunnelPlaqueTexture:(nt,gt)=>{const it=`${nt}:${Math.round(gt)}`,C=o.get(it);if(C)return C;const b=pv(a,nt,Math.round(gt));return o.set(it,b),b},getForkGantryTexture:(nt,gt,it,C,b)=>{const X=`${nt}|${gt}|${it}|${C}|${b}`,st=r.get(X);if(st)return st;const ct=yv(a,nt,gt,it,C,b);return r.set(X,ct),ct},dispose:()=>{for(const nt of t)nt.dispose()}}}function hv(s){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d"),o=document.createElement("canvas");o.width=512,o.height=512;const r=o.getContext("2d"),a=document.createElement("canvas");a.width=512,a.height=512;const c=a.getContext("2d");i.fillStyle="#5c6167",i.fillRect(0,0,512,512),r.fillStyle="#c8c8c8",r.fillRect(0,0,512,512),c.fillStyle="#808080",c.fillRect(0,0,512,512);const l=i.createLinearGradient(0,0,26,0);l.addColorStop(0,"rgba(98, 92, 82, 0.55)"),l.addColorStop(1,"rgba(98, 92, 82, 0)"),i.fillStyle=l,i.fillRect(0,0,26,512);const u=i.createLinearGradient(512,0,486,0);u.addColorStop(0,"rgba(98, 92, 82, 0.55)"),u.addColorStop(1,"rgba(98, 92, 82, 0)"),i.fillStyle=u,i.fillRect(486,0,26,512);const d=h=>{const x=i.createLinearGradient(h-42,0,h+42,0);x.addColorStop(0,"rgba(20, 22, 26, 0)"),x.addColorStop(.5,"rgba(22, 24, 28, 0.22)"),x.addColorStop(1,"rgba(20, 22, 26, 0)"),i.fillStyle=x,i.fillRect(h-42,0,84,512);const M=r.createLinearGradient(h-38,0,h+38,0);M.addColorStop(0,"rgba(155, 155, 155, 0)"),M.addColorStop(.5,"rgba(140, 140, 140, 0.45)"),M.addColorStop(1,"rgba(155, 155, 155, 0)"),r.fillStyle=M,r.fillRect(h-38,0,76,512)};d(512*.22),d(512*.36),d(512*.64),d(512*.78);let p=1337;const f=()=>(p=p*1664525+1013904223>>>0,p/4294967296),g=i.getImageData(0,0,512,512),v=c.getImageData(0,0,512,512),m=r.getImageData(0,0,512,512);for(let h=0;h<g.data.length;h+=4){const x=(f()-.5)*28,M=(f()-.5)*14;g.data[h]=Math.min(255,Math.max(0,g.data[h]+x)),g.data[h+1]=Math.min(255,Math.max(0,g.data[h+1]+x)),g.data[h+2]=Math.min(255,Math.max(0,g.data[h+2]+x));const _=Math.min(255,Math.max(0,128+x*2.1+M));v.data[h]=_,v.data[h+1]=_,v.data[h+2]=_;const E=Math.min(255,Math.max(95,m.data[h]+x*.9));m.data[h]=E,m.data[h+1]=E,m.data[h+2]=E}i.putImageData(g,0,0),c.putImageData(v,0,0),r.putImageData(m,0,0),i.fillStyle="rgba(218, 92, 68, 0.88)",i.fillRect(24,0,8,512),i.fillRect(480,0,8,512),i.fillStyle="rgba(232, 174, 36, 0.92)",i.fillRect(512*.5-11,0,7,512),i.fillRect(512*.5+4,0,7,512),i.strokeStyle="rgba(34, 37, 40, 0.36)",i.lineWidth=2;for(let h=0;h<6;h++){i.beginPath();let x=f()*512,M=f()*512;i.moveTo(x,M);for(let _=0;_<5;_++)x+=(f()-.5)*48,M+=f()*32,i.lineTo(x,M);i.stroke()}i.fillStyle="rgba(84, 88, 92, 0.32)";for(let h=0;h<240;h++){const x=f()<.5?245+f()*22:f()<.5?24+f()*8:480+f()*8,M=f()*512;i.fillRect(x,M,1+f()*2,1+f()*3)}return r.fillStyle="rgba(130, 130, 130, 0.6)",r.fillRect(24,0,8,512),r.fillRect(480,0,8,512),r.fillRect(512*.5-11,0,7,512),r.fillRect(512*.5+4,0,7,512),{roadColor:s(new ge(n),!0,!0),roadRoughness:s(new ge(o),!1,!0),roadBump:s(new ge(a),!1,!0)}}function uv(s){const t=document.createElement("canvas");t.width=256,t.height=768;const e=t.getContext("2d");e.clearRect(0,0,256,768),e.save(),e.fillStyle="rgba(232, 234, 232, 0.78)",e.strokeStyle="rgba(28, 32, 36, 0.42)",e.lineWidth=5,e.textAlign="center",e.textBaseline="middle";const n=["線","甲","14","台"],i=[110,290,480,660];for(let o=0;o<n.length;o++)e.save(),e.translate(128,i[o]),e.scale(1,1.48),e.font=n[o]==="14"?'700 94px "Barlow Semi Condensed", sans-serif':'700 98px "Noto Sans TC", sans-serif',e.strokeText(n[o],0,0),e.fillText(n[o],0,0),e.restore();return e.restore(),s(new ge(t),!0,!1)}function dv(s,t){const e=document.createElement("canvas");e.width=384,e.height=128;const n=e.getContext("2d");return n.fillStyle="#e7e9e6",n.fillRect(0,0,384,128),n.strokeStyle="#1f5a96",n.lineWidth=10,n.strokeRect(8,8,368,112),n.fillStyle="#1a232b",n.textAlign="center",n.textBaseline="middle",n.font='700 54px "Noto Sans TC", sans-serif',n.fillText(t,192,66),s(new ge(e),!0,!1)}function fv(s){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");i.fillStyle="#3a3f42",i.fillRect(0,0,512,512);const o=i.createLinearGradient(0,0,0,512);o.addColorStop(0,"rgba(20, 22, 24, 0)"),o.addColorStop(.5,"rgba(16, 18, 20, 0.44)"),o.addColorStop(1,"rgba(20, 22, 24, 0)"),i.fillStyle=o,i.fillRect(0,0,512,512);let r=9187;const a=()=>(r=r*1664525+1013904223>>>0,r/4294967296);for(let l=0;l<160;l++){const u=a()*512,d=a()*512,p=8+a()*26;i.fillStyle=l%2===0?"rgba(24, 28, 30, 0.14)":"rgba(92, 98, 102, 0.1)",i.beginPath(),i.arc(u,d,p,0,Math.PI*2),i.fill()}i.strokeStyle="rgba(20, 23, 25, 0.55)",i.lineWidth=4;for(let l=0;l<512;l+=128)i.beginPath(),i.moveTo(l,0),i.lineTo(l,512),i.stroke();const c=104;i.fillStyle="#c8cec9",i.fillRect(0,0,512,c),i.fillRect(0,512-c,512,c),i.strokeStyle="rgba(96, 104, 102, 0.35)",i.lineWidth=1.5;for(let l=0;l<512;l+=32)i.beginPath(),i.moveTo(l,0),i.lineTo(l,c),i.moveTo(l,512-c),i.lineTo(l,512),i.stroke();for(let l=26;l<c;l+=26)i.beginPath(),i.moveTo(0,l),i.lineTo(512,l),i.moveTo(0,512-l),i.lineTo(512,512-l),i.stroke();return i.fillStyle="#d29c30",i.fillRect(0,c-7,512,7),i.fillRect(0,512-c,512,7),s(new ge(n),!0,!0)}function pv(s,t,e){const n=document.createElement("canvas");n.width=512,n.height=144;const i=n.getContext("2d");return i.fillStyle="#176643",i.fillRect(0,0,512,144),i.strokeStyle="#eef4f0",i.lineWidth=8,i.strokeRect(8,8,496,128),i.fillStyle="#ffffff",i.textAlign="center",i.textBaseline="middle",i.font='700 54px "Noto Sans TC", sans-serif',i.fillText(t,206,74),i.fillStyle="rgba(255, 255, 255, 0.35)",i.fillRect(358,26,3,92),i.fillStyle="#f6d66b",i.font='700 36px "Barlow Semi Condensed", sans-serif',i.fillText(`${e}M`,432,58),i.fillStyle="#dff2e8",i.font='600 20px "Noto Sans TC", sans-serif',i.fillText("請開頭燈",432,98),s(new ge(n),!0,!1)}function mv(s){const t=document.createElement("canvas");t.width=256,t.height=144;const e=t.getContext("2d");return e.fillStyle="#f2be22",e.fillRect(0,0,256,144),e.strokeStyle="#1a1d20",e.lineWidth=10,e.strokeRect(8,8,240,128),e.fillStyle="#15181a",e.textAlign="center",e.textBaseline="middle",e.font='700 34px "Noto Sans TC", sans-serif',e.fillText("限高",128,46),e.font='700 52px "Barlow Semi Condensed", sans-serif',e.fillText("4.2 M",128,98),s(new ge(t),!0,!1)}function gv(s){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),i=n.createImageData(256,256);let o=4201;const r=()=>(o=o*1664525+1013904223>>>0,o/4294967296);for(let c=0;c<256;c++)for(let l=0;l<256;l++){const u=(c*256+l)*4,d=Math.sin(c/256*Math.PI*16+Math.sin(l/256*Math.PI*4)*1.4)*20,p=(r()-.5)*44,f=Math.min(255,Math.max(0,128+d+p));i.data[u]=f,i.data[u+1]=f,i.data[u+2]=f,i.data[u+3]=255}n.putImageData(i,0,0);const a=s(new ge(e),!1,!0);return a.repeat.set(8,8),a}function vv(s){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.fillStyle="#7e837f",n.fillRect(0,0,256,256);for(let o=0;o<42;o++){const r=o*59%256,a=o*83%256,c=18+o%24;n.fillStyle=o%3===0?"rgba(66, 76, 58, 0.22)":"rgba(92, 95, 90, 0.2)",n.beginPath(),n.arc(r,a,c,0,Math.PI*2),n.fill()}n.strokeStyle="rgba(46, 50, 48, 0.36)",n.lineWidth=3,n.beginPath(),n.moveTo(0,128),n.lineTo(256,128),n.moveTo(128,0),n.lineTo(128,256),n.stroke(),n.fillStyle="rgba(28, 32, 30, 0.65)";for(const[o,r]of[[64,188],[192,188],[64,68],[192,68]])n.beginPath(),n.arc(o,r,5.5,0,Math.PI*2),n.fill();const i=s(new ge(e),!0,!0);return i.repeat.set(2,1),i}function Ec(s,t){const e=document.createElement("canvas");e.width=192,e.height=256;const n=e.getContext("2d");return n.fillStyle="#f2b818",n.fillRect(0,0,192,256),n.strokeStyle="#181a1c",n.lineWidth=8,n.strokeRect(8,8,176,240),n.fillStyle="#151719",n.save(),n.translate(96,128),n.scale(t,1),n.beginPath(),n.moveTo(-42,-88),n.lineTo(10,-88),n.lineTo(60,0),n.lineTo(10,88),n.lineTo(-42,88),n.lineTo(8,0),n.closePath(),n.fill(),n.restore(),s(new ge(e),!0,!1)}function Mv(s,t,e="台14甲"){const n=document.createElement("canvas");n.width=256,n.height=384;const i=n.getContext("2d");i.fillStyle="#eef1ee",i.fillRect(0,0,256,384),i.strokeStyle="#1d6b45",i.lineWidth=14,i.strokeRect(10,10,236,364);const o=e.startsWith("投");i.fillStyle=o?"#2a7b4f":"#1b5da3",i.beginPath(),i.moveTo(56,44),i.lineTo(200,44),i.lineTo(212,74),i.quadraticCurveTo(212,165,128,196),i.quadraticCurveTo(44,165,44,74),i.closePath(),i.fill(),i.strokeStyle="#ffffff",i.lineWidth=5,i.stroke();const r=e.slice(0,1),a=e.slice(1).replace("線","");return i.fillStyle="#ffffff",i.textAlign="center",i.textBaseline="middle",i.font='700 32px "Noto Sans TC", sans-serif',i.fillText(r,128,86),i.font='700 50px "Barlow Semi Condensed", sans-serif',i.fillText(a,128,142),i.fillStyle="#1a2024",i.font='700 78px "Barlow Semi Condensed", sans-serif',i.fillText(`${t}K`,128,286),i.fillStyle="#4e5b61",i.font='600 24px "Noto Sans TC", sans-serif',i.fillText("中央山脈公路",128,342),s(new ge(n),!0,!1)}function xv(s){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#f2b818",e.fillRect(0,0,256,256),e.strokeStyle="#181a1c",e.lineWidth=10,e.strokeRect(8,8,240,240),e.fillStyle="#16181a";for(let n=32;n<240;n+=64)e.beginPath(),e.moveTo(128,n),e.lineTo(232,n+54),e.lineTo(232,n+82),e.lineTo(128,n+28),e.lineTo(24,n+82),e.lineTo(24,n+54),e.closePath(),e.fill();return s(new ge(t),!0,!1)}function yv(s,t,e,n,i,o){const c=document.createElement("canvas");c.width=1024,c.height=288;const l=c.getContext("2d");l.fillStyle="#146441",l.fillRect(0,0,1024,288),l.strokeStyle="#f2f6f3",l.lineWidth=10,l.strokeRect(10,10,1004,268),l.fillStyle="rgba(255, 255, 255, 0.42)",l.fillRect(1024*.5-2,74,4,190),l.fillStyle="rgba(10, 38, 24, 0.48)",l.fillRect(15,15,994,56),l.fillStyle="#f7d874",l.textAlign="center",l.textBaseline="middle",l.font='700 32px "Noto Sans TC", sans-serif',l.fillText(`前方岔路 · ${t}`,1024*.5,44);const u=(d,p,f,g)=>{l.fillStyle=f.startsWith("投")?"#26784b":"#1b5da3",l.strokeStyle="#ffffff",l.lineWidth=4,l.beginPath(),l.roundRect(d-196,102,136,62,14),l.fill(),l.stroke(),l.fillStyle="#ffffff",l.textAlign="center",l.textBaseline="middle",l.font='700 34px "Noto Sans TC", sans-serif',l.fillText(f,d-128,135),l.textAlign="left",l.font='700 52px "Noto Sans TC", sans-serif',l.fillText(g,d-42,136),l.fillStyle="#ffffff",l.textAlign="center",l.font='700 56px "Noto Sans TC", sans-serif',l.fillText(p,d,224)};return u(1024*.25,"↖ 左線",e,n),u(1024*.75,"右線 ↗",i,o),s(new ge(c),!0,!1)}function _v(s,t){const e=document.createElement("canvas");e.width=512,e.height=256;const n=e.getContext("2d");n.fillStyle="#252b29",n.fillRect(0,0,512,256),n.strokeStyle="#d4b472",n.lineWidth=8,n.strokeRect(14,14,484,228),n.strokeStyle="#e8a825",n.lineWidth=4,n.beginPath(),n.moveTo(192,68),n.lineTo(232,36),n.lineTo(256,56),n.lineTo(286,32),n.lineTo(320,68),n.stroke(),n.fillStyle="#f2f4f2",n.textAlign="center",n.textBaseline="middle";const i=t>=3250?"武嶺稜線 · 海拔":"台14甲 · 海拔";return n.font='600 32px "Noto Sans TC", sans-serif',n.fillText(i,256,108),n.fillStyle="#f5c242",n.font='700 76px "Barlow Semi Condensed", sans-serif',n.fillText(`${t} M`,256,178),s(new ge(e),!0,!1)}function Sv(s){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),i=[{x:128,y:132,r:92,a:.42},{x:92,y:126,r:70,a:.36},{x:168,y:128,r:72,a:.36},{x:126,y:102,r:66,a:.34}];for(const o of i){const r=n.createRadialGradient(o.x,o.y,o.r*.1,o.x,o.y,o.r);r.addColorStop(0,`rgba(255, 255, 255, ${o.a})`),r.addColorStop(.55,`rgba(250, 252, 255, ${o.a*.55})`),r.addColorStop(1,"rgba(255, 255, 255, 0)"),n.fillStyle=r,n.fillRect(0,0,256,256)}return s(new ge(e),!0,!1)}function wv(s){const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d"),i=n.createRadialGradient(64,64,2,64,64,64);return i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.25,"rgba(255, 248, 232, 0.65)"),i.addColorStop(.6,"rgba(255, 238, 200, 0.18)"),i.addColorStop(1,"rgba(255, 238, 200, 0)"),n.fillStyle=i,n.fillRect(0,0,128,128),s(new ge(e),!0,!1)}function bv(s){const n=document.createElement("canvas");n.width=256,n.height=512;const i=n.getContext("2d"),o=i.createRadialGradient(256*.5,512*.92,12,256*.5,512*.55,512*.56);return o.addColorStop(0,"rgba(255, 248, 228, 0.95)"),o.addColorStop(.32,"rgba(255, 245, 220, 0.58)"),o.addColorStop(.68,"rgba(240, 236, 224, 0.18)"),o.addColorStop(1,"rgba(240, 236, 224, 0)"),i.save(),i.beginPath(),i.moveTo(256*.42,512),i.lineTo(256*.04,512*.06),i.quadraticCurveTo(256*.5,-512*.04,256*.96,512*.06),i.lineTo(256*.58,512),i.closePath(),i.clip(),i.fillStyle=o,i.fillRect(0,0,256,512),i.restore(),s(new ge(n),!0,!1)}function Tv(s){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.clearRect(0,0,256,256);let i=8821;const o=()=>(i=i*1664525+1013904223>>>0,i/4294967296);for(let r=0;r<22;r++){const a=o()*Math.PI*2,c=o()*58,l=128+Math.cos(a)*c*1.25,u=128+Math.sin(a)*c*.68,d=34+o()*56,p=.09+o()*.14,f=n.createRadialGradient(l,u,d*.08,l,u,d);f.addColorStop(0,`rgba(242, 248, 252, ${p})`),f.addColorStop(.5,`rgba(226, 236, 244, ${p*.48})`),f.addColorStop(1,"rgba(220, 232, 240, 0)"),n.fillStyle=f,n.fillRect(0,0,256,256)}return s(new ge(e),!0,!1)}function Ev(s){const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.clearRect(0,0,512,512);let i=4201;const o=()=>(i=i*1664525+1013904223>>>0,i/4294967296),r=(c,l,u,d,p,f)=>{n.strokeStyle="#3b2f24",n.lineWidth=Math.max(2,p*.16),n.lineCap="round",n.beginPath(),n.moveTo(c,l),n.lineTo(u,d),n.stroke();const g=u-c,v=d-l,m=Math.atan2(v,g);for(let h=0;h<f;h++){const x=h/Math.max(1,f-1),M=c+g*x,_=l+v*x,E=.55+.55*Math.sin(x*Math.PI*.92+.12);for(const w of[-1,1]){const A=m+w*(.48+o()*.65),T=p*E*(.72+o()*.52),S=Math.round(64+x*38+o()*24),y=Math.round(32+x*22+o()*14),P=Math.round(36+x*14+o()*14);n.strokeStyle=`rgb(${y},${S},${P})`,n.lineWidth=2.6+o()*1.8,n.beginPath(),n.moveTo(M,_),n.lineTo(M+Math.cos(A)*T,_+Math.sin(A)*T),n.stroke()}}};r(256,486,256,54,42,46);const a=[{y:410,side:-1,len:185,ang:-.42},{y:405,side:1,len:185,ang:-.42},{y:330,side:-1,len:198,ang:-.48},{y:320,side:1,len:196,ang:-.48},{y:245,side:-1,len:170,ang:-.55},{y:238,side:1,len:168,ang:-.55},{y:165,side:-1,len:126,ang:-.62},{y:158,side:1,len:124,ang:-.62},{y:105,side:-1,len:78,ang:-.68},{y:102,side:1,len:78,ang:-.68}];for(const c of a){const l=256+c.side*Math.cos(c.ang)*c.len,u=c.y+Math.sin(c.ang)*c.len;r(256,c.y,l,u,34,28);const d=(256+l)*.5,p=(c.y+u)*.5;r(d,p,d+c.side*54,p-46,24,14)}return s(new ge(e),!0,!1)}function Av(s){const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.clearRect(0,0,512,512);let i=7731;const o=()=>(i=i*1664525+1013904223>>>0,i/4294967296);n.strokeStyle="#3a2f25",n.lineWidth=7,n.lineCap="round",n.beginPath(),n.moveTo(256,488),n.quadraticCurveTo(250,310,256,118),n.moveTo(256,360),n.lineTo(132,238),n.moveTo(256,330),n.lineTo(384,224),n.moveTo(256,230),n.lineTo(156,142),n.moveTo(256,215),n.lineTo(362,134),n.stroke();for(let r=0;r<2;r++){const a=r===0?140:120;for(let c=0;c<a;c++){const l=o()*Math.PI*2,u=Math.pow(o(),.62)*192,d=256+Math.cos(l)*u,p=248+Math.sin(l)*u*.94,f=Math.atan2(p-340,d-256)+(o()-.5)*1.1,g=15+o()*14,v=28+o()*24,m=r===0?.62+o()*.25:.88+o()*.34,h=Math.min(255,Math.round((46+o()*26)*m)),x=Math.min(255,Math.round((86+o()*42)*m)),M=Math.min(255,Math.round((40+o()*18)*m));n.save(),n.translate(d,p),n.rotate(f),n.fillStyle=`rgb(${h},${x},${M})`,n.beginPath(),n.moveTo(0,-v*.55),n.quadraticCurveTo(g*.85,-v*.1,0,v*.55),n.quadraticCurveTo(-g*.85,-v*.1,0,-v*.55),n.fill(),r===1&&o()>.35&&(n.strokeStyle="rgba(170, 206, 128, 0.32)",n.lineWidth=1.4,n.beginPath(),n.moveTo(0,-v*.4),n.lineTo(0,v*.42),n.stroke()),n.restore()}}return s(new ge(e),!0,!1)}function Cv(s){const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.clearRect(0,0,512,512),n.strokeStyle="#365828",n.lineWidth=8,n.lineCap="round",n.beginPath(),n.moveTo(256,498),n.quadraticCurveTo(248,260,258,22),n.stroke();const i=22;for(let o=0;o<i;o++){const r=o/(i-1),a=468-r*432,c=256-Math.sin(r*Math.PI)*5,l=(1-Math.pow(r,1.35))*188*(.45+.55*Math.sin(Math.min(1,r*2.2)*Math.PI*.5))+16;for(const u of[-1,1]){const d=u*(1.28-r*.36),p=c+Math.sin(d)*l,f=a-Math.cos(d)*l*.45,g=Math.max(4,Math.round(l/13));for(let v=0;v<g;v++){const m=v/Math.max(1,g-1),h=c+(p-c)*m,x=a+(f-a)*m,M=(1-m*.62)*(15+(1-r)*14),_=Math.round(44+r*24+m*14),E=Math.round(92+r*38+m*22),w=Math.round(36+r*14);n.fillStyle=`rgb(${_},${E},${w})`;for(const A of[-1,1])n.save(),n.translate(h,x),n.rotate(d+A*.72),n.beginPath(),n.ellipse(0,-M*.48,M*.32,M*.62,0,0,Math.PI*2),n.fill(),n.restore()}n.strokeStyle="#40662c",n.lineWidth=Math.max(1.5,3.2*(1-r)),n.beginPath(),n.moveTo(c,a),n.lineTo(p,f),n.stroke()}}return s(new ge(e),!0,!1)}function Rv(s){const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.clearRect(0,0,512,512);let i=9183;const o=()=>(i=i*1664525+1013904223>>>0,i/4294967296);for(let a=0;a<42;a++){const c=256+(o()-.5)*150,l=(o()-.5)*260,u=210+o()*195,d=6+o()*7,p=n.createLinearGradient(c,505,c+l,505-u);p.addColorStop(0,"#445826"),p.addColorStop(.55,"#728238"),p.addColorStop(1,"#b6aa58"),n.strokeStyle=p,n.lineWidth=d,n.lineCap="round",n.beginPath(),n.moveTo(c,508),n.quadraticCurveTo(c+l*.35,508-u*.65,c+l,508-u),n.stroke()}const r=[{bx:210,tx:164,ty:88},{bx:256,tx:262,ty:44},{bx:302,tx:354,ty:96}];for(const a of r){n.strokeStyle="#8b8450",n.lineWidth=4.5,n.beginPath(),n.moveTo(a.bx,508),n.quadraticCurveTo((a.bx+a.tx)*.5,290,a.tx,a.ty+78),n.stroke();for(let c=0;c<34;c++){const l=(o()-.5)*1.15,u=54+o()*68,d=a.ty+78-o()*24,p=a.tx+Math.sin(l)*u,f=d-Math.cos(l)*u,g=Math.round(196+o()*48);n.strokeStyle=`rgba(${g}, ${Math.round(g*.94)}, ${Math.round(g*.78)}, ${.58+o()*.34})`,n.lineWidth=2.2+o()*2.2,n.beginPath(),n.moveTo(a.tx,d),n.quadraticCurveTo(a.tx+Math.sin(l)*u*.5,d-u*.6,p,f),n.stroke()}}return s(new ge(e),!0,!1)}function Pv(s){const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.clearRect(0,0,512,512);let i=1091;const o=()=>(i=i*1664525+1013904223>>>0)/4294967296,r=(a,c,l,u,d)=>{const p=a+Math.cos(l)*u,f=c+Math.sin(l)*u,g=Math.round(28+d*12+o()*14),v=Math.round(64+d*18+o()*22),m=Math.round(36+d*10+o()*12);if(n.strokeStyle=d===0?"#423225":`rgb(${g},${v},${m})`,n.lineWidth=Math.max(2.5,(4-d)*3.4),n.lineCap="round",n.beginPath(),n.moveTo(a,c),n.lineTo(p,f),n.stroke(),d>=3){for(let x=0;x<5;x++){const M=x/4,_=a+(p-a)*M,E=c+(f-c)*M;n.fillStyle=`rgb(${g+8},${v+16},${m+6})`,n.beginPath(),n.ellipse(_,E,9+o()*6,5+o()*4,l+.5,0,Math.PI*2),n.fill()}return}const h=d===0?7:5;for(let x=1;x<=h;x++){const M=x/(h+.4),_=a+(p-a)*M,E=c+(f-c)*M,w=u*(.46-M*.16)*(.85+o()*.3);for(const A of[-1,1])r(_,E,l+A*(.52+o()*.25),w,d+1)}};return r(256,492,-Math.PI*.5,415,0),s(new ge(e),!0,!1)}function Dv(s){const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.clearRect(0,0,512,512);let i=2137;const o=()=>(i=i*1664525+1013904223>>>0)/4294967296;n.strokeStyle="#4e3929",n.lineWidth=10,n.lineCap="round",n.beginPath(),n.moveTo(256,495),n.quadraticCurveTo(246,330,258,175),n.moveTo(254,340),n.lineTo(138,250),n.moveTo(256,325),n.lineTo(372,240),n.stroke();const r=[{x:256,y:155,r:108},{x:145,y:245,r:96},{x:368,y:235,r:98},{x:192,y:185,r:88},{x:318,y:185,r:88},{x:256,y:270,r:92}];for(const a of r)for(let c=0;c<64;c++){const l=c/64*Math.PI*2+(o()-.5)*.14,u=a.r*(.58+o()*.48),d=.72+o()*.42;n.strokeStyle=`rgb(${Math.round(38*d)},${Math.round(82*d)},${Math.round(42*d)})`,n.lineWidth=2.4+o()*1.6,n.beginPath(),n.moveTo(a.x,a.y),n.lineTo(a.x+Math.cos(l)*u,a.y+Math.sin(l)*u),n.stroke()}return s(new ge(e),!0,!1)}function Iv(s){const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.clearRect(0,0,512,512);let i=3307;const o=()=>(i=i*1664525+1013904223>>>0)/4294967296;n.strokeStyle="#48342a",n.lineWidth=6,n.beginPath(),n.moveTo(256,488),n.lineTo(256,130),n.moveTo(256,350),n.lineTo(140,235),n.moveTo(256,330),n.lineTo(372,220),n.stroke();const r=(a,c,l,u,d)=>{n.save(),n.translate(a,c),n.rotate(u),n.fillStyle=d,n.beginPath();const p=5;for(let f=0;f<p*2;f++){const g=f/(p*2)*Math.PI*2-Math.PI*.5,v=f%2===0?l:l*.42,m=Math.cos(g)*v,h=Math.sin(g)*v;f===0?n.moveTo(m,h):n.lineTo(m,h)}n.closePath(),n.fill(),n.restore()};for(let a=0;a<165;a++){const c=o()*Math.PI*2,l=Math.pow(o(),.62)*195,u=256+Math.cos(c)*l,d=248+Math.sin(c)*l*.94,p=o(),f=Math.round(145+p*82),g=Math.round(48+p*78),v=Math.round(24+p*24);r(u,d,18+o()*20,o()*Math.PI*2,`rgb(${f},${g},${v})`)}return s(new ge(e),!0,!1)}function Lv(s){const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.clearRect(0,0,512,512);let i=4423;const o=()=>(i=i*1664525+1013904223>>>0)/4294967296;n.strokeStyle="#4c3e2e",n.lineWidth=6,n.beginPath(),n.moveTo(256,488),n.lineTo(256,128),n.moveTo(256,340),n.lineTo(138,225),n.moveTo(256,325),n.lineTo(376,218),n.stroke();for(let r=0;r<210;r++){const a=o()*Math.PI*2,c=Math.pow(o(),.64)*194,l=256+Math.cos(a)*c,u=248+Math.sin(a)*c*.94,d=o(),p=Math.round(108+d*96),f=Math.round(112+d*68),g=Math.round(36+d*26);n.save(),n.translate(l,u),n.rotate(o()*Math.PI*2),n.fillStyle=`rgb(${p},${f},${g})`,n.beginPath(),n.ellipse(0,0,14+o()*10,26+o()*14,0,0,Math.PI*2),n.fill(),n.restore()}return s(new ge(e),!0,!1)}function Fv(s){const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.clearRect(0,0,512,512);let i=5519;const o=()=>(i=i*1664525+1013904223>>>0)/4294967296;for(let a=0;a<145;a++){const c=o()*Math.PI*2,l=Math.pow(o(),.6)*185,u=256+Math.cos(c)*l,d=262+Math.sin(c)*l*.9,p=.72+o()*.4;n.save(),n.translate(u,d),n.rotate(Math.atan2(d-310,u-256)+(o()-.5)*.8),n.fillStyle=`rgb(${Math.round(34*p)},${Math.round(74*p)},${Math.round(38*p)})`,n.beginPath(),n.ellipse(0,0,13+o()*8,32+o()*14,0,0,Math.PI*2),n.fill(),n.restore()}const r=[{x:256,y:158},{x:162,y:226},{x:352,y:218},{x:212,y:286},{x:306,y:294}];for(const a of r)for(let c=0;c<14;c++){const l=o()*Math.PI*2,u=o()*34,d=a.x+Math.cos(l)*u,p=a.y+Math.sin(l)*u,f=o();n.fillStyle=`rgb(${Math.round(238+f*16)},${Math.round(196+f*46)},${Math.round(214+f*36)})`,n.beginPath(),n.arc(d,p,11+o()*7,0,Math.PI*2),n.fill()}return s(new ge(e),!0,!1)}function Nv(s){const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.clearRect(0,0,512,512),n.strokeStyle="#385c28",n.lineWidth=14,n.lineCap="round",n.beginPath(),n.moveTo(256,502),n.lineTo(256,332),n.stroke();const i=n.createLinearGradient(256,36,256,400);i.addColorStop(0,"#4f7f32"),i.addColorStop(.55,"#336224"),i.addColorStop(1,"#244a1c"),n.fillStyle=i,n.beginPath(),n.moveTo(256,34),n.bezierCurveTo(432,130,466,290,386,378),n.bezierCurveTo(334,422,276,386,256,334),n.bezierCurveTo(236,386,178,422,126,378),n.bezierCurveTo(46,290,80,130,256,34),n.closePath(),n.fill(),n.strokeStyle="rgba(138, 188, 92, 0.55)",n.lineWidth=5,n.beginPath(),n.moveTo(256,336),n.lineTo(256,54);for(let o=1;o<=5;o++){const r=320-o*48,a=138-o*16;n.moveTo(256,r),n.quadraticCurveTo(256+a*.55,r-16,256+a,r-46),n.moveTo(256,r),n.quadraticCurveTo(256-a*.55,r-16,256-a,r-46)}return n.stroke(),s(new ge(e),!0,!1)}function Uv(s){const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.clearRect(0,0,512,512);let i=6683;const o=()=>(i=i*1664525+1013904223>>>0)/4294967296;for(let r=0;r<11;r++){const a=92+r*32+(o()-.5)*18,c=a+(o()-.5)*95,l=72+o()*90;n.strokeStyle="#5c6b2d",n.lineWidth=4,n.beginPath(),n.moveTo(a,506),n.quadraticCurveTo((a+c)*.5,290,c,l),n.stroke();for(let u=0;u<12;u++){const d=.15+u/12*.85,p=a+(c-a)*d,f=506+(l-506)*d,g=u%2===0?1:-1,v=-Math.PI*.5+g*(.42+o()*.72),m=42+o()*44,h=d*.65+o()*.35;n.fillStyle=`rgb(${Math.round(78+h*76)},${Math.round(108+h*56)},${Math.round(42+h*24)})`,n.save(),n.translate(p,f),n.rotate(v),n.beginPath(),n.ellipse(m*.45,0,m*.52,7+o()*4,0,0,Math.PI*2),n.fill(),n.restore()}}return s(new ge(e),!0,!1)}function kv(s){const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.clearRect(0,0,512,512);let i=7919;const o=()=>(i=i*1664525+1013904223>>>0)/4294967296;for(let r=0;r<45;r++){const a=256+(o()-.5)*160,c=(o()-.5)*210,l=160+o()*220;if(n.strokeStyle=`rgb(${Math.round(52+o()*24)},${Math.round(98+o()*32)},${Math.round(42+o()*18)})`,n.lineWidth=4+o()*3,n.beginPath(),n.moveTo(a,504),n.quadraticCurveTo(a+c*.4,504-l*.6,a+c,504-l),n.stroke(),o()>.32){const u=a+c,d=504-l,p=o();n.fillStyle=p<.45?"#f4f6ee":p<.78?"#7da6e8":"#e8c458";for(let f=0;f<5;f++){const g=f/5*Math.PI*2;n.beginPath(),n.arc(u+Math.cos(g)*8,d+Math.sin(g)*8,6.5,0,Math.PI*2),n.fill()}n.fillStyle="#e8b838",n.beginPath(),n.arc(u,d,4.5,0,Math.PI*2),n.fill()}}return s(new ge(e),!0,!1)}const Ac=["#e8ecef","#48525c","#1f364d","#8c2c2c","#2a4a3a","#a89f91","#22262b"];function Bv(s,t,e){const n=new se,i=new se;n.add(i);const o=[],r=[],a=[],c=T=>(o.push(T),T),l=T=>(r.push(T),T),u=l(new kt({color:"#1b1e21",roughness:.88,metalness:.08})),d=l(new kt({color:"#b4bcc2",roughness:.35,metalness:.72})),p=l(new kt({color:"#18242c",roughness:.14,metalness:.75})),f=l(new kt({color:"#24292e",roughness:.7,metalness:.25})),g=l(new kt({color:"#fff8e8",emissive:"#ffebb8",emissiveIntensity:.35,roughness:.18})),v=l(new kt({color:"#6b1212",emissive:"#ff1f1f",emissiveIntensity:.25,roughness:.28})),m=l(new qo({map:e.lightGlow,color:"#fff2cc",transparent:!0,opacity:0,depthWrite:!1,blending:qn})),h=l(new qo({map:e.lightGlow,color:"#ff2b2b",transparent:!0,opacity:0,depthWrite:!1,blending:qn})),x=(T,S,y,P,k)=>{const U=new se;U.position.set(T,S,y);const q=c(new de(P,P,k,12));q.rotateZ(Math.PI*.5);const B=new ft(q,u),Y=c(new de(P*.54,P*.54,k+.02,8));Y.rotateZ(Math.PI*.5);const N=new ft(Y,d);U.add(B,N),n.add(U),a.push(U)},M=(T,S,y,P,k,U,q)=>{const B=c(new It(U,q,.08)),Y=c(new It(U*1.15,q*.9,.08));for(const N of[-1,1]){const R=new ft(B,g);R.position.set(N*T,S,y),i.add(R);const G=new Ps(m);G.position.set(N*T,S,y-.14),G.scale.set(1.5,1.5,1),i.add(G);const V=new ft(Y,v);V.position.set(N*T,P,k),i.add(V);const H=new Ps(h);H.position.set(N*T,P,k+.14),H.scale.set(1,1,1),i.add(H)}};let _=.95,E=2.25,w=.34;if(s==="truck"){_=.88,E=2.15,w=.32;const T=l(new kt({color:"#1b64c4",roughness:.34,metalness:.32})),S=l(new kt({color:"#2c5ca0",roughness:.48,metalness:.42})),y=l(new kt({color:"#d67e28",roughness:.78})),P=l(new kt({color:"#78a852",roughness:.86})),k=l(new kt({color:"#2b5848",roughness:.82})),U=new ft(c(new It(1.62,1.38,1.35)),T);U.position.set(0,1.02,-1.25),U.castShadow=!0,i.add(U);const q=new ft(c(new It(1.48,.56,.08)),p);q.position.set(0,1.34,-1.91),q.rotation.x=.14,i.add(q);for(const R of[-1,1]){const G=new ft(c(new It(.06,.46,.78)),p);G.position.set(R*.8,1.34,-1.28),i.add(G)}const B=new ft(c(new It(1.68,.22,2.55)),f);B.position.set(0,.66,.68),i.add(B);const Y=new ft(c(new It(1.68,.42,2.52)),S);Y.position.set(0,.92,.68),Y.castShadow=!0,i.add(Y);const N=new ft(c(new It(1.58,1.05,.08)),f);if(N.position.set(0,1.48,-.52),i.add(N),t%2===0)for(let R=0;R<2;R++)for(let G=-1;G<=1;G+=2){const V=new ft(c(new It(.68,.52,.85)),y);V.position.set(G*.38,1.28,.12+R*1.02),i.add(V);const H=new ft(c(new Si(.28,0)),P);H.scale.set(1.15,.7,1.25),H.position.set(G*.38,1.56,.12+R*1.02),i.add(H)}else{const R=new ft(c(new It(1.52,.88,2.25)),k);R.position.set(0,1.42,.68),i.add(R)}x(-.76,w,-1.22,w,.22),x(.76,w,-1.22,w,.22),x(-.76,w,1.18,w,.24),x(.76,w,1.18,w,.24),M(.58,.72,-1.94,.66,1.96,.26,.16)}else if(s==="moto"){_=.5,E=1.15,w=.32;const T=l(new kt({color:t%2===0?"#c93b2b":"#2c689c",roughness:.26,metalness:.58})),S=l(new kt({color:"#242a30",roughness:.75})),y=l(new kt({color:"#e8ecef",roughness:.22,metalness:.3})),P=new ft(c(new It(.46,.52,1.55)),T);P.position.set(0,.68,0),P.castShadow=!0,i.add(P);const k=new ft(c(new It(.44,.42,.48)),T);k.position.set(0,.92,-.64),k.rotation.x=.45,i.add(k);const U=new ft(c(new It(.46,.66,.34)),S);U.position.set(0,1.24,.08),U.rotation.x=-.35,i.add(U);const q=new ft(c(new Ai(.18,10,8)),y);q.position.set(0,1.62,-.06),i.add(q),x(0,w,-.74,w,.14),x(0,w,.72,w,.18);const B=new ft(c(new It(.24,.14,.08)),g);B.position.set(0,.88,-.9),i.add(B);const Y=new Ps(m);Y.position.set(0,.88,-1.04),Y.scale.set(1.4,1.4,1),i.add(Y);const N=new ft(c(new It(.22,.1,.08)),v);N.position.set(0,.84,.84),i.add(N);const R=new Ps(h);R.position.set(0,.84,.94),R.scale.set(.85,.85,1),i.add(R)}else if(s==="bus"){_=1.22,E=4.55,w=.46;const T=l(new kt({color:"#ecefed",roughness:.32,metalness:.25})),S=l(new kt({color:t%2===0?"#1d6b52":"#d48224",roughness:.35,metalness:.35})),y=new ft(c(new It(2.38,1.32,8.8)),T);y.position.set(0,1.18,0),y.castShadow=!0,i.add(y);const P=new ft(c(new It(2.41,.32,8.82)),S);P.position.set(0,1.45,0),i.add(P);const k=new ft(c(new It(2.34,1.15,8.58)),p);k.position.set(0,2.38,0),i.add(k);const U=new ft(c(new It(2.34,.26,8.7)),T);U.position.set(0,3.04,0),i.add(U);const q=new ft(c(new It(1.5,.28,2.6)),T);q.position.set(0,3.24,-.4),i.add(q),x(-1.12,w,-2.85,w,.3),x(1.12,w,-2.85,w,.3),x(-1.12,w,2.65,w,.34),x(1.12,w,2.65,w,.34),M(.88,.88,-4.42,1.05,4.42,.34,.2)}else{_=.94,E=2.22,w=.34;const T=Ac[Math.abs(t)%Ac.length],S=l(new kt({color:T,roughness:.26,metalness:.48})),y=new ft(c(new It(1.84,.64,4.35)),S);y.position.set(0,.66,0),y.castShadow=!0,i.add(y);const P=t%3===0,k=P?2.48:2.02,U=P?.62:.52,q=new ft(c(new It(1.58,U,k)),p);q.position.set(0,1+U*.42,P?.36:.16),i.add(q);const B=new ft(c(new It(1.54,.08,k-.12)),S);B.position.set(0,1+U*.92,P?.36:.16),i.add(B);const Y=new ft(c(new It(1.86,.22,.2)),f);Y.position.set(0,.42,-2.14),i.add(Y),x(-.88,w,-1.32,w,.24),x(.88,w,-1.32,w,.24),x(-.88,w,1.32,w,.24),x(.88,w,1.32,w,.24),M(.68,.76,-2.18,.82,2.18,.34,.14)}return{kind:s,root:n,bodyGroup:i,wheels:a,halfWidth:_,halfLength:E,wheelRadius:w,setLights:(T,S,y)=>{g.emissiveIntensity=T?2.8+y*1.4:.28,m.opacity=T?.52+y*.38:0,v.emissiveIntensity=S?3.8:T?1.35:.22,h.opacity=S?.58+y*.26:T?.22+y*.24:0},dispose:()=>{for(const T of o)T.dispose();for(const T of r)T.dispose()}}}const Cc={off:0,light:6,medium:12,busy:20};class zv{root=new se;textures;density;agents=[];nextAgentId=1;spawnCooldown=0;tmpSample={edgeId:0,s:0,position:new I,tangent:new I,right:new I,up:new I,heading:0,curvature:0,grade:0,altitudeMeters:2500,cliffSide:1,bankAngle:0,terrainY:0,bridgeFactor:0,bridgeClearance:0,tunnelFactor:0,portalDist:-999,uFactor:0,halfWidth:3.7};tmpEuler=new ln(0,0,0,"YXZ");constructor(t,e="medium"){this.textures=t,this.density=e}setDensity(t){this.density=t;const e=Cc[t];for(;this.agents.length>e;){const n=this.agents.pop();this.root.remove(n.rig.root),n.rig.dispose()}}clearAll(){for(const t of this.agents)this.root.remove(t.rig.root),t.rig.dispose();this.agents=[]}getAgents(){return this.agents}pickVehicleProfile(t){const e=(t*2654435761>>>0)/4294967296;return e<.44?{kind:"sedan",speedKmh:52+t%16}:e<.72?{kind:"truck",speedKmh:40+t%12}:e<.88?{kind:"moto",speedKmh:58+t%16}:{kind:"bus",speedKmh:38+t%10}}spawnTrafficAgent(t,e,n,i,o){let a=t.getEdge(e).id,c;if(o){const v=i===1?75+Math.random()*340:120+Math.random()*380;c=n+v}else i===1?c=Math.random()<.82?n+230+Math.random()*190:n-(120+Math.random()*80):c=n+260+Math.random()*200;const l=t.getEdge(a);if(c>l.length-12){const v=t.getJunction(l.endJunctionId);if(v&&v.expanded){const m=Math.random()<.5?v.leftEdgeId:v.rightEdgeId;if(m!==null)c=Math.max(20,c-l.length),a=m;else return}else return}else if(c<l.minS+10)return;if(a===e&&Math.abs(c-n)<42)return;for(let v=0;v<this.agents.length;v++){const m=this.agents[v];if(m.edgeId===a&&m.direction===i&&Math.abs(m.roadS-c)<38)return}const u=this.nextAgentId++,d=this.pickVehicleProfile(u),p=Bv(d.kind,u,this.textures),f=d.speedKmh/3.6,g={id:u,kind:d.kind,edgeId:a,roadS:c,direction:i,lateralOffset:i===1?Wn:-Wn,baseSpeedMs:f,speedMs:f,wheelSpin:0,bodyRoll:0,braking:!1,position:new I,halfWidth:p.halfWidth,halfLength:p.halfLength,rig:p};this.syncAgentTransform(t,g,!1,0),this.root.add(p.root),this.agents.push(g)}update(t,e,n,i,o,r,a){const c=Math.min(t,.05),l=Cc[this.density];if(l!==0){if(this.spawnCooldown-=c,this.agents.length<l&&this.spawnCooldown<=0){const u=this.agents.length===0,d=u?Math.min(l,8):1;for(let p=0;p<d;p++){const f=(this.nextAgentId+p)%2===0?-1:1;this.spawnTrafficAgent(e,n,i,f,u)}this.spawnCooldown=.55}for(let u=this.agents.length-1;u>=0;u--){const d=this.agents[u],p=e.getEdge(d.edgeId);p.sample(d.roadS,this.tmpSample);const f=at(d.roadS+d.direction*26,p.minS,p.length),g=Math.abs(p.sample(f).curvature),v=Math.max(Math.abs(this.tmpSample.curvature),g);let m=Math.min(d.baseSpeedMs,112/(1+v*46)/3.6);for(let w=0;w<this.agents.length;w++){if(u===w)continue;const A=this.agents[w];if(A.edgeId!==d.edgeId||A.direction!==d.direction)continue;const T=(A.roadS-d.roadS)*d.direction,S=d.halfLength+A.halfLength+16;if(T>0&&T<S+24){const y=Math.max(0,A.speedMs-(T<S?4.5:.8));y<m&&(m=y)}}if(d.edgeId===n&&d.direction===1){const w=i-d.roadS;w>0&&w<d.halfLength+24&&(m=Math.min(m,w<d.halfLength+12?2.5:10))}const h=d.speedMs,x=m>d.speedMs?4.2:9.5;d.speedMs=Et(d.speedMs,m,1-Math.exp(-x*c)),d.braking=m<h-.8||(d.speedMs-h)/c<-1.4,d.roadS+=d.direction*d.speedMs*c,d.wheelSpin+=d.speedMs/d.rig.wheelRadius*c;const M=this.tmpSample.curvature*d.direction,_=d.kind==="moto"?at(-M*d.speedMs*d.speedMs*.055,-.4,.4):at(M*d.speedMs*d.speedMs*.012,-.075,.075);d.bodyRoll=Et(d.bodyRoll,_,1-Math.exp(-6.5*c));let E=!1;if(d.direction===1&&d.roadS>=p.length){const w=e.getJunction(p.endJunctionId);if(w&&w.expanded){const A=(d.id%2===0?w.leftEdgeId:w.rightEdgeId)??w.leftEdgeId??w.rightEdgeId;A!==null?(d.roadS-=p.length,d.edgeId=A):E=!0}else E=!0}else if(d.direction===-1&&d.roadS<p.minS)if(p.startJunctionId!==null){const w=e.getJunction(p.startJunctionId);if(w&&w.parentEdgeId!==null){const A=e.getEdge(w.parentEdgeId);d.edgeId=A.id,d.roadS=A.length+(d.roadS-p.minS)}else E=!0}else E=!0;E||(this.syncAgentTransform(e,d,r,a),d.position.distanceToSquared(o)>540*540&&(E=!0)),E&&(this.root.remove(d.rig.root),d.rig.dispose(),this.agents.splice(u,1))}}}syncAgentTransform(t,e,n,i){const o=t.sample(e.edgeId,e.roadS,this.tmpSample);e.position.copy(o.position).addScaledVector(o.right,e.lateralOffset).addScaledVector(o.up,.05),e.rig.root.position.copy(e.position);const r=e.direction===1?o.heading:o.heading+Math.PI,a=Math.atan(o.grade*e.direction),c=o.bankAngle*e.direction;this.tmpEuler.set(a,-r,c,"YXZ"),e.rig.root.quaternion.setFromEuler(this.tmpEuler),e.rig.bodyGroup.rotation.z=e.bodyRoll;for(let u=0;u<e.rig.wheels.length;u++)e.rig.wheels[u].rotation.x=-e.wheelSpin;const l=o.tunnelFactor>.1||o.portalDist>-20&&o.portalDist<0;e.rig.setLights(n||l,e.braking,Math.max(i,l?.9:0))}findLeadVehicle(t,e,n=56){let i=null,o=n;for(let r=0;r<this.agents.length;r++){const a=this.agents[r];if(a.edgeId!==t||a.direction!==1)continue;const c=a.roadS-e-a.halfLength;c>-1.5&&c<o&&(o=c,i=a)}return i?{agent:i,gapMeters:Math.max(0,o)}:null}isLeftLaneClearForOvertake(t,e,n=24,i=155){for(let o=0;o<this.agents.length;o++){const r=this.agents[o];if(r.edgeId!==t)continue;const a=r.roadS-e;if(r.direction===-1&&a>-n&&a<i)return!1}return!0}checkPlayerGraze(t,e,n,i){for(let o=0;o<this.agents.length;o++){const r=this.agents[o],a=t.x-r.position.x,c=t.y-r.position.y,l=t.z-r.position.z;if(Math.abs(c)>3.5)continue;const u=a*a+l*l,d=Math.max(n+r.halfWidth,(i+r.halfLength)*.56);if(u<d*d)return{hit:!0,pushLatSign:a*e.x+l*e.z>=0?1:-1,otherSpeedMs:r.speedMs,sameDir:r.direction===1}}return null}dispose(){this.clearAll()}}function Rc(){const s={uTime:{value:0},uColor:{value:new z("#c8d8e2")},uShadowColor:{value:new z("#6a7e8e")},uSunDir:{value:new I(.4,.5,-.6)},uOpacity:{value:.45},uFogColor:{value:new z("#8ea4b4")},uFogDensity:{value:.0012}};return{material:new Qe({transparent:!0,depthWrite:!1,side:Oe,uniforms:s,vertexShader:`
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

      ${Nn}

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
    `}),uniforms:s}}function Ov(){const s={uTime:{value:0},uWorldOffset:{value:new Ct},uSunDir:{value:new I(.4,.5,-.6)},uTopColor:{value:new z("#f7f4ee")},uShadowColor:{value:new z("#7f95ad")},uFogColor:{value:new z("#b6cce0")},uOpacity:{value:.9}};return{material:new Qe({transparent:!0,depthWrite:!1,uniforms:s,vertexShader:`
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

      ${Nn}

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
    `}),uniforms:s}}class Gv{root=new se;tectonic;material;rings=[];innerClearRadius=520;constructor(t,e,n=580){this.tectonic=t,this.material=e,this.innerClearRadius=n,this.initRings()}setTectonicField(t){this.tectonic=t;for(const e of this.rings)e.snapX=Number.NaN,e.snapZ=Number.NaN}setInnerClearRadius(t){Math.abs(t-this.innerClearRadius)<10||(this.innerClearRadius=t,this.disposeRings(),this.initRings())}initRings(){const e=[{gridCells:120,cellSize:38,holeHalfCells:Math.max(10,Math.floor((this.innerClearRadius-75)/38)),overlapSinkMeters:3.4},{gridCells:124,cellSize:78,holeHalfCells:27,overlapSinkMeters:5.5},{gridCells:116,cellSize:150,holeHalfCells:30,overlapSinkMeters:9}];for(let n=0;n<e.length;n++){const i=e[n],o=this.createRing(i.gridCells,i.cellSize,i.holeHalfCells,i.overlapSinkMeters,n);this.rings.push(o),this.root.add(o.mesh)}}createRing(t,e,n,i,o){const r=t+1,a=r*r,c=new Float32Array(a*3),l=new Float32Array(a*3),u=new Float32Array(a*3),d=[],p=t/2,f=p-n,g=p+n;for(let h=0;h<t;h++){const x=h*r,M=(h+1)*r;for(let _=0;_<t;_++){if(_>=f&&_<g&&h>=f&&h<g)continue;const E=x+_,w=x+_+1,A=M+_,T=M+_+1;d.push(E,A,w,w,A,T)}}const v=new Ce;v.setAttribute("position",new ue(c,3)),v.setAttribute("normal",new ue(l,3)),v.setAttribute("aBiome",new ue(u,3)),v.setIndex(d);const m=new ft(v,this.material);return m.frustumCulled=!1,m.receiveShadow=!1,m.castShadow=!1,m.renderOrder=-o,{gridCells:t,cellSize:e,holeHalfCells:n,overlapSinkMeters:i,snapX:Number.NaN,snapZ:Number.NaN,mesh:m,geometry:v,positions:c,normals:l,biomeData:u}}update(t,e=!1){for(let n=0;n<this.rings.length;n++){const i=this.rings[n],o=i.cellSize*2,r=Math.round(t.x/o)*o,a=Math.round(t.z/o)*o;if((r!==i.snapX||a!==i.snapZ)&&(this.rebuildRing(i,r,a),!e))return}}rebuildRing(t,e,n){t.snapX=e,t.snapZ=n;const i=t.gridCells+1,o=t.gridCells/2,r=o*t.cellSize,a=o-t.holeHalfCells,c=o+t.holeHalfCells,l=t.holeHalfCells*t.cellSize,u=t.positions,d=t.normals,p=t.biomeData,f=new Float32Array(i*i);for(let v=0;v<i;v++){const m=n-r+v*t.cellSize,h=v*i,x=v>a&&v<c;for(let M=0;M<i;M++){const _=h+M,E=e-r+M*t.cellSize;if(M>a&&M<c&&x){u[_*3]=E,u[_*3+1]=-200,u[_*3+2]=m;continue}const A=this.tectonic.sampleFast(E,m);let T=A.y;const S=Math.max(Math.abs(E-e),Math.abs(m-n)),y=1-Ht(l,l+t.cellSize*2.5,S);T-=y*t.overlapSinkMeters,((M===a||M===c)&&v>=a&&v<=c||(v===a||v===c)&&M>=a&&M<=c)&&(T-=t.overlapSinkMeters*1.8),f[_]=T,u[_*3]=E,u[_*3+1]=T,u[_*3+2]=m;const k=En+A.y;p[_*3]=at((k-2400)/580,0,1.2),p[_*3+1]=A.alpineGrassFactor,p[_*3+2]=A.screeMask}}const g=t.cellSize*2;for(let v=0;v<i;v++){const m=v*i,h=Math.max(0,v-1),x=Math.min(i-1,v+1);for(let M=0;M<i;M++){const _=m+M;if(M>a&&M<c&&v>a&&v<c){d[_*3]=0,d[_*3+1]=1,d[_*3+2]=0;continue}const E=Math.max(0,M-1),w=Math.min(i-1,M+1),A=E>a&&E<c&&v>a&&v<c?f[_]:f[m+E],T=w>a&&w<c&&v>a&&v<c?f[_]:f[m+w],S=M>a&&M<c&&h>a&&h<c?f[_]:f[h*i+M],y=M>a&&M<c&&x>a&&x<c?f[_]:f[x*i+M],P=(T-A)/g,k=(y-S)/g,U=1/Math.sqrt(P*P+1+k*k);d[_*3]=-P*U,d[_*3+1]=U,d[_*3+2]=-k*U}}t.geometry.attributes.position.needsUpdate=!0,t.geometry.attributes.normal.needsUpdate=!0,t.geometry.attributes.aBiome.needsUpdate=!0}disposeRings(){for(const t of this.rings)this.root.remove(t.mesh),t.geometry.dispose();this.rings=[]}dispose(){this.disposeRings()}}const zs=80,Pc=["合歡溪橋","昆陽溪橋","碧綠溪橋","塔次基里橋","鳶峰溪橋","白楊溪橋","慈恩溪橋"];class Hv{key;edgeId;chunkIndex;sStart;sEnd;centerPos;group=new se;ownedGeometries=[];ownedMaterials=[];constructor(t,e,n,i){this.edgeId=t.id,this.chunkIndex=e,this.key=`${t.id}:${e}`,this.sStart=Math.max(t.minS,e*zs),this.sEnd=Math.min(t.length,(e+1)*zs);const o=t.sample((this.sStart+this.sEnd)*.5);this.centerPos=o.position.clone(),!(this.sEnd-this.sStart<1)&&(this.buildRoadRibbon(t,n),this.buildTunnels(t,n,i),this.buildBarriersAndBridges(t,n,i),this.buildTaiwanRoadProps(t,n,i))}getOpenIntervals(t,e=-1e9,n=.6){const i=Math.max(this.sStart,e);if(this.sEnd-i<1.2)return[];let o=[[i,this.sEnd]];for(const r of t.tunnels){const a=r.sEnter-n,c=r.sExit+n;if(c<=i||a>=this.sEnd)continue;const l=[];for(const[u,d]of o)c<=u||a>=d?l.push([u,d]):(u<a&&l.push([u,a]),c<d&&l.push([c,d]));o=l}return o.filter(([r,a])=>a-r>=1.4)}buildRoadRibbon(t,e){const n=this.sEnd-this.sStart,i=Math.max(6,Math.ceil(n/2)),o=4,r=(i+1)*o,a=new Float32Array(r*3),c=new Float32Array(r*2),l=[],u=t.sample(this.sStart);for(let f=0;f<=i;f++){const g=Et(this.sStart,this.sEnd,f/i);t.sample(g,u);const v=g/16,m=u.halfWidth,h=m+.65,x=t.branchSide==="right"&&g<38?(1-g/38)*.015:0,M=[-h,-m,m,h],_=[-.26+x,.05+x,.05+x,-.26+x],E=[0,.03,.97,1];for(let w=0;w<o;w++){const A=f*o+w,T=M[w],S=_[w];a[A*3]=u.position.x+u.right.x*T+u.up.x*S,a[A*3+1]=u.position.y+u.right.y*T+u.up.y*S,a[A*3+2]=u.position.z+u.right.z*T+u.up.z*S,c[A*2]=E[w],c[A*2+1]=v}if(f<i){const w=f*o,A=(f+1)*o;for(let T=0;T<o-1;T++){const S=w+T,y=w+T+1,P=A+T,k=A+T+1;l.push(S,y,P,y,k,P)}}}const d=new Ce;d.setAttribute("position",new ue(a,3)),d.setAttribute("uv",new ue(c,2)),d.setIndex(l),d.computeVertexNormals(),this.ownedGeometries.push(d);const p=new ft(d,e.roadMaterial);if(p.receiveShadow=!0,this.group.add(p),t.route.code==="台14甲"&&this.chunkIndex>=0&&this.chunkIndex%2===0){const f=this.sStart+Math.min(28,n*.5);f>42&&f<t.length-30&&t.sample(f).tunnelFactor<.1&&this.placeRoadStencil14A(t,f,e)}}buildTunnels(t,e,n){const i=t.sample(this.sStart),o=[{u:-4.35,y:-.35},{u:-4.35,y:1.25},{u:-4.35,y:2.55}],r=12;for(let c=1;c<r;c++){const l=Math.PI-c/r*Math.PI;o.push({u:Math.cos(l)*4.35,y:2.55+Math.sin(l)*3.45})}o.push({u:4.35,y:2.55},{u:4.35,y:1.25},{u:4.35,y:-.35});const a=o.map(c=>{const l=Math.max(0,c.y-2.55),u=Math.hypot(c.u,l)||1;return{u:c.u+c.u/u*.62,y:c.y<=0?-.55:c.y+l/u*.62}});for(const c of t.tunnels){if(c.sExit<this.sStart-2||c.sEnter>this.sEnd+2)continue;const l=Math.max(this.sStart,c.sEnter-.6),u=Math.min(this.sEnd,c.sExit+.6);if(u-l>=1){const d=Math.max(4,Math.ceil((u-l)/3.2));this.buildRangeExtrudedRibbon(t,l,u,d,0,o,e.tunnelLinerMaterial,.085),this.buildRangeExtrudedRibbon(t,l,u,d,0,a,e.tunnelLightFixtureMaterial,.06);for(const v of[-1,1])this.buildRangeExtrudedRibbon(t,l,u,d,0,[{u:v*(sn+.02),y:-.15},{u:v*(sn+.05),y:.34},{u:v*4.38,y:.34},{u:v*4.38,y:-.15}],e.concreteCurbMaterial);const p=Math.ceil((l+4)/14)*14,f=[],g=[];for(let v=p;v<=u-3;v+=14){t.sample(v,i);const m=i.tangent.clone().negate(),h=new le().makeBasis(i.right,i.up,m),x=i.position.clone().addScaledVector(i.up,5.82);f.push({pos:x,basis:h});for(const M of[-1,1]){const _=i.position.clone().addScaledVector(i.right,M*4.24).addScaledVector(i.up,1.18);g.push(h.clone().setPosition(_))}}if(f.length>0){const v=new It(.42,.14,2.35),m=new It(.32,.06,2.15);this.ownedGeometries.push(v,m);const h=new gn(v,e.tunnelLightFixtureMaterial,f.length),x=new gn(m,e.tunnelLightEmissiveMaterial,f.length);for(let M=0;M<f.length;M++){const _=f[M];h.setMatrixAt(M,_.basis.clone().setPosition(_.pos));const E=_.pos.clone().add(new I(0,-.075,0));x.setMatrixAt(M,_.basis.clone().setPosition(E))}h.instanceMatrix.needsUpdate=!0,x.instanceMatrix.needsUpdate=!0,this.group.add(h,x)}if(g.length>0){const v=new It(.06,.28,.72);this.ownedGeometries.push(v);const m=new gn(v,e.tunnelMarkerMaterial,g.length);for(let h=0;h<g.length;h++)m.setMatrixAt(h,g[h]);m.instanceMatrix.needsUpdate=!0,this.group.add(m)}}c.sEnter>=this.sStart&&c.sEnter<this.sEnd&&this.placeTunnelPortal(t,c.name,c.length,c.sEnter,!0,e,n),c.sExit>=this.sStart&&c.sExit<this.sEnd&&this.placeTunnelPortal(t,c.name,c.length,c.sExit,!1,e,n)}}placeTunnelPortal(t,e,n,i,o,r,a){const c=t.sample(i),l=new se;l.position.copy(c.position);const u=o?c.right.clone():c.right.clone().negate(),d=c.up.clone(),p=o?c.tangent.clone().negate():c.tangent.clone(),f=new le().makeBasis(u,d,p);l.quaternion.setFromRotationMatrix(f);const g=new cs;g.moveTo(-12.2,-2.6),g.lineTo(12.2,-2.6),g.lineTo(12.2,6.4),g.lineTo(8.8,9),g.lineTo(-8.8,9),g.lineTo(-12.2,6.4),g.closePath();const v=new Ia;v.moveTo(-4.35,-2.6),v.lineTo(-4.35,2.55);const m=18;for(let q=1;q<=m;q++){const B=Math.PI-q/m*Math.PI;v.lineTo(Math.cos(B)*4.35,2.55+Math.sin(B)*3.45)}v.lineTo(4.35,-2.6),v.closePath(),g.holes.push(v);const h=new Ei(g,{depth:10.2,bevelEnabled:!1,curveSegments:14});h.translate(0,0,-9.85),this.ownedGeometries.push(h);const x=new ft(h,r.tunnelPortalMaterial);x.receiveShadow=!0,x.castShadow=!0,l.add(x);const M=new It(19.2,.72,10.8);this.ownedGeometries.push(M);const _=new ft(M,r.bridgeConcreteMaterial);_.position.set(0,8.95,-4.65),l.add(_);const E=new It(1.35,8.8,6.4);this.ownedGeometries.push(E);for(const q of[-1,1]){const B=new ft(E,r.tunnelPortalMaterial);B.position.set(q*6.45,2.6,2.35),B.rotation.y=q*-.34,l.add(B)}const w=new Js(4.38,.22,8,20,Math.PI);this.ownedGeometries.push(w);const A=new ft(w,r.bridgeConcreteMaterial);A.position.set(0,2.55,.26),l.add(A);const T=a.getTunnelPlaqueTexture(e,n),S=new kt({map:T,emissiveMap:T,emissive:new z("#d8f8e4"),emissiveIntensity:.24,roughness:.42});this.ownedMaterials.push(S);const y=new It(3.85,1.02,.14);this.ownedGeometries.push(y);const P=new ft(y,S);P.position.set(-.85,7.15,.42),l.add(P);const k=new It(1.56,.88,.14);this.ownedGeometries.push(k);const U=new ft(k,r.tunnelClearanceMaterial);U.position.set(2.65,7.15,.42),l.add(U),this.group.add(l)}placeRoadStencil14A(t,e,n){const c=new Float32Array(42),l=new Float32Array(28),u=[],d=t.sample(e);for(let g=0;g<=6;g++){const v=g/6,m=e-8.4*.5+v*8.4;t.sample(m,d);for(let h=0;h<2;h++){const x=Wn+(h===0?-1.12:1.12),M=g*2+h;c[M*3]=d.position.x+d.right.x*x+d.up.x*.075,c[M*3+1]=d.position.y+d.right.y*x+d.up.y*.075,c[M*3+2]=d.position.z+d.right.z*x+d.up.z*.075,l[M*2]=h,l[M*2+1]=v}if(g<6){const h=g*2,x=(g+1)*2;u.push(h,h+1,x,h+1,x+1,x)}}const p=new Ce;p.setAttribute("position",new ue(c,3)),p.setAttribute("uv",new ue(l,2)),p.setIndex(u),p.computeVertexNormals(),this.ownedGeometries.push(p);const f=new ft(p,n.roadStencilMaterial);f.receiveShadow=!0,this.group.add(f)}buildBarriersAndBridges(t,e,n){const o=t.sample((this.sStart+this.sEnd)*.5).cliffSide>=0?1:-1,r=-o,a=t.branchSide==="left"?1:t.branchSide==="right"?-1:0,c=o===a?48:-1e9,l=r===a?48:-1e9,u=this.getOpenIntervals(t,c,.4),d=this.getOpenIntervals(t,l,.4),p=t.sample(this.sStart);let f=-1,g=-1;for(let h=this.sStart;h<=this.sEnd;h+=4)t.sample(h,p),p.bridgeFactor>.35&&p.tunnelFactor<.1&&h>34&&h<t.length-20&&(f<0&&(f=h),g=h);if(f>=0&&g-f>=8){const h=Math.max(4,Math.ceil((g-f)/4));this.buildRangeExtrudedRibbon(t,f,g,h,0,[{u:-4.25,y:-.02},{u:-4.12,y:-1.25},{u:sn+.42,y:-1.25},{u:sn+.55,y:-.02}],e.bridgeConcreteMaterial);for(const x of[-1,1])this.buildRangeExtrudedRibbon(t,f,g,h,x*(sn+.38),[{u:-.16*x,y:-.2},{u:-.14*x,y:.94},{u:.16*x,y:.94},{u:.18*x,y:-.2}],e.bridgeConcreteMaterial);for(let x=f+6;x<g-3;x+=14){t.sample(x,p);const M=at(p.bridgeClearance+3.2,4,9.2),_=new de(.54,.68,M,10);this.ownedGeometries.push(_);for(const E of[-1,1]){const w=new ft(_,e.bridgeConcreteMaterial);w.position.copy(p.position).addScaledVector(p.right,E*2.45).addScaledVector(p.up,-M*.5-.6),this.group.add(w)}}if(f>this.sStart+2){const x=Math.abs(Math.floor((t.id*7+f)/120)),M=Pc[x%Pc.length],_=n.getBridgePlaqueTexture(M),E=new kt({map:_,roughness:.45});this.ownedMaterials.push(E),t.sample(f+1.5,p);const w=new se;w.position.copy(p.position).addScaledVector(p.right,sn+.65).addScaledVector(p.up,1.32),w.rotation.y=-p.heading-.12;const A=new It(1.18,.42,.06),T=new de(.04,.04,.6,6);this.ownedGeometries.push(A,T);const S=new ft(A,E),y=new ft(T,e.signPostMaterial);y.position.set(0,-.35,-.04),w.add(S,y),this.group.add(w)}}for(const[h,x]of u){const M=Math.max(2,Math.ceil((x-h)/4.2));this.buildRangeExtrudedRibbon(t,h,x,M,0,[{u:-.22*o,y:-.24},{u:-.2*o,y:.14},{u:.24*o,y:.14},{u:.34*o,y:-.45}],e.concreteCurbMaterial,.14,o,.42),this.buildRangeExtrudedRibbon(t,h,x,M,0,[{u:-.05*o,y:.46},{u:-.05*o,y:.78},{u:.05*o,y:.78},{u:.05*o,y:.46}],e.guardrailSteelMaterial,.14,o,.42)}for(const[h,x]of d){const M=Math.max(2,Math.ceil((x-h)/4.2));this.buildRangeExtrudedRibbon(t,h,x,M,0,[{u:-.22*r,y:-.26},{u:-.18*r,y:.24},{u:.26*r,y:.24},{u:.65*r,y:.1},{u:.95*r,y:.36},{u:1.05*r,y:-.32}],e.concreteCurbMaterial,.14,r,.44)}const m=[];for(let h=this.sStart+2;h<this.sEnd;h+=4){if(h<c||(t.sample(h,p),p.bridgeFactor>.35||p.tunnelFactor>.15))continue;const x=(p.halfWidth+.42)*o;m.push({pos:p.position.clone().addScaledVector(p.right,x+.06*o),heading:p.heading})}if(m.length>0){const h=new It(.1,.92,.1),x=new de(.062,.062,.032,10);x.rotateX(Math.PI*.5),this.ownedGeometries.push(h,x);const M=new gn(h,e.guardrailPostMaterial,m.length),_=new gn(x,e.guardrailDiscMaterial,m.length),E=new le,w=new Mn,A=new I(1,1,1),T=new I(0,1,0),S=new I;for(let y=0;y<m.length;y++){const P=m[y];w.setFromAxisAngle(T,-P.heading),S.copy(P.pos).setY(P.pos.y+.38),E.compose(S,w,A),M.setMatrixAt(y,E),S.copy(P.pos).setY(P.pos.y+.91),A.setScalar(y%2===0?1:.001),E.compose(S,w,A),_.setMatrixAt(y,E),A.setScalar(1)}M.instanceMatrix.needsUpdate=!0,_.instanceMatrix.needsUpdate=!0,this.group.add(M,_)}}buildRangeExtrudedRibbon(t,e,n,i,o,r,a,c=.14,l=0,u=0){const d=r.length,p=(i+1)*d,f=new Float32Array(p*3),g=new Float32Array(p*2),v=[],m=t.sample(e);for(let M=0;M<=i;M++){const _=Et(e,n,M/i);t.sample(_,m);const E=l!==0?(m.halfWidth+u)*l:o;for(let w=0;w<d;w++){const A=M*d+w,T=E+r[w].u,S=r[w].y;f[A*3]=m.position.x+m.right.x*T+m.up.x*S,f[A*3+1]=m.position.y+m.right.y*T+m.up.y*S,f[A*3+2]=m.position.z+m.right.z*T+m.up.z*S,g[A*2]=_*c,g[A*2+1]=w/(d-1)}if(M<i){const w=M*d,A=(M+1)*d;for(let T=0;T<d-1;T++){const S=w+T,y=w+T+1,P=A+T,k=A+T+1;v.push(S,y,P,y,k,P)}}}const h=new Ce;h.setAttribute("position",new ue(f,3)),h.setAttribute("uv",new ue(g,2)),h.setIndex(v),h.computeVertexNormals(),this.ownedGeometries.push(h);const x=new ft(h,a);x.receiveShadow=!0,this.group.add(x)}buildTaiwanRoadProps(t,e,n){const i=t.sample(this.sStart),o=new le,r=new Mn,a=new I,c=new I(1,1,1),l=new I(0,1,0),u=10,d=[];for(let h=this.sStart+5;h<this.sEnd;h+=u)t.branchSide!=="root"&&h<22||d.push(h);if(d.length>0){const h=new gn(e.catEyeGeometry,e.catEyeAmberMaterial,d.length),x=new gn(e.catEyeGeometry,e.catEyeWhiteMaterial,d.length*2);for(let M=0;M<d.length;M++)t.sample(d[M],i),r.setFromAxisAngle(l,-i.heading),a.copy(i.position).addScaledVector(i.up,.068),o.compose(a,r,c),h.setMatrixAt(M,o),a.copy(i.position).addScaledVector(i.right,-3.45).addScaledVector(i.up,.068),o.compose(a,r,c),x.setMatrixAt(M*2,o),a.copy(i.position).addScaledVector(i.right,sn-.25).addScaledVector(i.up,.068),o.compose(a,r,c),x.setMatrixAt(M*2+1,o);h.instanceMatrix.needsUpdate=!0,x.instanceMatrix.needsUpdate=!0,this.group.add(h,x)}const p=t.branchSide==="left"?1:t.branchSide==="right"?-1:0;let f=!1;for(let h=this.sStart+10;h<this.sEnd;h+=18){if(h<42||h>t.length-36||(t.sample(h,i),i.tunnelFactor>.1||Math.abs(i.portalDist)<6))continue;const x=Math.abs(i.curvature);if(x>.011){const M=i.curvature>0?-1:1;if(h<56&&M===p)continue;const _=i.position.clone().addScaledVector(i.right,M*(i.halfWidth+.78)),E=new se;E.position.copy(_),E.rotation.y=-i.heading+M*.14;const w=new de(.036,.036,1.85,6),A=new It(.62,.82,.045);this.ownedGeometries.push(w,A);const T=new ft(w,e.signPostMaterial);T.position.set(0,.92,-.045);const S=new ft(A,i.curvature>0?e.chevronRightMaterial:e.chevronLeftMaterial);S.position.set(0,1.62,0),E.add(T,S),this.group.add(E),!f&&x>.022&&(f=!0,this.placeConvexMirror(i,M,e))}}if(this.chunkIndex>=0&&this.chunkIndex%4===1){const h=this.sStart+Math.min(36,(this.sEnd-this.sStart)*.5);if(h>48&&h<t.length-45&&(t.sample(h,i),i.bridgeFactor<.3&&i.tunnelFactor<.1&&Math.abs(i.portalDist)>8)){const x=12+(t.id*5+this.chunkIndex)%88;this.placeKmSign(i,x,t.route.code,e,n)}}const g=t.sample(this.sStart),v=t.sample(this.sEnd),m=[2600,2700,2800,2900,3e3,3100,3200,3275];for(const h of m)if(g.altitudeMeters<h&&v.altitudeMeters>=h||g.altitudeMeters>h&&v.altitudeMeters<=h){const x=at((h-g.altitudeMeters)/(v.altitudeMeters-g.altitudeMeters||1),.15,.85),M=Et(this.sStart,this.sEnd,x);M>45&&M<t.length-45&&(t.sample(M,i),i.bridgeFactor<.3&&i.tunnelFactor<.1&&Math.abs(i.portalDist)>10&&this.placeAltitudeMilestoneSign(i,h,e,n));break}}placeConvexMirror(t,e,n){const i=new se;i.position.copy(t.position).addScaledVector(t.right,e*(sn+.92)),i.rotation.y=-t.heading+e*.42;const o=new de(.05,.055,3.1,8),r=new Ai(.46,14,10,0,Math.PI*2,0,Math.PI*.56),a=new Ai(.42,14,10,0,Math.PI*2,0,Math.PI*.45);this.ownedGeometries.push(o,r,a);const c=new ft(o,n.signPostMaterial);c.position.y=1.55;const l=new ft(r,n.mirrorHoodMaterial);l.rotation.x=Math.PI*.5,l.position.set(0,2.75,.02);const u=new ft(a,n.mirrorGlassMaterial);u.rotation.x=Math.PI*.5,u.position.set(0,2.75,.06),i.add(c,l,u),this.group.add(i)}placeKmSign(t,e,n,i,o){const r=new se;r.position.copy(t.position).addScaledVector(t.right,sn+.85),r.rotation.y=-t.heading-.12;const a=new de(.04,.04,1.9,6),c=new It(.68,1.02,.05);this.ownedGeometries.push(a,c);const l=new kt({map:o.getKmSignTexture(e,n),roughness:.48,metalness:.08});this.ownedMaterials.push(l);const u=new ft(a,i.signPostMaterial);u.position.set(0,.95,-.055);const d=new ft(c,l);d.position.set(0,1.72,0),r.add(u,d),this.group.add(r)}placeAltitudeMilestoneSign(t,e,n,i){const o=t.cliffSide>=0?-1:1,r=new se;r.position.copy(t.position).addScaledVector(t.right,o*(sn+1.05)),r.rotation.y=-t.heading+o*.18;const a=new de(.06,.065,2.5,6),c=new It(2.15,1.08,.09);this.ownedGeometries.push(a,c);const l=new kt({map:i.getAltitudeSignTexture(e),roughness:.55,metalness:.08});this.ownedMaterials.push(l);const u=new ft(a,n.signPostMaterial);u.position.set(-.78,1.25,-.06);const d=new ft(a,n.signPostMaterial);d.position.set(.78,1.25,-.06);const p=new ft(c,l);p.position.set(0,2.25,0),r.add(u,d,p),this.group.add(r)}dispose(){for(const t of this.ownedGeometries)t.dispose();for(const t of this.ownedMaterials)t.dispose()}}let Dc="",Do=null;function Vv(s){return Do&&Dc===s||(Dc=s,Do=new Dh(s)),Do}function Wv(s){const t=[];let e=0;for(let n=-s;n<=s;n++)for(let i=-s;i<=s;i++){const o=Math.sqrt(i*i+n*n);if(o<=s){const r=Math.max(.01,1-o/(s+.15));t.push({dx:i,dz:n,w:r}),e+=r}}for(const n of t)n.w/=e;return t}const Ic=Wv(2);function Ih(s){const{tx:t,tz:e,tileSize:n,gridVerts:i,padCells:o,droplets:r,thermalIterations:a,seed:c,roadSegments:l,tunnelPortals:u}=s,d=Vv(c),p=n/(i-1),f=i+o*2,g=f*f,v=t*n-o*p,m=e*n-o*p,h=new Float32Array(g),x=new Float32Array(g),M=new Float32Array(g),_=new Float32Array(g),E=new Float32Array(g),w=new Float32Array(g),A=new Float32Array(g),T=new Float32Array(g),S=new Float32Array(g),y=new Float32Array(g),P=new Float32Array(g);for(let ht=0;ht<f;ht++){const Dt=m+ht*p,Rt=ht*f;for(let Gt=0;Gt<f;Gt++){const O=v+Gt*p,vt=d.sampleFast(O,Dt),J=Rt+Gt;P[J]=vt.y,M[J]=vt.streamMask,_[J]=vt.waterfallMask,E[J]=vt.alluvialFloorMask,w[J]=vt.alpineGrassFactor,A[J]=vt.gorgeFactor,T[J]=vt.screeMask}}const k=3,U=2*k*p;for(let ht=0;ht<f;ht++){const Dt=m+ht*p,Rt=ht*f,Gt=Math.max(0,ht-k),O=Math.min(f-1,ht+k),vt=Math.max(1,O-Gt)*p;for(let J=0;J<f;J++){const j=v+J*p,Mt=Math.max(0,J-k),_t=Math.min(f-1,J+k),Ut=Math.max(1,_t-Mt)*p,Wt=Rt+J,ee=(P[Rt+_t]-P[Rt+Mt])/(Ut||U),Zt=(P[O*f+J]-P[Gt*f+J])/(vt||U),ce=d.evalDendriticGully(j,Dt,ee,Zt,E[Wt],M[Wt]),ne=P[Wt]-ce.depth+ce.fineMicro;h[Wt]=ne,x[Wt]=ne,S[Wt]=ce.gullyMask*.95}}const q=nr(`${c}:${t}:${e}:erosion3`),B=ir(q),Y=44,N=.14,R=3.6,G=.03,V=.21,H=.26,L=.024,K=4.2,W=2.8;for(let ht=0;ht<r;ht++){let Dt=3+B()*(f-7),Rt=3+B()*(f-7),Gt=0,O=0,vt=1,J=1,j=0;for(let Mt=0;Mt<Y;Mt++){const _t=Math.floor(Dt),Ut=Math.floor(Rt);if(_t<2||_t>=f-3||Ut<2||Ut>=f-3)break;const Wt=Dt-_t,ee=Rt-Ut,Zt=Ut*f+_t,ce=h[Zt],ne=h[Zt+1],Pt=h[Zt+f],ie=h[Zt+f+1],fe=(ne-ce)*(1-ee)+(ie-Pt)*ee,ye=(Pt-ce)*(1-Wt)+(ie-ne)*Wt,Re=ce*(1-Wt)*(1-ee)+ne*Wt*(1-ee)+Pt*(1-Wt)*ee+ie*Wt*ee;Gt=Gt*N-fe*(1-N),O=O*N-ye*(1-N);const Ne=Math.sqrt(Gt*Gt+O*O);if(Ne<1e-5){const Ue=B()*Math.PI*2;Gt=Math.cos(Ue),O=Math.sin(Ue)}else Gt/=Ne,O/=Ne;const De=Dt+Gt,We=Rt+O,Se=Math.floor(De),Xe=Math.floor(We);if(Se<2||Se>=f-3||Xe<2||Xe>=f-3)break;const Je=De-Se,xn=We-Xe,Jn=Xe*f+Se,yn=h[Jn]*(1-Je)*(1-xn)+h[Jn+1]*Je*(1-xn)+h[Jn+f]*(1-Je)*xn+h[Jn+f+1]*Je*xn-Re,Kn=Math.max(-yn*vt*J*R,G);if(j>Kn||yn>0){const Ue=yn>0?Math.min(yn,j):(j-Kn)*H;j-=Ue;const D=(1-Wt)*(1-ee),Q=Wt*(1-ee),rt=(1-Wt)*ee,lt=Wt*ee;h[Zt]+=Ue*D,h[Zt+1]+=Ue*Q,h[Zt+f]+=Ue*rt,h[Zt+f+1]+=Ue*lt,y[Zt]+=Ue*D,y[Zt+1]+=Ue*Q,y[Zt+f]+=Ue*rt,y[Zt+f+1]+=Ue*lt}else{const Ue=1-E[Zt]*.72,D=Math.min((Kn-j)*V,-yn*.8,W)*Ue;for(let Q=0;Q<Ic.length;Q++){const rt=Ic[Q],lt=(Ut+rt.dz)*f+(_t+rt.dx),et=D*rt.w;h[lt]-=et,S[lt]+=et}j+=D}vt=Math.sqrt(Math.max(.05,vt*vt+Math.max(-2.5,-yn)*K)),J*=1-L,Dt=De,Rt=We}}const Z=p*1.38,ot=.28,$=new Float32Array(g);for(let ht=0;ht<a;ht++){$.set(h);for(let Dt=2;Dt<f-2;Dt++){const Rt=Dt*f;for(let Gt=2;Gt<f-2;Gt++){const O=Rt+Gt,vt=h[O];let J=0,j=0;const Mt=O-1,_t=O+1,Ut=O-f,Wt=O+f,ee=vt-h[Mt],Zt=vt-h[_t],ce=vt-h[Ut],ne=vt-h[Wt];if(ee>Z&&(j+=ee-Z,ee>J&&(J=ee)),Zt>Z&&(j+=Zt-Z,Zt>J&&(J=Zt)),ce>Z&&(j+=ce-Z,ce>J&&(J=ce)),ne>Z&&(j+=ne-Z,ne>J&&(J=ne)),j>.001){const Pt=ot*(J-Z);if($[O]-=Pt,S[O]+=Pt*.42,ee>Z){const ie=Pt*((ee-Z)/j);$[Mt]+=ie,y[Mt]+=ie*.48}if(Zt>Z){const ie=Pt*((Zt-Z)/j);$[_t]+=ie,y[_t]+=ie*.48}if(ce>Z){const ie=Pt*((ce-Z)/j);$[Ut]+=ie,y[Ut]+=ie*.48}if(ne>Z){const ie=Pt*((ne-Z)/j);$[Wt]+=ie,y[Wt]+=ie*.48}}}}h.set($)}const dt=8;for(let ht=0;ht<i;ht++){const Dt=Math.min(ht,i-1-ht),Rt=Ht(0,dt,Dt),O=(ht+o)*f;for(let vt=0;vt<i;vt++){const J=Math.min(vt,i-1-vt),j=Rt*Ht(0,dt,J);if(j<.999){const Mt=O+(vt+o);h[Mt]=Et(x[Mt],h[Mt],j)}}}const bt=new Float32Array(g),wt=new Float32Array(g),Lt=new Float32Array(g);bt.fill(1);const mt=new Int32Array(g);for(let ht=0;ht<g;ht++)mt[ht]=ht;mt.sort((ht,Dt)=>h[Dt]-h[ht]);const At=[-1,0,1,-1,1,-1,0,1],F=[-1,-1,-1,0,0,1,1,1],Vt=[1.4142,1,1.4142,1,1,1.4142,1,1.4142],ut=new Float32Array(8);for(let ht=0;ht<g;ht++){const Dt=mt[ht],Rt=Math.floor(Dt/f),Gt=Dt-Rt*f;if(Gt===0||Gt===f-1||Rt===0||Rt===f-1)continue;const O=h[Dt];let vt=0,J=0,j=0;for(let Mt=0;Mt<8;Mt++){const _t=(Rt+F[Mt])*f+(Gt+At[Mt]),Ut=O-h[_t];if(Ut>0){const Wt=(Ut/Vt[Mt])**1.45;ut[Mt]=Wt,vt+=Wt,J+=At[Mt]/Vt[Mt]*Wt,j+=F[Mt]/Vt[Mt]*Wt}else ut[Mt]=0}if(vt>1e-6){const Mt=bt[Dt],_t=1/vt;for(let Wt=0;Wt<8;Wt++)if(ut[Wt]>0){const ee=(Rt+F[Wt])*f+(Gt+At[Wt]);bt[ee]+=Mt*ut[Wt]*_t}const Ut=Math.hypot(J,j)||1;wt[Dt]=J/Ut,Lt[Dt]=j/Ut}else wt[Dt]=0,Lt[Dt]=-1}for(let ht=1;ht<f-1;ht++){const Dt=ht*f;for(let Rt=1;Rt<f-1;Rt++){const Gt=Dt+Rt,O=M[Gt],vt=_[Gt],J=bt[Gt],j=Ht(.24,.9,O)*265,Mt=Ht(.18,.85,vt)*235,_t=Ht(230,580,J)*Ht(.06,.42,O+vt)*150;bt[Gt]=Math.max(j,Mt)+_t}}for(let ht=1;ht<i-1;ht++){const Dt=Math.min(ht,i-1-ht),Rt=Ht(0,6,Dt),O=(ht+o)*f;for(let vt=1;vt<i-1;vt++){const J=Math.min(vt,i-1-vt),j=Rt*Ht(0,6,J),Mt=O+(vt+o),_t=bt[Mt];if(_t>85){const Ut=Math.min(2,(_t-85)/155*1.45)*j;h[Mt]-=Ut,S[Mt]+=Ut*.48}}}const pt=new Float32Array(g),nt=new Uint8Array(g);if(l.length>0)for(let Rt=1;Rt<f-1;Rt++){const Gt=m+Rt*p,O=Rt*f;for(let vt=1;vt<f-1;vt++){const J=v+vt*p,j=O+vt;let Mt=!1;if(u.length>0){for(let ne=0;ne<u.length;ne++){const Pt=u[ne],ie=J-Pt.x,fe=Gt-Pt.z;if(ie*ie+fe*fe>324)continue;const ye=ie*Pt.dirX+fe*Pt.dirZ,Re=Math.abs(ie*Pt.rightX+fe*Pt.rightZ);if(ye>=-3.6&&ye<=8.2&&Re<=Pt.halfWidth+3.4){nt[j]=1,h[j]=Math.max(h[j],Pt.y+8.3),bt[j]=0,Mt=!0;break}}if(!Mt)for(let ne=0;ne<u.length;ne++){const Pt=u[ne],ie=J-Pt.x,fe=Gt-Pt.z;if(ie*ie+fe*fe>1024)continue;const ye=ie*Pt.dirX+fe*Pt.dirZ,Re=Math.abs(ie*Pt.rightX+fe*Pt.rightZ);if(ye>7&&ye<=22&&Re<=Pt.halfWidth+11.2){const Ne=h[j],De=Ht(7,21.5,ye),We=Ht(Pt.halfWidth+3.5,Pt.halfWidth+11.2,Re),Se=Math.max(De,We),Xe=Et(Pt.y+8.35,Math.max(Ne,Pt.y+8.1),Se);h[j]=Math.max(Xe,Pt.y+8),Re<Pt.halfWidth+6&&(bt[j]=0),Mt=!0;break}if(ye>=-4&&ye<=8.5&&Re>Pt.halfWidth+3.4&&Re<=Pt.halfWidth+13){const Ne=h[j],De=Ht(Pt.halfWidth+3.4,Pt.halfWidth+12.2,Re),We=Ht(-4,5,ye),Se=Et(Pt.y-.35,Pt.y+8.3,We),Xe=Et(Se,Math.max(Ne,Pt.y+1.5),De);h[j]=Math.max(Xe,Pt.y-.35),pt[j]=Math.max(pt[j],(1-De)*.85),Mt=!0;break}}}if(Mt)continue;let _t=1156,Ut=0,Wt=0,ee=0,Zt=-999,ce=3.7;for(let ne=0;ne<l.length;ne++){const Pt=l[ne],ie=Math.min(Pt.x0,Pt.x1)-34,fe=Math.max(Pt.x0,Pt.x1)+34;if(J<ie||J>fe)continue;const ye=Math.min(Pt.z0,Pt.z1)-34,Re=Math.max(Pt.z0,Pt.z1)+34;if(Gt<ye||Gt>Re)continue;const Ne=Pt.x1-Pt.x0,De=Pt.z1-Pt.z0,We=Ne*Ne+De*De||1,Se=at(((J-Pt.x0)*Ne+(Gt-Pt.z0)*De)/We,0,1),Xe=Pt.x0+Ne*Se,Je=Pt.z0+De*Se,xn=(J-Xe)*(J-Xe)+(Gt-Je)*(Gt-Je);xn<_t&&(_t=xn,Ut=Et(Pt.y0,Pt.y1,Se),Wt=Et(Pt.isBridge0,Pt.isBridge1,Se),ee=Et(Pt.isTunnel0,Pt.isTunnel1,Se),Zt=Et(Pt.portalDist0,Pt.portalDist1,Se),ce=Pt.halfWidth)}if(_t<1156){const ne=Math.sqrt(_t),Pt=h[j];if(ee>.35){if(Zt>=-2.5&&Zt<=7.8&&ne<=ce+3.2){nt[j]=1,h[j]=Math.max(Pt,Ut+8.2),bt[j]=0;continue}if(ne<ce+5.2&&Pt<Ut+7.8){const ye=Ht(ce+1.6,ce+5.2,ne);h[j]=Et(Ut+7.8,Pt,ye)}continue}if(Wt>.35&&Pt<Ut-1.5)continue;const ie=Pt>Ut-.15,fe=ie?ce+2.35:ce+1.65;if(ne<=fe){const ye=Ut-.34,Re=Math.max(0,Pt-ye);h[j]=Wt>.35?Math.min(Pt,ye):ye,pt[j]=at(Re*.32,0,1),Wt<.35&&(bt[j]=0)}else{const ye=ne-fe,Re=Ut-.34,Ne=Math.max(0,Pt-Re),De=34-fe-.5,We=ie?at(13+Math.max(0,Ne-5.5)*1.12,13,De):14.5,Se=Ht(0,We,ye),Xe=ie?Math.pow(Se,1.32):Math.pow(Se,.86),Je=Et(Re,Pt,Xe);h[j]=Wt>.35?Math.min(Pt,Je):Je,ye<6&&Wt<.35&&(bt[j]*=Ht(1.2,6,ye)),ie&&Pt-Je>.25&&(pt[j]=at((1-Se*.85)*Ht(.25,3,Ne),0,1))}}}}const gt=i*i,it=new Float32Array(gt),C=new Float32Array(gt*3),b=new Float32Array(gt),X=new Float32Array(gt),st=new Float32Array(gt),ct=new Float32Array(gt),tt=new Float32Array(gt),St=new Float32Array(gt),yt=new Float32Array(gt),Ft=new Float32Array(gt),Jt=new Float32Array(gt),xt=new Float32Array(gt),Nt=new Float32Array(gt),Bt=new Uint8Array(gt),Yt=p*2;for(let ht=0;ht<i;ht++){const Rt=(ht+o)*f,Gt=ht*i;for(let O=0;O<i;O++){const vt=O+o,J=Rt+vt,j=Gt+O;it[j]=h[J],b[j]=S[J],X[j]=y[J],st[j]=bt[J],ct[j]=wt[J],tt[j]=Lt[J],St[j]=pt[J],yt[j]=E[J],Ft[j]=w[J],Jt[j]=A[J],xt[j]=T[J],Nt[j]=_[J],Bt[j]=nt[J];const Mt=(h[J+1]-h[J-1])/Yt,_t=(h[J+f]-h[J-f])/Yt,Ut=1/Math.sqrt(Mt*Mt+1+_t*_t);C[j*3]=-Mt*Ut,C[j*3+1]=Ut,C[j*3+2]=-_t*Ut}}return{jobId:s.jobId,tx:t,tz:e,gridVerts:i,heights:it,normals:C,erosion:b,sediment:X,flow:st,flowDirX:ct,flowDirZ:tt,roadCut:St,alluvialFloor:yt,alpineGrass:Ft,gorgeMask:Jt,screeMask:xt,waterfall:Nt,tunnelHole:Bt}}typeof self<"u"&&typeof self.postMessage=="function"&&(self.onmessage=s=>{const t=Ih(s.data);self.postMessage(t,[t.heights.buffer,t.normals.buffer,t.erosion.buffer,t.sediment.buffer,t.flow.buffer,t.flowDirX.buffer,t.flowDirZ.buffer,t.roadCut.buffer,t.alluvialFloor.buffer,t.alpineGrass.buffer,t.gorgeMask.buffer,t.screeMask.buffer,t.waterfall.buffer,t.tunnelHole.buffer])});const ze=256,mi=97,Xv=14,Io=112,qv=new z("#2a3134"),Yv=new z("#5a5e5a"),$v=new z("#b6b9b0"),Zv=new z("#8c7a58"),Lc=new z("#173219"),Jv=new z("#162e18"),Fc=new z("#1b361d"),Nc=new z("#2c4b25"),Uc=new z("#4f662b"),Kv=new z("#8e8944"),jv=new z("#3f552e"),Qv=new z("#787d78"),t1=new z("#2e363a"),kc=["redCypress","hinokiCypress","taiwanFir","taiwanHemlock","taiwanPine","taiwanSpruce","redMaple","taiwanBeech","alpineOak","taiwanAlder","treeFern","yushanJuniper","alpineRhododendron","ravineFern","giantAroid","yushanCane","alpineMiscanthus","alpineWildflower"];class e1{root=new se;assets;network;seed;quality;tiles=new Map;inflightKeys=new Set;pendingQueue=[];workers=[];workerBusy=[];jobCounter=1;generationEpoch=1;lastCenterTx=Number.NaN;lastCenterTz=Number.NaN;constructor(t,e,n,i){this.seed=t,this.network=e,this.assets=n,this.quality=i,this.initWorkers()}initWorkers(){for(let e=0;e<2;e++){const n=new Worker(new URL("/mountain/assets/ErosionWorker-D6Ge0sFJ.js",import.meta.url),{type:"module"});n.onmessage=i=>{this.workerBusy[e]=!1,this.handleWorkerResponse(i.data),this.pumpWorkerQueue()},this.workers.push(n),this.workerBusy.push(!1)}}getDropletCount(){return this.quality.id==="ultra"?12e3:this.quality.id==="low"?5500:8500}getTileRadius(){return this.quality.id==="ultra"?3:2}getCoverageRadiusMeters(){return(this.getTileRadius()+.5)*ze}resetWorld(t,e){this.generationEpoch++,this.seed=t,this.network=e,this.clearAllTiles(),this.pendingQueue=[],this.inflightKeys.clear(),this.lastCenterTx=Number.NaN,this.lastCenterTz=Number.NaN}setQuality(t,e){const n=t.id!==this.quality.id&&(t.treeMultiplier!==this.quality.treeMultiplier||t.grassMultiplier!==this.quality.grassMultiplier||t.shadowsEnabled!==this.quality.shadowsEnabled);this.quality=t,n&&(this.generationEpoch++,this.clearAllTiles(),this.pendingQueue=[],this.inflightKeys.clear(),this.lastCenterTx=Number.NaN,this.lastCenterTz=Number.NaN),this.updateStreaming(e,!1)}primeAround(t){const e=Math.floor(t.x/ze),n=Math.floor(t.z/ze),i=`${e},${n}`;if(!this.tiles.has(i)){const o=this.createTileRequest(e,n,Math.min(this.getDropletCount(),4200)),r=Ih(o);this.mountTileFromResponse(r)}this.lastCenterTx=Number.NaN,this.updateStreaming(t,!1)}updateStreaming(t,e=!1){const n=Math.floor(t.x/ze),i=Math.floor(t.z/ze);if(!e&&n===this.lastCenterTx&&i===this.lastCenterTz)return;this.lastCenterTx=n,this.lastCenterTz=i;const o=this.getTileRadius(),r=o+1;for(const[a,c]of this.tiles.entries())(Math.abs(c.tx-n)>r||Math.abs(c.tz-i)>r)&&(this.disposeTile(c),this.tiles.delete(a));this.pendingQueue=this.pendingQueue.filter(a=>{const c=Math.abs(a.request.tx-n)<=o&&Math.abs(a.request.tz-i)<=o;return c||this.inflightKeys.delete(a.key),c});for(let a=-o;a<=o;a++)for(let c=-o;c<=o;c++){const l=n+c,u=i+a,d=`${l},${u}`;if(this.tiles.has(d)||this.inflightKeys.has(d))continue;this.inflightKeys.add(d);const p=this.createTileRequest(l,u,this.getDropletCount()),f=c*c+a*a;this.pendingQueue.push({key:d,request:p,distSq:f})}this.pendingQueue.sort((a,c)=>a.distSq-c.distSq),this.pumpWorkerQueue()}createTileRequest(t,e,n){const i=t*ze,o=i+ze,r=e*ze,a=r+ze,c=this.network.getSegmentsForTileBounds(i,o,r,a,78),l=this.network.getTunnelPortalsForTileBounds(i,o,r,a,78);return{jobId:this.generationEpoch<<20|this.jobCounter++&1048575,tx:t,tz:e,tileSize:ze,gridVerts:mi,padCells:Xv,droplets:n,thermalIterations:4,seed:this.seed,roadSegments:c,tunnelPortals:l}}pumpWorkerQueue(){for(let t=0;t<this.workers.length;t++){if(this.workerBusy[t])continue;const e=this.pendingQueue.shift();if(!e)return;this.workerBusy[t]=!0,this.workers[t].postMessage(e.request)}}handleWorkerResponse(t){const e=t.jobId>>>20,n=`${t.tx},${t.tz}`;this.inflightKeys.delete(n),e===this.generationEpoch&&(this.tiles.has(n)||this.mountTileFromResponse(t))}sampleNearbyWaterIntensity(t,e){const n=Math.floor(t/ze),i=Math.floor(e/ze),o=this.tiles.get(`${n},${i}`);if(!o)return 0;const r=ze/(mi-1),a=at(Math.round((t-n*ze)/r),0,mi-1),c=at(Math.round((e-i*ze)/r),0,mi-1);let l=0;for(let u=-20;u<=20;u+=5){const d=at(c+u,0,mi-1);for(let p=-20;p<=20;p+=5){const f=at(a+p,0,mi-1),g=o.flow[d*mi+f];g>l&&(l=g)}}return Ht(Io,250,l)}mountTileFromResponse(t){const{tx:e,tz:n,gridVerts:i,heights:o,normals:r,erosion:a,sediment:c,flow:l,flowDirX:u,flowDirZ:d,roadCut:p,alluvialFloor:f,alpineGrass:g,gorgeMask:v,screeMask:m,waterfall:h,tunnelHole:x}=t,M=`${e},${n}`,_=new se,E=[],w=ze/(i-1),A=e*ze,T=n*ze,S=ir(nr(`${this.seed}:${e}:${n}:flora18`)),y=i*i,P=new Float32Array(y*3),k=new Float32Array(y*2),U=[];for(let L=0;L<i;L++){const K=T+L*w,W=L*i;for(let Z=0;Z<i;Z++){const ot=W+Z,$=A+Z*w;P[ot*3]=$,P[ot*3+1]=o[ot],P[ot*3+2]=K,k[ot*2]=Z/(i-1),k[ot*2+1]=L/(i-1)}}for(let L=0;L<i-1;L++){const K=L*i,W=(L+1)*i;for(let Z=0;Z<i-1;Z++){const ot=K+Z,$=K+Z+1,dt=W+Z,bt=W+Z+1;x[ot]||x[$]||x[dt]||x[bt]||U.push(ot,dt,$,$,dt,bt)}}const q=new Ce;q.setAttribute("position",new ue(P,3)),q.setAttribute("normal",new ue(r,3)),q.setAttribute("uv",new ue(k,2)),q.setIndex(U);const B=q.attributes.normal,Y=new Float32Array(y*3),N=new z,R=new z;for(let L=0;L<y;L++){const K=o[L],W=B.getY(L),Z=1-at(W,0,1),ot=En+K,$=a[L],dt=c[L],bt=l[L],wt=p[L],Lt=f[L],mt=g[L],At=v[L],F=m[L],Vt=ot+mt*125-At*75;if(Vt<2620){const it=Ht(2380,2620,Vt);N.copy(Jv).lerp(Fc,it)}else if(Vt<2820){const it=Ht(2620,2820,Vt);N.copy(Fc).lerp(Nc,it*.85)}else if(Vt<2940){const it=Ht(2820,2940,Vt);N.copy(Nc).lerp(Uc,it)}else{const it=Ht(2940,3120,Vt);N.copy(Uc).lerp(Kv,.3+it*.65)}if(Lt>.05){N.lerp(jv,Lt*.68);const it=Lt*Ht(28,95,bt+dt*35);N.lerp(Qv,it*.62)}const ut=at(Ht(.18,1.15,dt)*.44+Ht(.32,.9,$)*.34,0,.68);N.lerp(Lc,ut);const pt=at(Ht(.28-At*.05,.56,Z)+Ht(1.25,3,$)*.32+wt*.86+F*.88,0,1);R.copy(qv).lerp(Yv,at(.24+(1-wt)*.44,0,.85));const nt=Ht(1.1,3.2,$)*Ht(.16,.44,Z);R.lerp(Zv,nt*.58),F>.08&&R.lerp($v,at(F*.94,0,.94)),wt>.12&&R.lerp(Lc,at((W-.14)*.78,0,.46)),N.lerp(R,pt);const gt=Ht(55,130,bt);N.lerp(t1,gt*.85),Y[L*3]=N.r,Y[L*3+1]=N.g,Y[L*3+2]=N.b}q.setAttribute("color",new ue(Y,3)),E.push(q);const G=new ft(q,this.assets.terrainMaterial);G.receiveShadow=!0,_.add(G);const V=this.buildFlowWaterGeometry(i,A,T,w,o,l,u,d,B);if(V){E.push(V);const L=new ft(V,this.assets.streamMaterial);L.renderOrder=1,_.add(L)}const H=this.network.getSegmentsForTileBounds(A,A+ze,T,T+ze,18);this.scatterRichTaiwanEcology(_,A,T,w,i,o,a,l,p,f,g,v,m,h,B,H,S),this.root.add(_),this.tiles.set(M,{key:M,tx:e,tz:n,group:_,heights:o,flow:l,geometries:E})}buildFlowWaterGeometry(t,e,n,i,o,r,a,c,l){const u=[],d=[],p=[],f=[],g=[],v=new Int32Array(t*t).fill(-1);let m=0;const h=M=>{let _=v[M];if(_!==-1)return _;_=m++,v[M]=_;const E=Math.floor(M/t),w=M-E*t,A=e+w*i,T=n+E*i,S=r[M],y=at((S-Io*.62)/145,0,1),P=l.getY(M),k=(1-at(P,0,1))*.32,U=Et(-.45,.48,Ht(0,.36,y))+k;return u.push(A,o[M]+U,T),d.push(l.getX(M),P,l.getZ(M)),p.push(a[M],c[M]),f.push(y),_};for(let M=0;M<t-1;M++){const _=M*t,E=(M+1)*t;for(let w=0;w<t-1;w++){const A=_+w,T=_+w+1,S=E+w,y=E+w+1;if(Math.max(r[A],r[T],r[S],r[y])<Io)continue;const k=h(A),U=h(T),q=h(S),B=h(y);g.push(k,q,U,U,q,B)}}if(g.length===0)return null;const x=new Ce;return x.setAttribute("position",new Ee(u,3)),x.setAttribute("normal",new Ee(d,3)),x.setAttribute("aFlowDir",new Ee(p,2)),x.setAttribute("aFlowFlux",new Ee(f,1)),x.setIndex(g),x}scatterRichTaiwanEcology(t,e,n,i,o,r,a,c,l,u,d,p,f,g,v,m,h){const x=new Map;for(const N of kc)x.set(N,[]);const M=(N,R)=>{x.get(N).push(R)},_=[],E=[],w=[],A=[],T=(N,R)=>{const G=at(Math.floor(N),0,o-2),V=at(Math.floor(R),0,o-2),H=N-G,L=R-V,K=V*o+G,W=K+1,Z=K+o,ot=Z+1,$=r[K]*(1-H)*(1-L)+r[W]*H*(1-L)+r[Z]*(1-H)*L+r[ot]*H*L,dt=Math.min(r[K],r[W],r[Z],r[ot]),bt=v.getY(K)*(1-H)*(1-L)+v.getY(W)*H*(1-L)+v.getY(Z)*(1-H)*L+v.getY(ot)*H*L,wt=Math.max(a[K],a[W],a[Z],a[ot]),Lt=Math.max(c[K],c[W],c[Z],c[ot]),mt=Math.max(l[K],l[W],l[Z],l[ot]),At=Math.max(u[K],u[W],u[Z],u[ot]),F=Math.max(d[K],d[W],d[Z],d[ot]),Vt=Math.max(p[K],p[W],p[Z],p[ot]),ut=Math.max(f[K],f[W],f[Z],f[ot]),pt=Math.max(g[K],g[W],g[Z],g[ot]);return{h:$,minH:dt,slope:1-at(bt,0,1),er:wt,fl:Lt,cut:mt,alluvial:At,grassP:F,gorgeP:Vt,scree:ut,wf:pt}},S=(N,R,G)=>{for(let V=0;V<m.length;V++){const H=m[V],L=Math.max(G,H.halfWidth+G-3.7),K=Math.min(H.x0,H.x1)-L-4,W=Math.max(H.x0,H.x1)+L+4;if(N<K||N>W)continue;const Z=Math.min(H.z0,H.z1)-L-4,ot=Math.max(H.z0,H.z1)+L+4;if(R<Z||R>ot)continue;const $=H.x1-H.x0,dt=H.z1-H.z0,bt=$*$+dt*dt||1,wt=at(((N-H.x0)*$+(R-H.z0)*dt)/bt,0,1),Lt=Et(H.isTunnel0,H.isTunnel1,wt),mt=Et(H.portalDist0,H.portalDist1,wt);if(Lt>.5&&mt>16)continue;const At=H.x0+$*wt,F=H.z0+dt*wt,Vt=Lt>.5?L+6.5:L;if((N-At)*(N-At)+(R-F)*(R-F)<Vt*Vt)return!0}return!1},y=Math.round(5850*this.quality.treeMultiplier),P=m.length>0?Math.round(750*this.quality.treeMultiplier):0,k=y+P;for(let N=0;N<k;N++){let R,G;const V=N>=y;if(V){const xt=m[Math.floor(h()*m.length)],Nt=h(),Bt=Et(xt.x0,xt.x1,Nt)+(h()-.5)*62,Yt=Et(xt.z0,xt.z1,Nt)+(h()-.5)*62;if(R=(Bt-e)/i,G=(Yt-n)/i,R<1||R>o-3||G<1||G>o-3)continue}else R=1+h()*(o-3),G=1+h()*(o-3);const H=e+R*i,L=n+G*i;if(S(H,L,5.45))continue;const K=T(R,G);if(K.fl>102||K.slope>.56||K.cut>.48||K.alluvial>.55&&h()<.62)continue;const W=En+K.h;if(K.scree>.42){if(K.scree>.76||h()>(1-K.scree)*.55)continue;const xt=.84+h()*.24,Nt=.65+h()*.52;h()<.52?M("taiwanAlder",{pos:new I(H,K.minH-.5,L),rotY:h()*Math.PI*2,sx:Nt*(.88+h()*.28),sy:Nt*(.86+h()*.34),tint:new z(xt*.9,xt*1.04,xt*.82)}):M("taiwanPine",{pos:new I(H,K.minH-.6,L),rotY:h()*Math.PI*2,sx:Nt*(.9+h()*.32),sy:Nt*(.82+h()*.36),tint:new z(xt*.86,xt*1.02,xt*.86)});continue}const Z=Et(3080,2900,K.grassP),ot=1-Ht(Z-140,Z+95,W);if(h()>ot)continue;const $=Ht(2560,2860,W),dt=1-Ht(2520,2760,W),bt=at(Ht(18,85,K.fl)+K.wf*.8+(1-$)*.25,0,1),wt=dt*(1-K.grassP*.7)*(K.slope<.44?1.15:.35),Lt=Et(1.55,.55,$)*(1-K.scree*.6),mt=Et(.55,2.55,$),At=Et(.45,1.85,$)*(.7+Ht(.18,.48,K.slope)*.95),F=(.65+Ht(.12,.42,K.scree+K.grassP*.5)*1.35)*(1-bt*.45),Vt=.85*(.6+bt*.8)*(1-Math.abs($-.5)),ut=Et(1.85,.28,$),pt=.52*(1-Math.abs($-.45)*1.2),nt=.38*Et(1.15,.55,$),gt=.46+(K.cut>.12||K.fl>24||K.scree>.14?.95:0),it=dt*bt*(V?1.45:.82),C=wt+Lt+mt+At+F+Vt+ut+pt+nt+gt+it;let b=h()*C,X="taiwanFir";(b-=wt)<=0?X="redCypress":(b-=Lt)<=0?X="hinokiCypress":(b-=mt)<=0?X="taiwanFir":(b-=At)<=0?X="taiwanHemlock":(b-=F)<=0?X="taiwanPine":(b-=Vt)<=0?X="taiwanSpruce":(b-=ut)<=0?X="alpineOak":(b-=pt)<=0?X="taiwanBeech":(b-=nt)<=0?X="redMaple":(b-=gt)<=0?X="taiwanAlder":X="treeFern",X==="redCypress"&&S(H,L,7.6)&&(X="hinokiCypress");const st=Et(1.22,.72,Ht(2420,2980,W)),ct=(.76+h()*.64)*st,tt=.78+h()*.32;let St=ct*(.9+h()*.28),yt=ct*(.88+h()*.36),Ft=.68,Jt=new z(tt*.88,tt*1.03,tt*.88);switch(X){case"redCypress":St=ct*(.82+h()*.42),yt=ct*(.86+h()*.44),Ft=.95,Jt.setRGB(tt*.84,tt*1,tt*.86);break;case"hinokiCypress":Jt.setRGB(tt*.82,tt*1.02,tt*.86);break;case"taiwanFir":Jt.setRGB(tt*.82,tt*.98,tt*.9);break;case"taiwanHemlock":St=ct*(.96+h()*.34),yt=ct*(.84+h()*.3),Jt.setRGB(tt*.84,tt*.96,tt*.84);break;case"taiwanPine":St=ct*(.92+h()*.34),yt=ct*(.86+h()*.32),Jt.setRGB(tt*.88,tt*1.04,tt*.84);break;case"taiwanSpruce":St=ct*(.84+h()*.24),yt=ct*(.95+h()*.36),Jt.setRGB(tt*.8,tt*1,tt*.92);break;case"redMaple":Jt.setRGB(tt*(1.12+h()*.16),tt*(.72+h()*.22),tt*.56);break;case"taiwanBeech":Jt.setRGB(tt*(1.16+h()*.14),tt*(1.02+h()*.12),tt*.62);break;case"alpineOak":St=ct*(.95+h()*.38),yt=ct*(.82+h()*.34),Jt.setRGB(tt*.86,tt*1.04,tt*.82);break;case"taiwanAlder":Jt.setRGB(tt*.92,tt*1.06,tt*.82);break;case"treeFern":St=(.78+h()*.55)*Et(1.1,.78,$),yt=(.76+h()*.58)*Et(1.1,.78,$),Ft=.45,Jt.setRGB(tt*.88,tt*1.12,tt*.8);break}M(X,{pos:new I(H,K.minH-Ft,L),rotY:h()*Math.PI*2,sx:St,sy:yt,tint:Jt})}const U=Math.round(3650*this.quality.grassMultiplier);for(let N=0;N<U;N++){let R,G;const V=m.length>0&&N<U*.46;if(V){const F=m[Math.floor(h()*m.length)],Vt=h(),ut=Et(F.x0,F.x1,Vt)+(h()-.5)*34,pt=Et(F.z0,F.z1,Vt)+(h()-.5)*34;if(R=(ut-e)/i,G=(pt-n)/i,R<1||R>o-3||G<1||G>o-3)continue}else R=1+h()*(o-3),G=1+h()*(o-3);const H=e+R*i,L=n+G*i;if(S(H,L,4.35))continue;const K=T(R,G);if(K.fl>132||K.slope>.6)continue;const W=En+K.h,Z=Ht(2620,2900,W),ot=at(1-Z*.8+K.wf*.9+Ht(15,90,K.fl)*.7,0,1.4),$=(.35+Z*1.45+K.scree*1.1)*(K.slope<.52?1:.3),dt=(.42+Z*1.25+(V?.55:0))*(1-K.scree*.55),bt=ot*(1.55+(V?.65:0))*(1-K.scree*.8),wt=ot*(1-Z*.75)*(.72+K.wf*.9+(V?.5:0))*(1-K.scree*.9),Lt=$+dt+bt+wt;if(Lt<.05)continue;let mt=h()*Lt;const At=.82+h()*.3;if((mt-=$)<=0){const F=.65+h()*1.08,Vt=(W>2820||K.grassP>.55)&&h()>.55;M("yushanJuniper",{pos:new I(H,K.minH-.32,L),rotY:h()*Math.PI*2,sx:F*(.88+h()*.42),sy:F*(.68+h()*.42),tint:Vt?new z(At*1.12,At*1.02,At*.72):new z(At*.88,At*1.02,At*.86)})}else if((mt-=dt)<=0){const F=.72+h()*.88;M("alpineRhododendron",{pos:new I(H,K.minH-.28,L),rotY:h()*Math.PI*2,sx:F*(.9+h()*.36),sy:F*(.78+h()*.34),tint:new z(At*(1.02+h()*.14),At*(.94+h()*.1),At*(.98+h()*.12))})}else if((mt-=bt)<=0){const F=.74+h()*1.12;M("ravineFern",{pos:new I(H,K.minH-.15,L),rotY:h()*Math.PI*2,sx:F*(.9+h()*.38),sy:F*(.78+h()*.42),tint:new z(At*.85,At*1.09,At*.8)})}else{const F=.72+h()*.95;M("giantAroid",{pos:new I(H,K.minH-.16,L),rotY:h()*Math.PI*2,sx:F*(.88+h()*.36),sy:F*(.84+h()*.38),tint:new z(At*.82,At*1.08,At*.78)})}}const q=Math.round(3700*this.quality.grassMultiplier);for(let N=0;N<q;N++){let R,G;const V=m.length>0&&N<q*.46;if(V){const Lt=m[Math.floor(h()*m.length)],mt=h(),At=Et(Lt.x0,Lt.x1,mt)+(h()-.5)*44,F=Et(Lt.z0,Lt.z1,mt)+(h()-.5)*44;if(R=(At-e)/i,G=(F-n)/i,R<1||R>o-3||G<1||G>o-3)continue}else R=1+h()*(o-3),G=1+h()*(o-3);const H=e+R*i,L=n+G*i;if(S(H,L,4.15))continue;const K=T(R,G);if(K.fl>112||K.slope>.55||K.cut>.55||K.scree>.68)continue;const W=En+K.h,Z=at(Ht(2680,2980,W)+K.grassP*.42,0,1),ot=.86+h()*.28,$=1.65+Z*1.45,dt=.72+(V?.65:0)+K.scree*.55,bt=(V?.62:.22)+(K.scree>.12&&K.scree<.55?.45:0);let wt=h()*($+dt+bt);if((wt-=$)<=0){const Lt=.85+h()*1.05;M("yushanCane",{pos:new I(H,K.minH-.16,L),rotY:h()*Math.PI*2,sx:Lt*(.95+h()*.52),sy:Lt*(.78+h()*.5),tint:new z(ot*Et(.86,1.14,Z),ot*Et(1.04,1.02,Z),ot*Et(.78,.7,Z))})}else if((wt-=dt)<=0){const Lt=.78+h()*.96;M("alpineMiscanthus",{pos:new I(H,K.minH-.14,L),rotY:h()*Math.PI*2,sx:Lt*(.9+h()*.42),sy:Lt*(.85+h()*.48),tint:new z(ot*1.08,ot*1.04,ot*.9)})}else{const Lt=.75+h()*.85;M("alpineWildflower",{pos:new I(H,K.minH-.1,L),rotY:h()*Math.PI*2,sx:Lt*(.88+h()*.38),sy:Lt*(.82+h()*.36),tint:new z(ot*1.06,ot*1.02,ot*1.04)})}}const B=Math.round(125*this.quality.treeMultiplier);for(let N=0;N<B;N++){const R=1+h()*(o-3),G=1+h()*(o-3),V=e+R*i,H=n+G*i;if(S(V,H,6.2))continue;const L=T(R,G);if(L.er<.35&&L.gorgeP<.42&&L.scree<.25||L.slope>.46)continue;const K=.55+h()*1.4,W=L.scree>.25?.94+h()*.26:.74+h()*.32;_.push({pos:new I(V,L.minH-K*.42,H),rotY:h()*Math.PI*2,sx:K*(.85+h()*.48),sy:K*(.58+h()*.42),tint:new z(W*1.02,W,W*.98)})}let Y=0;for(let N=2;N<o-2;N+=2)for(let R=2;R<o-2;R+=2){const G=N*o+R,V=c[G],H=g[G],L=1-at(v.getY(G),0,1);if(H>.32&&L>.24&&Y<14&&h()<.25){const wt=e+R*i,Lt=n+N*i;S(wt,Lt,8)||(Y++,A.push({pos:new I(wt,r[G]+4.5,Lt),rotY:h()*Math.PI*2,sx:.75+h()*.95,sy:.75+h()*.95,tint:new z(1,1,1)}))}if(V<Io||h()>.34)continue;const K=R+(h()-.5),W=N+(h()-.5),Z=e+K*i,ot=n+W*i;if(S(Z,ot,6.5))continue;const $=T(K,W);if($.slope>.36)continue;const dt=.55+h()*1.15,bt=.8+h()*.28;E.push({pos:new I(Z,$.minH-dt*.38,ot),rotY:h()*Math.PI*2,sx:dt*(.85+h()*.45),sy:dt*(.52+h()*.36),tint:new z(bt,bt*1.02,bt*1.05)})}if(h()<.16)for(let N=0;N<18;N++){const R=6+h()*(o-12),G=6+h()*(o-12),V=e+R*i,H=n+G*i;if(S(V,H,22))continue;const L=T(R,G);if(En+L.h>2740&&L.slope<.16&&L.fl<35&&L.scree<.25){w.push({pos:new I(V,L.minH+.1,H),rotY:h()*Math.PI*2,sx:1,sy:1,tint:new z(1,1,1)});break}}for(const N of kc){const R=x.get(N);if(R.length===0)continue;const G=this.assets.floraCatalog[N],V=G.castShadow&&this.quality.shadowsEnabled;G.trunkGeo&&G.trunkMat&&this.addInstanced(t,G.trunkGeo,G.trunkMat,R,V,!1),this.addInstanced(t,G.foliageGeo,G.foliageMat,R,V,G.useFoliageTint)}if(this.addInstanced(t,this.assets.boulderGeometry,this.assets.boulderMaterial,_,!1,!0),this.addInstanced(t,this.assets.riverBoulderGeometry,this.assets.riverBoulderMaterial,E,!1,!0),this.addInstanced(t,this.assets.cabinGeometry,this.assets.cabinMaterial,w,this.quality.shadowsEnabled,!1),A.length>0){const N=this.addInstanced(t,this.assets.waterfallSprayGeometry,this.assets.waterfallSprayMaterial,A,!1,!1);N&&(N.renderOrder=3)}}addInstanced(t,e,n,i,o,r){if(i.length===0)return null;const a=new gn(e,n,i.length),c=new le,l=new Mn,u=new I,d=new I(0,1,0);for(let p=0;p<i.length;p++){const f=i[p];l.setFromAxisAngle(d,f.rotY),u.set(f.sx,f.sy,f.sx),c.compose(f.pos,l,u),a.setMatrixAt(p,c),r&&a.setColorAt(p,f.tint)}return a.instanceMatrix.needsUpdate=!0,r&&a.instanceColor&&(a.instanceColor.needsUpdate=!0),a.computeBoundingSphere(),a.frustumCulled=!0,a.castShadow=o,a.receiveShadow=!1,t.add(a),a}disposeTile(t){this.root.remove(t.group);for(const e of t.geometries)e.dispose()}clearAllTiles(){for(const t of this.tiles.values())this.disposeTile(t);this.tiles.clear()}dispose(){this.clearAllTiles();for(const t of this.workers)t.terminate();this.workers=[]}}function n1(){const s={uTime:{value:0},uSunDir:{value:new I(.4,.55,-.6)},uSunColor:{value:new z("#fff2dc")},uSkyColor:{value:new z("#7ca8d6")},uGroundBounce:{value:new z("#30402d")},uFogColor:{value:new z("#9db9cc")},uFogDensity:{value:55e-5},uMistBaseY:{value:400},uMistBandStrength:{value:.5},uRainFactor:{value:0},uNightFactor:{value:0},uCloudBandY:{value:490},uCloudBandIntensity:{value:.65},uCloudTopColor:{value:new z("#eef2f6")}};return{material:new Qe({uniforms:s,side:$n,depthWrite:!0,vertexShader:`
      attribute vec3 aBiome; // (altNorm, alpineGrassFactor, screeMask)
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

      ${Nn}
      ${sr}

      void main() {
        vec3 baseN = normalize(vWorldNormal);

        // 1. High-frequency analytical micro-ridge normal detail so distant mountains NEVER look low-poly!
        float n0 = wFbm(vWorldPos.xz * 0.0085);
        float nx = wFbm((vWorldPos.xz + vec2(12.0, 0.0)) * 0.0085);
        float nz = wFbm((vWorldPos.xz + vec2(0.0, 12.0)) * 0.0085);
        vec3 detailGrad = vec3((n0 - nx) * 1.45, 0.0, (n0 - nz) * 1.45);
        vec3 N = normalize(baseN + detailGrad * (1.0 - smoothstep(2800.0, 7800.0, length(vWorldPos - cameraPosition)) * 0.5));

        float slope = 1.0 - clamp(N.y, 0.0, 1.0);
        float altNorm = vBiome.x;      // 0 = 2,400m valley -> 1 = 2,980m+ summit
        float grassProv = vBiome.y;    // sweeping Yushan cane ridge province
        float screeMask = vBiome.z;    // pale fractured alpine slate scree & ridge chutes (南湖大山!)

        // 2. Authentic 南湖大山 / Taiwan Central Mountain Range Palette (matches Google Earth Image 1!)
        vec3 colDeepFir      = vec3(0.068, 0.148, 0.094); // Velvety deep dark-emerald conifer valleys
        vec3 colCloudForest  = vec3(0.112, 0.215, 0.116); // Lush mid-slope emerald cloud forest
        vec3 colBambooGreen  = vec3(0.255, 0.345, 0.158); // Yushan cane border
        vec3 colBambooGold   = vec3(0.475, 0.455, 0.225); // Sunlit golden-olive alpine bamboo ridge
        vec3 colSlateCliff   = vec3(0.265, 0.285, 0.295); // Fractured dark metamorphic slate
        vec3 colScreePale    = vec3(0.665, 0.675, 0.635); // Iconic 南湖大山 pale silver-grey slate rock spines!

        float macroPatch = wFbm3(vWorldPos.xz * 0.0042);
        // Natural forest-to-alpine-grass transition (with dense emerald forest blanketing most continuous ridges!)
        float treelineShift = (macroPatch - 0.5) * 0.20 + grassProv * 0.22 - screeMask * 0.35;
        float bambooMask = smoothstep(0.62, 0.86, altNorm + treelineShift) * (1.0 - smoothstep(0.28, 0.50, slope));

        vec3 forestCol = mix(colDeepFir, colCloudForest, smoothstep(0.14, 0.62, altNorm + macroPatch * 0.24));
        // Subtle red-maple & golden-beech canopy flecks scattered across misty flanks!
        float mapleFleck = smoothstep(0.76, 0.90, wVNoise(vWorldPos.xz * 0.024 + vec2(4.2, -7.1))) * (1.0 - bambooMask);
        float beechFleck = smoothstep(0.66, 0.84, wVNoise(vWorldPos.xz * 0.019)) * (1.0 - bambooMask);
        forestCol = mix(forestCol, vec3(0.32, 0.27, 0.12), beechFleck * 0.28);
        forestCol = mix(forestCol, vec3(0.36, 0.13, 0.09), mapleFleck * 0.22);

        vec3 bambooCol = mix(colBambooGreen, colBambooGold, smoothstep(0.35, 0.85, macroPatch + altNorm * 0.32));
        vec3 albedo = mix(forestCol, bambooCol, bambooMask);

        // Exposed steep metamorphic slate & bright pale 南湖大山 scree chutes carving down high ridges!
        float screeDetail = smoothstep(0.28, 0.76, wFbm(vWorldPos.xz * 0.014));
        float screeReveal = clamp(screeMask * (0.72 + 0.45 * screeDetail), 0.0, 1.0);
        float cliffRock = smoothstep(0.34, 0.62, slope);
        float rockMask = clamp(max(cliffRock, screeReveal), 0.0, 1.0);
        vec3 rockCol = mix(colSlateCliff, colScreePale, clamp(screeReveal * 1.05 + smoothstep(0.68, 0.96, altNorm) * 0.3, 0.0, 1.0));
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
    `}),uniforms:s}}function Bc(s,t,e){const n=`wuling-foliage-${e.swayStrength.toFixed(3)}-${e.swayHeightScale.toFixed(2)}-${e.sssStrength.toFixed(3)}`;s.customProgramCacheKey=()=>n,s.onBeforeCompile=i=>{i.uniforms.uTime=t.uTime,i.uniforms.uRainFactor=t.uRainFactor,i.uniforms.uFogFactor=t.uFogFactor,i.uniforms.uSunDir=t.uSunDir,i.uniforms.uSunColor=t.uSunColor,i.uniforms.uMistBaseY=t.uMistBaseY,i.uniforms.uMistBandStrength=t.uMistBandStrength,i.uniforms.uMistColor=t.uMistColor,i.uniforms.uFogDensity=t.uFogDensity;const o=e.swayStrength.toFixed(4),r=(1/Math.max(.25,e.swayHeightScale)).toFixed(4),a=e.sssStrength.toFixed(4);i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
         ${Nn}
         ${sr}`).replace("#include <color_fragment>",`#include <color_fragment>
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
         gl_FragColor.rgb = mix(gl_FragColor.rgb, uMistColor, folMist * 0.64);`)}}function i1(s){const t={uTime:{value:0},uRainFactor:{value:0},uFogFactor:{value:0},uMistBaseY:{value:420},uMistBandStrength:{value:.45},uMistColor:{value:new z("#9ab2c2")},uFogDensity:{value:7e-4},uCliffDiff:{value:s.pbrCliffRock.diff},uMossDiff:{value:s.pbrForestMoss.diff},uGrassDiff:{value:s.pbrAlpineGrass.diff},uPaleScreeDiff:{value:s.pbrPaleScree.diff}},e=new kt({vertexColors:!0,roughness:.94,metalness:.02,flatShading:!1});return e.customProgramCacheKey=()=>"wuling-terrain-triplanar-v2",e.onBeforeCompile=n=>{n.uniforms.uTime=t.uTime,n.uniforms.uRainFactor=t.uRainFactor,n.uniforms.uFogFactor=t.uFogFactor,n.uniforms.uMistBaseY=t.uMistBaseY,n.uniforms.uMistBandStrength=t.uMistBandStrength,n.uniforms.uMistColor=t.uMistColor,n.uniforms.uFogDensity=t.uFogDensity,n.uniforms.uCliffDiff=t.uCliffDiff,n.uniforms.uMossDiff=t.uMossDiff,n.uniforms.uGrassDiff=t.uGrassDiff,n.uniforms.uPaleScreeDiff=t.uPaleScreeDiff,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
         uniform sampler2D uPaleScreeDiff;
         varying vec3 vGeoWorldPos;
         varying vec3 vGeoWorldNormal;
         ${Nn}
         ${sr}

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

         // 1. Real CC0 Triplanar Cliff Slate & Pale Fractured Scree Rock Textures (zero stretch on steep cliffs!)
         vec3 cliffTexNear = sampleTriplanar(uCliffDiff, vGeoWorldPos, gWn, 0.058);
         vec3 cliffTexFar = sampleTriplanar(uCliffDiff, vGeoWorldPos, gWn, 0.017);
         vec3 cliffDetail = mix(cliffTexFar, cliffTexNear, 0.62);

         // Detect pale alpine scree vertices (南湖大山 pale fractured grey slate chutes) by luminance/neutrality!
         float vLum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
         float vSat = max(max(diffuseColor.r, diffuseColor.g), diffuseColor.b) - min(min(diffuseColor.r, diffuseColor.g), diffuseColor.b);
         float paleScreeMask = smoothstep(0.32, 0.58, vLum) * (1.0 - smoothstep(0.06, 0.22, vSat));
         vec3 screeTex = sampleTriplanar(uPaleScreeDiff, vGeoWorldPos, gWn, 0.062);
         vec3 rockDetail = mix(cliffDetail, screeTex, paleScreeMask * 0.85);

         // Tilted metamorphic Taiwan slate strata + iron-ochre waterfall mineral staining (Photo 4 & Photo 7!)
         float strataCoord = vGeoWorldPos.y * 0.62 + (vGeoWorldPos.x * 0.14 + vGeoWorldPos.z * 0.09);
         float strataWave = sin(strataCoord * 3.1 + wVNoise(vGeoWorldPos.xz * 0.065) * 4.2);
         float rustSeep = smoothstep(0.56, 0.84, wVNoise(vec2(vGeoWorldPos.x * 0.045 + vGeoWorldPos.z * 0.045, vGeoWorldPos.y * 0.012))) * cliffMask * (1.0 - paleScreeMask);
         vec3 cliffMod = mix(vec3(0.76, 0.80, 0.84), vec3(1.18, 1.15, 1.10), rockDetail) * (1.0 + strataWave * 0.11);
         cliffMod = mix(cliffMod, cliffMod * vec3(1.16, 0.84, 0.58), rustSeep * 0.45);

         // 2. Real CC0 Forest Moss & Alpine Yushan Cane Ground Textures (calibrated to 2,400m..3,060m!)
         vec3 mossTex = texture2D(uMossDiff, vGeoWorldPos.xz * 0.055).rgb;
         vec3 grassTex = texture2D(uGrassDiff, vGeoWorldPos.xz * 0.036).rgb;
         float highAlpine = smoothstep(420.0, 590.0, vGeoWorldPos.y);
         vec3 groundTex = mix(mossTex, grassTex, highAlpine);

         // Macro dappled cloud-forest canopy mottling so distant slopes look velvety & lush
         float canopyDapple = (wFbm3(vGeoWorldPos.xz * 0.028) - 0.5) * 0.34;
         vec3 groundMod = mix(vec3(0.76), vec3(1.24), groundTex) * (1.0 + canopyDapple);

         vec3 surfaceTint = mix(groundMod, cliffMod, max(cliffMask, paleScreeMask * 0.92));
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
         gl_FragColor.rgb = mix(gl_FragColor.rgb, uMistColor, taiwanMist * 0.62);`)},{material:e,uniforms:t}}function s1(){const s={uTime:{value:0},uSunDir:{value:new I(.4,.6,-.6)},uSunColor:{value:new z("#fff4df")},uSkyColor:{value:new z("#9bc5ee")},uFogColor:{value:new z("#a9cae3")},uFogDensity:{value:8e-4},uMistBaseY:{value:420},uMistBandStrength:{value:.45},uRainFactor:{value:0}};return{material:new Qe({transparent:!0,depthWrite:!0,side:Oe,uniforms:s,vertexShader:`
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

      ${Nn}
      ${sr}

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
    `}),uniforms:s}}function o1(s){const t={uTime:{value:0},uRainFactor:{value:0},uFogFactor:{value:0},uSkyColor:{value:new z("#7ca6c8")},uSunDir:{value:new I(.4,.5,-.6)},uSunColor:{value:new z("#fff2dc")},uHeadlightPos:{value:new I},uHeadlightDir:{value:new I(0,0,-1)},uHeadlightOn:{value:0},uAsphaltMicro:{value:s.pbrAsphalt.diff}},e=new kt({map:s.roadColor,roughnessMap:s.roadRoughness,bumpMap:s.roadBump,bumpScale:.048,roughness:.86,metalness:.05});return e.customProgramCacheKey=()=>"wuling-wet-asphalt-v1",e.onBeforeCompile=n=>{n.uniforms.uTime=t.uTime,n.uniforms.uRainFactor=t.uRainFactor,n.uniforms.uFogFactor=t.uFogFactor,n.uniforms.uSkyColor=t.uSkyColor,n.uniforms.uSunDir=t.uSunDir,n.uniforms.uSunColor=t.uSunColor,n.uniforms.uHeadlightPos=t.uHeadlightPos,n.uniforms.uHeadlightDir=t.uHeadlightDir,n.uniforms.uHeadlightOn=t.uHeadlightOn,n.uniforms.uAsphaltMicro=t.uAsphaltMicro,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
         }`)},{material:e,uniforms:t}}function r1(s){const{material:t,uniforms:e}=o1(s),{material:n,uniforms:i}=i1(s),{material:o,uniforms:r}=n1(),{material:a,uniforms:c}=s1(),l={uTime:{value:0},uRainFactor:{value:0},uFogFactor:{value:0},uSunDir:{value:new I(.4,.6,-.6)},uSunColor:{value:new z("#fff4df")},uMistBaseY:{value:360},uMistBandStrength:{value:.45},uMistColor:{value:new z("#9ab2c2")},uFogDensity:{value:8e-4}},u=[],d=[],p=Bt=>(u.push(Bt),Bt),f=Bt=>(d.push(Bt),Bt),g=f(new kt({map:s.roadStencil14A,transparent:!0,roughness:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),v=f(new kt({color:new z("#a4a8a4"),map:s.pbrConcreteMoss.diff,normalMap:s.pbrConcreteMoss.nor,normalScale:new Ct(.45,.45),roughnessMap:s.pbrConcreteMoss.rough,roughness:.9,metalness:.02,side:Oe})),m=f(new kt({color:new z("#b4b8b2"),map:s.pbrConcreteMoss.diff,normalMap:s.pbrConcreteMoss.nor,normalScale:new Ct(.55,.55),roughnessMap:s.pbrConcreteMoss.rough,roughness:.88,metalness:.03,side:Oe})),h=f(new kt({map:s.tunnelLiner,roughness:.84,metalness:.04,side:Oe})),x=f(new kt({color:new z("#9ea59d"),map:s.pbrConcreteMoss.diff,normalMap:s.pbrConcreteMoss.nor,normalScale:new Ct(.85,.85),roughnessMap:s.pbrConcreteMoss.rough,roughness:.92,metalness:.02,side:Oe})),M=f(new kt({color:"#282e32",roughness:.55,metalness:.5})),_=f(new kt({color:"#fff5dc",emissive:"#ffda8c",emissiveIntensity:3.2,roughness:.2})),E=f(new kt({color:"#d2f4e2",emissive:"#34d399",emissiveIntensity:1.5,roughness:.25})),w=f(new kt({map:s.tunnelClearanceSign,emissiveMap:s.tunnelClearanceSign,emissive:"#ffe082",emissiveIntensity:.28,roughness:.42})),A=f(new kt({color:"#c2cacf",roughness:.36,metalness:.64,side:Oe})),T=f(new kt({color:"#70787e",roughness:.6,metalness:.5})),S=f(new kt({color:"#f59e1d",emissive:"#ffaa1e",emissiveIntensity:.25,roughness:.25,metalness:.15})),y=(Bt,Yt)=>f(new kt({map:Bt.diff,normalMap:Bt.nor,normalScale:new Ct(1,1),roughnessMap:Bt.rough,color:new z(Yt),roughness:.94,metalness:0})),P=y(s.pbrCypressBark,"#9c8372"),k=y(s.pbrHinokiBark,"#a68d76"),U=y(s.pbrPineBark,"#8f7562"),q=y(s.pbrHardwoodBark,"#9a9086"),B=y(s.pbrCypressBark,"#524438"),Y=(Bt,Yt,ht,Dt,Rt,Gt="#ffffff")=>{const O=f(new kt({map:Bt,color:new z(Gt),alphaTest:Yt,side:Oe,roughness:.86,metalness:0}));return Bc(O,l,{swayStrength:ht,swayHeightScale:Dt,sssStrength:Rt}),O},N=Y(s.cypressScaleAlpha,.34,.16,15,.22),R=Y(s.firBoughAlpha,.36,.15,13,.22),G=Y(s.firBoughAlpha,.36,.14,15,.2,"#b8d8cc"),V=Y(s.pineNeedleTuftAlpha,.32,.18,12,.28),H=Y(s.broadleafCanopyAlpha,.34,.19,10.5,.28),L=Y(s.broadleafCanopyAlpha,.34,.21,9.5,.34,"#c4dc98"),K=Y(s.mapleLeafAlpha,.34,.22,9.5,.38),W=Y(s.beechGoldenLeafAlpha,.34,.2,10.5,.34),Z=Y(s.rhododendronBloomAlpha,.34,.11,2.2,.26),ot=Y(s.fernFrondAlpha,.32,.13,1.8,.44),$=Y(s.giantAroidLeafAlpha,.34,.14,1.5,.42),dt=Y(s.yushanCaneMatAlpha,.3,.2,1.35,.42),bt=Y(s.miscanthusPlumeAlpha,.28,.25,1.85,.44),wt=Y(s.alpineWildflowerAlpha,.3,.16,1.05,.38),Lt=f(new kt({vertexColors:!0,roughness:.9,metalness:0,flatShading:!0}));Bc(Lt,l,{swayStrength:.06,swayHeightScale:1.8,sssStrength:.16});const mt={redCypress:{id:"redCypress",trunkGeo:p(a1()),trunkMat:P,foliageGeo:p(l1()),foliageMat:N,castShadow:!0,useFoliageTint:!0},hinokiCypress:{id:"hinokiCypress",trunkGeo:p(c1()),trunkMat:k,foliageGeo:p(h1()),foliageMat:N,castShadow:!0,useFoliageTint:!0},taiwanFir:{id:"taiwanFir",trunkGeo:p(u1()),trunkMat:k,foliageGeo:p(d1()),foliageMat:R,castShadow:!0,useFoliageTint:!0},taiwanHemlock:{id:"taiwanHemlock",trunkGeo:p(f1()),trunkMat:U,foliageGeo:p(p1()),foliageMat:R,castShadow:!0,useFoliageTint:!0},taiwanPine:{id:"taiwanPine",trunkGeo:p(m1()),trunkMat:U,foliageGeo:p(g1()),foliageMat:V,castShadow:!0,useFoliageTint:!0},taiwanSpruce:{id:"taiwanSpruce",trunkGeo:p(v1()),trunkMat:k,foliageGeo:p(M1()),foliageMat:G,castShadow:!0,useFoliageTint:!0},redMaple:{id:"redMaple",trunkGeo:p(Vr(5,.24)),trunkMat:q,foliageGeo:p(Lo(4.4,5.4)),foliageMat:K,castShadow:!1,useFoliageTint:!0},taiwanBeech:{id:"taiwanBeech",trunkGeo:p(Vr(5.6,.28)),trunkMat:q,foliageGeo:p(Lo(4.9,6.2)),foliageMat:W,castShadow:!1,useFoliageTint:!0},alpineOak:{id:"alpineOak",trunkGeo:p(Vr(5.8,.34)),trunkMat:q,foliageGeo:p(Lo(5.2,6.4)),foliageMat:H,castShadow:!0,useFoliageTint:!0},taiwanAlder:{id:"taiwanAlder",trunkGeo:p(x1()),trunkMat:q,foliageGeo:p(Lo(3.8,5.8)),foliageMat:L,castShadow:!1,useFoliageTint:!0},treeFern:{id:"treeFern",trunkGeo:p(y1()),trunkMat:B,foliageGeo:p(_1()),foliageMat:ot,castShadow:!1,useFoliageTint:!0},yushanJuniper:{id:"yushanJuniper",trunkGeo:null,trunkMat:null,foliageGeo:p(S1()),foliageMat:Lt,castShadow:!1,useFoliageTint:!0},alpineRhododendron:{id:"alpineRhododendron",trunkGeo:null,trunkMat:null,foliageGeo:p(w1()),foliageMat:Z,castShadow:!1,useFoliageTint:!0},ravineFern:{id:"ravineFern",trunkGeo:null,trunkMat:null,foliageGeo:p(b1()),foliageMat:ot,castShadow:!1,useFoliageTint:!0},giantAroid:{id:"giantAroid",trunkGeo:null,trunkMat:null,foliageGeo:p(T1()),foliageMat:$,castShadow:!1,useFoliageTint:!0},yushanCane:{id:"yushanCane",trunkGeo:null,trunkMat:null,foliageGeo:p(Wr(1.75,1.32)),foliageMat:dt,castShadow:!1,useFoliageTint:!0},alpineMiscanthus:{id:"alpineMiscanthus",trunkGeo:null,trunkMat:null,foliageGeo:p(Wr(1.85,1.88)),foliageMat:bt,castShadow:!1,useFoliageTint:!0},alpineWildflower:{id:"alpineWildflower",trunkGeo:null,trunkMat:null,foliageGeo:p(Wr(1.25,1.02)),foliageMat:wt,castShadow:!1,useFoliageTint:!0}},At=p(E1()),F=f(new kt({vertexColors:!0,map:s.pbrPaleScree.diff,normalMap:s.pbrPaleScree.nor,normalScale:new Ct(.85,.85),roughness:.9,metalness:.05,flatShading:!0})),Vt=p(A1()),ut=f(new kt({vertexColors:!0,map:s.pbrCliffRock.diff,roughness:.36,metalness:.12,flatShading:!1})),pt=p(C1()),nt=f(new kt({vertexColors:!0,roughness:.84,metalness:.12})),gt=p(new Te(18,16)),it=f(new Rn({map:s.mistWispAlpha,color:new z("#dfebf2"),transparent:!0,opacity:.42,depthWrite:!1,side:Oe})),C=p(new It(.16,.045,.18)),b=f(new kt({color:"#f4b420",emissive:"#ffaa14",emissiveIntensity:.15,roughness:.3,metalness:.2})),X=f(new kt({color:"#eef2f0",emissive:"#e6f2ff",emissiveIntensity:.12,roughness:.3,metalness:.2})),st=f(new kt({map:s.chevronRight,emissiveMap:s.chevronRight,emissive:"#ffd044",emissiveIntensity:.08,roughness:.45,metalness:.1})),ct=f(new kt({map:s.chevronLeft,emissiveMap:s.chevronLeft,emissive:"#ffd044",emissiveIntensity:.08,roughness:.45,metalness:.1})),tt=f(new kt({map:s.goreChevron,emissiveMap:s.goreChevron,emissive:"#ffd044",emissiveIntensity:.14,roughness:.4,metalness:.1})),St=f(new kt({color:"#8c9498",roughness:.55,metalness:.55})),yt=f(new kt({color:"#e65d1e",emissive:"#ff7226",emissiveIntensity:.1,roughness:.4})),Ft=f(new kt({color:"#e85f1c",roughness:.45,metalness:.12})),Jt=f(new kt({color:"#c8d4dc",roughness:.08,metalness:.92})),xt=[P,k,U,q,B];return{roadMaterial:t,wetAsphaltUniforms:e,roadStencilMaterial:g,terrainMaterial:n,terrainUniforms:i,distantMountainMaterial:o,distantMountainUniforms:r,concreteCurbMaterial:v,bridgeConcreteMaterial:m,tunnelLinerMaterial:h,tunnelPortalMaterial:x,tunnelLightFixtureMaterial:M,tunnelLightEmissiveMaterial:_,tunnelMarkerMaterial:E,tunnelClearanceMaterial:w,guardrailSteelMaterial:A,guardrailPostMaterial:T,guardrailDiscMaterial:S,streamMaterial:a,streamUniforms:c,floraCatalog:mt,boulderGeometry:At,boulderMaterial:F,riverBoulderGeometry:Vt,riverBoulderMaterial:ut,cabinGeometry:pt,cabinMaterial:nt,waterfallSprayGeometry:gt,waterfallSprayMaterial:it,catEyeAmberMaterial:b,catEyeWhiteMaterial:X,catEyeGeometry:C,chevronRightMaterial:st,chevronLeftMaterial:ct,goreChevronMaterial:tt,signPostMaterial:St,delineatorMaterial:yt,mirrorHoodMaterial:Ft,mirrorGlassMaterial:Jt,foliageUniforms:l,setReflectorGlow:(Bt,Yt,ht)=>{const Dt=Math.max(Bt,Yt*.65,ht*.52);b.emissiveIntensity=.14+Dt*2.5,X.emissiveIntensity=.12+Dt*2,S.emissiveIntensity=.22+Dt*2.2,st.emissiveIntensity=.08+Dt*.78,ct.emissiveIntensity=.08+Dt*.78,tt.emissiveIntensity=.14+Dt*.9,yt.emissiveIntensity=.08+Dt*.9,x.roughness=.92-ht*.36,F.roughness=.9-ht*.44;for(const Rt of xt)Rt.roughness=.94-ht*.34},dispose:()=>{t.dispose(),n.dispose(),o.dispose(),a.dispose();for(const Bt of u)Bt.dispose();for(const Bt of d)Bt.dispose()}}}function Fe(s){let t=0;const e=s.map(c=>{const l=c.index?c.toNonIndexed():c.clone();if(!l.attributes.uv){const u=l.attributes.position.count;l.setAttribute("uv",new ue(new Float32Array(u*2),2))}return l.computeVertexNormals(),t+=l.attributes.position.count,c.dispose(),l}),n=new Float32Array(t*3),i=new Float32Array(t*3),o=new Float32Array(t*2);let r=0;for(const c of e){const l=c.attributes.position,u=c.attributes.normal,d=c.attributes.uv;for(let p=0;p<l.count;p++){const f=(r+p)*3,g=(r+p)*2;n[f]=l.getX(p),n[f+1]=l.getY(p),n[f+2]=l.getZ(p),i[f]=u.getX(p),i[f+1]=u.getY(p),i[f+2]=u.getZ(p),o[g]=d.getX(p),o[g+1]=d.getY(p)}r+=l.count,c.dispose()}const a=new Ce;return a.setAttribute("position",new ue(n,3)),a.setAttribute("normal",new ue(i,3)),a.setAttribute("uv",new ue(o,2)),a}function or(s){let t=0;const e=s.map(({geo:l,color:u})=>{const d=l.index?l.toNonIndexed():l.clone();return t+=d.attributes.position.count,l.dispose(),{g:d,color:u}}),n=new Float32Array(t*3),i=new Float32Array(t*3),o=new Float32Array(t*3),r=new Float32Array(t*2);let a=0;for(const{g:l,color:u}of e){l.computeVertexNormals();const d=l.attributes.position,p=l.attributes.normal,f=l.attributes.uv;for(let g=0;g<d.count;g++){const v=(a+g)*3,m=(a+g)*2,h=d.getY(g),x=p.getY(g);n[v]=d.getX(g),n[v+1]=h,n[v+2]=d.getZ(g),i[v]=p.getX(g),i[v+1]=x,i[v+2]=p.getZ(g),f&&(r[m]=f.getX(g),r[m+1]=f.getY(g));const M=.84+Math.max(0,x)*.16+Math.min(.14,Math.max(0,h*.012));o[v]=Math.min(1,u.r*M),o[v+1]=Math.min(1,u.g*M),o[v+2]=Math.min(1,u.b*M)}a+=d.count,l.dispose()}const c=new Ce;return c.setAttribute("position",new ue(n,3)),c.setAttribute("normal",new ue(i,3)),c.setAttribute("color",new ue(o,3)),c.setAttribute("uv",new ue(r,2)),c}function ps(s,t,e){const n=new Te(s,t,1,2);n.rotateX(-Math.PI*.5),n.translate(0,0,t*.5);const i=n.attributes.position;for(let o=0;o<i.count;o++){const a=i.getZ(o)/t;i.setY(o,Math.sin(a*Math.PI)*(e*.42)-a*a*e)}return n.computeVertexNormals(),n}function a1(){const s=[],t=new de(.64,1.32,13.5,8);t.translate(0,4.5,0),s.push(t);const e=new de(.26,.64,10.2,7);e.rotateZ(.04),e.translate(.18,16,.05),s.push(e);for(let n=0;n<4;n++){const i=n*1.6+.4,o=new de(.12,.25,4.8,5);o.translate(0,2.4,0),o.rotateX(.68),o.rotateY(i),o.translate(0,11.4+n*1.9,0),s.push(o)}return Fe(s)}function l1(){const s=[],t=[{y:12.6,count:4,w:4.6,l:5.4,pitch:.18},{y:15.8,count:4,w:4.2,l:4.8,pitch:.12},{y:19,count:4,w:3.6,l:4,pitch:.04}];let e=.2;for(const n of t){for(let i=0;i<n.count;i++){const o=i/n.count*Math.PI*2+e,r=ps(n.w,n.l,.72);r.rotateX(n.pitch),r.rotateY(o),r.translate(Math.sin(o)*.5,n.y,Math.cos(o)*.5),s.push(r)}e+=.78}return Fe(s)}function c1(){const s=new de(.12,.44,17.5,6);return s.translate(0,7.2,0),Fe([s])}function h1(){const s=[],t=[{y:5.2,count:4,w:3,l:3.8,pitch:.28},{y:8.2,count:4,w:2.6,l:3.2,pitch:.22},{y:11,count:4,w:2.2,l:2.6,pitch:.16},{y:13.8,count:3,w:1.7,l:2,pitch:.08},{y:15.8,count:3,w:1.3,l:1.4,pitch:-.05}];let e=.1;for(const n of t){for(let i=0;i<n.count;i++){const o=i/n.count*Math.PI*2+e,r=ps(n.w,n.l,.55);r.rotateX(n.pitch),r.rotateY(o),r.translate(0,n.y,0),s.push(r)}e+=.75}return Fe(s)}function u1(){const s=new de(.08,.34,14.5,6);return s.translate(0,5.6,0),Fe([s])}function d1(){const s=[],t=[{y:4,count:4,w:2.9,l:3.6,drop:.6,pitch:.22},{y:6.4,count:4,w:2.6,l:3.2,drop:.52,pitch:.18},{y:8.8,count:4,w:2.25,l:2.7,drop:.44,pitch:.14},{y:11,count:3,w:1.85,l:2.15,drop:.32,pitch:.06},{y:12.8,count:3,w:1.5,l:1.65,drop:.2,pitch:-.04}];let e=.2;for(const n of t){for(let i=0;i<n.count;i++){const o=i/n.count*Math.PI*2+e,r=ps(n.w,n.l,n.drop);r.rotateX(n.pitch),r.rotateY(o),r.translate(0,n.y+i%2*.22,0),s.push(r)}e+=.72}return Fe(s)}function f1(){const s=[],t=new de(.28,.48,7.2,6);t.rotateZ(.18),t.translate(.4,2.2,0),s.push(t);const e=new de(.16,.28,6.4,6);e.rotateZ(-.14),e.rotateX(.1),e.translate(.75,8.2,.25),s.push(e);for(let n=0;n<3;n++){const i=n*2.1+.5,o=new de(.08,.16,4.2,5);o.translate(0,2.1,0),o.rotateX(.95),o.rotateY(i),o.translate(.65,8.4+n*1.1,.2),s.push(o)}return Fe(s)}function p1(){const s=[],t=[{x:2.2,y:8.6,z:1,w:4.4,l:4,r:.4},{x:-1.6,y:9.8,z:1.6,w:4.2,l:3.8,r:2.5},{x:.4,y:10.6,z:-2.1,w:4.2,l:3.8,r:4.6},{x:.5,y:11.6,z:.2,w:4.8,l:4.6,r:1.2}];for(const e of t){const n=new Te(e.w,e.l);n.rotateX(-Math.PI*.46),n.rotateY(e.r),n.translate(e.x,e.y,e.z),s.push(n);const i=new Te(e.w*.85,e.w*.44);i.rotateY(e.r+.6),i.translate(e.x,e.y-.15,e.z),s.push(i)}return Fe(s)}function m1(){const s=[],t=new de(.24,.4,8,6);t.rotateZ(-.14),t.translate(-.35,2.8,0),s.push(t);const e=new de(.11,.24,6.2,6);e.rotateZ(.22),e.translate(-.15,9.2,.12),s.push(e);for(let n=0;n<3;n++){const i=n*2.1+.3,o=new de(.07,.14,3.8,5);o.translate(0,1.9,0),o.rotateX(.85),o.rotateY(i),o.translate(-.1,8.8+n*1.15,.1),s.push(o)}return Fe(s)}function g1(){const s=[],t=[{x:1.8,y:9.8,z:1.4,s:4.2},{x:-2,y:10.6,z:.8,s:4},{x:.3,y:11.4,z:-1.9,s:4},{x:.2,y:12.6,z:.2,s:4.5}];for(let e=0;e<t.length;e++){const n=t[e];for(let i=0;i<2;i++){const o=new Te(n.s,n.s*.78);o.rotateX(i===0?-.35:-1.15),o.rotateY(e*1.4+i*1.57),o.translate(n.x,n.y,n.z),s.push(o)}}return Fe(s)}function v1(){const s=new de(.06,.3,16.5,6);return s.translate(0,6.8,0),Fe([s])}function M1(){const s=[],t=[{y:3.4,count:4,w:2.3,l:2.7,pitch:.35},{y:5.8,count:4,w:2.1,l:2.4,pitch:.32},{y:8.2,count:4,w:1.85,l:2.1,pitch:.28},{y:10.6,count:3,w:1.55,l:1.75,pitch:.22},{y:12.8,count:3,w:1.25,l:1.35,pitch:.14},{y:14.6,count:3,w:.9,l:1,pitch:.02}];let e=.4;for(const n of t){for(let i=0;i<n.count;i++){const o=i/n.count*Math.PI*2+e,r=ps(n.w,n.l,.48);r.rotateX(n.pitch),r.rotateY(o),r.translate(0,n.y,0),s.push(r)}e+=.85}return Fe(s)}function Vr(s,t){const e=[],n=new de(t*.52,t,s,6);n.translate(0,s*.5-1.2,0),e.push(n);for(let i=0;i<3;i++){const o=i/3*Math.PI*2+.5,r=new de(t*.24,t*.46,s*.58,5);r.translate(0,s*.29,0),r.rotateX(.55),r.rotateY(o),r.translate(0,s*.68-.5,0),e.push(r)}return Fe(e)}function x1(){const s=[];for(let t=0;t<2;t++){const e=new de(.08,.18,8.6,5);e.rotateZ(t===0?.08:-.1),e.translate(t===0?.22:-.24,3,0),s.push(e)}return Fe(s)}function Lo(s,t){const e=[],n=[{x:0,y:t,z:0,s},{x:s*.36,y:t-.85,z:s*.22,s:s*.82},{x:-s*.34,y:t-.75,z:s*.18,s:s*.84},{x:.1,y:t-.9,z:-s*.36,s:s*.8},{x:0,y:t+1.35,z:.1,s:s*.76}];for(let i=0;i<n.length;i++){const o=n[i],r=i*1.13;for(let a=0;a<2;a++){const c=new Te(o.s,o.s*.92);c.rotateX(a===0?.24:-.82),c.rotateY(r+a*1.57),c.translate(o.x,o.y,o.z),e.push(c)}}return Fe(e)}function y1(){const s=new de(.14,.26,5.2,6);return s.rotateZ(.07),s.translate(.12,1.6,0),Fe([s])}function _1(){const s=[];for(let e=0;e<7;e++){const n=e/7*Math.PI*2+.15,i=ps(1.25,2.95,1.15);i.rotateX(-.32-e%2*.15),i.rotateY(n),i.translate(.24,4.15,0),s.push(i)}return Fe(s)}function S1(){const s=[],t=new Si(1.1,0);t.scale(1.42,.68,1.25),t.translate(0,.44,0),s.push({geo:t,color:new z("#405c33")});const e=new Si(.84,0);e.scale(1.24,.62,1.12),e.translate(.78,.34,.34),s.push({geo:e,color:new z("#4f6d3b")});const n=new Si(.78,0);return n.scale(1.18,.66,1.26),n.translate(-.7,.36,-.35),s.push({geo:n,color:new z("#37502c")}),or(s)}function w1(){const s=[];for(let e=0;e<3;e++){const n=new Te(2.35,1.95);n.rotateX(-.18),n.rotateY(e/3*Math.PI+.2),n.translate(0,.88,0),s.push(n)}const t=new Te(2.2,2.2);return t.rotateX(-Math.PI*.46),t.translate(0,1.48,0),s.push(t),Fe(s)}function b1(){const s=[];for(let t=0;t<5;t++){const e=t/5*Math.PI*2+t%2*.16,n=ps(.85,1.55,.56);n.rotateX(-.46-t%2*.16),n.rotateY(e),n.translate(0,.08,0),s.push(n)}return Fe(s)}function T1(){const s=[];for(let t=0;t<4;t++){const e=t/4*Math.PI*2+.3,n=new Te(1.15,1.45);n.translate(0,.65,0),n.rotateX(.42+t%2*.16),n.rotateY(e),s.push(n)}return Fe(s)}function Wr(s,t){const e=[];for(let n=0;n<3;n++){const i=new Te(s,t,1,2);i.translate(0,t*.45,0);const o=i.attributes.position;for(let r=0;r<o.count;r++)o.getY(r)>t*.65&&o.setZ(r,.14);i.rotateY(n/3*Math.PI+.18),i.computeVertexNormals(),e.push(i)}return Fe(e)}function E1(){const s=[],t=new Si(1,1);t.scale(1.28,.76,1.05);const e=t.attributes.position;for(let n=0;n<e.count;n++){const i=e.getX(n),o=e.getY(n),r=e.getZ(n),a=.85+.3*Math.sin(i*5.2+r*3.8+o*4.1);e.setXYZ(n,i*a,o*(.9+.16*Math.cos(i*4)),r*a)}return t.computeVertexNormals(),s.push({geo:t,color:new z("#8e918c")}),or(s)}function A1(){const s=[],t=new Qo(1,1);return t.scale(1.25,.56,1.04),s.push({geo:t,color:new z("#3a4246")}),or(s)}function C1(){const s=[],t=new z("#8c7450"),e=new z("#52422d"),n=new z("#28443c"),i=new z("#6b706d"),o=new It(8.6,2.6,6.2);o.translate(0,-.5,0),s.push({geo:o,color:i});const r=new It(8.2,3.1,5.8);r.translate(0,2.2,0),s.push({geo:r,color:t});const a=new It(9.2,.24,3.8);a.rotateX(.32),a.translate(0,4.2,-1.65),s.push({geo:a,color:n});const c=new It(9.2,.24,3.8);c.rotateX(-.32),c.translate(0,4.2,1.65),s.push({geo:c,color:n});const l=new It(1.2,2.1,.15);l.translate(-1.4,1.75,2.95),s.push({geo:l,color:e});for(const u of[1.2,2.8]){const d=new It(1.05,.88,.14);d.translate(u,2.3,2.95),s.push({geo:d,color:new z("#263238")})}return or(s)}class R1{root=new se;network;assets;tileManager;distantLOD;textures;quality;roadChunks=new Map;junctionVisuals=new Map;lastStreamX=Number.NaN;lastStreamZ=Number.NaN;lastStreamGraphVer=-1;cloudSeaMesh;cloudSeaMaterial;cloudSeaUniforms;valleyMistMesh=null;valleyMistMat;valleyMistUniforms;valleyMistSeeds=[];forestMistMesh=null;forestMistMat;forestMistUniforms;forestMistSeeds=[];rainSystem;tunnelLightNear;tunnelLightAhead;tmpMat=new le;tmpQuat=new Mn;tmpPos=new I;tmpScale=new I;yAxis=new I(0,1,0);constructor(t,e,n){this.textures=e,this.quality=n,this.network=new bc(t),this.assets=r1(e),this.tileManager=new e1(t,this.network,this.assets,n),this.root.add(this.tileManager.root),this.distantLOD=new Gv(this.network.tectonic,this.assets.distantMountainMaterial,this.tileManager.getCoverageRadiusMeters()),this.root.add(this.distantLOD.root);const{mesh:i,material:o,uniforms:r}=this.createCloudSeaBlanket();this.cloudSeaMesh=i,this.cloudSeaMaterial=o,this.cloudSeaUniforms=r,this.root.add(this.cloudSeaMesh);const a=Rc();this.valleyMistMat=a.material,this.valleyMistUniforms=a.uniforms;const c=Rc();this.forestMistMat=c.material,this.forestMistUniforms=c.uniforms,this.rebuildMistSystems(n.cloudPuffs);const l=n.id==="low"?1400:n.id==="ultra"?3600:2600;this.rainSystem=Zg(l),this.root.add(this.rainSystem.mesh),this.tunnelLightNear=new Na(16767126,0,44,1.35),this.tunnelLightAhead=new Na(16767126,0,52,1.35),this.root.add(this.tunnelLightNear,this.tunnelLightAhead);const u=this.network.sample(this.network.rootEdgeId,0).position;this.tileManager.primeAround(u),this.distantLOD.update(u,!0),this.updateStreaming(this.network.rootEdgeId,0,u,!0)}resetSeed(t){this.clearAllRoadChunks(),this.clearAllJunctionVisuals(),this.network=new bc(t),this.lastStreamX=Number.NaN,this.lastStreamZ=Number.NaN,this.lastStreamGraphVer=-1,this.tileManager.resetWorld(t,this.network),this.distantLOD.setTectonicField(this.network.tectonic);const e=this.network.sample(this.network.rootEdgeId,0).position;this.tileManager.primeAround(e),this.distantLOD.update(e,!0),this.updateStreaming(this.network.rootEdgeId,0,e,!0)}teleportPrime(t,e,n){this.network.ensureExpandedAround(n,t,2e3,1),this.tileManager.primeAround(n),this.distantLOD.update(n,!0),this.updateStreaming(t,e,n,!0)}setQuality(t,e,n,i){const o=t.cloudPuffs!==this.quality.cloudPuffs;this.quality=t,o&&this.rebuildMistSystems(t.cloudPuffs),this.tileManager.setQuality(t,i),this.distantLOD.setInnerClearRadius(this.tileManager.getCoverageRadiusMeters()),this.distantLOD.update(i,!0),this.updateStreaming(e,n,i,!0)}updateStreaming(t,e,n,i=!1){this.network.ensureExpandedAround(n,t,2e3,1),this.tileManager.updateStreaming(n,i),this.distantLOD.update(n,!1);const o=this.network.getGraphVersion();if(!i&&o===this.lastStreamGraphVer){const d=n.x-this.lastStreamX,p=n.z-this.lastStreamZ;if(d*d+p*p<576)return}this.lastStreamX=n.x,this.lastStreamZ=n.z,this.lastStreamGraphVer=o;const r=this.quality.id==="ultra"?840:this.quality.id==="low"?540:680,a=r+160,c=r*r,l=a*a;for(const[d,p]of this.roadChunks.entries()){const f=p.centerPos.x-n.x,g=p.centerPos.z-n.z;f*f+g*g>l&&(this.root.remove(p.group),p.dispose(),this.roadChunks.delete(d))}const u=this.network.sample(t,0);for(const d of this.network.edges.values()){if(n.x<d.minX-r||n.x>d.maxX+r||n.z<d.minZ-r||n.z>d.maxZ+r)continue;const p=Math.floor(d.minS/zs),f=Math.ceil(d.length/zs)-1;for(let g=p;g<=f;g++){const v=`${d.id}:${g}`;if(this.roadChunks.has(v))continue;const m=Math.min(d.length,Math.max(d.minS,(g+.5)*zs));d.sample(m,u);const h=u.position.x-n.x,x=u.position.z-n.z;if(h*h+x*x<=c){const M=new Hv(d,g,this.assets,this.textures);this.roadChunks.set(v,M),this.root.add(M.group)}}}for(const[d,p]of this.junctionVisuals.entries()){const f=this.network.getJunction(d);(!f||(f.x-n.x)**2+(f.z-n.z)**2>l)&&(this.disposeJunctionVisual(p),this.junctionVisuals.delete(d))}for(const d of this.network.junctions.values())if(!(!d.expanded||this.junctionVisuals.has(d.id))&&(d.x-n.x)**2+(d.z-n.z)**2<=c){const p=this.buildJunctionVisual(d);p&&(this.junctionVisuals.set(d.id,p),this.root.add(p.group))}}buildJunctionVisual(t){if(t.parentEdgeId===null||t.leftEdgeId===null||t.rightEdgeId===null)return null;const e=this.network.edges.get(t.parentEdgeId),n=this.network.edges.get(t.leftEdgeId),i=this.network.edges.get(t.rightEdgeId);if(!e||!n||!i)return null;const o=new se,r=[],a=[],c=Math.max(20,e.length-64),l=e.sample(c);if(l.tunnelFactor<.1){const A=new se;A.position.copy(l.position);const T=new le().makeBasis(l.right,l.up,l.tangent.clone().negate());A.quaternion.setFromRotationMatrix(T);const S=l.halfWidth+1.1,y=new de(.14,.17,7.8,8),P=new It(S*2+.6,.28,.28),k=new It(6.6,1.88,.14);r.push(y,P,k);const U=new ft(y,this.assets.signPostMaterial);U.position.set(-S,3.4,0);const q=new ft(y,this.assets.signPostMaterial);q.position.set(S,3.4,0);const B=new ft(P,this.assets.signPostMaterial);B.position.set(0,6.55,0);const Y=this.textures.getForkGantryTexture(t.name,n.route.code,n.destinationName,i.route.code,i.destinationName),N=new kt({map:Y,emissiveMap:Y,emissive:new z("#d8f8e8"),emissiveIntensity:.28,roughness:.42});a.push(N);const R=new ft(k,N);R.position.set(0,6.55,.18),A.add(U,q,B,R),o.add(A)}const u=n.sample(36),d=i.sample(36),p=u.position.clone().lerp(d.position,.5),f=u.tangent.clone().add(d.tangent).normalize(),g=new I().crossVectors(f,new I(0,1,0)).normalize(),v=new I().crossVectors(g,f).normalize(),m=new se;m.position.copy(p),m.quaternion.setFromRotationMatrix(new le().makeBasis(g,v,f.clone().negate()));const h=new de(.55,.95,.44,6),x=new de(.055,.06,2.25,8),M=new It(.98,.98,.08);r.push(h,x,M);const _=new ft(h,this.assets.concreteCurbMaterial);_.position.set(0,.12,0);const E=new ft(x,this.assets.signPostMaterial);E.position.set(0,1.1,-.05);const w=new ft(M,this.assets.goreChevronMaterial);return w.position.set(0,1.98,.02),m.add(_,E,w),o.add(m),{junctionId:t.id,group:o,geometries:r,materials:a}}getWaterAudioIntensity(t,e){const n=this.tileManager.sampleNearbyWaterIntensity(t.x,t.z);return Math.min(1,Math.max(n,e*.72))}updateEnvironment(t,e,n,i,o,r,a,c,l,u,d,p){const f=o.rainFactor*(1-a*.95);this.assets.setReflectorGlow(Math.max(o.nightFactor,a*.85),o.fogFactor,f);const g=a>.02;if(this.tunnelLightNear.visible=g,this.tunnelLightAhead.visible=g,g){const T=this.network.sample(c,l+5),S=this.network.sample(c,l+26);this.tunnelLightNear.position.copy(T.position).addScaledVector(T.up,5.1),this.tunnelLightAhead.position.copy(S.position).addScaledVector(S.up,5.1),this.tunnelLightNear.intensity=a*28,this.tunnelLightAhead.intensity=a*24}const v=this.assets.terrainUniforms;v.uTime.value=e,v.uRainFactor.value=o.rainFactor,v.uFogFactor.value=o.fogFactor,v.uMistBaseY.value=o.mistBaseY,v.uMistBandStrength.value=o.mistBandStrength,v.uMistColor.value.copy(o.horizonFogColor),v.uFogDensity.value=o.fogDensity;const m=this.assets.distantMountainUniforms;m.uTime.value=e,m.uSunDir.value.copy(o.sunDir),m.uSunColor.value.copy(o.sunColor),m.uSkyColor.value.copy(o.skyColor),m.uGroundBounce.value.copy(o.groundBounceColor),m.uFogColor.value.copy(o.horizonFogColor),m.uFogDensity.value=o.fogDensity,m.uMistBaseY.value=o.mistBaseY,m.uMistBandStrength.value=o.mistBandStrength,m.uRainFactor.value=o.rainFactor,m.uNightFactor.value=o.nightFactor,m.uCloudBandY.value=n.y-Et(68,-22,at(o.rainFactor+o.fogFactor,0,1)),m.uCloudBandIntensity.value=o.cloudBandIntensity,m.uCloudTopColor.value.copy(o.cloudTopColor);const h=this.assets.wetAsphaltUniforms;h.uTime.value=e,h.uRainFactor.value=f,h.uFogFactor.value=o.fogFactor*(1-a*.9),h.uSkyColor.value.copy(o.skyColor),h.uSunDir.value.copy(o.sunDir),h.uSunColor.value.copy(o.sunColor),h.uHeadlightPos.value.copy(u),h.uHeadlightDir.value.copy(d),h.uHeadlightOn.value=p?1:0;const x=this.assets.streamUniforms;x.uTime.value=e,x.uSunDir.value.copy(o.sunDir),x.uSunColor.value.copy(o.sunColor),x.uSkyColor.value.copy(o.skyColor),x.uFogColor.value.copy(o.horizonFogColor),x.uFogDensity.value=o.fogDensity,x.uMistBaseY.value=o.mistBaseY,x.uMistBandStrength.value=o.mistBandStrength,x.uRainFactor.value=o.rainFactor;const M=this.assets.foliageUniforms;M.uTime.value=e,M.uRainFactor.value=o.rainFactor,M.uFogFactor.value=o.fogFactor,M.uSunDir.value.copy(o.sunDir),M.uSunColor.value.copy(o.sunColor),M.uMistBaseY.value=o.mistBaseY,M.uMistBandStrength.value=o.mistBandStrength,M.uMistColor.value.copy(o.horizonFogColor),M.uFogDensity.value=o.fogDensity,this.assets.waterfallSprayMaterial.color.copy(o.cloudTopColor),this.assets.waterfallSprayMaterial.opacity=.34+o.rainFactor*.24+o.fogFactor*.14;const _=r==="cloudsea"?n.y-88:r==="fog"?n.y-34:r==="rain"?n.y-62:n.y-195;this.cloudSeaMesh.position.set(n.x,Ns.lerp(this.cloudSeaMesh.position.y,_,Math.min(1,t*1.4)),n.z);const E=this.cloudSeaUniforms;E.uTime.value=e,E.uWorldOffset.value.set(n.x,n.z),E.uSunDir.value.copy(o.sunDir),E.uTopColor.value.copy(o.cloudTopColor),E.uShadowColor.value.copy(o.cloudShadowColor),E.uFogColor.value.copy(o.horizonFogColor),E.uOpacity.value=r==="cloudsea"?.92:r==="fog"?.85:r==="rain"?.76:.35;const w=(r==="rain"?.56:r==="fog"?.62:r==="cloudsea"?.44:.14)*(1-a*.92);this.updateMistLayer(this.valleyMistMesh,this.valleyMistUniforms,this.valleyMistSeeds,e,n,i,o,w,1150,n.y-(r==="rain"?22:r==="fog"?8:95));const A=(r==="rain"?.42:r==="fog"?.52:r==="cloudsea"?.12:0)*(1-a*.95);if(this.updateMistLayer(this.forestMistMesh,this.forestMistUniforms,this.forestMistSeeds,e,n,i,o,A,360,n.y+8),this.rainSystem.mesh.visible=f>.02,this.rainSystem.mesh.visible){this.rainSystem.mesh.position.copy(i),this.rainSystem.uniforms.uTime.value=e,this.rainSystem.uniforms.uOpacity.value=f*.54,this.rainSystem.uniforms.uColor.value.copy(o.cloudTopColor).lerp(new z("#dbe9f4"),.4);const T=Math.sin(e*.38)*3.8-5.2;this.rainSystem.uniforms.uWindVec.value.set(T,-38,-3.2)}}updateMistLayer(t,e,n,i,o,r,a,c,l,u){if(!t||(t.visible=c>.015,!t.visible))return;e.uTime.value=i,e.uColor.value.copy(a.cloudTopColor),e.uShadowColor.value.copy(a.cloudShadowColor),e.uSunDir.value.copy(a.sunDir),e.uOpacity.value=c,e.uFogColor.value.copy(a.horizonFogColor),e.uFogDensity.value=a.fogDensity;const d=l*.5;for(let p=0;p<n.length;p++){const f=n[p],g=((f.x+i*f.speedX)%l+l*1.5)%l-d,v=((f.z+i*f.speedZ)%l+l*1.5)%l-d,m=Math.sin(i*f.liftSpeed+f.phase)*14,h=o.x+g,x=o.z+v,M=u+f.y+m;this.tmpPos.set(h,M,x);const _=Math.atan2(r.x-h,r.z-x);this.tmpQuat.setFromAxisAngle(this.yAxis,_),this.tmpScale.set(f.scaleX,f.scaleY,1),this.tmpMat.compose(this.tmpPos,this.tmpQuat,this.tmpScale),t.setMatrixAt(p,this.tmpMat)}t.instanceMatrix.needsUpdate=!0}createCloudSeaBlanket(){const t=new Te(12800,12800,96,96);t.rotateX(-Math.PI*.5);const{material:e,uniforms:n}=Ov(),i=new ft(t,e);return i.position.y=320,i.renderOrder=2,{mesh:i,material:e,uniforms:n}}rebuildMistSystems(t){this.valleyMistMesh&&(this.root.remove(this.valleyMistMesh),this.valleyMistMesh.geometry.dispose(),this.valleyMistMesh=null),this.forestMistMesh&&(this.root.remove(this.forestMistMesh),this.forestMistMesh.geometry.dispose(),this.forestMistMesh=null);const e=Math.max(48,Math.round(t*1.35)),n=Math.max(28,Math.round(t*.72)),i=new Te(1,1);this.valleyMistMesh=new gn(i,this.valleyMistMat,e),this.valleyMistMesh.frustumCulled=!1,this.valleyMistMesh.renderOrder=4,this.valleyMistSeeds=[];for(let r=0;r<e;r++)this.valleyMistSeeds.push({x:(Math.random()-.5)*1150,y:(Math.random()-.45)*130,z:(Math.random()-.5)*1150,scaleX:190+Math.random()*260,scaleY:72+Math.random()*96,speedX:3.5+Math.random()*6.5,speedZ:1.5+Math.random()*4.5,liftSpeed:.14+Math.random()*.16,phase:Math.random()*Math.PI*2,rotY:Math.random()*Math.PI*2});this.root.add(this.valleyMistMesh);const o=new Te(1,1);this.forestMistMesh=new gn(o,this.forestMistMat,n),this.forestMistMesh.frustumCulled=!1,this.forestMistMesh.renderOrder=5,this.forestMistSeeds=[];for(let r=0;r<n;r++)this.forestMistSeeds.push({x:(Math.random()-.5)*360,y:(Math.random()-.35)*44,z:(Math.random()-.5)*360,scaleX:62+Math.random()*78,scaleY:26+Math.random()*34,speedX:4.5+Math.random()*7.5,speedZ:2+Math.random()*5,liftSpeed:.22+Math.random()*.2,phase:Math.random()*Math.PI*2,rotY:Math.random()*Math.PI*2});this.root.add(this.forestMistMesh)}clearAllRoadChunks(){for(const t of this.roadChunks.values())this.root.remove(t.group),t.dispose();this.roadChunks.clear()}disposeJunctionVisual(t){this.root.remove(t.group);for(const e of t.geometries)e.dispose();for(const e of t.materials)e.dispose()}clearAllJunctionVisuals(){for(const t of this.junctionVisuals.values())this.disposeJunctionVisual(t);this.junctionVisuals.clear()}dispose(){this.clearAllRoadChunks(),this.clearAllJunctionVisuals(),this.tileManager.dispose(),this.distantLOD.dispose(),this.assets.dispose(),this.cloudSeaMesh.geometry.dispose(),this.cloudSeaMaterial.dispose(),this.valleyMistMesh&&this.valleyMistMesh.geometry.dispose(),this.valleyMistMat.dispose(),this.forestMistMesh&&this.forestMistMesh.geometry.dispose(),this.forestMistMat.dispose(),this.rainSystem.dispose()}}const ae=(s,t=18)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`,$t={brandCrest:(s=20)=>ae('<path d="M2.5 18.5L9.2 7.5L13.5 13.8L16.8 9.2L21.5 18.5"/><path d="M2 18.5H22" stroke-opacity="0.45"/>',s),scene:()=>ae('<path d="M3 18l5.5-8 4.2 5.2 2.8-3.7L21 18H3z"/><circle cx="17.5" cy="6.5" r="2.2"/>'),vehicle:()=>ae('<path d="M3.5 14.5l1.6-4.8A2 2 0 0 1 7 8.3h10a2 2 0 0 1 1.9 1.4l1.6 4.8"/><path d="M2.5 14.5h19v3.2a1 1 0 0 1-1 1h-1.2a1.5 1.5 0 0 1-3 0H7.7a1.5 1.5 0 0 1-3 0H3.5a1 1 0 0 1-1-1v-3.2z"/>'),moto:()=>ae('<circle cx="5.5" cy="16.5" r="3"/><circle cx="18.5" cy="16.5" r="3"/><path d="M8.5 16.5h4.2l3.3-6.5h-4l-2.5 3.2H6.8"/><path d="M14.5 7.5h3.2l1.8 3.5"/>'),coach:()=>ae('<rect x="3" y="6" width="18" height="11" rx="2"/><path d="M3 12.5h18"/><circle cx="7" cy="18.2" r="1.4"/><circle cx="17" cy="18.2" r="1.4"/>'),camera:()=>ae('<path d="M3 9a2 2 0 0 1 2-2h2.2l1.5-2h6.6l1.5 2H19a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z"/><circle cx="12" cy="13" r="3.2"/>'),audio:()=>ae('<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 6a8.5 8.5 0 0 1 0 12"/>'),audioMuted:()=>ae('<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M16 9l5 6"/><path d="M21 9l-5 6"/>'),settings:()=>ae('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'),eyeOff:()=>ae('<path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-10-8-10-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="M1 1l22 22"/>'),eye:()=>ae('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>'),help:()=>ae('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.8.8c0 1.6-2.3 2.1-2.3 3.4"/><circle cx="12" cy="17.2" r="0.6" fill="currentColor"/>'),headlight:(s=16)=>ae('<path d="M9 6a6 6 0 0 0 0 12h2V6H9z"/><path d="M14.5 7.5l5-1"/><path d="M14.5 12h5.5"/><path d="M14.5 16.5l5 1"/>',s),shuffle:(s=16)=>ae('<path d="M16 3h5v5"/><path d="M4 20L21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/>',s),reset:(s=16)=>ae('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',s),close:(s=18)=>ae('<path d="M18 6L6 18"/><path d="M6 6l12 12"/>',s),sunrise:(s=16)=>ae('<path d="M12 3v3"/><path d="M4.9 10.9l2.1 2.1"/><path d="M19.1 10.9l-2.1 2.1"/><path d="M2 18h20"/><path d="M7 18a5 5 0 0 1 10 0"/>',s),sun:(s=16)=>ae('<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M4.9 4.9l1.4 1.4"/><path d="M17.7 17.7l1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M4.9 19.1l1.4-1.4"/><path d="M17.7 6.3l1.4-1.4"/>',s),sunset:(s=16)=>ae('<path d="M12 10V4"/><path d="M2 18h20"/><path d="M6 18a6 6 0 0 1 12 0"/><path d="M4 21h16" stroke-opacity="0.5"/>',s),twilight:(s=16)=>ae('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',s),stars:(s=16)=>ae('<path d="M12 3l1.4 3.6L17 8l-3.6 1.4L12 13l-1.4-3.6L7 8l3.6-1.4L12 3z"/><path d="M18.5 14l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z"/><circle cx="6" cy="17" r="1" fill="currentColor"/>',s),cloudSea:(s=16)=>ae('<path d="M6.5 16h11a4 4 0 0 0 .5-7.95A5.5 5.5 0 0 0 7.2 6.8 3.8 3.8 0 0 0 6.5 16z"/><path d="M3 19.5h18" stroke-opacity="0.6"/>',s),fog:(s=16)=>ae('<path d="M3 9h18"/><path d="M5 13.5h14"/><path d="M3 18h16"/>',s),rain:(s=16)=>ae('<path d="M6 14h12a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 8.5 6 3.5 3.5 0 0 0 6 14z"/><path d="M8 17l-1 3"/><path d="M12 17l-1 3"/><path d="M16 17l-1 3"/>',s),music:(s=16)=>ae('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',s),minus:(s=14)=>ae('<path d="M5 12h14"/>',s),plus:(s=14)=>ae('<path d="M12 5v14"/><path d="M5 12h14"/>',s),chevronLeft:(s=20)=>ae('<path d="M15 18l-6-6 6-6"/>',s),chevronRight:(s=20)=>ae('<path d="M9 18l6-6-6-6"/>',s),map:(s=18)=>ae('<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5V6.5z"/><path d="M9 4v13.5"/><path d="M15 6.5V20"/>',s),forkLeft:(s=16)=>ae('<path d="M16 19v-6.5a4 4 0 0 0-1.2-2.8L9 4"/><path d="M9 9.5V4h5.5"/>',s),forkRight:(s=16)=>ae('<path d="M8 19v-6.5a4 4 0 0 1 1.2-2.8L15 4"/><path d="M15 9.5V4H9.5"/>',s),locate:(s=16)=>ae('<circle cx="12" cy="12" r="3"/><path d="M12 2v3"/><path d="M12 19v3"/><path d="M2 12h3"/><path d="M19 12h3"/>',s),teleport:(s=15)=>ae('<path d="M12 21s-6-5.3-6-10.5a6 6 0 1 1 12 0C18 15.7 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.2"/>',s),navRoute:(s=15)=>ae('<path d="M3 11l19-8-8 19-2.8-8.2L3 11z"/>',s),menu:(s=18)=>ae('<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>',s),download:(s=17)=>ae('<path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M4 19h16"/>',s),bolt:(s=17)=>ae('<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',s),drift:(s=17)=>ae('<path d="M4 18c2-5 6-8 12-9"/><path d="M9 19c1.5-3.5 4.5-6 9-6.8"/><path d="M15 5l4 3-3.5 3.5"/>',s)},zc={chase:"追尾視角",cockpit:"第一人稱座艙",hood:"車頭視角",orbit:"自由環繞"};class P1{root;actions;settings;activeDrawer=null;toastTimer=null;entryCueDismissed=!1;pwaInstallReady=!1;pwaInstalled=!1;elAltVal;elGradeVal;elZoneDot;elZoneName;elOdoVal;elOdoUnit;elSpeedVal;elSpeedUnit;elAvgVal;elCurvePath;elAutosteerBtn;elCruiseDown;elCruiseUp;elHeadlightChip;elCameraChip;elBrandSeed;elMuteBtn;elInstallDockBtn;elEntryCue;elToast;elDrawerAnchor;elTouchLayer;elSpeedlines;elNitroFill;elCan1;elCan2;elDriftBadge;elMlSpeed;elMlUnit;elMlNitroFill;elMlCan1;elMlCan2;elMlDriftBadge;elMobileMenuBtn;elTouchNitroBtn;elTouchNitroBadge;elTimeSliderVal=null;elTimeSliderInput=null;elFpsVal=null;tLeft=!1;tRight=!1;tGas=!1;tBrake=!1;tDrift=!1;constructor(t,e,n){this.root=t,this.settings={...e},this.actions=n,this.pwaInstalled=window.matchMedia("(display-mode: standalone)").matches||!!window.navigator.standalone,this.mountSkeleton(),this.syncSettingsUI(e),window.setTimeout(()=>this.dismissEntryCue(),7e3)}setPwaInstallState(t,e=!1){this.pwaInstallReady=t,this.pwaInstalled=e||this.pwaInstalled,this.elInstallDockBtn.classList.toggle("pwa-ready",t&&!this.pwaInstalled),this.elInstallDockBtn.classList.toggle("hidden-pwa",this.pwaInstalled),(this.activeDrawer==="menu"||this.activeDrawer==="settings")&&this.renderDrawer()}mountSkeleton(){this.root.innerHTML=`
      <div class="hud-speedlines" id="hud-speedlines" data-boost="none" aria-hidden="true"></div>
      <div class="hud-scrim"></div>

      <div class="hud-entry-cue" id="hud-entry-cue">
        <div class="entry-title-row">
          <span class="entry-route-shield">台14甲</span>
          <span class="entry-name">雲嶺 3275</span>
        </div>
        <div class="entry-hint">自動巡航中 · WASD 轉向 · Shift/空白鍵 甩尾集氣 · Ctrl/X 氮氣加速</div>
      </div>

      <div class="hud-toast" id="hud-toast" role="status"></div>

      <!-- Mobile Landscape Minimal Top Bar: Menu Button + Compact Speed/N2O Pill ONLY! -->
      <div class="mobile-landscape-bar" id="mobile-landscape-bar">
        <button type="button" class="ml-menu-btn" id="btn-mobile-menu" aria-label="展開選單" aria-expanded="false">
          ${$t.menu(18)}
          <span>選單</span>
        </button>

        <div class="ml-telemetry-pill">
          <div class="ml-speed-group">
            <span class="ml-speed-val" id="ml-speed">68</span>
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
        ${$t.eye()}
        <span>顯示介面 (H)</span>
      </button>

      <!-- Touch Controls: Left/Right + Brake/Gas + KartRider Drift & N2O! -->
      <div class="touch-controls-layer ${this.settings.touchControlsVisible?"":"hidden"}" id="touch-layer">
        <div class="touch-cluster touch-steer-cluster">
          <button type="button" class="touch-btn touch-steer-btn" id="touch-left" aria-label="左轉">${$t.chevronLeft(26)}</button>
          <button type="button" class="touch-btn touch-steer-btn" id="touch-right" aria-label="右轉">${$t.chevronRight(26)}</button>
        </div>
        <div class="touch-right-pad">
          <div class="touch-cluster touch-arcade-row">
            <button type="button" class="touch-btn touch-drift-btn" id="touch-drift" aria-label="甩尾漂移">
              ${$t.drift(18)}<span>漂移</span>
            </button>
            <button type="button" class="touch-btn touch-nitro-btn ready" id="touch-nitro" aria-label="氮氣加速">
              ${$t.bolt(18)}<span>N2O</span>
              <em class="touch-nitro-badge" id="touch-nitro-badge">1</em>
            </button>
          </div>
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
                ${$t.minus()}
              </button>
              <button type="button" class="autosteer-pill active" id="btn-autosteer" aria-pressed="true" title="切換自動駕駛 (E)">
                AUTOSTEER
              </button>
              <button type="button" class="cruise-nudge-btn" id="btn-cruise-up" aria-label="提高巡航時速" title="提高巡航速 (+)">
                ${$t.plus()}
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
                ${$t.headlight(14)}
                <span>自動頭燈</span>
              </button>
              <button type="button" class="status-micro-btn" id="chip-camera" title="切換鏡頭 (C)">
                ${$t.camera()}
                <span>追尾視角</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Bottom Minimal Navigation Dock (Desktop & Portrait) -->
        <nav class="dock-row" aria-label="模擬器控制列">
          <div class="dock-brand">
            ${$t.brandCrest(18)}
            <span class="dock-brand-name">雲嶺 3275</span>
            <span class="dock-brand-seed" id="hud-brand-seed">WULING-3275</span>
          </div>

          <div class="dock-tabs">
            <button type="button" class="dock-tab-btn" data-tab="scene" aria-expanded="false">
              ${$t.scene()}<span>場景</span>
            </button>
            <button type="button" class="dock-tab-btn" data-tab="vehicle" aria-expanded="false">
              ${$t.vehicle()}<span>載具</span>
            </button>
            <button type="button" class="dock-tab-btn" data-tab="camera" aria-expanded="false">
              ${$t.camera()}<span>鏡頭</span>
            </button>
            <button type="button" class="dock-tab-btn" data-tab="audio" aria-expanded="false">
              ${$t.music(18)}<span>聲景</span>
            </button>
            <button type="button" class="dock-tab-btn" data-tab="settings" aria-expanded="false">
              ${$t.settings()}<span>設定</span>
            </button>
          </div>

          <div class="dock-actions">
            <button type="button" class="icon-action-btn ${this.pwaInstalled?"hidden-pwa":""}" id="btn-install-pwa" aria-label="下載安裝 App" title="安裝桌面／手機 App (PWA)">
              ${$t.download()}
            </button>
            <button type="button" class="icon-action-btn" id="btn-open-map" aria-label="開啟互動地形地圖" title="地形公路地圖 (M)">
              ${$t.map()}
            </button>
            <button type="button" class="icon-action-btn" id="btn-mute" aria-label="靜音或開啟音效" title="靜音 / 開啟 (N)">
              ${$t.audio()}
            </button>
            <button type="button" class="icon-action-btn" id="btn-hide-hud" aria-label="純淨攝影模式" title="隱藏介面 (H)">
              ${$t.eyeOff()}
            </button>
            <button type="button" class="icon-action-btn" id="btn-help" aria-label="操作快捷鍵" title="操作指南 (?)">
              ${$t.help()}
            </button>
          </div>
        </nav>
      </div>
    `,this.elAltVal=this.root.querySelector("#hud-alt"),this.elGradeVal=this.root.querySelector("#hud-grade"),this.elZoneDot=this.root.querySelector("#hud-zone-dot"),this.elZoneName=this.root.querySelector("#hud-zone-name"),this.elOdoVal=this.root.querySelector("#hud-odo"),this.elOdoUnit=this.root.querySelector("#hud-odo-unit"),this.elSpeedVal=this.root.querySelector("#hud-speed"),this.elSpeedUnit=this.root.querySelector("#hud-speed-unit"),this.elAvgVal=this.root.querySelector("#hud-avg"),this.elCurvePath=this.root.querySelector("#hud-curve-path"),this.elAutosteerBtn=this.root.querySelector("#btn-autosteer"),this.elCruiseDown=this.root.querySelector("#btn-cruise-down"),this.elCruiseUp=this.root.querySelector("#btn-cruise-up"),this.elHeadlightChip=this.root.querySelector("#chip-headlight"),this.elCameraChip=this.root.querySelector("#chip-camera"),this.elBrandSeed=this.root.querySelector("#hud-brand-seed"),this.elMuteBtn=this.root.querySelector("#btn-mute"),this.elInstallDockBtn=this.root.querySelector("#btn-install-pwa"),this.elEntryCue=this.root.querySelector("#hud-entry-cue"),this.elToast=this.root.querySelector("#hud-toast"),this.elDrawerAnchor=this.root.querySelector("#hud-drawer-anchor"),this.elTouchLayer=this.root.querySelector("#touch-layer"),this.elSpeedlines=this.root.querySelector("#hud-speedlines"),this.elNitroFill=this.root.querySelector("#hud-nitro-fill"),this.elCan1=this.root.querySelector("#hud-can-1"),this.elCan2=this.root.querySelector("#hud-can-2"),this.elDriftBadge=this.root.querySelector("#hud-drift-badge"),this.elMlSpeed=this.root.querySelector("#ml-speed"),this.elMlUnit=this.root.querySelector("#ml-speed-unit"),this.elMlNitroFill=this.root.querySelector("#ml-nitro-fill"),this.elMlCan1=this.root.querySelector("#ml-can-1"),this.elMlCan2=this.root.querySelector("#ml-can-2"),this.elMlDriftBadge=this.root.querySelector("#ml-drift-badge"),this.elMobileMenuBtn=this.root.querySelector("#btn-mobile-menu"),this.elTouchNitroBtn=this.root.querySelector("#touch-nitro"),this.elTouchNitroBadge=this.root.querySelector("#touch-nitro-badge"),this.bindStaticHandlers(),this.bindTouchHandlers()}bindStaticHandlers(){this.elMobileMenuBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.activeDrawer?this.closeDrawer():this.toggleDrawer("menu")}),this.elAutosteerBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleAutosteer()}),this.elCruiseDown.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onAdjustCruise(-5)}),this.elCruiseUp.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onAdjustCruise(5)}),this.elHeadlightChip.addEventListener("click",()=>{this.actions.onUserInteraction();const t=["auto","on","off"],e=t[(t.indexOf(this.settings.headlightMode)+1)%t.length];this.actions.onSelectHeadlightMode(e)}),this.elCameraChip.addEventListener("click",()=>{this.actions.onUserInteraction();const t=["chase","cockpit","hood","orbit"],e=t[(t.indexOf(this.settings.cameraMode)+1)%t.length];this.actions.onSelectCamera(e)}),this.root.querySelectorAll(".dock-tab-btn").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction();const e=t.dataset.tab;this.toggleDrawer(e)})}),this.elInstallDockBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onInstallApp()}),this.root.querySelector("#btn-open-map").addEventListener("click",()=>{this.actions.onUserInteraction(),this.closeDrawer(),this.actions.onToggleMap()}),this.elMuteBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMute()}),this.root.querySelector("#btn-hide-hud").addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleHudHidden()}),this.root.querySelector("#btn-restore-hud").addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleHudHidden()}),this.root.querySelector("#btn-help").addEventListener("click",()=>{this.actions.onUserInteraction(),this.toggleDrawer("help")}),document.getElementById("scene-canvas")?.addEventListener("pointerdown",()=>{this.activeDrawer&&this.closeDrawer()})}bindTouchHandlers(){const t=()=>{const i=(this.tRight?1:0)-(this.tLeft?1:0);this.actions.onTouchInput(i,this.tGas?1:0,this.tBrake?1:0,this.tDrift)},e=(i,o)=>{const r=this.root.querySelector(i);if(!r)return;const a=c=>{c&&this.actions.onUserInteraction(),r.classList.toggle("pressed",c),o(c),t()};r.addEventListener("pointerdown",c=>{c.preventDefault();try{r.setPointerCapture(c.pointerId)}catch{}a(!0)}),r.addEventListener("pointerup",()=>a(!1)),r.addEventListener("pointercancel",()=>a(!1))};e("#touch-left",i=>this.tLeft=i),e("#touch-right",i=>this.tRight=i),e("#touch-gas",i=>this.tGas=i),e("#touch-brake",i=>this.tBrake=i),e("#touch-drift",i=>this.tDrift=i),this.elTouchNitroBtn.addEventListener("pointerdown",i=>{i.preventDefault(),this.actions.onUserInteraction(),this.elTouchNitroBtn.classList.add("pressed"),this.actions.onTriggerNitro()});const n=()=>this.elTouchNitroBtn.classList.remove("pressed");this.elTouchNitroBtn.addEventListener("pointerup",n),this.elTouchNitroBtn.addEventListener("pointercancel",n)}dismissEntryCue(){this.entryCueDismissed||(this.entryCueDismissed=!0,this.elEntryCue.classList.add("faded"))}showToast(t){this.elToast.textContent=t,this.elToast.classList.add("visible"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.elToast.classList.remove("visible"),this.toastTimer=null},2200)}toggleDrawer(t){this.activeDrawer===t?this.closeDrawer():(this.activeDrawer=t,this.renderDrawer())}closeDrawer(){this.activeDrawer&&(this.activeDrawer=null,this.elDrawerAnchor.classList.remove("open"),this.updateDockTabHighlights())}updateDockTabHighlights(){this.root.querySelectorAll(".dock-tab-btn").forEach(n=>{const i=n.dataset.tab===this.activeDrawer;n.setAttribute("aria-expanded",i?"true":"false")}),this.root.querySelector("#btn-help")?.classList.toggle("active",this.activeDrawer==="help");const e=this.activeDrawer!==null;this.elMobileMenuBtn.setAttribute("aria-expanded",e?"true":"false"),this.elMobileMenuBtn.classList.toggle("active",e)}syncSettingsUI(t){this.settings={...t},this.root.classList.toggle("hud-hidden",t.hudHidden),this.elTouchLayer.classList.toggle("hidden",!t.touchControlsVisible||t.hudHidden),this.elBrandSeed.textContent=t.seed,this.elAutosteerBtn.classList.toggle("active",t.autosteer),this.elAutosteerBtn.setAttribute("aria-pressed",t.autosteer?"true":"false"),this.elAutosteerBtn.textContent=t.autosteer?`AUTOSTEER · ${Math.round(t.cruiseTargetKmh)}`:"MANUAL DRIVE",this.elCruiseDown.classList.toggle("hidden-nudge",!t.autosteer),this.elCruiseUp.classList.toggle("hidden-nudge",!t.autosteer),this.elMuteBtn.innerHTML=t.audioMuted?$t.audioMuted():$t.audio(),this.elMuteBtn.classList.toggle("active",t.audioMuted);const e=this.elCameraChip.querySelector("span");e&&(e.textContent=zc[t.cameraMode]);const n=t.speedUnit==="mph"?"MPH":"KM/H";this.elSpeedUnit.textContent=n,this.elMlUnit.textContent=n,this.elOdoUnit.textContent=t.speedUnit==="mph"?"MI":"KM",this.activeDrawer&&this.renderDrawer()}updateTelemetry(t,e){const i=this.settings.speedUnit==="mph"?.621371:1,o=t.speedKmh*i;this.elAltVal.textContent=Math.round(t.altitudeMeters).toLocaleString("en-US");const r=t.gradePercent>=0?"+":"";this.elGradeVal.textContent=`${r}${t.gradePercent.toFixed(1)}%`,this.elZoneDot.dataset.zone!==t.zoneId&&(this.elZoneDot.dataset.zone=t.zoneId,this.elZoneName.textContent=t.zoneName),this.elOdoVal.textContent=(t.odometerKm*i).toFixed(1),this.elSpeedVal.textContent=o.toFixed(1),this.elMlSpeed.textContent=String(Math.round(o)),this.elAvgVal.textContent=(t.avg5kmKmh*i).toFixed(1);const a=`${Math.round(Math.min(1,Math.max(0,t.nitroCharge))*100)}%`;this.elNitroFill.style.width=a,this.elMlNitroFill.style.width=a;const c=t.nitroCount>=1,l=t.nitroCount>=2;this.elCan1.classList.toggle("filled",c),this.elCan2.classList.toggle("filled",l),this.elMlCan1.classList.toggle("filled",c),this.elMlCan2.classList.toggle("filled",l),this.elTouchNitroBtn.classList.toggle("ready",c),this.elTouchNitroBtn.classList.toggle("firing",t.nitroActive||t.cwwBoostActive),this.elTouchNitroBadge.textContent=String(t.nitroCount);let u="idle",d="";t.cwwBoostActive?(u="cww",d="CWW 超噴"):t.nitroActive?(u="nitro",d="N2O 氮氣"):t.miniBoostActive?(u="mini",d="小噴 BOOST"):t.isDrifting&&(u=t.driftTier>=2?"drift2":"drift1",d=t.driftTier>=2?"MAX 集氣甩尾":"DRIFT 漂移"),this.elDriftBadge.dataset.state!==u&&(this.elDriftBadge.dataset.state=u,this.elDriftBadge.textContent=d,this.elMlDriftBadge.dataset.state=u,this.elMlDriftBadge.textContent=d);const p=t.cwwBoostActive?"cww":t.nitroActive?"nitro":t.miniBoostActive||t.speedKmh>158?"mini":"none";this.elSpeedlines.dataset.boost!==p&&(this.elSpeedlines.dataset.boost=p),this.elHeadlightChip.classList.toggle("lit",t.headlightsActive);const f=this.elHeadlightChip.querySelector("span");if(f){const g=this.settings.headlightMode==="auto"?t.headlightsActive?"頭燈已啟":"自動頭燈":this.settings.headlightMode==="on"?"頭燈常亮":"頭燈關閉";f.textContent=g}if(t.upcomingCurvePoints.length>1){let g="";for(let v=0;v<t.upcomingCurvePoints.length;v++){const m=t.upcomingCurvePoints[v],h=(m.x*42).toFixed(1),x=(-m.y*52).toFixed(1);g+=v===0?`M ${h} ${x}`:` L ${h} ${x}`}this.elCurvePath.setAttribute("d",g)}this.activeDrawer==="scene"&&this.settings.autoTimeCycle&&this.elTimeSliderVal&&this.elTimeSliderInput&&(this.elTimeSliderVal.textContent=Xr(e),this.elTimeSliderInput.value=e.toFixed(2)),this.activeDrawer==="settings"&&this.elFpsVal&&(this.elFpsVal.textContent=`${Math.round(t.fps)} FPS`)}renderDrawer(){this.elTimeSliderVal=null,this.elTimeSliderInput=null,this.elFpsVal=null,this.updateDockTabHighlights();let t="",e="";if(this.activeDrawer==="menu"){t="雲嶺 3275 · 駕駛選單";const i=this.settings.headlightMode==="auto"?"車燈：自動":this.settings.headlightMode==="on"?"車燈：常亮":"車燈：關閉";e=`
        <div class="control-group">
          <div class="control-row-head"><span>快速駕駛操作</span></div>
          <div class="choice-grid choice-grid-3">
            <button type="button" class="choice-btn ${this.settings.autosteer?"selected":""}" id="menu-autosteer">
              ${$t.bolt(16)}
              <span>${this.settings.autosteer?"自動巡航 ON":"手動甩尾"}</span>
            </button>
            <button type="button" class="choice-btn" id="menu-open-map">
              ${$t.map(16)}
              <span>地形地圖</span>
            </button>
            <button type="button" class="choice-btn" id="menu-cycle-cam">
              ${$t.camera()}
              <span>${zc[this.settings.cameraMode]}</span>
            </button>
            <button type="button" class="choice-btn" id="menu-cycle-hl">
              ${$t.headlight(16)}
              <span>${i}</span>
            </button>
            <button type="button" class="choice-btn ${this.settings.audioMuted?"selected":""}" id="menu-toggle-mute">
              ${this.settings.audioMuted?$t.audioMuted():$t.audio()}
              <span>${this.settings.audioMuted?"已靜音":"聲景開啟"}</span>
            </button>
            <button type="button" class="choice-btn" id="menu-reset-road">
              ${$t.reset(16)}
              <span>回正車道</span>
            </button>
          </div>
        </div>

        <div class="control-group">
          <div class="control-row-head"><span>完整功能面板</span></div>
          <div class="choice-grid choice-grid-3">
            <button type="button" class="choice-btn" data-menu-nav="scene">${$t.scene()}<span>場景天候</span></button>
            <button type="button" class="choice-btn" data-menu-nav="vehicle">${$t.vehicle()}<span>載具烤漆</span></button>
            <button type="button" class="choice-btn" data-menu-nav="camera">${$t.camera()}<span>鏡頭視野</span></button>
            <button type="button" class="choice-btn" data-menu-nav="audio">${$t.music(16)}<span>聲景音樂</span></button>
            <button type="button" class="choice-btn" data-menu-nav="settings">${$t.settings()}<span>畫質設定</span></button>
            <button type="button" class="choice-btn" data-menu-nav="help">${$t.help()}<span>甩尾教學</span></button>
          </div>
        </div>

        ${this.pwaInstalled?"":`<button type="button" class="action-pill-btn primary" id="menu-install-pwa" style="width:100%">
                 ${$t.download()}<span>${this.pwaInstallReady?"下載安裝「雲嶺 3275」App":"安裝至主畫面（PWA App）"}</span>
               </button>`}
      `}else if(this.activeDrawer==="scene"){t="高山場景與天象";const i=[{id:"dawn",label:"晨曦雲海",icon:$t.sunrise()},{id:"noon",label:"晴朗高山",icon:$t.sun()},{id:"sunset",label:"金紅夕陽",icon:$t.sunset()},{id:"twilight",label:"紫暮藍調",icon:$t.twilight()},{id:"night",label:"暗空星空",icon:$t.stars()}],o=[{id:"clear",label:"晴朗通透",icon:$t.sun()},{id:"cloudsea",label:"雲海山嵐",icon:$t.cloudSea()},{id:"fog",label:"午後濃霧",icon:$t.fog()},{id:"rain",label:"高山細雨",icon:$t.rain()}],r=[{id:"off",label:"關閉"},{id:"light",label:"稀疏"},{id:"medium",label:"適中"},{id:"busy",label:"繁忙"}];e=`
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
            <span class="control-val-mono" id="drawer-time-val">${Xr(this.settings.timeOfDay)}</span>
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
            <input type="text" class="seed-input" id="seed-input" value="${D1(this.settings.seed)}" maxlength="20" aria-label="山路種子碼" />
            <button type="submit" class="action-pill-btn primary">套用路段</button>
            <button type="button" class="action-pill-btn" id="btn-random-seed" title="隨機生成全新台灣山道">
              ${$t.shuffle()}<span>換條山路</span>
            </button>
          </form>
        </div>
      `}else if(this.activeDrawer==="vehicle"){t="載具與塗裝";const i=[{id:"coupe",label:"雲嶺 GT 跑車",sub:"高速甩尾 · 雙噴氮氣",icon:$t.vehicle()},{id:"moto",label:"稜線流線重機",sub:"壓車漂移 · 極速衝刺",icon:$t.moto()},{id:"coach",label:"合歡觀光巴士",sub:"巨獸甩尾 · 高空視野",icon:$t.coach()}],o=[{id:"auto",label:"自動感應"},{id:"on",label:"頭燈常亮"},{id:"off",label:"關閉頭燈"}];e=`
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
            ${$s.map(r=>`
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
            ${$t.reset()}<span>回正至右側車道（R）</span>
          </button>
        </div>
      `}else if(this.activeDrawer==="camera")t="鏡頭與視野",e=`
        <div class="control-group">
          <div class="control-row-head"><span>鏡頭模式（快捷鍵 C）</span></div>
          <div class="choice-grid choice-grid-2">
            ${[{id:"chase",label:"追尾視角",sub:"甩尾跟隨 · 推薦"},{id:"cockpit",label:"第一人稱座艙",sub:"車內動態儀表"},{id:"hood",label:"車頭視角",sub:"貼近公路標線"},{id:"orbit",label:"自由環繞",sub:"拖曳 360°＋滾輪縮放"}].map(o=>`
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
            <span class="toggle-desc">程式化即時合成引擎、甩尾胎嘯、氮氣噴射、風切與山雨聲</span>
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
            <span>車輛引擎、甩尾與環境音</span>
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
                <span>${Qi[r].label}</span>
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
            <span class="toggle-desc">手機橫屏會自動常駐左右、煞車油門與漂移氮氣鍵</span>
          </div>
          <button type="button" role="switch" class="switch-btn" id="switch-touch" aria-checked="${this.settings.touchControlsVisible?"true":"false"}" aria-label="顯示螢幕觸控按鍵"></button>
        </div>

        ${this.pwaInstalled?'<div style="font-size:12px;color:var(--fir-sage);text-align:center">已安裝為獨立 PWA 應用程式</div>':`<button type="button" class="action-pill-btn primary" id="settings-install-pwa" style="width:100%">
                 ${$t.download()}<span>${this.pwaInstallReady?"下載安裝「雲嶺 3275」應用程式 (PWA)":"安裝至手機／桌面（PWA）"}</span>
               </button>`}
      `}else this.activeDrawer==="help"&&(t="甩尾漂移與快捷鍵指南",e=`
        <div class="shortcut-list">
          ${[["油門 / 煞車倒車","W S / ↑ ↓"],["左右轉向 / 反向拉車頭","A D / ← →"],["甩尾漂移（集氣＋落地小噴）","Shift / Space"],["氮氣 N2O 噴射（小噴時按＝CWW超噴）","Ctrl / X / F"],["開啟互動地形地圖","M"],["自動巡航開關","E"],["增減巡航目標速","+ - / Q Z"],["切換四種鏡頭","C"],["切換車燈模式","L"],["隱藏介面攝影模式","H"],["回正至右側車道","R"],["快速切換五段天色 / 靜音","1–5 / N"]].map(([o,r])=>`<div class="shortcut-item"><span>${o}</span><kbd class="keycap">${r}</kbd></div>`).join("")}
        </div>
        <div style="font-size:12px;color:var(--mist-dim);line-height:1.55">
          <strong>跑跑／極速領域技巧：</strong>入彎時按住 <kbd class="keycap">Shift</kbd>＋方向鍵進入高速漂移，過程可反打方向「拉車頭」控線並快速累積 N2O 集氣；鬆開漂移立即觸發<strong>落地小噴</strong>，趁小噴瞬間按下 <kbd class="keycap">Ctrl</kbd>/<kbd class="keycap">X</kbd> 觸發 <strong>CWW 雙噴疊加超噴</strong>！
        </div>
      `);const n=this.activeDrawer!=="menu";this.elDrawerAnchor.innerHTML=`
      <div class="drawer-surface">
        <div class="drawer-header">
          <div class="drawer-title-wrap">
            ${n?`<button type="button" class="drawer-back-btn" id="drawer-back-menu" aria-label="返回選單">${$t.chevronLeft(16)}<span>選單</span></button>`:""}
            <h2 class="drawer-title">${t}</h2>
          </div>
          <button type="button" class="drawer-close-btn" id="drawer-close" aria-label="關閉面板">
            ${$t.close()}
          </button>
        </div>
        <div class="drawer-body">${e}</div>
      </div>
    `,this.elDrawerAnchor.classList.add("open"),this.bindDrawerEvents()}bindDrawerEvents(){if(this.elDrawerAnchor.querySelector("#drawer-close")?.addEventListener("click",()=>this.closeDrawer()),this.elDrawerAnchor.querySelector("#drawer-back-menu")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.activeDrawer="menu",this.renderDrawer()}),this.activeDrawer==="menu")this.elDrawerAnchor.querySelector("#menu-autosteer")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleAutosteer()}),this.elDrawerAnchor.querySelector("#menu-open-map")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.closeDrawer(),this.actions.onToggleMap()}),this.elDrawerAnchor.querySelector("#menu-cycle-cam")?.addEventListener("click",()=>{this.actions.onUserInteraction();const t=["chase","cockpit","hood","orbit"],e=t[(t.indexOf(this.settings.cameraMode)+1)%t.length];this.actions.onSelectCamera(e)}),this.elDrawerAnchor.querySelector("#menu-cycle-hl")?.addEventListener("click",()=>{this.actions.onUserInteraction();const t=["auto","on","off"],e=t[(t.indexOf(this.settings.headlightMode)+1)%t.length];this.actions.onSelectHeadlightMode(e)}),this.elDrawerAnchor.querySelector("#menu-toggle-mute")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMute()}),this.elDrawerAnchor.querySelector("#menu-reset-road")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onResetRoad(),this.closeDrawer()}),this.elDrawerAnchor.querySelector("#menu-install-pwa")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onInstallApp()}),this.elDrawerAnchor.querySelectorAll("[data-menu-nav]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.activeDrawer=t.dataset.menuNav,this.renderDrawer()})});else if(this.activeDrawer==="scene")this.elDrawerAnchor.querySelectorAll("[data-lighting]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectLightingPreset(t.dataset.lighting)})}),this.elTimeSliderVal=this.elDrawerAnchor.querySelector("#drawer-time-val"),this.elTimeSliderInput=this.elDrawerAnchor.querySelector("#drawer-time-slider"),this.elTimeSliderInput?.addEventListener("input",()=>{const t=Number(this.elTimeSliderInput.value);this.elTimeSliderVal&&(this.elTimeSliderVal.textContent=Xr(t)),this.actions.onSetTimeOfDay(t)}),this.elDrawerAnchor.querySelector("#switch-autotime")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleAutoTimeCycle()}),this.elDrawerAnchor.querySelectorAll("[data-weather]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectWeatherPreset(t.dataset.weather)})}),this.elDrawerAnchor.querySelectorAll("[data-traffic]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectTrafficDensity(t.dataset.traffic)})}),this.elDrawerAnchor.querySelector("#seed-form")?.addEventListener("submit",t=>{t.preventDefault();const n=this.elDrawerAnchor.querySelector("#seed-input")?.value.trim().toUpperCase();n&&this.actions.onApplySeed(n)}),this.elDrawerAnchor.querySelector("#btn-random-seed")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onRandomizeSeed()});else if(this.activeDrawer==="vehicle")this.elDrawerAnchor.querySelectorAll("[data-vehicle]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectVehicle(t.dataset.vehicle)})}),this.elDrawerAnchor.querySelectorAll("[data-paint]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectPaint(t.dataset.paint)})}),this.elDrawerAnchor.querySelectorAll("[data-hl]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectHeadlightMode(t.dataset.hl)})}),this.elDrawerAnchor.querySelector("#btn-reset-road")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onResetRoad()});else if(this.activeDrawer==="camera"){this.elDrawerAnchor.querySelectorAll("[data-cam]").forEach(n=>{n.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectCamera(n.dataset.cam)})});const t=this.elDrawerAnchor.querySelector("#drawer-fov-slider"),e=this.elDrawerAnchor.querySelector("#drawer-fov-val");t?.addEventListener("input",()=>{const n=Number(t.value);e&&(e.textContent=`${n}°`),this.actions.onSetFov(n)})}else if(this.activeDrawer==="audio"){this.elDrawerAnchor.querySelector("#switch-sound-on")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMute()}),this.elDrawerAnchor.querySelector("#switch-music-on")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMusic()});const t=this.elDrawerAnchor.querySelector("#vol-master"),e=this.elDrawerAnchor.querySelector("#vol-ambient"),n=this.elDrawerAnchor.querySelector("#vol-music"),i=this.elDrawerAnchor.querySelector("#vol-master-val"),o=this.elDrawerAnchor.querySelector("#vol-ambient-val"),r=this.elDrawerAnchor.querySelector("#vol-music-val"),a=()=>{this.actions.onUserInteraction();const c=Number(t?.value??this.settings.masterVolume),l=Number(e?.value??this.settings.ambientVolume),u=Number(n?.value??this.settings.musicVolume);i&&(i.textContent=`${Math.round(c*100)}%`),o&&(o.textContent=`${Math.round(l*100)}%`),r&&(r.textContent=`${Math.round(u*100)}%`),this.actions.onSetVolumes(c,l,u)};t?.addEventListener("input",a),e?.addEventListener("input",a),n?.addEventListener("input",a)}else this.activeDrawer==="settings"&&(this.elFpsVal=this.elDrawerAnchor.querySelector("#drawer-fps-val"),this.elDrawerAnchor.querySelectorAll("[data-quality]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectQuality(t.dataset.quality)})}),this.elDrawerAnchor.querySelectorAll("[data-unit]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectSpeedUnit(t.dataset.unit)})}),this.elDrawerAnchor.querySelector("#switch-touch")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleTouchControls()}),this.elDrawerAnchor.querySelector("#settings-install-pwa")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onInstallApp()}))}}function Xr(s){const t=(s%24+24)%24,e=Math.floor(t),n=Math.floor((t-e)*60);return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function D1(s){return s.replace(/[&<>"']/g,t=>{switch(t){case"&":return"&amp;";case"<":return"&lt;";case">":return"&gt;";case'"':return"&quot;";default:return"&#39;"}})}function Oc(s){let t="dawn",e=1/0;for(const[n,i]of Object.entries(ka)){const o=Math.min(Math.abs(s-i),24-Math.abs(s-i));o<e&&(e=o,t=n)}return t}const Pn=1024,Hn=96;class I1{host;callbacks;network;isOpen=!1;reliefCache=new Map;maxCacheTiles=84;trail=[];minimapWrap;minimapCanvas;minimapCtx;elMiniRouteBadge;elMiniDestText;modalOverlay;fullCanvas;fullCtx;elFullMeta;elScaleLabel;elScaleBar;elClearNavBtn;elPopup;viewCenterX=0;viewCenterZ=0;zoomPxPerMeter=.085;isPanning=!1;panMoved=!1;panStartX=0;panStartY=0;panOriginWorldX=0;panOriginWorldZ=0;selectedJunctionId=null;hoveredJunctionId=null;vehX=0;vehZ=0;vehHeading=0;activeEdgeId=0;navPlan=null;constructor(t,e,n){this.host=t,this.network=e,this.callbacks=n,this.mountDOM(),this.bindEvents()}resetNetwork(t){this.network=t,this.reliefCache.clear(),this.trail=[],this.selectedJunctionId=null,this.hoveredJunctionId=null,this.navPlan=null,this.hidePopup()}setHudHidden(t){this.minimapWrap.classList.toggle("hidden-for-photo",t),t&&this.isOpen&&this.close()}open(){this.isOpen||(this.isOpen=!0,this.viewCenterX=this.vehX,this.viewCenterZ=this.vehZ,this.selectedJunctionId=null,this.hidePopup(),this.modalOverlay.classList.add("open"),this.resizeFullCanvas(),this.renderFullMap(4))}close(){this.isOpen&&(this.isOpen=!1,this.isPanning=!1,this.selectedJunctionId=null,this.hidePopup(),this.modalOverlay.classList.remove("open"))}toggle(){this.isOpen?this.close():this.open()}mountDOM(){const t=document.createElement("div");t.className="map-system-root",t.innerHTML=`
      <!-- Top-Right Compact Live Topographic Minimap -->
      <div class="minimap-card" id="minimap-card" role="button" tabindex="0" aria-label="開啟完整地形公路地圖 (M)" title="點擊或按 M 開啟完整地形地圖">
        <canvas class="minimap-canvas" id="minimap-canvas" width="336" height="336"></canvas>
        <div class="minimap-compass">N</div>
        <div class="minimap-header-pill">
          <span class="mini-route-badge" id="mini-route-badge">台14甲</span>
          <span class="mini-dest-text" id="mini-dest-text">往 大禹嶺</span>
        </div>
        <div class="minimap-footer-hint">
          ${$t.map(12)}
          <span>地形地圖 · M</span>
        </div>
      </div>

      <!-- Full-Screen Interactive Google-Maps-Terrain Style Modal -->
      <div class="map-modal-overlay" id="map-modal-overlay" role="dialog" aria-modal="true" aria-label="中央山脈互動地形公路地圖">
        <div class="map-modal-surface">
          <div class="map-modal-topbar">
            <div class="map-title-group">
              ${$t.map(18)}
              <div>
                <h2 class="map-modal-title">中央山脈地形與岔路導覽圖</h2>
                <div class="map-modal-meta" id="map-full-meta">拖曳平移 · 滾輪縮放 · 點擊任一岔路口可導航或傳送</div>
              </div>
            </div>
            <div class="map-top-actions">
              <button type="button" class="map-ctrl-btn accent hidden" id="btn-map-clear-nav">取消導航</button>
              <button type="button" class="map-ctrl-btn" id="btn-map-recenter" title="回到車輛位置">
                ${$t.locate(15)}<span>回到車輛</span>
              </button>
              <button type="button" class="map-close-btn" id="btn-map-close" aria-label="關閉地圖 (Esc)">
                ${$t.close(18)}
              </button>
            </div>
          </div>

          <div class="map-canvas-stage" id="map-canvas-stage">
            <canvas class="map-full-canvas" id="map-full-canvas"></canvas>

            <!-- Floating Junction Action Popover -->
            <div class="map-junction-popup hidden" id="map-junction-popup"></div>

            <!-- Zoom Controls -->
            <div class="map-zoom-stack">
              <button type="button" class="map-zoom-btn" id="btn-map-zoom-in" aria-label="放大地圖">${$t.plus(16)}</button>
              <button type="button" class="map-zoom-btn" id="btn-map-zoom-out" aria-label="縮小地圖">${$t.minus(16)}</button>
            </div>

            <!-- Bottom-Left Legend + Scale Bar -->
            <div class="map-bottom-legend">
              <div class="map-legend-items">
                ${Ho.map(e=>`<span class="map-legend-chip"><i style="background:${e.mapColor}"></i>${e.code}</span>`).join("")}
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
    `,this.host.appendChild(t),this.minimapWrap=t.querySelector("#minimap-card"),this.minimapCanvas=t.querySelector("#minimap-canvas"),this.minimapCtx=this.minimapCanvas.getContext("2d"),this.elMiniRouteBadge=t.querySelector("#mini-route-badge"),this.elMiniDestText=t.querySelector("#mini-dest-text"),this.modalOverlay=t.querySelector("#map-modal-overlay"),this.fullCanvas=t.querySelector("#map-full-canvas"),this.fullCtx=this.fullCanvas.getContext("2d"),this.elFullMeta=t.querySelector("#map-full-meta"),this.elScaleLabel=t.querySelector("#map-scale-label"),this.elScaleBar=t.querySelector("#map-scale-bar"),this.elClearNavBtn=t.querySelector("#btn-map-clear-nav"),this.elPopup=t.querySelector("#map-junction-popup")}bindEvents(){this.minimapWrap.addEventListener("click",()=>{this.callbacks.onUserInteraction(),this.open()}),this.minimapWrap.addEventListener("keydown",t=>{(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),this.open())}),this.modalOverlay.querySelector("#btn-map-close").addEventListener("click",()=>this.close()),this.modalOverlay.addEventListener("click",t=>{t.target===this.modalOverlay&&this.close()}),this.modalOverlay.querySelector("#btn-map-recenter").addEventListener("click",()=>{this.viewCenterX=this.vehX,this.viewCenterZ=this.vehZ,this.renderFullMap(4)}),this.elClearNavBtn.addEventListener("click",()=>{this.callbacks.onClearNavTarget(),this.hidePopup()}),this.modalOverlay.querySelector("#btn-map-zoom-in").addEventListener("click",()=>{this.zoomPxPerMeter=at(this.zoomPxPerMeter*1.32,.032,1.15),this.renderFullMap(3)}),this.modalOverlay.querySelector("#btn-map-zoom-out").addEventListener("click",()=>{this.zoomPxPerMeter=at(this.zoomPxPerMeter/1.32,.032,1.15),this.renderFullMap(3)}),this.fullCanvas.addEventListener("pointerdown",t=>{t.button===0&&(this.fullCanvas.setPointerCapture(t.pointerId),this.isPanning=!0,this.panMoved=!1,this.panStartX=t.clientX,this.panStartY=t.clientY,this.panOriginWorldX=this.viewCenterX,this.panOriginWorldZ=this.viewCenterZ)}),this.fullCanvas.addEventListener("pointermove",t=>{const e=this.fullCanvas.getBoundingClientRect(),n=t.clientX-e.left,i=t.clientY-e.top;if(this.isPanning){const o=t.clientX-this.panStartX,r=t.clientY-this.panStartY;Math.hypot(o,r)>4&&(this.panMoved=!0,this.hidePopup()),this.viewCenterX=this.panOriginWorldX-o/this.zoomPxPerMeter,this.viewCenterZ=this.panOriginWorldZ-r/this.zoomPxPerMeter,this.renderFullMap(2)}else{const o=this.hitTestJunction(n,i),r=o?o.id:null;r!==this.hoveredJunctionId&&(this.hoveredJunctionId=r,this.fullCanvas.style.cursor=o?"pointer":"grab")}}),this.fullCanvas.addEventListener("pointerup",t=>{if(this.isPanning&&(this.isPanning=!1,!this.panMoved)){const e=this.fullCanvas.getBoundingClientRect(),n=t.clientX-e.left,i=t.clientY-e.top,o=this.hitTestJunction(n,i);o?this.showJunctionPopup(o,n,i):this.hidePopup()}}),this.fullCanvas.addEventListener("wheel",t=>{t.preventDefault();const e=t.deltaY<0?1.18:1/1.18;this.zoomPxPerMeter=at(this.zoomPxPerMeter*e,.032,1.15),this.hidePopup(),this.renderFullMap(3)},{passive:!1}),window.addEventListener("resize",()=>{this.isOpen&&(this.resizeFullCanvas(),this.renderFullMap(2))})}resizeFullCanvas(){const t=this.fullCanvas.parentElement;if(!t)return;const e=Math.min(window.devicePixelRatio||1,2),n=Math.max(320,t.clientWidth),i=Math.max(240,t.clientHeight);this.fullCanvas.width=Math.round(n*e),this.fullCanvas.height=Math.round(i*e),this.fullCtx.setTransform(e,0,0,e,0,0)}worldToScreenFull(t,e){const n=this.fullCanvas.clientWidth||800,i=this.fullCanvas.clientHeight||540;return{sx:n*.5+(t-this.viewCenterX)*this.zoomPxPerMeter,sy:i*.5+(e-this.viewCenterZ)*this.zoomPxPerMeter}}hitTestJunction(t,e){let n=null,i=20;for(const o of this.network.junctions.values()){const r=this.worldToScreenFull(o.x,o.z),a=Math.hypot(r.sx-t,r.sy-e);a<i&&(i=a,n=o)}return n}hidePopup(){this.selectedJunctionId=null,this.elPopup.classList.add("hidden")}showJunctionPopup(t,e,n){this.selectedJunctionId=t.id;const i=this.fullCanvas.clientWidth||800,o=this.fullCanvas.clientHeight||540;t.expanded||this.network.expandJunction(t.id);const r=t.leftEdgeId!==null?this.network.edges.get(t.leftEdgeId):null,a=t.rightEdgeId!==null?this.network.edges.get(t.rightEdgeId):null,c=(Math.hypot(t.x-this.vehX,t.z-this.vehZ)/1e3).toFixed(2),l=this.network.findNavigationPlan(this.activeEdgeId,t.id)!==null;this.elPopup.innerHTML=`
      <div class="popup-head">
        <span class="popup-name">${t.name}</span>
        <span class="popup-alt">${Math.round(t.altitudeMeters)}M · ${c}KM</span>
      </div>
      ${r&&a?`<div class="popup-branches">
               <span>↖ ${r.route.code} 往 ${r.destinationName}</span>
               <span>↗ ${a.route.code} 往 ${a.destinationName}</span>
             </div>`:""}
      <div class="popup-actions">
        ${l?`<button type="button" class="popup-btn primary" id="popup-nav-btn">${$t.navRoute(14)}<span>導航至此</span></button>`:""}
        <button type="button" class="popup-btn" id="popup-tp-btn">${$t.teleport(14)}<span>傳送至此</span></button>
      </div>
    `;const u=at(e+16,14,Math.max(14,i-236)),d=at(n-36,14,Math.max(14,o-140));this.elPopup.style.left=`${u}px`,this.elPopup.style.top=`${d}px`,this.elPopup.classList.remove("hidden"),this.elPopup.querySelector("#popup-nav-btn")?.addEventListener("click",()=>{this.callbacks.onSelectNavTarget(t.id),this.hidePopup()}),this.elPopup.querySelector("#popup-tp-btn")?.addEventListener("click",()=>{if(t.parentEdgeId!==null){const p=this.network.getEdge(t.parentEdgeId);this.callbacks.onTeleportToEdge(p.id,Math.max(0,p.length-68),t.name)}else t.leftEdgeId!==null&&this.callbacks.onTeleportToEdge(t.leftEdgeId,12,t.name);this.close()})}getOrBuildReliefTile(t,e,n){const i=`${t},${e}`,o=this.reliefCache.get(i);if(o)return o;if(n.remaining<=0)return null;if(n.remaining--,this.reliefCache.size>=this.maxCacheTiles){const y=this.reliefCache.keys().next().value;y&&this.reliefCache.delete(y)}const r=document.createElement("canvas");r.width=Hn,r.height=Hn;const a=r.getContext("2d"),c=a.createImageData(Hn,Hn),l=c.data,u=t*Pn,d=e*Pn,p=Pn/Hn,f=Hn+2,g=new Float32Array(f*f),v=new Float32Array(f*f),m=new Float32Array(f*f),h=new Float32Array(f*f),x=this.network.tectonic;for(let y=0;y<f;y++){const P=d+(y-1)*p,k=y*f;for(let U=0;U<f;U++){const q=u+(U-1)*p,B=x.sampleFast(q,P);g[k+U]=B.y,v[k+U]=B.streamMask,m[k+U]=B.alluvialFloorMask,h[k+U]=B.screeMask}}const M=-.62,_=.72,E=-.52,w=Math.hypot(M,_,E),A=M/w,T=_/w,S=E/w;for(let y=0;y<Hn;y++){const P=(y+1)*f;for(let k=0;k<Hn;k++){const U=P+(k+1),q=g[U],B=(g[U+1]-g[U-1])/(p*2),Y=(g[U+f]-g[U-f])/(p*2),N=2.35,R=-B*N,G=1,V=-Y*N,H=Math.hypot(R,G,V),L=at((R*A+G*T+V*S)/H*1.18,.3,1.28),K=En+q,W=at((K-2420)/560,0,1);let Z=46+W*56,ot=88+W*58,$=56+W*42;const dt=m[U];dt>.08&&(Z+=dt*18,ot+=dt*24,$+=dt*12);const bt=h[U];if(bt>.14){const F=at((bt-.14)/.65,0,.88);Z=Z*(1-F)+196*F,ot=ot*(1-F)+199*F,$=$*(1-F)+192*F}Z*=L,ot*=L,$*=L;const wt=Math.abs((K%30+30)%30-15);Math.abs((K%120+120)%120-60)>57.2?(Z*=.82,ot*=.84,$*=.82):wt>13.7&&(Z*=.92,ot*=.93,$*=.92);const mt=v[U];if(mt>.22){const F=at((mt-.22)/.55,0,1);Z=Z*(1-F)+84*F,ot=ot*(1-F)+174*F,$=$*(1-F)+224*F}const At=(y*Hn+k)*4;l[At]=at(Math.round(Z),0,255),l[At+1]=at(Math.round(ot),0,255),l[At+2]=at(Math.round($),0,255),l[At+3]=255}}return a.putImageData(c,0,0),this.reliefCache.set(i,r),r}update(t,e,n,i,o){this.vehX=t,this.vehZ=e,this.vehHeading=n,this.activeEdgeId=i,this.navPlan=o;const r=this.trail[this.trail.length-1];(!r||Math.hypot(t-r.x,e-r.z)>=14)&&(this.trail.push({x:t,z:e}),this.trail.length>900&&this.trail.shift());const a=this.network.getEdge(i);this.elMiniRouteBadge.textContent=a.route.code,this.elMiniRouteBadge.style.backgroundColor=a.route.shieldColor,this.elMiniDestText.textContent=o?`導航 → ${o.targetName}`:`往 ${a.destinationName}`,this.elClearNavBtn.classList.toggle("hidden",!o),this.renderMinimap(),this.isOpen&&this.renderFullMap(2)}renderMinimap(){const t=this.minimapCtx,e=this.minimapCanvas.width,n=e*.5,i=.22;t.clearRect(0,0,e,e),t.fillStyle="#2e4138",t.fillRect(0,0,e,e);const o={remaining:1},r=n/i;if(this.drawReliefTiles(t,e,e,this.vehX,this.vehZ,i,o),this.drawRoadGraph(t,e,e,this.vehX,this.vehZ,i,!1),this.trail.length>1){t.save(),t.strokeStyle="rgba(255, 255, 255, 0.45)",t.lineWidth=2.4,t.setLineDash([4,4]),t.beginPath();let a=!1;for(const c of this.trail){if(Math.abs(c.x-this.vehX)>r*1.1||Math.abs(c.z-this.vehZ)>r*1.1)continue;const l=n+(c.x-this.vehX)*i,u=n+(c.z-this.vehZ)*i;a?t.lineTo(l,u):(t.moveTo(l,u),a=!0)}t.stroke(),t.restore()}for(const a of this.network.junctions.values()){const c=n+(a.x-this.vehX)*i,l=n+(a.z-this.vehZ)*i;if(c<-12||c>e+12||l<-12||l>e+12)continue;const u=this.navPlan?.targetJunctionId===a.id;t.fillStyle=u?"#fbbf24":"#f8fafc",t.strokeStyle="#0f172a",t.lineWidth=2.2,t.beginPath(),t.arc(c,l,u?6.5:4.5,0,Math.PI*2),t.fill(),t.stroke()}this.drawVehicleArrow(t,n,n,this.vehHeading,1)}renderFullMap(t){const e=this.fullCanvas.clientWidth,n=this.fullCanvas.clientHeight;if(e<10||n<10)return;const i=this.fullCtx,o=this.zoomPxPerMeter;i.clearRect(0,0,e,n),i.fillStyle="#293a32",i.fillRect(0,0,e,n);const r={remaining:t};this.drawReliefTiles(i,e,n,this.viewCenterX,this.viewCenterZ,o,r);const a=e*.5/o,c=n*.5/o,l=this.network.tectonic.getPeaksInBounds(this.viewCenterX-a-120,this.viewCenterX+a+120,this.viewCenterZ-c-120,this.viewCenterZ+c+120);i.save(),i.textAlign="center";for(const v of l){const m=e*.5+(v.x-this.viewCenterX)*o,h=n*.5+(v.z-this.viewCenterZ)*o;m<-40||m>e+40||h<-30||h>n+30||(i.fillStyle="#1f2d26",i.strokeStyle="rgba(240, 248, 242, 0.85)",i.lineWidth=1.4,i.beginPath(),i.moveTo(m,h-6.5),i.lineTo(m-5.5,h+4.5),i.lineTo(m+5.5,h+4.5),i.closePath(),i.fill(),i.stroke(),o>=.13&&(i.font='600 11.5px "Noto Sans TC", sans-serif',i.lineWidth=3,i.strokeStyle="rgba(15, 24, 20, 0.82)",i.strokeText(`${v.name}`,m,h+18),i.fillStyle="#e7f2ea",i.fillText(`${v.name}`,m,h+18),i.font='600 10px "Barlow Semi Condensed", sans-serif',i.strokeText(`${v.altitudeMeters}M`,m,h+30),i.fillStyle="#b9d4c4",i.fillText(`${v.altitudeMeters}M`,m,h+30)))}if(i.restore(),this.drawRoadGraph(i,e,n,this.viewCenterX,this.viewCenterZ,o,!0),this.trail.length>1){i.save(),i.strokeStyle="rgba(255, 255, 255, 0.55)",i.lineWidth=2.2,i.setLineDash([5,5]),i.beginPath();for(let v=0;v<this.trail.length;v++){const m=e*.5+(this.trail[v].x-this.viewCenterX)*o,h=n*.5+(this.trail[v].z-this.viewCenterZ)*o;v===0?i.moveTo(m,h):i.lineTo(m,h)}i.stroke(),i.restore()}i.save();for(const v of this.network.junctions.values()){const m=e*.5+(v.x-this.viewCenterX)*o,h=n*.5+(v.z-this.viewCenterZ)*o;if(m<-60||m>e+60||h<-40||h>n+40)continue;const x=this.selectedJunctionId===v.id,M=this.hoveredJunctionId===v.id,_=this.navPlan?.targetJunctionId===v.id,E=_||x?7.5:M?6.5:v.expanded?5.2:4.2;(_||x)&&(i.fillStyle="rgba(245, 178, 42, 0.28)",i.beginPath(),i.arc(m,h,E+6,0,Math.PI*2),i.fill()),i.fillStyle=_?"#fbbf24":x?"#38bdf8":v.expanded?"#ffffff":"#cbd5e1",i.strokeStyle="#0f172a",i.lineWidth=2.2,i.beginPath(),i.arc(m,h,E,0,Math.PI*2),i.fill(),i.stroke(),(o>=.12||_||x||M)&&(i.font='700 12px "Noto Sans TC", sans-serif',i.textAlign="left",i.textBaseline="middle",i.lineWidth=3.2,i.strokeStyle="rgba(12, 18, 22, 0.9)",i.strokeText(v.name,m+10,h),i.fillStyle=_?"#fde68a":"#ffffff",i.fillText(v.name,m+10,h))}i.restore();const u=this.worldToScreenFull(this.vehX,this.vehZ);u.sx>-20&&u.sx<e+20&&u.sy>-20&&u.sy<n+20&&this.drawVehicleArrow(i,u.sx,u.sy,this.vehHeading,1.15);const d=o>.55?200:o>.25?500:o>.13?1e3:2e3;this.elScaleLabel.textContent=d>=1e3?`${d/1e3} KM`:`${d} M`,this.elScaleBar.style.width=`${Math.round(d*o)}px`;const p=this.network.edges.size,f=this.network.junctions.size,g=this.navPlan?` · 導航中：前往 ${this.navPlan.targetName}`:"";this.elFullMeta.textContent=`已探勘 ${p} 條山道、${f} 處岔路口${g}（點擊節點可導航或傳送）`}drawReliefTiles(t,e,n,i,o,r,a){const c=e*.5/r,l=n*.5/r,u=Math.floor((i-c)/Pn),d=Math.floor((i+c)/Pn),p=Math.floor((o-l)/Pn),f=Math.floor((o+l)/Pn),g=Pn*r+.8;t.imageSmoothingEnabled=!0;for(let v=p;v<=f;v++)for(let m=u;m<=d;m++){const h=this.getOrBuildReliefTile(m,v,a);if(!h)continue;const x=e*.5+(m*Pn-i)*r,M=n*.5+(v*Pn-o)*r;t.drawImage(h,x,M,g,g)}}drawRoadGraph(t,e,n,i,o,r,a){const c=e*.5/r+120,l=n*.5/r+120,u=i-c,d=i+c,p=o-l,f=o+l,g=[];for(const h of this.network.edges.values())h.maxX<u||h.minX>d||h.maxZ<p||h.minZ>f||g.push(h);t.save(),t.lineCap="round",t.lineJoin="round";const v=(h,x,M,_=!1)=>{t.strokeStyle=M,t.lineWidth=x,t.setLineDash(_?[6,5]:[]),t.beginPath();for(let w=0;w<h.nodes.length;w+=2){const A=h.nodes[w],T=e*.5+(A.x-i)*r,S=n*.5+(A.z-o)*r;w===0?t.moveTo(T,S):t.lineTo(T,S)}const E=h.nodes[h.nodes.length-1];t.lineTo(e*.5+(E.x-i)*r,n*.5+(E.z-o)*r),t.stroke()},m=a?at(r*16,3,6.2):4.2;for(const h of g)v(h,m+2.6,"rgba(12, 18, 22, 0.85)");for(const h of g){const x=this.navPlan?.edgeIds.has(h.id)??!1,M=h.id===this.activeEdgeId;v(h,x||M?m+1:m,x?"#fbbf24":h.route.mapColor);for(const _ of h.tunnels){t.strokeStyle="#0f172a",t.lineWidth=Math.max(2,m-1.4),t.setLineDash([4,4]),t.beginPath();const E=Math.max(4,Math.ceil(_.length/18));for(let w=0;w<=E;w++){const A=_.sEnter+w/E*_.length,T=h.sample(A).position,S=e*.5+(T.x-i)*r,y=n*.5+(T.z-o)*r;w===0?t.moveTo(S,y):t.lineTo(S,y)}t.stroke()}}if(t.setLineDash([]),a&&r>=.14){t.textAlign="center",t.textBaseline="middle";for(const h of g){const x=h.sample(h.length*.5).position,M=e*.5+(x.x-i)*r,_=n*.5+(x.z-o)*r;if(!(M<24||M>e-24||_<24||_>n-24)&&(t.fillStyle=h.route.shieldColor,t.strokeStyle="#ffffff",t.lineWidth=1.6,t.beginPath(),t.roundRect(M-22,_-9.5,44,19,6),t.fill(),t.stroke(),t.fillStyle="#ffffff",t.font='700 10.5px "Noto Sans TC", sans-serif',t.fillText(h.route.code,M,_+.5),r>=.24))for(const E of h.tunnels){const w=h.sample((E.sEnter+E.sExit)*.5).position,A=e*.5+(w.x-i)*r,T=n*.5+(w.z-o)*r-13;t.font='600 10px "Noto Sans TC", sans-serif',t.lineWidth=2.6,t.strokeStyle="rgba(12, 18, 22, 0.88)",t.strokeText(E.name,A,T),t.fillStyle="#d1fae5",t.fillText(E.name,A,T)}}}t.restore()}drawVehicleArrow(t,e,n,i,o){t.save(),t.translate(e,n),t.rotate(i),t.scale(o,o),t.fillStyle="rgba(245, 178, 42, 0.28)",t.beginPath(),t.arc(0,0,14,0,Math.PI*2),t.fill(),t.fillStyle="#fbbf24",t.strokeStyle="#0b1014",t.lineWidth=2.2,t.beginPath(),t.moveTo(0,-10.5),t.lineTo(7.5,8),t.lineTo(0,4.5),t.lineTo(-7.5,8),t.closePath(),t.fill(),t.stroke(),t.restore()}}const L1={dawn:"晨曦雲海",noon:"晴朗高山",sunset:"金紅夕陽",twilight:"紫暮藍調",night:"暗空星空"},F1={clear:"晴朗通透",cloudsea:"雲海山嵐",fog:"午後濃霧",rain:"高山細雨"},N1={off:"關閉",light:"稀疏",medium:"適中",busy:"繁忙"},U1={coupe:"雲嶺 GT 雙門跑車",moto:"稜線流線重機",coach:"合歡觀光巴士"},Gc={chase:"追尾視角",cockpit:"第一人稱座艙",hood:"車頭視角",orbit:"自由環繞"};function k1(s){return s<2600?{id:"fir",name:"中海拔紅檜扁柏霧林帶"}:s<2800?{id:"juniper",name:"台灣冷杉與鐵杉帶"}:{id:"bamboo",name:"玉山箭竹與裸岩稜線"}}function B1(){const s=document.getElementById("scene-canvas"),t=document.getElementById("hud-root");if(!s||!t)return;const e="ontouchstart"in window||navigator.maxTouchPoints>0,n={seed:"WULING-3275",lightingPreset:"dawn",weatherPreset:"cloudsea",timeOfDay:ka.dawn,autoTimeCycle:!1,vehicleType:"coupe",vehiclePaintId:$s[0].id,headlightMode:"auto",cameraMode:"chase",cameraFov:62,autosteer:!0,cruiseTargetKmh:72,trafficDensity:"medium",quality:"balanced",speedUnit:"kmh",hudHidden:!1,touchControlsVisible:e&&window.innerWidth<900,audioMuted:!1,musicEnabled:!0,masterVolume:.72,ambientVolume:.75,musicVolume:.48};me.enabled=!0;const i=new Xg({canvas:s,antialias:!0,powerPreference:"high-performance"});i.outputColorSpace=$e,i.toneMapping=Xc,i.toneMappingExposure=1.04,i.shadowMap.enabled=Qi[n.quality].shadowsEnabled,i.shadowMap.type=Vc;const o=()=>{const L=Qi[n.quality];i.setPixelRatio(Math.min(window.devicePixelRatio||1,L.maxDpr)),i.setSize(window.innerWidth,window.innerHeight,!1)};o();const r=new ph,a=new an(n.cameraFov,window.innerWidth/window.innerHeight,.14,12e3),c=cv(i.capabilities.getMaxAnisotropy()),l=new R1(n.seed,c,Qi[n.quality]);r.add(l.root);const u=new zv(c,n.trafficDensity);r.add(u.root);const d=new lv(r,Qi[n.quality]),p=Jg(),f=new Yg;f.setVolumes(n.audioMuted,n.musicEnabled,n.masterVolume,n.ambientVolume,n.musicVolume);const g=new rv(l.network,n.vehicleType);let v=vc(n.vehicleType,n.vehiclePaintId,c);r.add(v.root);const m=new jg;r.add(m.root),m.attachToRig(v);const h=new Kg;h.baseFov=n.cameraFov,h.setMode(n.cameraMode,v);let x=null;if("serviceWorker"in navigator){const L="/mountain/";window.addEventListener("load",()=>{navigator.serviceWorker.register(`${L}sw.js`).catch(()=>{})})}let M=null;const _=L=>{L!==n.vehicleType&&(n.vehicleType=L,r.remove(v.root),v.dispose(),v=vc(L,n.vehiclePaintId,c),r.add(v.root),m.attachToRig(v),g.setVehicleType(L),f.setVehicleType(L),h.setMode(n.cameraMode,v),y.syncSettingsUI(n),y.showToast(`已切換載具：${U1[L]}`))},E=()=>{y.dismissEntryCue(),f.unlock()},w=L=>{n.lightingPreset=L,n.timeOfDay=ka[L],n.autoTimeCycle=!1,y.syncSettingsUI(n),y.showToast(`天色：${L1[L]}`)},A=L=>{n.weatherPreset=L,y.syncSettingsUI(n),y.showToast(`氣候：${F1[L]}`)},T=L=>{n.trafficDensity=L,u.setDensity(L),y.syncSettingsUI(n),y.showToast(`山道車流：${N1[L]}`)},S=L=>{n.seed=L,M=null,u.clearAll(),m.clearAll(),l.resetSeed(L),g.resetToRoad(l.network,!0),P.resetNetwork(l.network),h.snapToTarget(),y.syncSettingsUI(n),y.showToast(`已生成全新中央山脈路網：${L}`)},y=new P1(t,n,{onSelectLightingPreset:w,onSelectWeatherPreset:A,onSelectTrafficDensity:T,onSetTimeOfDay:L=>{n.timeOfDay=L,n.autoTimeCycle=!1,n.lightingPreset=Oc(L)},onToggleAutoTimeCycle:()=>{n.autoTimeCycle=!n.autoTimeCycle,y.syncSettingsUI(n),y.showToast(n.autoTimeCycle?"動態時間流逝：開啟":"動態時間流逝：暫停")},onApplySeed:S,onRandomizeSeed:()=>S(qg()),onSelectVehicle:_,onSelectPaint:L=>{const K=$s.find(W=>W.id===L);K&&(n.vehiclePaintId=L,v.setPaint(K),y.syncSettingsUI(n))},onSelectHeadlightMode:L=>{n.headlightMode=L,y.syncSettingsUI(n);const K=L==="auto"?"自動感應":L==="on"?"常亮":"關閉";y.showToast(`車燈：${K}`)},onResetRoad:()=>{g.resetToRoad(l.network,!1),h.snapToTarget(),y.showToast("已回正至右側車道")},onSelectCamera:L=>{n.cameraMode=L,h.setMode(L,v),y.syncSettingsUI(n),y.showToast(`鏡頭：${Gc[L]}`)},onSetFov:L=>{n.cameraFov=L,h.baseFov=L},onToggleAutosteer:()=>{n.autosteer=!n.autosteer,y.syncSettingsUI(n),y.showToast(n.autosteer?`自動巡航已啟用（${n.cruiseTargetKmh} KM/H）`:"已切換為手動駕駛")},onAdjustCruise:L=>{n.cruiseTargetKmh=at(n.cruiseTargetKmh+L,35,125),y.syncSettingsUI(n)},onToggleMap:()=>{y.closeDrawer(),P.toggle()},onToggleHudHidden:()=>{n.hudHidden=!n.hudHidden,n.hudHidden&&y.closeDrawer(),P.setHudHidden(n.hudHidden),y.syncSettingsUI(n)},onToggleMute:()=>{n.audioMuted=!n.audioMuted,f.setVolumes(n.audioMuted,n.musicEnabled,n.masterVolume,n.ambientVolume,n.musicVolume),y.syncSettingsUI(n),y.showToast(n.audioMuted?"聲景已靜音":"聲景已開啟")},onToggleMusic:()=>{n.musicEnabled=!n.musicEnabled,f.setVolumes(n.audioMuted,n.musicEnabled,n.masterVolume,n.ambientVolume,n.musicVolume),y.syncSettingsUI(n)},onSetVolumes:(L,K,W)=>{n.masterVolume=L,n.ambientVolume=K,n.musicVolume=W,f.setVolumes(n.audioMuted,n.musicEnabled,L,K,W)},onSelectQuality:L=>{n.quality=L;const K=Qi[L];i.shadowMap.enabled=K.shadowsEnabled,o(),d.applyQuality(K),l.setQuality(K,g.state.edgeId,g.state.roadS,g.state.position),y.syncSettingsUI(n),y.showToast(`畫質預設：${K.label}`)},onSelectSpeedUnit:L=>{n.speedUnit=L,y.syncSettingsUI(n)},onToggleTouchControls:()=>{n.touchControlsVisible=!n.touchControlsVisible,y.syncSettingsUI(n)},onTouchInput:(L,K,W,Z)=>{U.touchSteer=L,U.touchThrottle=K,U.touchBrake=W,U.touchDrift=Z},onTriggerNitro:()=>{U.triggerTouchNitro()},onInstallApp:()=>{if(x){const L=x;x=null,L.prompt().then(async()=>{(await L.userChoice).outcome==="accepted"?(y.setPwaInstallState(!1,!0),y.showToast("正在安裝「雲嶺 3275」至裝置！")):y.setPwaInstallState(!1,!1)})}else{const L=/iphone|ipad|ipod/i.test(navigator.userAgent);y.showToast(L?"請點擊 Safari 下方「分享」→「加入主畫面」安裝 App":"請點擊瀏覽器網址列或選單的「安裝應用程式 / 加入主畫面」")}},onUserInteraction:E});window.addEventListener("beforeinstallprompt",L=>{L.preventDefault(),x=L,y.setPwaInstallState(!0,!1)}),window.addEventListener("appinstalled",()=>{x=null,y.setPwaInstallState(!1,!0),y.showToast("已成功安裝「雲嶺 3275」App！")});const P=new I1(t,l.network,{onSelectNavTarget:L=>{const K=l.network.findNavigationPlan(g.state.edgeId,L);K?(M=K,y.showToast(`導航已設定：前往 ${K.targetName}`)):y.showToast("此路口位於已過路段，請直接點擊「傳送至此」")},onClearNavTarget:()=>{M=null,y.showToast("已取消導航路線")},onTeleportToEdge:(L,K,W)=>{M=null,u.clearAll(),m.clearAll(),g.teleportTo(l.network,L,K),l.teleportPrime(L,K,g.state.position),h.snapToTarget(),y.showToast(`已傳送至：${W}`)},onUserInteraction:E}),k=["dawn","noon","sunset","twilight","night"],U=new $g(s,{onToggleAutosteer:()=>{n.autosteer=!n.autosteer,y.syncSettingsUI(n),y.showToast(n.autosteer?`自動巡航已啟用（${n.cruiseTargetKmh} KM/H）`:"已切換為手動駕駛")},onCycleCamera:()=>{const L=h.cycleMode(v);n.cameraMode=L,y.syncSettingsUI(n),y.showToast(`鏡頭：${Gc[L]}`)},onCycleHeadlights:()=>{const L=["auto","on","off"],K=L[(L.indexOf(n.headlightMode)+1)%L.length];n.headlightMode=K,y.syncSettingsUI(n);const W=K==="auto"?"自動感應":K==="on"?"常亮":"關閉";y.showToast(`車燈：${W}`)},onToggleHud:()=>{n.hudHidden=!n.hudHidden,n.hudHidden&&y.closeDrawer(),P.setHudHidden(n.hudHidden),y.syncSettingsUI(n)},onResetRoad:()=>{g.resetToRoad(l.network,!1),h.snapToTarget(),y.showToast("已回正至右側車道")},onAdjustCruise:L=>{n.cruiseTargetKmh=at(n.cruiseTargetKmh+L,35,125),y.syncSettingsUI(n)},onToggleMap:()=>{y.closeDrawer(),P.toggle()},onToggleMute:()=>{n.audioMuted=!n.audioMuted,f.setVolumes(n.audioMuted,n.musicEnabled,n.masterVolume,n.ambientVolume,n.musicVolume),y.syncSettingsUI(n),y.showToast(n.audioMuted?"聲景已靜音":"聲景已開啟")},onToggleHelp:()=>{P.isOpen&&P.close(),y.toggleDrawer("help")},onCloseDrawer:()=>{P.isOpen&&P.close(),y.closeDrawer()},onQuickLightingPreset:L=>{L>=0&&L<k.length&&w(k[L])},onPointerDrag:(L,K)=>h.onPointerDrag(L,K),onPointerUp:()=>h.onPointerUp(),onWheel:L=>h.onWheel(L),onFirstInteraction:E});window.addEventListener("resize",()=>{a.aspect=window.innerWidth/window.innerHeight,a.updateProjectionMatrix(),o()});let q=performance.now(),B=0,Y=60,N=0,R=0,G=-1;const V={speedKmh:62,avg5kmKmh:62,odometerKm:0,altitudeMeters:2640,gradePercent:0,zoneName:"台灣冷杉與鐵杉帶",zoneId:"juniper",autosteer:n.autosteer,cruiseTargetKmh:n.cruiseTargetKmh,headlightsActive:!1,cameraMode:n.cameraMode,steeringAngle:0,throttle:0,brake:0,upcomingCurvePoints:[],roadS:0,routeCode:"台14甲",routeDest:"大禹嶺",upcomingFork:null,navTargetName:null,fps:60,isDrifting:!1,driftTier:0,nitroCharge:.35,nitroCount:1,nitroActive:!1,miniBoostActive:!1,cwwBoostActive:!1},H=L=>{requestAnimationFrame(H);const K=(L-q)*.001;q=L;const W=Math.min(Math.max(K,.001),.05);B+=W,K>.001&&(Y=Y*.92+1/K*.08),n.autoTimeCycle&&(n.timeOfDay=(n.timeOfDay+W*.22)%24,n.lightingPreset=Oc(n.timeOfDay));const Z=P.isOpen?{throttle:0,brake:0,steer:0,handbrake:!1,drift:!1,nitro:!1}:U.getDrivingInput(),{disengagedAutosteer:ot,enteredEdge:$,arrivedAtTarget:dt,collidedWithTraffic:bt,triggeredBoost:wt,bankedNitroCanister:Lt}=g.update(W,l.network,Z,n.autosteer,n.cruiseTargetKmh,M,u);ot&&(n.autosteer=!1,y.syncSettingsUI(n),y.showToast("已切換手動甩尾模式（Shift 漂移 · Ctrl/X 氮氣）")),wt&&(f.playBoostIgnition(wt),wt==="cww"&&y.showToast("CWW 雙噴氮氣疊加超噴！！")),Lt&&(f.playNitroCharged(),y.showToast("N2O 氮氣集氣完成！（按 Ctrl / X / N2O 噴射）")),bt&&f.playHorn(),dt&&M?(y.showToast(`已抵達導航點：${M.targetName}`),M=null):$&&(y.showToast(`駛入 ${$.route.code} · 往 ${$.destinationName}`),M&&!M.edgeIds.has($.id)&&(M=l.network.findNavigationPlan($.id,M.targetJunctionId)));const mt=g.state,At=l.network.getEdge(mt.edgeId),F=mt.roadSample.tunnelFactor>.25?1:0;if(R=Ns.lerp(R,F,1-Math.exp(-6.5*W)),F>.5){for(const St of At.tunnels)if(mt.roadS>=St.sEnter-2&&mt.roadS<=St.sExit&&St.id!==G){G=St.id,y.showToast(`進入 ${St.name}（${Math.round(St.length)}M）`);break}}l.updateStreaming(mt.edgeId,mt.roadS,mt.position);const Vt=d.update(W,B,n.timeOfDay,n.weatherPreset,mt.position,i);v.root.position.copy(mt.position),v.root.quaternion.copy(mt.quaternion),v.bodyGroup.rotation.set(mt.bodyPitch,0,mt.bodyRoll);const ut=mt.isDrifting?at(-mt.steerAngle*.28+mt.driftSlipAngle*.92,-.58,.58):-mt.steerAngle*.42;for(const St of v.frontWheelPivots)St.rotation.y=ut;for(const St of v.spinningWheels)St.rotation.x=-mt.wheelSpin;v.steeringWheel&&(v.steeringWheel.rotation.z=-mt.steerAngle*1.45),m.update(W,B,v,mt,n.cameraMode==="cockpit");const pt=R>.08||mt.roadSample.portalDist>-24&&mt.roadSample.portalDist<0,nt=n.headlightMode==="on"||n.headlightMode==="auto"&&(Vt.autoHeadlightsNeeded||pt);v.setLights(nt,mt.brakingApplied,Math.max(Vt.nightFactor,R*.92,Vt.rainFactor*.65));const gt=Math.abs(mt.speedMs)*3.6;n.cameraMode==="cockpit"&&v.updateDashboard(gt,mt.roadSample.altitudeMeters,n.autosteer,mt.throttleApplied,nt),h.update(W,B,a,v,mt);const it=Math.max(Vt.nightFactor,Vt.fogFactor*.85,Vt.rainFactor*.72);u.update(W,l.network,mt.edgeId,mt.roadS,mt.position,Vt.autoHeadlightsNeeded,it),l.updateEnvironment(W,B,mt.position,a.position,Vt,n.weatherPreset,R,mt.edgeId,mt.roadS,mt.position,mt.forward,nt);const C=l.getWaterAudioIntensity(mt.position,mt.roadSample.bridgeFactor),b=mt.cwwBoostActive?1.35:mt.nitroTimer>.01?1:mt.miniBoostTimer>.01?.62:0;f.update(W,gt,mt.throttleApplied,mt.roadSample.altitudeMeters,Vt.rainFactor,C,R,mt.driftIntensity,b),i.render(r,a);const X=1-R*.95,st=n.cameraMode==="cockpit"||n.cameraMode==="hood",ct=Vt.rainFactor*X*(n.cameraMode==="cockpit"?1:.48),tt=Math.max(Vt.fogFactor,Vt.rainFactor*.65)*X;if(st&&n.quality!=="low"&&(ct>.03||tt>.12)){const St=p.uniforms;St.uTime.value=B,St.uRainIntensity.value=ct,St.uMistIntensity.value=tt,St.uSpeedFactor.value=at(gt/90,0,1.2),St.uAspect.value=window.innerWidth/Math.max(1,window.innerHeight),St.uFogTint.value.copy(Vt.horizonFogColor),St.uHeadlightGlow.value=nt?1:0,i.autoClear=!1,i.clearDepth(),i.render(p.scene,p.camera),i.autoClear=!0}if(N++,N%3===0){const St=k1(mt.roadSample.altitudeMeters);V.speedKmh=gt,V.avg5kmKmh=mt.avg5kmKmh,V.odometerKm=mt.odometerMeters/1e3,V.altitudeMeters=mt.roadSample.altitudeMeters,V.gradePercent=mt.roadSample.grade*100,V.zoneName=St.name,V.zoneId=St.id,V.autosteer=n.autosteer,V.cruiseTargetKmh=n.cruiseTargetKmh,V.headlightsActive=nt,V.cameraMode=n.cameraMode,V.steeringAngle=mt.steerAngle,V.throttle=mt.throttleApplied,V.brake=mt.brakingApplied?1:0,V.upcomingCurvePoints=l.network.getUpcomingCurve(mt.edgeId,mt.roadS,mt.selectedBranch,240,18),V.roadS=mt.roadS,V.routeCode=At.route.code,V.routeDest=At.destinationName,V.upcomingFork=null,V.navTargetName=M?.targetName??null,V.fps=Y,V.isDrifting=mt.isDrifting,V.driftTier=mt.driftTier,V.nitroCharge=mt.nitroCharge,V.nitroCount=mt.nitroCount,V.nitroActive=mt.nitroTimer>.01,V.miniBoostActive=mt.miniBoostTimer>.01,V.cwwBoostActive=mt.cwwBoostActive,y.updateTelemetry(V,n.timeOfDay),P.update(mt.position.x,mt.position.z,mt.roadSample.heading+mt.headingOffset,mt.edgeId,M)}};requestAnimationFrame(H)}B1();
