(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xa="175",oh=0,Oa=1,rh=2,lc=1,cc=2,Fn=3,Jn=0,Ye=1,Oe=2,Yn=0,Hi=1,To=2,za=3,ka=4,ah=5,ci=100,lh=101,ch=102,hh=103,uh=104,dh=200,fh=201,ph=202,mh=203,Tr=204,Ar=205,gh=206,vh=207,xh=208,_h=209,Mh=210,yh=211,Sh=212,wh=213,bh=214,Cr=0,Rr=1,Pr=2,Xi=3,Lr=4,Dr=5,Ir=6,Fr=7,hc=0,Eh=1,Th=2,$n=0,Ah=1,Ch=2,Rh=3,uc=4,Ph=5,Lh=6,Dh=7,dc=300,qi=301,Yi=302,Ur=303,Nr=304,Fo=306,As=1e3,ui=1001,Or=1002,Qe=1003,Ih=1004,zs=1005,yn=1006,Ho=1007,di=1008,Bn=1009,fc=1010,pc=1011,Cs=1012,_a=1013,fi=1014,Sn=1015,Ns=1016,Ma=1017,ya=1018,Rs=1020,mc=35902,gc=1021,vc=1022,pn=1023,xc=1024,_c=1025,Ps=1026,Ls=1027,Sa=1028,wa=1029,Mc=1030,ba=1031,Ea=1033,xo=33776,_o=33777,Mo=33778,yo=33779,zr=35840,kr=35841,Br=35842,Gr=35843,Hr=36196,Vr=37492,Wr=37496,Xr=37808,qr=37809,Yr=37810,$r=37811,Zr=37812,Jr=37813,Kr=37814,jr=37815,Qr=37816,ta=37817,ea=37818,na=37819,ia=37820,sa=37821,So=36492,oa=36494,ra=36495,yc=36283,aa=36284,la=36285,ca=36286,Fh=3200,Uh=3201,Sc=0,Nh=1,Nn="",Be="srgb",$i="srgb-linear",Ao="linear",pe="srgb",yi=7680,Ba=519,Oh=512,zh=513,kh=514,wc=515,Bh=516,Gh=517,Hh=518,Vh=519,ha=35044,Ga="300 es",On=2e3,Co=2001;class es{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,t);t.target=null}}}const ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ha=1234567;const ys=Math.PI/180,Zi=180/Math.PI;function wn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[s&255]+ze[s>>8&255]+ze[s>>16&255]+ze[s>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function te(s,t,e){return Math.max(t,Math.min(e,s))}function Ta(s,t){return(s%t+t)%t}function Wh(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Xh(s,t,e){return s!==t?(e-s)/(t-s):0}function Ss(s,t,e){return(1-e)*s+e*t}function qh(s,t,e,n){return Ss(s,t,1-Math.exp(-e*n))}function Yh(s,t=1){return t-Math.abs(Ta(s,t*2)-t)}function $h(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Zh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Jh(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Kh(s,t){return s+Math.random()*(t-s)}function jh(s){return s*(.5-Math.random())}function Qh(s){s!==void 0&&(Ha=s);let t=Ha+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tu(s){return s*ys}function eu(s){return s*Zi}function nu(s){return(s&s-1)===0&&s!==0}function iu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function su(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ou(s,t,e,n,i){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+n)/2),d=r((t+n)/2),h=o((t-n)/2),u=r((t-n)/2),f=o((n-t)/2),g=r((n-t)/2);switch(i){case"XYX":s.set(a*d,l*h,l*u,a*c);break;case"YZY":s.set(l*u,a*d,l*h,a*c);break;case"ZXZ":s.set(l*h,l*u,a*d,a*c);break;case"XZX":s.set(a*d,l*g,l*f,a*c);break;case"YXY":s.set(l*f,a*d,l*g,a*c);break;case"ZYZ":s.set(l*g,l*f,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function fn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function de(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Vi={DEG2RAD:ys,RAD2DEG:Zi,generateUUID:wn,clamp:te,euclideanModulo:Ta,mapLinear:Wh,inverseLerp:Xh,lerp:Ss,damp:qh,pingpong:Yh,smoothstep:$h,smootherstep:Zh,randInt:Jh,randFloat:Kh,randFloatSpread:jh,seededRandom:Qh,degToRad:tu,radToDeg:eu,isPowerOfTwo:nu,ceilPowerOfTwo:iu,floorPowerOfTwo:su,setQuaternionFromProperEuler:ou,normalize:de,denormalize:fn};class At{constructor(t=0,e=0){At.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*i+t.x,this.y=o*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,n,i,o,r,a,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c)}set(t,e,n,i,o,r,a,l,c){const d=this.elements;return d[0]=t,d[1]=i,d[2]=a,d[3]=e,d[4]=o,d[5]=l,d[6]=n,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],f=n[5],g=n[8],v=i[0],m=i[3],p=i[6],y=i[1],_=i[4],x=i[7],E=i[2],w=i[5],A=i[8];return o[0]=r*v+a*y+l*E,o[3]=r*m+a*_+l*w,o[6]=r*p+a*x+l*A,o[1]=c*v+d*y+h*E,o[4]=c*m+d*_+h*w,o[7]=c*p+d*x+h*A,o[2]=u*v+f*y+g*E,o[5]=u*m+f*_+g*w,o[8]=u*p+f*x+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*r*d-e*a*c-n*o*d+n*a*l+i*o*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=d*r-a*c,u=a*l-d*o,f=c*o-r*l,g=e*h+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(i*c-d*n)*v,t[2]=(a*n-i*r)*v,t[3]=u*v,t[4]=(d*e-i*l)*v,t[5]=(i*o-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Vo.makeScale(t,e)),this}rotate(t){return this.premultiply(Vo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Vo=new jt;function bc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ro(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ru(){const s=Ro("canvas");return s.style.display="block",s}const Va={};function wo(s){s in Va||(Va[s]=!0,console.warn(s))}function au(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function lu(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function cu(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Wa=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xa=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hu(){const s={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(i,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===pe&&(i.r=kn(i.r),i.g=kn(i.g),i.b=kn(i.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===pe&&(i.r=Wi(i.r),i.g=Wi(i.g),i.b=Wi(i.b))),i},fromWorkingColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},toWorkingColorSpace:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Nn?Ao:this.spaces[i].transfer},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,r){return i.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[$i]:{primaries:t,whitePoint:n,transfer:Ao,toXYZ:Wa,fromXYZ:Xa,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:Wa,fromXYZ:Xa,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),s}const re=hu();function kn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Wi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Si;class uu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Si===void 0&&(Si=Ro("canvas")),Si.width=t.width,Si.height=t.height;const i=Si.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Si}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ro("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=kn(o[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(kn(e[n]/255)*255):e[n]=kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let du=0;class Aa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=wn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(Wo(i[r].image)):o.push(Wo(i[r]))}else o=Wo(i);n.url=o}return e||(t.images[this.uuid]=n),n}}function Wo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?uu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let fu=0;class He extends es{constructor(t=He.DEFAULT_IMAGE,e=He.DEFAULT_MAPPING,n=ui,i=ui,o=yn,r=di,a=pn,l=Bn,c=He.DEFAULT_ANISOTROPY,d=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=wn(),this.name="",this.source=new Aa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case As:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case Or:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case As:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case Or:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=dc;He.DEFAULT_ANISOTROPY=1;class me{constructor(t=0,e=0,n=0,i=1){me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o;const l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,x=(f+1)/2,E=(p+1)/2,w=(d+u)/4,A=(h+v)/4,C=(g+m)/4;return _>x&&_>E?_<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(_),i=w/n,o=A/n):x>E?x<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(x),n=w/i,o=C/i):E<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(E),n=A/o,i=C/o),this.set(n,i,o,e),this}let y=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-v)/y,this.z=(u-d)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class pu extends es{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new He(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Aa(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pi extends pu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ec extends He{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class mu extends He{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,r,a){let l=n[i+0],c=n[i+1],d=n[i+2],h=n[i+3];const u=o[r+0],f=o[r+1],g=o[r+2],v=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(h!==v||l!==u||c!==f||d!==g){let m=1-a;const p=l*u+c*f+d*g+h*v,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const E=Math.sqrt(_),w=Math.atan2(E,p*y);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E}const x=a*y;if(l=l*m+u*x,c=c*m+f*x,d=d*m+g*x,h=h*m+v*x,m===1-a){const E=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=E,c*=E,d*=E,h*=E}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,o,r){const a=n[i],l=n[i+1],c=n[i+2],d=n[i+3],h=o[r],u=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+d*h+l*f-c*u,t[e+1]=l*g+d*u+c*h-a*f,t[e+2]=c*g+d*f+a*u-l*h,t[e+3]=d*g-a*h-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(i/2),h=a(o/2),u=l(n/2),f=l(i/2),g=l(o/2);switch(r){case"XYZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"YZX":this._x=u*d*h+c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h-u*f*g;break;case"XZY":this._x=u*d*h-c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=n+a+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(o-c)*f,this._z=(r-i)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(d-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(o+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(o-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(r-i)/f,this._x=(o+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+r*a+i*c-o*l,this._y=i*d+r*l+o*a-n*c,this._z=o*d+r*c+n*l-i*a,this._w=r*d-n*a-i*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),h=Math.sin((1-e)*d)/c,u=Math.sin(e*d)/c;return this._w=r*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=o*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qa.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qa.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*n),d=2*(a*e-o*i),h=2*(o*n-r*e);return this.x=e+l*c+r*h-a*d,this.y=n+l*d+a*c-o*h,this.z=i+l*h+o*d-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-o*a,this.y=o*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xo.copy(this).projectOnVector(t),this.sub(Xo)}reflect(t){return this.sub(Xo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xo=new N,qa=new bn;class vi{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,hn):hn.fromBufferAttribute(o,r),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ks.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ks.copy(n.boundingBox)),ks.applyMatrix4(t.matrixWorld),this.union(ks)}const i=t.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rs),Bs.subVectors(this.max,rs),wi.subVectors(t.a,rs),bi.subVectors(t.b,rs),Ei.subVectors(t.c,rs),Gn.subVectors(bi,wi),Hn.subVectors(Ei,bi),Qn.subVectors(wi,Ei);let e=[0,-Gn.z,Gn.y,0,-Hn.z,Hn.y,0,-Qn.z,Qn.y,Gn.z,0,-Gn.x,Hn.z,0,-Hn.x,Qn.z,0,-Qn.x,-Gn.y,Gn.x,0,-Hn.y,Hn.x,0,-Qn.y,Qn.x,0];return!qo(e,wi,bi,Ei,Bs)||(e=[1,0,0,0,1,0,0,0,1],!qo(e,wi,bi,Ei,Bs))?!1:(Gs.crossVectors(Gn,Hn),e=[Gs.x,Gs.y,Gs.z],qo(e,wi,bi,Ei,Bs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(An),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const An=[new N,new N,new N,new N,new N,new N,new N,new N],hn=new N,ks=new vi,wi=new N,bi=new N,Ei=new N,Gn=new N,Hn=new N,Qn=new N,rs=new N,Bs=new N,Gs=new N,ti=new N;function qo(s,t,e,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){ti.fromArray(s,o);const a=i.x*Math.abs(ti.x)+i.y*Math.abs(ti.y)+i.z*Math.abs(ti.z),l=t.dot(ti),c=e.dot(ti),d=n.dot(ti);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const gu=new vi,as=new N,Yo=new N;class ns{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):gu.setFromPoints(t).getCenter(n);let i=0;for(let o=0,r=t.length;o<r;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;as.subVectors(t,this.center);const e=as.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(as,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(as.copy(t.center).add(Yo)),this.expandByPoint(as.copy(t.center).sub(Yo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Cn=new N,$o=new N,Hs=new N,Vn=new N,Zo=new N,Vs=new N,Jo=new N;class Tc{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){$o.copy(t).add(e).multiplyScalar(.5),Hs.copy(e).sub(t).normalize(),Vn.copy(this.origin).sub($o);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Hs),a=Vn.dot(this.direction),l=-Vn.dot(Hs),c=Vn.lengthSq(),d=Math.abs(1-r*r);let h,u,f,g;if(d>0)if(h=r*l-a,u=r*a-l,g=o*d,h>=0)if(u>=-g)if(u<=g){const v=1/d;h*=v,u*=v,f=h*(h+r*u+2*a)+u*(r*h+u+2*l)+c}else u=o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+c;else u=-o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-r*o+a)),u=h>0?-o:Math.min(Math.max(-o,-l),o),f=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-o,-l),o),f=u*(u+2*l)+c):(h=Math.max(0,-(r*o+a)),u=h>0?o:Math.min(Math.max(-o,-l),o),f=-h*h+u*(u+2*l)+c);else u=r>0?-o:o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy($o).addScaledVector(Hs,u),f}intersectSphere(t,e){Cn.subVectors(t.center,this.origin);const n=Cn.dot(this.direction),i=Cn.dot(Cn)-n*n,o=t.radius*t.radius;if(i>o)return null;const r=Math.sqrt(o-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,r,a,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),d>=0?(o=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(o=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),h>=0?(a=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,n,i,o){Zo.subVectors(e,t),Vs.subVectors(n,t),Jo.crossVectors(Zo,Vs);let r=this.direction.dot(Jo),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Vn.subVectors(this.origin,t);const l=a*this.direction.dot(Vs.crossVectors(Vn,Vs));if(l<0)return null;const c=a*this.direction.dot(Zo.cross(Vn));if(c<0||l+c>r)return null;const d=-a*Vn.dot(Jo);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ne{constructor(t,e,n,i,o,r,a,l,c,d,h,u,f,g,v,m){ne.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c,d,h,u,f,g,v,m)}set(t,e,n,i,o,r,a,l,c,d,h,u,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=o,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ne().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ti.setFromMatrixColumn(t,0).length(),o=1/Ti.setFromMatrixColumn(t,1).length(),r=1/Ti.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const u=r*d,f=r*h,g=a*d,v=a*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=f+g*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*d,f=l*h,g=c*d,v=c*h;e[0]=u+v*a,e[4]=g*a-f,e[8]=r*c,e[1]=r*h,e[5]=r*d,e[9]=-a,e[2]=f*a-g,e[6]=v+u*a,e[10]=r*l}else if(t.order==="ZXY"){const u=l*d,f=l*h,g=c*d,v=c*h;e[0]=u-v*a,e[4]=-r*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*d,e[9]=v-u*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const u=r*d,f=r*h,g=a*d,v=a*h;e[0]=l*d,e[4]=g*c-f,e[8]=u*c+v,e[1]=l*h,e[5]=v*c+u,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,f=r*c,g=a*l,v=a*c;e[0]=l*d,e[4]=v-u*h,e[8]=g*h+f,e[1]=h,e[5]=r*d,e[9]=-a*d,e[2]=-c*d,e[6]=f*h+g,e[10]=u-v*h}else if(t.order==="XZY"){const u=r*l,f=r*c,g=a*l,v=a*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+v,e[5]=r*d,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*d,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vu,t,xu)}lookAt(t,e,n){const i=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),Wn.crossVectors(n,Ke),Wn.lengthSq()===0&&(Math.abs(n.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),Wn.crossVectors(n,Ke)),Wn.normalize(),Ws.crossVectors(Ke,Wn),i[0]=Wn.x,i[4]=Ws.x,i[8]=Ke.x,i[1]=Wn.y,i[5]=Ws.y,i[9]=Ke.y,i[2]=Wn.z,i[6]=Ws.z,i[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],_=n[7],x=n[11],E=n[15],w=i[0],A=i[4],C=i[8],S=i[12],M=i[1],T=i[5],U=i[9],F=i[13],I=i[2],D=i[6],O=i[10],H=i[14],P=i[3],k=i[7],V=i[11],J=i[15];return o[0]=r*w+a*M+l*I+c*P,o[4]=r*A+a*T+l*D+c*k,o[8]=r*C+a*U+l*O+c*V,o[12]=r*S+a*F+l*H+c*J,o[1]=d*w+h*M+u*I+f*P,o[5]=d*A+h*T+u*D+f*k,o[9]=d*C+h*U+u*O+f*V,o[13]=d*S+h*F+u*H+f*J,o[2]=g*w+v*M+m*I+p*P,o[6]=g*A+v*T+m*D+p*k,o[10]=g*C+v*U+m*O+p*V,o[14]=g*S+v*F+m*H+p*J,o[3]=y*w+_*M+x*I+E*P,o[7]=y*A+_*T+x*D+E*k,o[11]=y*C+_*U+x*O+E*V,o[15]=y*S+_*F+x*H+E*J,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+o*l*h-i*c*h-o*a*u+n*c*u+i*a*f-n*l*f)+v*(+e*l*f-e*c*u+o*r*u-i*r*f+i*c*d-o*l*d)+m*(+e*c*h-e*a*f-o*r*h+n*r*f+o*a*d-n*c*d)+p*(-i*a*d-e*l*h+e*a*u+i*r*h-n*r*u+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],y=h*m*c-v*u*c+v*l*f-a*m*f-h*l*p+a*u*p,_=g*u*c-d*m*c-g*l*f+r*m*f+d*l*p-r*u*p,x=d*v*c-g*h*c+g*a*f-r*v*f-d*a*p+r*h*p,E=g*h*l-d*v*l-g*a*u+r*v*u+d*a*m-r*h*m,w=e*y+n*_+i*x+o*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return t[0]=y*A,t[1]=(v*u*o-h*m*o-v*i*f+n*m*f+h*i*p-n*u*p)*A,t[2]=(a*m*o-v*l*o+v*i*c-n*m*c-a*i*p+n*l*p)*A,t[3]=(h*l*o-a*u*o-h*i*c+n*u*c+a*i*f-n*l*f)*A,t[4]=_*A,t[5]=(d*m*o-g*u*o+g*i*f-e*m*f-d*i*p+e*u*p)*A,t[6]=(g*l*o-r*m*o-g*i*c+e*m*c+r*i*p-e*l*p)*A,t[7]=(r*u*o-d*l*o+d*i*c-e*u*c-r*i*f+e*l*f)*A,t[8]=x*A,t[9]=(g*h*o-d*v*o-g*n*f+e*v*f+d*n*p-e*h*p)*A,t[10]=(r*v*o-g*a*o+g*n*c-e*v*c-r*n*p+e*a*p)*A,t[11]=(d*a*o-r*h*o-d*n*c+e*h*c+r*n*f-e*a*f)*A,t[12]=E*A,t[13]=(d*v*i-g*h*i+g*n*u-e*v*u-d*n*m+e*h*m)*A,t[14]=(g*a*i-r*v*i-g*n*l+e*v*l+r*n*m-e*a*m)*A,t[15]=(r*h*i-d*a*i+d*n*l-e*h*l-r*n*u+e*a*u)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,d=o*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,d*a+n,d*l-i*r,0,c*l-i*a,d*l+i*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,r){return this.set(1,n,o,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,d=r+r,h=a+a,u=o*c,f=o*d,g=o*h,v=r*d,m=r*h,p=a*h,y=l*c,_=l*d,x=l*h,E=n.x,w=n.y,A=n.z;return i[0]=(1-(v+p))*E,i[1]=(f+x)*E,i[2]=(g-_)*E,i[3]=0,i[4]=(f-x)*w,i[5]=(1-(u+p))*w,i[6]=(m+y)*w,i[7]=0,i[8]=(g+_)*A,i[9]=(m-y)*A,i[10]=(1-(u+v))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let o=Ti.set(i[0],i[1],i[2]).length();const r=Ti.set(i[4],i[5],i[6]).length(),a=Ti.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),t.x=i[12],t.y=i[13],t.z=i[14],un.copy(this);const c=1/o,d=1/r,h=1/a;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=d,un.elements[5]*=d,un.elements[6]*=d,un.elements[8]*=h,un.elements[9]*=h,un.elements[10]*=h,e.setFromRotationMatrix(un),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,i,o,r,a=On){const l=this.elements,c=2*o/(e-t),d=2*o/(n-i),h=(e+t)/(e-t),u=(n+i)/(n-i);let f,g;if(a===On)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===Co)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,o,r,a=On){const l=this.elements,c=1/(e-t),d=1/(n-i),h=1/(r-o),u=(e+t)*c,f=(n+i)*d;let g,v;if(a===On)g=(r+o)*h,v=-2*h;else if(a===Co)g=o*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ti=new N,un=new ne,vu=new N(0,0,0),xu=new N(1,1,1),Wn=new N,Ws=new N,Ke=new N,Ya=new ne,$a=new bn;class mn{constructor(t=0,e=0,n=0,i=mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,o=i[0],r=i[4],a=i[8],l=i[1],c=i[5],d=i[9],h=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-te(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ya.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ya,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $a.setFromEuler(this),this.setFromQuaternion($a,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mn.DEFAULT_ORDER="XYZ";class Ac{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _u=0;const Za=new N,Ai=new bn,Rn=new ne,Xs=new N,ls=new N,Mu=new N,yu=new bn,Ja=new N(1,0,0),Ka=new N(0,1,0),ja=new N(0,0,1),Qa={type:"added"},Su={type:"removed"},Ci={type:"childadded",child:null},Ko={type:"childremoved",child:null};class we extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=we.DEFAULT_UP.clone();const t=new N,e=new mn,n=new bn,i=new N(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ne},normalMatrix:{value:new jt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=we.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ac,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.premultiply(Ai),this}rotateX(t){return this.rotateOnAxis(Ja,t)}rotateY(t){return this.rotateOnAxis(Ka,t)}rotateZ(t){return this.rotateOnAxis(ja,t)}translateOnAxis(t,e){return Za.copy(t).applyQuaternion(this.quaternion),this.position.add(Za.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ja,t)}translateY(t){return this.translateOnAxis(Ka,t)}translateZ(t){return this.translateOnAxis(ja,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xs.copy(t):Xs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(ls,Xs,this.up):Rn.lookAt(Xs,ls,this.up),this.quaternion.setFromRotationMatrix(Rn),i&&(Rn.extractRotation(i.matrixWorld),Ai.setFromRotationMatrix(Rn),this.quaternion.premultiply(Ai.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qa),Ci.child=t,this.dispatchEvent(Ci),Ci.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Su),Ko.child=t,this.dispatchEvent(Ko),Ko.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qa),Ci.child=t,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,t,Mu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,yu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];o(t.shapes,h)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));i.material=a}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),d=r(t.images),h=r(t.shapes),u=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}we.DEFAULT_UP=new N(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const dn=new N,Pn=new N,jo=new N,Ln=new N,Ri=new N,Pi=new N,tl=new N,Qo=new N,tr=new N,er=new N,nr=new me,ir=new me,sr=new me;class rn{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),dn.subVectors(t,e),i.cross(dn);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){dn.subVectors(i,e),Pn.subVectors(n,e),jo.subVectors(t,e);const r=dn.dot(dn),a=dn.dot(Pn),l=dn.dot(jo),c=Pn.dot(Pn),d=Pn.dot(jo),h=r*c-a*a;if(h===0)return o.set(0,0,0),null;const u=1/h,f=(c*l-a*d)*u,g=(r*d-a*l)*u;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,n,i,o,r,a,l){return this.getBarycoord(t,e,n,i,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Ln.x),l.addScaledVector(r,Ln.y),l.addScaledVector(a,Ln.z),l)}static getInterpolatedAttribute(t,e,n,i,o,r){return nr.setScalar(0),ir.setScalar(0),sr.setScalar(0),nr.fromBufferAttribute(t,e),ir.fromBufferAttribute(t,n),sr.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(nr,o.x),r.addScaledVector(ir,o.y),r.addScaledVector(sr,o.z),r}static isFrontFacing(t,e,n,i){return dn.subVectors(n,e),Pn.subVectors(t,e),dn.cross(Pn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),dn.cross(Pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return rn.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,o=this.c;let r,a;Ri.subVectors(i,n),Pi.subVectors(o,n),Qo.subVectors(t,n);const l=Ri.dot(Qo),c=Pi.dot(Qo);if(l<=0&&c<=0)return e.copy(n);tr.subVectors(t,i);const d=Ri.dot(tr),h=Pi.dot(tr);if(d>=0&&h<=d)return e.copy(i);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(n).addScaledVector(Ri,r);er.subVectors(t,o);const f=Ri.dot(er),g=Pi.dot(er);if(g>=0&&f<=g)return e.copy(o);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Pi,a);const m=d*g-f*h;if(m<=0&&h-d>=0&&f-g>=0)return tl.subVectors(o,i),a=(h-d)/(h-d+(f-g)),e.copy(i).addScaledVector(tl,a);const p=1/(m+v+u);return r=v*p,a=u*p,e.copy(n).addScaledVector(Ri,r).addScaledVector(Pi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Cc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},qs={h:0,s:0,l:0};function or(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class G{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=re.workingColorSpace){if(t=Ta(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=or(r,o,t+1/3),this.g=or(r,o,t),this.b=or(r,o,t-1/3)}return re.toWorkingColorSpace(this,i),this}setStyle(t,e=Be){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){const n=Cc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}copyLinearToSRGB(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return re.fromWorkingColorSpace(ke.copy(this),t),Math.round(te(ke.r*255,0,255))*65536+Math.round(te(ke.g*255,0,255))*256+Math.round(te(ke.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(ke.copy(this),e);const n=ke.r,i=ke.g,o=ke.b,r=Math.max(n,i,o),a=Math.min(n,i,o);let l,c;const d=(a+r)/2;if(a===r)l=0,c=0;else{const h=r-a;switch(c=d<=.5?h/(r+a):h/(2-r-a),r){case n:l=(i-o)/h+(i<o?6:0);break;case i:l=(o-n)/h+2;break;case o:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=Be){re.fromWorkingColorSpace(ke.copy(this),t);const e=ke.r,n=ke.g,i=ke.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(qs);const n=Ss(Xn.h,qs.h,e),i=Ss(Xn.s,qs.s,e),o=Ss(Xn.l,qs.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ke=new G;G.NAMES=Cc;let wu=0;class xi extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=wn(),this.name="",this.type="Material",this.blending=Hi,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tr,this.blendDst=Ar,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ba,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yi,this.stencilZFail=yi,this.stencilZPass=yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Tr&&(n.blendSrc=this.blendSrc),this.blendDst!==Ar&&(n.blendDst=this.blendDst),this.blendEquation!==ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ba&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=i(t.textures),r=i(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _i extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new G(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ee=new N,Ys=new At;let bu=0;class fe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ha,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ys.fromBufferAttribute(this,e),Ys.applyMatrix3(t),this.setXY(e,Ys.x,Ys.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),o=de(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ha&&(t.usage=this.usage),t}}class Rc extends fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Pc extends fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ue extends fe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Eu=0;const on=new ne,rr=new we,Li=new N,je=new vi,cs=new vi,Ie=new N;class Me extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bc(t)?Pc:Rc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new jt().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return rr.lookAt(t),rr.updateMatrix(),this.applyMatrix4(rr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,o=t.length;i<o;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ue(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const o=e[n];je.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,je.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];cs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ie.addVectors(je.min,cs.min),je.expandByPoint(Ie),Ie.addVectors(je.max,cs.max),je.expandByPoint(Ie)):(je.expandByPoint(cs.min),je.expandByPoint(cs.max))}je.getCenter(n);let i=0;for(let o=0,r=t.count;o<r;o++)Ie.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(Ie));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Ie.fromBufferAttribute(a,c),l&&(Li.fromBufferAttribute(t,c),Ie.add(Li)),i=Math.max(i,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fe(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new N,l[C]=new N;const c=new N,d=new N,h=new N,u=new At,f=new At,g=new At,v=new N,m=new N;function p(C,S,M){c.fromBufferAttribute(n,C),d.fromBufferAttribute(n,S),h.fromBufferAttribute(n,M),u.fromBufferAttribute(o,C),f.fromBufferAttribute(o,S),g.fromBufferAttribute(o,M),d.sub(c),h.sub(c),f.sub(u),g.sub(u);const T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(T),m.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(T),a[C].add(v),a[S].add(v),a[M].add(v),l[C].add(m),l[S].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,S=y.length;C<S;++C){const M=y[C],T=M.start,U=M.count;for(let F=T,I=T+U;F<I;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const _=new N,x=new N,E=new N,w=new N;function A(C){E.fromBufferAttribute(i,C),w.copy(E);const S=a[C];_.copy(S),_.sub(E.multiplyScalar(E.dot(S))).normalize(),x.crossVectors(w,S);const T=x.dot(l[C])<0?-1:1;r.setXYZW(C,_.x,_.y,_.z,T)}for(let C=0,S=y.length;C<S;++C){const M=y[C],T=M.start,U=M.count;for(let F=T,I=T+U;F<I;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new N,o=new N,r=new N,a=new N,l=new N,c=new N,d=new N,h=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),d.subVectors(r,o),h.subVectors(i,o),d.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(d),l.add(d),c.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,o),h.subVectors(i,o),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(a,l){const c=a.array,d=a.itemSize,h=a.normalized,u=new c.constructor(l.length*d);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*d;for(let p=0;p<d;p++)u[g++]=c[f++]}return new fe(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Me,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let d=0,h=c.length;d<h;d++){const u=c[d],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const f=c[h];d.push(f.toJSON(t.data))}d.length>0&&(i[l]=d,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const d=i[c];this.setAttribute(c,d.clone(e))}const o=t.morphAttributes;for(const c in o){const d=[],h=o[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,d=r.length;c<d;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const el=new ne,ei=new Tc,$s=new ns,nl=new N,Zs=new N,Js=new N,Ks=new N,ar=new N,js=new N,il=new N,Qs=new N;class St extends we{constructor(t=new Me,e=new _i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(o&&a){js.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const d=a[l],h=o[l];d!==0&&(ar.fromBufferAttribute(h,t),r?js.addScaledVector(ar,d):js.addScaledVector(ar.sub(e),d))}e.add(js)}return e}raycast(t,e){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(o),ei.copy(t.ray).recast(t.near),!($s.containsPoint(ei.origin)===!1&&(ei.intersectSphere($s,nl)===null||ei.origin.distanceToSquared(nl)>(t.far-t.near)**2))&&(el.copy(o).invert(),ei.copy(t.ray).applyMatrix4(el),!(n.boundingBox!==null&&ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ei)))}_computeIntersections(t,e,n){let i;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,d=o.attributes.uv1,h=o.attributes.normal,u=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=r[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,E=_;x<E;x+=3){const w=a.getX(x),A=a.getX(x+1),C=a.getX(x+2);i=to(this,p,t,n,c,d,h,w,A,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);i=to(this,r,t,n,c,d,h,y,_,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=r[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,E=_;x<E;x+=3){const w=x,A=x+1,C=x+2;i=to(this,p,t,n,c,d,h,w,A,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=m,_=m+1,x=m+2;i=to(this,r,t,n,c,d,h,y,_,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Tu(s,t,e,n,i,o,r,a){let l;if(t.side===Ye?l=n.intersectTriangle(r,o,i,!0,a):l=n.intersectTriangle(i,o,r,t.side===Jn,a),l===null)return null;Qs.copy(a),Qs.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Qs);return c<e.near||c>e.far?null:{distance:c,point:Qs.clone(),object:s}}function to(s,t,e,n,i,o,r,a,l,c){s.getVertexPosition(a,Zs),s.getVertexPosition(l,Js),s.getVertexPosition(c,Ks);const d=Tu(s,t,e,n,Zs,Js,Ks,il);if(d){const h=new N;rn.getBarycoord(il,Zs,Js,Ks,h),i&&(d.uv=rn.getInterpolatedAttribute(i,a,l,c,h,new At)),o&&(d.uv1=rn.getInterpolatedAttribute(o,a,l,c,h,new At)),r&&(d.normal=rn.getInterpolatedAttribute(r,a,l,c,h,new N),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new N,materialIndex:0};rn.getNormal(Zs,Js,Ks,u.normal),d.face=u,d.barycoord=h}return d}class Vt extends Me{constructor(t=1,e=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};const a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],d=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,o,4),g("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(h,2));function g(v,m,p,y,_,x,E,w,A,C,S){const M=x/A,T=E/C,U=x/2,F=E/2,I=w/2,D=A+1,O=C+1;let H=0,P=0;const k=new N;for(let V=0;V<O;V++){const J=V*T-F;for(let et=0;et<D;et++){const xt=et*M-U;k[v]=xt*y,k[m]=J*_,k[p]=I,c.push(k.x,k.y,k.z),k[v]=0,k[m]=0,k[p]=w>0?1:-1,d.push(k.x,k.y,k.z),h.push(et/A),h.push(1-V/C),H+=1}}for(let V=0;V<C;V++)for(let J=0;J<A;J++){const et=u+J+D*V,xt=u+J+D*(V+1),q=u+(J+1)+D*(V+1),W=u+(J+1)+D*V;l.push(et,xt,W),l.push(xt,q,W),P+=6}a.addGroup(f,P,S),f+=P,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ji(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function qe(s){const t={};for(let e=0;e<s.length;e++){const n=Ji(s[e]);for(const i in n)t[i]=n[i]}return t}function Au(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Lc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const Cu={clone:Ji,merge:qe};var Ru=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gn extends xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ru,this.fragmentShader=Pu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ji(t.uniforms),this.uniformsGroups=Au(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Dc extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=On}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qn=new N,sl=new At,ol=new At;class Ze extends Dc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Zi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ys*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zi*2*Math.atan(Math.tan(ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,sl,ol),e.subVectors(ol,sl)}setViewOffset(t,e,n,i,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ys*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Di=-90,Ii=1;class Lu extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ze(Di,Ii,t,e);i.layers=this.layers,this.add(i);const o=new Ze(Di,Ii,t,e);o.layers=this.layers,this.add(o);const r=new Ze(Di,Ii,t,e);r.layers=this.layers,this.add(r);const a=new Ze(Di,Ii,t,e);a.layers=this.layers,this.add(a);const l=new Ze(Di,Ii,t,e);l.layers=this.layers,this.add(l);const c=new Ze(Di,Ii,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Co)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,o),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ic extends He{constructor(t=[],e=qi,n,i,o,r,a,l,c,d){super(t,e,n,i,o,r,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Du extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ic(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Vt(5,5,5),o=new gn({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:Yn});o.uniforms.tEquirect.value=e;const r=new St(i,o),a=e.minFilter;return e.minFilter===di&&(e.minFilter=yn),new Lu(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(o)}}class ee extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Iu={type:"move"};class lr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Iu)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ca{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new G(t),this.density=e}clone(){return new Ca(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Fu extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Uu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ha,this.updateRanges=[],this.version=0,this.uuid=wn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,o=this.stride;i<o;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xe=new N;class Po{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),o=de(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return new fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Po(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Fc extends xi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new G(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Fi;const hs=new N,Ui=new N,Ni=new N,Oi=new At,us=new At,Uc=new ne,eo=new N,ds=new N,no=new N,rl=new At,cr=new At,al=new At;class Nu extends we{constructor(t=new Fc){if(super(),this.isSprite=!0,this.type="Sprite",Fi===void 0){Fi=new Me;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Uu(e,5);Fi.setIndex([0,1,2,0,2,3]),Fi.setAttribute("position",new Po(n,3,0,!1)),Fi.setAttribute("uv",new Po(n,2,3,!1))}this.geometry=Fi,this.material=t,this.center=new At(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ui.setFromMatrixScale(this.matrixWorld),Uc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ni.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ui.multiplyScalar(-Ni.z);const n=this.material.rotation;let i,o;n!==0&&(o=Math.cos(n),i=Math.sin(n));const r=this.center;io(eo.set(-.5,-.5,0),Ni,r,Ui,i,o),io(ds.set(.5,-.5,0),Ni,r,Ui,i,o),io(no.set(.5,.5,0),Ni,r,Ui,i,o),rl.set(0,0),cr.set(1,0),al.set(1,1);let a=t.ray.intersectTriangle(eo,ds,no,!1,hs);if(a===null&&(io(ds.set(-.5,.5,0),Ni,r,Ui,i,o),cr.set(0,1),a=t.ray.intersectTriangle(eo,no,ds,!1,hs),a===null))return;const l=t.ray.origin.distanceTo(hs);l<t.near||l>t.far||e.push({distance:l,point:hs.clone(),uv:rn.getInterpolation(hs,eo,ds,no,rl,cr,al,new At),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function io(s,t,e,n,i,o){Oi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(us.x=o*Oi.x-i*Oi.y,us.y=i*Oi.x+o*Oi.y):us.copy(Oi),s.copy(t),s.x+=us.x,s.y+=us.y,s.applyMatrix4(Uc)}class Ou extends He{constructor(t=null,e=1,n=1,i,o,r,a,l,c=Qe,d=Qe,h,u){super(null,r,a,l,c,d,i,o,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ll extends fe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const zi=new ne,cl=new ne,so=[],hl=new vi,zu=new ne,fs=new St,ps=new ns;class Un extends St{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ll(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,zu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zi),hl.copy(t.boundingBox).applyMatrix4(zi),this.boundingBox.union(hl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zi),ps.copy(t.boundingSphere).applyMatrix4(zi),this.boundingSphere.union(ps)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(fs.geometry=this.geometry,fs.material=this.material,fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ps.copy(this.boundingSphere),ps.applyMatrix4(n),t.ray.intersectsSphere(ps)!==!1))for(let o=0;o<i;o++){this.getMatrixAt(o,zi),cl.multiplyMatrices(n,zi),fs.matrixWorld=cl,fs.raycast(t,so);for(let r=0,a=so.length;r<a;r++){const l=so[r];l.instanceId=o,l.object=this,e.push(l)}so.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ll(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ou(new Float32Array(i*this.count),i,this.count,Sa,Sn));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=i*t;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const hr=new N,ku=new N,Bu=new jt;class ai{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=hr.subVectors(n,e).cross(ku.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(hr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Bu.getNormalMatrix(t),i=this.coplanarPoint(hr).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ni=new ns,oo=new N;class Ra{constructor(t=new ai,e=new ai,n=new ai,i=new ai,o=new ai,r=new ai){this.planes=[t,e,n,i,o,r]}set(t,e,n,i,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On){const n=this.planes,i=t.elements,o=i[0],r=i[1],a=i[2],l=i[3],c=i[4],d=i[5],h=i[6],u=i[7],f=i[8],g=i[9],v=i[10],m=i[11],p=i[12],y=i[13],_=i[14],x=i[15];if(n[0].setComponents(l-o,u-c,m-f,x-p).normalize(),n[1].setComponents(l+o,u+c,m+f,x+p).normalize(),n[2].setComponents(l+r,u+d,m+g,x+y).normalize(),n[3].setComponents(l-r,u-d,m-g,x-y).normalize(),n[4].setComponents(l-a,u-h,m-v,x-_).normalize(),e===On)n[5].setComponents(l+a,u+h,m+v,x+_).normalize();else if(e===Co)n[5].setComponents(a,h,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(t){return ni.center.set(0,0,0),ni.radius=.7071067811865476,ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(oo.x=i.normal.x>0?t.max.x:t.min.x,oo.y=i.normal.y>0?t.max.y:t.min.y,oo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(oo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Nc extends xi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new G(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Lo=new N,Do=new N,ul=new ne,ms=new Tc,ro=new ns,ur=new N,dl=new N;class Gu extends we{constructor(t=new Me,e=new Nc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,o=e.count;i<o;i++)Lo.fromBufferAttribute(e,i-1),Do.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Lo.distanceTo(Do);t.setAttribute("lineDistance",new ue(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(i),ro.radius+=o,t.ray.intersectsSphere(ro)===!1)return;ul.copy(i).invert(),ms.copy(t.ray).applyMatrix4(ul);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=c){const p=d.getX(v),y=d.getX(v+1),_=ao(this,t,ms,l,p,y,v);_&&e.push(_)}if(this.isLineLoop){const v=d.getX(g-1),m=d.getX(f),p=ao(this,t,ms,l,v,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=c){const p=ao(this,t,ms,l,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=ao(this,t,ms,l,g-1,f,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function ao(s,t,e,n,i,o,r){const a=s.geometry.attributes.position;if(Lo.fromBufferAttribute(a,i),Do.fromBufferAttribute(a,o),e.distanceSqToSegment(Lo,Do,ur,dl)>n)return;ur.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(ur);if(!(c<t.near||c>t.far))return{distance:c,point:dl.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}const fl=new N,pl=new N;class Hu extends Gu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,o=e.count;i<o;i+=2)fl.fromBufferAttribute(e,i),pl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+fl.distanceTo(pl);t.setAttribute("lineDistance",new ue(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ae extends He{constructor(t,e,n,i,o,r,a,l,c){super(t,e,n,i,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Oc extends He{constructor(t,e,n=fi,i,o,r,a=Qe,l=Qe,c,d=Ps){if(d!==Ps&&d!==Ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,i,o,r,a,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Aa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class En{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(i),e.push(o),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(o-1);const d=n[i],u=n[i+1]-d,f=(r-d)/u;return(i+f)/(o-1)}getTangent(t,e){let i=t-1e-4,o=t+1e-4;i<0&&(i=0),o>1&&(o=1);const r=this.getPoint(i),a=this.getPoint(o),l=e||(r.isVector2?new At:new N);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new N,i=[],o=[],r=[],a=new N,l=new ne;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new N)}o[0]=new N,r[0]=new N;let c=Number.MAX_VALUE;const d=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],a),r[0].crossVectors(i[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(te(i[f-1].dot(i[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,g))}r[f].crossVectors(i[f],o[f])}if(e===!0){let f=Math.acos(te(o[0].dot(o[t]),-1,1));f/=t,i[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),r[g].crossVectors(i[g],o[g])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Pa extends En{constructor(t=0,e=0,n=1,i=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new At){const n=e,i=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(r?o=0:o=i),this.aClockwise===!0&&!r&&(o===i?o=-i:o=o-i);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*d-f*h+this.aX,c=u*h+f*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Vu extends Pa{constructor(t,e,n,i,o,r){super(t,e,n,n,i,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function La(){let s=0,t=0,e=0,n=0;function i(o,r,a,l){s=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){i(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,d,h){let u=(r-o)/c-(a-o)/(c+d)+(a-r)/d,f=(a-r)/d-(l-r)/(d+h)+(l-a)/h;u*=d,f*=d,i(r,a,u,f)},calc:function(o){const r=o*o,a=r*o;return s+t*o+e*r+n*a}}}const lo=new N,dr=new La,fr=new La,pr=new La;class Wu extends En{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){const n=e,i=this.points,o=i.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,d;this.closed||a>0?c=i[(a-1)%o]:(lo.subVectors(i[0],i[1]).add(i[0]),c=lo);const h=i[a%o],u=i[(a+1)%o];if(this.closed||a+2<o?d=i[(a+2)%o]:(lo.subVectors(i[o-1],i[o-2]).add(i[o-1]),d=lo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(d),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),dr.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,g,v,m),fr.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,g,v,m),pr.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,g,v,m)}else this.curveType==="catmullrom"&&(dr.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),fr.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),pr.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return n.set(dr.calc(l),fr.calc(l),pr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ml(s,t,e,n,i){const o=(n-t)*.5,r=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*s+e}function Xu(s,t){const e=1-s;return e*e*t}function qu(s,t){return 2*(1-s)*s*t}function Yu(s,t){return s*s*t}function ws(s,t,e,n){return Xu(s,t)+qu(s,e)+Yu(s,n)}function $u(s,t){const e=1-s;return e*e*e*t}function Zu(s,t){const e=1-s;return 3*e*e*s*t}function Ju(s,t){return 3*(1-s)*s*s*t}function Ku(s,t){return s*s*s*t}function bs(s,t,e,n,i){return $u(s,t)+Zu(s,e)+Ju(s,n)+Ku(s,i)}class zc extends En{constructor(t=new At,e=new At,n=new At,i=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new At){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(bs(t,i.x,o.x,r.x,a.x),bs(t,i.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ju extends En{constructor(t=new N,e=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(bs(t,i.x,o.x,r.x,a.x),bs(t,i.y,o.y,r.y,a.y),bs(t,i.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kc extends En{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qu extends En{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bc extends En{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(ws(t,i.x,o.x,r.x),ws(t,i.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class td extends En{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(ws(t,i.x,o.x,r.x),ws(t,i.y,o.y,r.y),ws(t,i.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gc extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){const n=e,i=this.points,o=(i.length-1)*t,r=Math.floor(o),a=o-r,l=i[r===0?r:r-1],c=i[r],d=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(ml(a,l.x,c.x,d.x,h.x),ml(a,l.y,c.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new At().fromArray(i))}return this}}var ua=Object.freeze({__proto__:null,ArcCurve:Vu,CatmullRomCurve3:Wu,CubicBezierCurve:zc,CubicBezierCurve3:ju,EllipseCurve:Pa,LineCurve:kc,LineCurve3:Qu,QuadraticBezierCurve:Bc,QuadraticBezierCurve3:td,SplineCurve:Gc});class ed extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ua[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let o=0;for(;o<i.length;){if(i[o]>=n){const r=i[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,o=this.curves;i<o.length;i++){const r=o[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ua[i.type]().fromJSON(i))}return this}}class da extends ed{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new kc(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const o=new Bc(this.currentPoint.clone(),new At(t,e),new At(n,i));return this.curves.push(o),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,o,r){const a=new zc(this.currentPoint.clone(),new At(t,e),new At(n,i),new At(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Gc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,o,r),this}absarc(t,e,n,i,o,r){return this.absellipse(t,e,n,n,i,o,r),this}ellipse(t,e,n,i,o,r,a,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,n,i,o,r,a,l),this}absellipse(t,e,n,i,o,r,a,l){const c=new Pa(t,e,n,i,o,r,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Te extends Me{constructor(t=1,e=1,n=1,i=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),o=Math.floor(o);const d=[],h=[],u=[],f=[];let g=0;const v=[],m=n/2;let p=0;y(),r===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(d),this.setAttribute("position",new ue(h,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(f,2));function y(){const x=new N,E=new N;let w=0;const A=(e-t)/n;for(let C=0;C<=o;C++){const S=[],M=C/o,T=M*(e-t)+t;for(let U=0;U<=i;U++){const F=U/i,I=F*l+a,D=Math.sin(I),O=Math.cos(I);E.x=T*D,E.y=-M*n+m,E.z=T*O,h.push(E.x,E.y,E.z),x.set(D,A,O).normalize(),u.push(x.x,x.y,x.z),f.push(F,1-M),S.push(g++)}v.push(S)}for(let C=0;C<i;C++)for(let S=0;S<o;S++){const M=v[S][C],T=v[S+1][C],U=v[S+1][C+1],F=v[S][C+1];(t>0||S!==0)&&(d.push(M,T,F),w+=3),(e>0||S!==o-1)&&(d.push(T,U,F),w+=3)}c.addGroup(p,w,0),p+=w}function _(x){const E=g,w=new At,A=new N;let C=0;const S=x===!0?t:e,M=x===!0?1:-1;for(let U=1;U<=i;U++)h.push(0,m*M,0),u.push(0,M,0),f.push(.5,.5),g++;const T=g;for(let U=0;U<=i;U++){const I=U/i*l+a,D=Math.cos(I),O=Math.sin(I);A.x=S*O,A.y=m*M,A.z=S*D,h.push(A.x,A.y,A.z),u.push(0,M,0),w.x=D*.5+.5,w.y=O*.5*M+.5,f.push(w.x,w.y),g++}for(let U=0;U<i;U++){const F=E+U,I=T+U;x===!0?d.push(I,I+1,F):d.push(I+1,I,F),C+=3}c.addGroup(p,C,x===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Te(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Uo extends Me{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const o=[],r=[];a(i),c(n),d(),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(o.slice(),3)),this.setAttribute("uv",new ue(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const _=new N,x=new N,E=new N;for(let w=0;w<e.length;w+=3)f(e[w+0],_),f(e[w+1],x),f(e[w+2],E),l(_,x,E,y)}function l(y,_,x,E){const w=E+1,A=[];for(let C=0;C<=w;C++){A[C]=[];const S=y.clone().lerp(x,C/w),M=_.clone().lerp(x,C/w),T=w-C;for(let U=0;U<=T;U++)U===0&&C===w?A[C][U]=S:A[C][U]=S.clone().lerp(M,U/T)}for(let C=0;C<w;C++)for(let S=0;S<2*(w-C)-1;S++){const M=Math.floor(S/2);S%2===0?(u(A[C][M+1]),u(A[C+1][M]),u(A[C][M])):(u(A[C][M+1]),u(A[C+1][M+1]),u(A[C+1][M]))}}function c(y){const _=new N;for(let x=0;x<o.length;x+=3)_.x=o[x+0],_.y=o[x+1],_.z=o[x+2],_.normalize().multiplyScalar(y),o[x+0]=_.x,o[x+1]=_.y,o[x+2]=_.z}function d(){const y=new N;for(let _=0;_<o.length;_+=3){y.x=o[_+0],y.y=o[_+1],y.z=o[_+2];const x=m(y)/2/Math.PI+.5,E=p(y)/Math.PI+.5;r.push(x,1-E)}g(),h()}function h(){for(let y=0;y<r.length;y+=6){const _=r[y+0],x=r[y+2],E=r[y+4],w=Math.max(_,x,E),A=Math.min(_,x,E);w>.9&&A<.1&&(_<.2&&(r[y+0]+=1),x<.2&&(r[y+2]+=1),E<.2&&(r[y+4]+=1))}}function u(y){o.push(y.x,y.y,y.z)}function f(y,_){const x=y*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function g(){const y=new N,_=new N,x=new N,E=new N,w=new At,A=new At,C=new At;for(let S=0,M=0;S<o.length;S+=9,M+=6){y.set(o[S+0],o[S+1],o[S+2]),_.set(o[S+3],o[S+4],o[S+5]),x.set(o[S+6],o[S+7],o[S+8]),w.set(r[M+0],r[M+1]),A.set(r[M+2],r[M+3]),C.set(r[M+4],r[M+5]),E.copy(y).add(_).add(x).divideScalar(3);const T=m(E);v(w,M+0,y,T),v(A,M+2,_,T),v(C,M+4,x,T)}}function v(y,_,x,E){E<0&&y.x===1&&(r[_]=y.x-1),x.x===0&&x.z===0&&(r[_]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uo(t.vertices,t.indices,t.radius,t.details)}}class Zn extends Uo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Zn(t.radius,t.detail)}}class Ki extends da{constructor(t){super(t),this.uuid=wn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new da().fromJSON(i))}return this}}function nd(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let o=Hc(s,0,i,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c;if(n&&(o=ad(s,t,o,e)),s.length>80*e){a=1/0,l=1/0;let d=-1/0,h=-1/0;for(let u=e;u<i;u+=e){const f=s[u],g=s[u+1];f<a&&(a=f),g<l&&(l=g),f>d&&(d=f),g>h&&(h=g)}c=Math.max(d-a,h-l),c=c!==0?32767/c:0}return Ds(o,r,e,a,l,c,0),r}function Hc(s,t,e,n,i){let o;if(i===xd(s,t,e,n)>0)for(let r=t;r<e;r+=n)o=gl(r/n|0,s[r],s[r+1],o);else for(let r=e-n;r>=t;r-=n)o=gl(r/n|0,s[r],s[r+1],o);return o&&ji(o,o.next)&&(Fs(o),o=o.next),o}function mi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ji(e,e.next)||_e(e.prev,e,e.next)===0)){if(Fs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ds(s,t,e,n,i,o,r){if(!s)return;!r&&o&&dd(s,n,i,o);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(o?sd(s,n,i,o):id(s)){t.push(l.i,s.i,c.i),Fs(s),s=c.next,a=c.next;continue}if(s=c,s===a){r?r===1?(s=od(mi(s),t),Ds(s,t,e,n,i,o,2)):r===2&&rd(s,t,e,n,i,o):Ds(mi(s),t,e,n,i,o,1);break}}}function id(s){const t=s.prev,e=s,n=s.next;if(_e(t,e,n)>=0)return!1;const i=t.x,o=e.x,r=n.x,a=t.y,l=e.y,c=n.y,d=Math.min(i,o,r),h=Math.min(a,l,c),u=Math.max(i,o,r),f=Math.max(a,l,c);let g=n.next;for(;g!==t;){if(g.x>=d&&g.x<=u&&g.y>=h&&g.y<=f&&xs(i,a,o,l,r,c,g.x,g.y)&&_e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function sd(s,t,e,n){const i=s.prev,o=s,r=s.next;if(_e(i,o,r)>=0)return!1;const a=i.x,l=o.x,c=r.x,d=i.y,h=o.y,u=r.y,f=Math.min(a,l,c),g=Math.min(d,h,u),v=Math.max(a,l,c),m=Math.max(d,h,u),p=fa(f,g,t,e,n),y=fa(v,m,t,e,n);let _=s.prevZ,x=s.nextZ;for(;_&&_.z>=p&&x&&x.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==i&&_!==r&&xs(a,d,l,h,c,u,_.x,_.y)&&_e(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==r&&xs(a,d,l,h,c,u,x.x,x.y)&&_e(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==i&&_!==r&&xs(a,d,l,h,c,u,_.x,_.y)&&_e(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==r&&xs(a,d,l,h,c,u,x.x,x.y)&&_e(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function od(s,t){let e=s;do{const n=e.prev,i=e.next.next;!ji(n,i)&&Wc(n,e,e.next,i)&&Is(n,i)&&Is(i,n)&&(t.push(n.i,e.i,i.i),Fs(e),Fs(e.next),e=s=i),e=e.next}while(e!==s);return mi(e)}function rd(s,t,e,n,i,o){let r=s;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&md(r,a)){let l=Xc(r,a);r=mi(r,r.next),l=mi(l,l.next),Ds(r,t,e,n,i,o,0),Ds(l,t,e,n,i,o,0);return}a=a.next}r=r.next}while(r!==s)}function ad(s,t,e,n){const i=[];for(let o=0,r=t.length;o<r;o++){const a=t[o]*n,l=o<r-1?t[o+1]*n:s.length,c=Hc(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(pd(c))}i.sort(ld);for(let o=0;o<i.length;o++)e=cd(i[o],e);return e}function ld(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function cd(s,t){const e=hd(s,t);if(!e)return t;const n=Xc(e,s);return mi(n,n.next),mi(e,e.next)}function hd(s,t){let e=t;const n=s.x,i=s.y;let o=-1/0,r;if(ji(s,e))return e;do{if(ji(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>o&&(o=h,r=e.x<e.next.x?e:e.next,h===n))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,l=r.x,c=r.y;let d=1/0;e=r;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Vc(i<c?n:o,i,l,c,i<c?o:n,i,e.x,e.y)){const h=Math.abs(i-e.y)/(n-e.x);Is(e,s)&&(h<d||h===d&&(e.x>r.x||e.x===r.x&&ud(r,e)))&&(r=e,d=h)}e=e.next}while(e!==a);return r}function ud(s,t){return _e(s.prev,s,t.prev)<0&&_e(t.next,s,s.next)<0}function dd(s,t,e,n){let i=s;do i.z===0&&(i.z=fa(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,fd(i)}function fd(s){let t,e=1;do{let n=s,i;s=null;let o=null;for(t=0;n;){t++;let r=n,a=0;for(let c=0;c<e&&(a++,r=r.nextZ,!!r);c++);let l=e;for(;a>0||l>0&&r;)a!==0&&(l===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,a--):(i=r,r=r.nextZ,l--),o?o.nextZ=i:s=i,i.prevZ=o,o=i;n=r}o.nextZ=null,e*=2}while(t>1);return s}function fa(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function pd(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Vc(s,t,e,n,i,o,r,a){return(i-r)*(t-a)>=(s-r)*(o-a)&&(s-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(i-r)*(n-a)}function xs(s,t,e,n,i,o,r,a){return!(s===r&&t===a)&&Vc(s,t,e,n,i,o,r,a)}function md(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!gd(s,t)&&(Is(s,t)&&Is(t,s)&&vd(s,t)&&(_e(s.prev,s,t.prev)||_e(s,t.prev,t))||ji(s,t)&&_e(s.prev,s,s.next)>0&&_e(t.prev,t,t.next)>0)}function _e(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ji(s,t){return s.x===t.x&&s.y===t.y}function Wc(s,t,e,n){const i=ho(_e(s,t,e)),o=ho(_e(s,t,n)),r=ho(_e(e,n,s)),a=ho(_e(e,n,t));return!!(i!==o&&r!==a||i===0&&co(s,e,t)||o===0&&co(s,n,t)||r===0&&co(e,s,n)||a===0&&co(e,t,n))}function co(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ho(s){return s>0?1:s<0?-1:0}function gd(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Wc(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Is(s,t){return _e(s.prev,s,s.next)<0?_e(s,t,s.next)>=0&&_e(s,s.prev,t)>=0:_e(s,t,s.prev)<0||_e(s,s.next,t)<0}function vd(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,o=(s.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&i<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Xc(s,t){const e=pa(s.i,s.x,s.y),n=pa(t.i,t.x,t.y),i=s.next,o=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function gl(s,t,e,n){const i=pa(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Fs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function pa(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xd(s,t,e,n){let i=0;for(let o=t,r=e-n;o<e;o+=n)i+=(s[r]-s[o])*(s[o+1]+s[r+1]),r=o;return i}class _d{static triangulate(t,e,n=2){return nd(t,e,n)}}class Es{static area(t){const e=t.length;let n=0;for(let i=e-1,o=0;o<e;i=o++)n+=t[i].x*t[o].y-t[o].x*t[i].y;return n*.5}static isClockWise(t){return Es.area(t)<0}static triangulateShape(t,e){const n=[],i=[],o=[];vl(t),xl(n,t);let r=t.length;e.forEach(vl);for(let l=0;l<e.length;l++)i.push(r),r+=e[l].length,xl(n,e[l]);const a=_d.triangulate(n,i);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function vl(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function xl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class gi extends Me{constructor(t=new Ki([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new ue(i,3)),this.setAttribute("uv",new ue(o,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Md;let _,x=!1,E,w,A,C;p&&(_=p.getSpacedPoints(d),x=!0,u=!1,E=p.computeFrenetFrames(d,!1),w=new N,A=new N,C=new N),u||(m=0,f=0,g=0,v=0);const S=a.extractPoints(c);let M=S.shape;const T=S.holes;if(!Es.isClockWise(M)){M=M.reverse();for(let at=0,mt=T.length;at<mt;at++){const ut=T[at];Es.isClockWise(ut)&&(T[at]=ut.reverse())}}function F(at){const ut=10000000000000001e-36;let Ct=at[0];for(let lt=1;lt<=at.length;lt++){const L=lt%at.length,b=at[L],X=b.x-Ct.x,nt=b.y-Ct.y,rt=X*X+nt*nt,Y=Math.max(Math.abs(b.x),Math.abs(b.y),Math.abs(Ct.x),Math.abs(Ct.y)),Mt=ut*Y*Y;if(rt<=Mt){at.splice(L,1),lt--;continue}Ct=b}}F(M),T.forEach(F);const I=T.length,D=M;for(let at=0;at<I;at++){const mt=T[at];M=M.concat(mt)}function O(at,mt,ut){return mt||console.error("THREE.ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(mt,ut)}const H=M.length;function P(at,mt,ut){let Ct,lt,L;const b=at.x-mt.x,X=at.y-mt.y,nt=ut.x-at.x,rt=ut.y-at.y,Y=b*b+X*X,Mt=b*rt-X*nt;if(Math.abs(Mt)>Number.EPSILON){const ct=Math.sqrt(Y),pt=Math.sqrt(nt*nt+rt*rt),Rt=mt.x-X/ct,it=mt.y+b/ct,ht=ut.x-rt/pt,vt=ut.y+nt/pt,yt=((ht-Rt)*rt-(vt-it)*nt)/(b*rt-X*nt);Ct=Rt+b*yt-at.x,lt=it+X*yt-at.y;const _t=Ct*Ct+lt*lt;if(_t<=2)return new At(Ct,lt);L=Math.sqrt(_t/2)}else{let ct=!1;b>Number.EPSILON?nt>Number.EPSILON&&(ct=!0):b<-Number.EPSILON?nt<-Number.EPSILON&&(ct=!0):Math.sign(X)===Math.sign(rt)&&(ct=!0),ct?(Ct=-X,lt=b,L=Math.sqrt(Y)):(Ct=b,lt=X,L=Math.sqrt(Y/2))}return new At(Ct/L,lt/L)}const k=[];for(let at=0,mt=D.length,ut=mt-1,Ct=at+1;at<mt;at++,ut++,Ct++)ut===mt&&(ut=0),Ct===mt&&(Ct=0),k[at]=P(D[at],D[ut],D[Ct]);const V=[];let J,et=k.concat();for(let at=0,mt=I;at<mt;at++){const ut=T[at];J=[];for(let Ct=0,lt=ut.length,L=lt-1,b=Ct+1;Ct<lt;Ct++,L++,b++)L===lt&&(L=0),b===lt&&(b=0),J[Ct]=P(ut[Ct],ut[L],ut[b]);V.push(J),et=et.concat(J)}const xt=[],q=[];for(let at=0;at<m;at++){const mt=at/m,ut=f*Math.cos(mt*Math.PI/2),Ct=g*Math.sin(mt*Math.PI/2)+v;for(let lt=0,L=D.length;lt<L;lt++){const b=O(D[lt],k[lt],Ct);Wt(b.x,b.y,-ut),mt==0&&xt.push(b)}for(let lt=0,L=I;lt<L;lt++){const b=T[lt];J=V[lt];const X=[];for(let nt=0,rt=b.length;nt<rt;nt++){const Y=O(b[nt],J[nt],Ct);Wt(Y.x,Y.y,-ut),mt==0&&X.push(Y)}mt==0&&q.push(X)}}const W=Es.triangulateShape(xt,q),dt=W.length,Q=g+v;for(let at=0;at<H;at++){const mt=u?O(M[at],et[at],Q):M[at];x?(A.copy(E.normals[0]).multiplyScalar(mt.x),w.copy(E.binormals[0]).multiplyScalar(mt.y),C.copy(_[0]).add(A).add(w),Wt(C.x,C.y,C.z)):Wt(mt.x,mt.y,0)}for(let at=1;at<=d;at++)for(let mt=0;mt<H;mt++){const ut=u?O(M[mt],et[mt],Q):M[mt];x?(A.copy(E.normals[at]).multiplyScalar(ut.x),w.copy(E.binormals[at]).multiplyScalar(ut.y),C.copy(_[at]).add(A).add(w),Wt(C.x,C.y,C.z)):Wt(ut.x,ut.y,h/d*at)}for(let at=m-1;at>=0;at--){const mt=at/m,ut=f*Math.cos(mt*Math.PI/2),Ct=g*Math.sin(mt*Math.PI/2)+v;for(let lt=0,L=D.length;lt<L;lt++){const b=O(D[lt],k[lt],Ct);Wt(b.x,b.y,h+ut)}for(let lt=0,L=T.length;lt<L;lt++){const b=T[lt];J=V[lt];for(let X=0,nt=b.length;X<nt;X++){const rt=O(b[X],J[X],Ct);x?Wt(rt.x,rt.y+_[d-1].y,_[d-1].x+ut):Wt(rt.x,rt.y,h+ut)}}}ft(),Gt();function ft(){const at=i.length/3;if(u){let mt=0,ut=H*mt;for(let Ct=0;Ct<dt;Ct++){const lt=W[Ct];Ht(lt[2]+ut,lt[1]+ut,lt[0]+ut)}mt=d+m*2,ut=H*mt;for(let Ct=0;Ct<dt;Ct++){const lt=W[Ct];Ht(lt[0]+ut,lt[1]+ut,lt[2]+ut)}}else{for(let mt=0;mt<dt;mt++){const ut=W[mt];Ht(ut[2],ut[1],ut[0])}for(let mt=0;mt<dt;mt++){const ut=W[mt];Ht(ut[0]+H*d,ut[1]+H*d,ut[2]+H*d)}}n.addGroup(at,i.length/3-at,0)}function Gt(){const at=i.length/3;let mt=0;Dt(D,mt),mt+=D.length;for(let ut=0,Ct=T.length;ut<Ct;ut++){const lt=T[ut];Dt(lt,mt),mt+=lt.length}n.addGroup(at,i.length/3-at,1)}function Dt(at,mt){let ut=at.length;for(;--ut>=0;){const Ct=ut;let lt=ut-1;lt<0&&(lt=at.length-1);for(let L=0,b=d+m*2;L<b;L++){const X=H*L,nt=H*(L+1),rt=mt+Ct+X,Y=mt+lt+X,Mt=mt+lt+nt,ct=mt+Ct+nt;kt(rt,Y,Mt,ct)}}}function Wt(at,mt,ut){l.push(at),l.push(mt),l.push(ut)}function Ht(at,mt,ut){z(at),z(mt),z(ut);const Ct=i.length/3,lt=y.generateTopUV(n,i,Ct-3,Ct-2,Ct-1);le(lt[0]),le(lt[1]),le(lt[2])}function kt(at,mt,ut,Ct){z(at),z(mt),z(Ct),z(mt),z(ut),z(Ct);const lt=i.length/3,L=y.generateSideWallUV(n,i,lt-6,lt-3,lt-2,lt-1);le(L[0]),le(L[1]),le(L[3]),le(L[1]),le(L[2]),le(L[3])}function z(at){i.push(l[at*3+0]),i.push(l[at*3+1]),i.push(l[at*3+2])}function le(at){o.push(at.x),o.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return yd(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ua[i.type]().fromJSON(i)),new gi(n,t.options)}}const Md={generateTopUV:function(s,t,e,n,i){const o=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],d=t[i*3+1];return[new At(o,r),new At(a,l),new At(c,d)]},generateSideWallUV:function(s,t,e,n,i,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],d=t[n*3+1],h=t[n*3+2],u=t[i*3],f=t[i*3+1],g=t[i*3+2],v=t[o*3],m=t[o*3+1],p=t[o*3+2];return Math.abs(a-d)<Math.abs(r-c)?[new At(r,1-l),new At(c,1-h),new At(u,1-g),new At(v,1-p)]:[new At(a,1-l),new At(d,1-h),new At(f,1-g),new At(m,1-p)]}};function yd(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const o=s[n];e.shapes.push(o.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class No extends Uo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new No(t.radius,t.detail)}}class Ge extends Me{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,d=l+1,h=t/a,u=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<d;p++){const y=p*u-r;for(let _=0;_<c;_++){const x=_*h-o;g.push(x,-y,0),v.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const _=y+c*p,x=y+c*(p+1),E=y+1+c*(p+1),w=y+1+c*p;f.push(_,x,w),f.push(x,E,w)}this.setIndex(f),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.width,t.height,t.widthSegments,t.heightSegments)}}class Qi extends Me{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const d=[],h=new N,u=new N,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const y=[],_=p/n;let x=0;p===0&&r===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){const w=E/e;h.x=-t*Math.cos(i+w*o)*Math.sin(r+_*a),h.y=t*Math.cos(r+_*a),h.z=t*Math.sin(i+w*o)*Math.sin(r+_*a),g.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),m.push(w+x,1-_),y.push(c++)}d.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const _=d[p][y+1],x=d[p][y],E=d[p+1][y],w=d[p+1][y+1];(p!==0||r>0)&&f.push(_,x,w),(p!==n-1||l<Math.PI)&&f.push(x,E,w)}this.setIndex(f),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Oo extends Me{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],l=[],c=[],d=new N,h=new N,u=new N;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const v=g/i*o,m=f/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(v),h.y=(t+e*Math.cos(m))*Math.sin(v),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,y=(i+1)*f+g;r.push(v,m,y),r.push(m,p,y)}this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oo(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ot extends xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new G(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sc,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Sd extends xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class wd extends xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class zo extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new G(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class bd extends zo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const mr=new ne,_l=new N,Ml=new N;class Da{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ra,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;_l.setFromMatrixPosition(t.matrixWorld),e.position.copy(_l),Ml.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ml),e.updateMatrixWorld(),mr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ed extends Da{constructor(){super(new Ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Zi*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||i!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=i,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Td extends zo{constructor(t,e,n=0,i=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.distance=n,this.angle=i,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Ed}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const yl=new ne,gs=new N,gr=new N;class Ad extends Da{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new At(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),gs.setFromMatrixPosition(t.matrixWorld),n.position.copy(gs),gr.copy(n.position),gr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(gr),n.updateMatrixWorld(),i.makeTranslation(-gs.x,-gs.y,-gs.z),yl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yl)}}class Sl extends zo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ad}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class qc extends Dc{constructor(t=-1,e=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Cd extends Da{constructor(){super(new qc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Rd extends zo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new Cd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Pd extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function wl(s,t,e,n){const i=Ld(n);switch(e){case gc:return s*t;case xc:return s*t;case _c:return s*t*2;case Sa:return s*t/i.components*i.byteLength;case wa:return s*t/i.components*i.byteLength;case Mc:return s*t*2/i.components*i.byteLength;case ba:return s*t*2/i.components*i.byteLength;case vc:return s*t*3/i.components*i.byteLength;case pn:return s*t*4/i.components*i.byteLength;case Ea:return s*t*4/i.components*i.byteLength;case xo:case _o:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Mo:case yo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case kr:case Gr:return Math.max(s,16)*Math.max(t,8)/4;case zr:case Br:return Math.max(s,8)*Math.max(t,8)/2;case Hr:case Vr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Wr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case qr:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Yr:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case $r:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Zr:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Jr:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Kr:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case jr:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Qr:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ta:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ea:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case na:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ia:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case sa:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case So:case oa:case ra:return Math.ceil(s/4)*Math.ceil(t/4)*16;case yc:case aa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case la:case ca:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ld(s){switch(s){case Bn:case fc:return{byteLength:1,components:1};case Cs:case pc:case Ns:return{byteLength:2,components:1};case Ma:case ya:return{byteLength:2,components:4};case fi:case _a:case Sn:return{byteLength:4,components:1};case mc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xa);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yc(){let s=null,t=!1,e=null,n=null;function i(o,r){e(o,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function Dd(s){const t=new WeakMap;function e(a,l){const c=a.array,d=a.usage,h=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,d),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const d=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){const g=h[u],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];s.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:o,update:r}}var Id=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fd=`#ifdef USE_ALPHAHASH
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
#endif`,Ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Od=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kd=`#ifdef USE_AOMAP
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
#endif`,Bd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gd=`#ifdef USE_BATCHING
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
#endif`,Hd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qd=`#ifdef USE_IRIDESCENCE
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
#endif`,Yd=`#ifdef USE_BUMPMAP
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
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ef=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nf=`#define PI 3.141592653589793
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
} // validated`,sf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,of=`vec3 transformedNormal = objectNormal;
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
#endif`,rf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",uf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,df=`#ifdef USE_ENVMAP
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
#endif`,ff=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pf=`#ifdef USE_ENVMAP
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
#endif`,mf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gf=`#ifdef USE_ENVMAP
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
#endif`,vf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_f=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yf=`#ifdef USE_GRADIENTMAP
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
}`,Sf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ef=`uniform bool receiveShadow;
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
#endif`,Tf=`#ifdef USE_ENVMAP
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
#endif`,Af=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lf=`PhysicalMaterial material;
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
#endif`,Df=`struct PhysicalMaterial {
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
}`,If=`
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
#endif`,Ff=`#if defined( RE_IndirectDiffuse )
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
#endif`,Uf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Of=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vf=`#if defined( USE_POINTS_UV )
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
#endif`,Wf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$f=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zf=`#ifdef USE_MORPHTARGETS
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
#endif`,Jf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ep=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,np=`#ifdef USE_NORMALMAP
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
#endif`,ip=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ap=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,up=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xp=`float getShadowMask() {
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
}`,_p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mp=`#ifdef USE_SKINNING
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
#endif`,yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sp=`#ifdef USE_SKINNING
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
#endif`,wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ap=`#ifdef USE_TRANSMISSION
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
#endif`,Cp=`#ifdef USE_TRANSMISSION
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ip=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fp=`uniform sampler2D t2D;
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
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Np=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`#include <common>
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
}`,Bp=`#if DEPTH_PACKING == 3200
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
}`,Gp=`#define DISTANCE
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
}`,Hp=`#define DISTANCE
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`uniform float scale;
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
}`,qp=`uniform vec3 diffuse;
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
}`,Yp=`#include <common>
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
}`,$p=`uniform vec3 diffuse;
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
}`,Zp=`#define LAMBERT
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
}`,Jp=`#define LAMBERT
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
}`,Kp=`#define MATCAP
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
}`,jp=`#define MATCAP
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
}`,Qp=`#define NORMAL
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
}`,tm=`#define NORMAL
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
}`,em=`#define PHONG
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
}`,nm=`#define PHONG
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
}`,im=`#define STANDARD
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
}`,sm=`#define STANDARD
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
}`,om=`#define TOON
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
}`,rm=`#define TOON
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
}`,am=`uniform float size;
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
}`,lm=`uniform vec3 diffuse;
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
}`,cm=`#include <common>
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
}`,hm=`uniform vec3 color;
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
}`,um=`uniform float rotation;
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
}`,dm=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Id,alphahash_pars_fragment:Fd,alphamap_fragment:Ud,alphamap_pars_fragment:Nd,alphatest_fragment:Od,alphatest_pars_fragment:zd,aomap_fragment:kd,aomap_pars_fragment:Bd,batching_pars_vertex:Gd,batching_vertex:Hd,begin_vertex:Vd,beginnormal_vertex:Wd,bsdfs:Xd,iridescence_fragment:qd,bumpmap_pars_fragment:Yd,clipping_planes_fragment:$d,clipping_planes_pars_fragment:Zd,clipping_planes_pars_vertex:Jd,clipping_planes_vertex:Kd,color_fragment:jd,color_pars_fragment:Qd,color_pars_vertex:tf,color_vertex:ef,common:nf,cube_uv_reflection_fragment:sf,defaultnormal_vertex:of,displacementmap_pars_vertex:rf,displacementmap_vertex:af,emissivemap_fragment:lf,emissivemap_pars_fragment:cf,colorspace_fragment:hf,colorspace_pars_fragment:uf,envmap_fragment:df,envmap_common_pars_fragment:ff,envmap_pars_fragment:pf,envmap_pars_vertex:mf,envmap_physical_pars_fragment:Tf,envmap_vertex:gf,fog_vertex:vf,fog_pars_vertex:xf,fog_fragment:_f,fog_pars_fragment:Mf,gradientmap_pars_fragment:yf,lightmap_pars_fragment:Sf,lights_lambert_fragment:wf,lights_lambert_pars_fragment:bf,lights_pars_begin:Ef,lights_toon_fragment:Af,lights_toon_pars_fragment:Cf,lights_phong_fragment:Rf,lights_phong_pars_fragment:Pf,lights_physical_fragment:Lf,lights_physical_pars_fragment:Df,lights_fragment_begin:If,lights_fragment_maps:Ff,lights_fragment_end:Uf,logdepthbuf_fragment:Nf,logdepthbuf_pars_fragment:Of,logdepthbuf_pars_vertex:zf,logdepthbuf_vertex:kf,map_fragment:Bf,map_pars_fragment:Gf,map_particle_fragment:Hf,map_particle_pars_fragment:Vf,metalnessmap_fragment:Wf,metalnessmap_pars_fragment:Xf,morphinstance_vertex:qf,morphcolor_vertex:Yf,morphnormal_vertex:$f,morphtarget_pars_vertex:Zf,morphtarget_vertex:Jf,normal_fragment_begin:Kf,normal_fragment_maps:jf,normal_pars_fragment:Qf,normal_pars_vertex:tp,normal_vertex:ep,normalmap_pars_fragment:np,clearcoat_normal_fragment_begin:ip,clearcoat_normal_fragment_maps:sp,clearcoat_pars_fragment:op,iridescence_pars_fragment:rp,opaque_fragment:ap,packing:lp,premultiplied_alpha_fragment:cp,project_vertex:hp,dithering_fragment:up,dithering_pars_fragment:dp,roughnessmap_fragment:fp,roughnessmap_pars_fragment:pp,shadowmap_pars_fragment:mp,shadowmap_pars_vertex:gp,shadowmap_vertex:vp,shadowmask_pars_fragment:xp,skinbase_vertex:_p,skinning_pars_vertex:Mp,skinning_vertex:yp,skinnormal_vertex:Sp,specularmap_fragment:wp,specularmap_pars_fragment:bp,tonemapping_fragment:Ep,tonemapping_pars_fragment:Tp,transmission_fragment:Ap,transmission_pars_fragment:Cp,uv_pars_fragment:Rp,uv_pars_vertex:Pp,uv_vertex:Lp,worldpos_vertex:Dp,background_vert:Ip,background_frag:Fp,backgroundCube_vert:Up,backgroundCube_frag:Np,cube_vert:Op,cube_frag:zp,depth_vert:kp,depth_frag:Bp,distanceRGBA_vert:Gp,distanceRGBA_frag:Hp,equirect_vert:Vp,equirect_frag:Wp,linedashed_vert:Xp,linedashed_frag:qp,meshbasic_vert:Yp,meshbasic_frag:$p,meshlambert_vert:Zp,meshlambert_frag:Jp,meshmatcap_vert:Kp,meshmatcap_frag:jp,meshnormal_vert:Qp,meshnormal_frag:tm,meshphong_vert:em,meshphong_frag:nm,meshphysical_vert:im,meshphysical_frag:sm,meshtoon_vert:om,meshtoon_frag:rm,points_vert:am,points_frag:lm,shadow_vert:cm,shadow_frag:hm,sprite_vert:um,sprite_frag:dm},Pt={common:{diffuse:{value:new G(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new G(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new G(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Mn={basic:{uniforms:qe([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:qe([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new G(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:qe([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:qe([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:qe([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new G(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:qe([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:qe([Pt.points,Pt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:qe([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:qe([Pt.common,Pt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:qe([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:qe([Pt.sprite,Pt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:qe([Pt.common,Pt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:qe([Pt.lights,Pt.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Mn.physical={uniforms:qe([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const uo={r:0,b:0,g:0},ii=new mn,fm=new ne;function pm(s,t,e,n,i,o,r){const a=new G(0);let l=o===!0?0:1,c,d,h=null,u=0,f=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function v(_){let x=!1;const E=g(_);E===null?p(a,l):E&&E.isColor&&(p(E,1),x=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,x){const E=g(x);E&&(E.isCubeTexture||E.mapping===Fo)?(d===void 0&&(d=new St(new Vt(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Ji(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(w,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),ii.copy(x.backgroundRotation),ii.x*=-1,ii.y*=-1,ii.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),d.material.uniforms.envMap.value=E,d.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(fm.makeRotationFromEuler(ii)),d.material.toneMapped=re.getTransfer(E.colorSpace)!==pe,(h!==E||u!==E.version||f!==s.toneMapping)&&(d.material.needsUpdate=!0,h=E,u=E.version,f=s.toneMapping),d.layers.enableAll(),_.unshift(d,d.geometry,d.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new St(new Ge(2,2),new gn({name:"BackgroundMaterial",uniforms:Ji(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=re.getTransfer(E.colorSpace)!==pe,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||u!==E.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=E,u=E.version,f=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,x){_.getRGB(uo,Lc(s)),n.buffers.color.setClear(uo.r,uo.g,uo.b,x,r)}function y(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:v,addToRenderList:m,dispose:y}}function mm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let o=i,r=!1;function a(M,T,U,F,I){let D=!1;const O=h(F,U,T);o!==O&&(o=O,c(o.object)),D=f(M,F,U,I),D&&g(M,F,U,I),I!==null&&t.update(I,s.ELEMENT_ARRAY_BUFFER),(D||r)&&(r=!1,x(M,T,U,F),I!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function d(M){return s.deleteVertexArray(M)}function h(M,T,U){const F=U.wireframe===!0;let I=n[M.id];I===void 0&&(I={},n[M.id]=I);let D=I[T.id];D===void 0&&(D={},I[T.id]=D);let O=D[F];return O===void 0&&(O=u(l()),D[F]=O),O}function u(M){const T=[],U=[],F=[];for(let I=0;I<e;I++)T[I]=0,U[I]=0,F[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:U,attributeDivisors:F,object:M,attributes:{},index:null}}function f(M,T,U,F){const I=o.attributes,D=T.attributes;let O=0;const H=U.getAttributes();for(const P in H)if(H[P].location>=0){const V=I[P];let J=D[P];if(J===void 0&&(P==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),P==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),V===void 0||V.attribute!==J||J&&V.data!==J.data)return!0;O++}return o.attributesNum!==O||o.index!==F}function g(M,T,U,F){const I={},D=T.attributes;let O=0;const H=U.getAttributes();for(const P in H)if(H[P].location>=0){let V=D[P];V===void 0&&(P==="instanceMatrix"&&M.instanceMatrix&&(V=M.instanceMatrix),P==="instanceColor"&&M.instanceColor&&(V=M.instanceColor));const J={};J.attribute=V,V&&V.data&&(J.data=V.data),I[P]=J,O++}o.attributes=I,o.attributesNum=O,o.index=F}function v(){const M=o.newAttributes;for(let T=0,U=M.length;T<U;T++)M[T]=0}function m(M){p(M,0)}function p(M,T){const U=o.newAttributes,F=o.enabledAttributes,I=o.attributeDivisors;U[M]=1,F[M]===0&&(s.enableVertexAttribArray(M),F[M]=1),I[M]!==T&&(s.vertexAttribDivisor(M,T),I[M]=T)}function y(){const M=o.newAttributes,T=o.enabledAttributes;for(let U=0,F=T.length;U<F;U++)T[U]!==M[U]&&(s.disableVertexAttribArray(U),T[U]=0)}function _(M,T,U,F,I,D,O){O===!0?s.vertexAttribIPointer(M,T,U,I,D):s.vertexAttribPointer(M,T,U,F,I,D)}function x(M,T,U,F){v();const I=F.attributes,D=U.getAttributes(),O=T.defaultAttributeValues;for(const H in D){const P=D[H];if(P.location>=0){let k=I[H];if(k===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(k=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(k=M.instanceColor)),k!==void 0){const V=k.normalized,J=k.itemSize,et=t.get(k);if(et===void 0)continue;const xt=et.buffer,q=et.type,W=et.bytesPerElement,dt=q===s.INT||q===s.UNSIGNED_INT||k.gpuType===_a;if(k.isInterleavedBufferAttribute){const Q=k.data,ft=Q.stride,Gt=k.offset;if(Q.isInstancedInterleavedBuffer){for(let Dt=0;Dt<P.locationSize;Dt++)p(P.location+Dt,Q.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Dt=0;Dt<P.locationSize;Dt++)m(P.location+Dt);s.bindBuffer(s.ARRAY_BUFFER,xt);for(let Dt=0;Dt<P.locationSize;Dt++)_(P.location+Dt,J/P.locationSize,q,V,ft*W,(Gt+J/P.locationSize*Dt)*W,dt)}else{if(k.isInstancedBufferAttribute){for(let Q=0;Q<P.locationSize;Q++)p(P.location+Q,k.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Q=0;Q<P.locationSize;Q++)m(P.location+Q);s.bindBuffer(s.ARRAY_BUFFER,xt);for(let Q=0;Q<P.locationSize;Q++)_(P.location+Q,J/P.locationSize,q,V,J*W,J/P.locationSize*Q*W,dt)}}else if(O!==void 0){const V=O[H];if(V!==void 0)switch(V.length){case 2:s.vertexAttrib2fv(P.location,V);break;case 3:s.vertexAttrib3fv(P.location,V);break;case 4:s.vertexAttrib4fv(P.location,V);break;default:s.vertexAttrib1fv(P.location,V)}}}}y()}function E(){C();for(const M in n){const T=n[M];for(const U in T){const F=T[U];for(const I in F)d(F[I].object),delete F[I];delete T[U]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;const T=n[M.id];for(const U in T){const F=T[U];for(const I in F)d(F[I].object),delete F[I];delete T[U]}delete n[M.id]}function A(M){for(const T in n){const U=n[T];if(U[M.id]===void 0)continue;const F=U[M.id];for(const I in F)d(F[I].object),delete F[I];delete U[M.id]}}function C(){S(),r=!0,o!==i&&(o=i,c(o.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function gm(s,t,e){let n;function i(c){n=c}function o(c,d){s.drawArrays(n,c,d),e.update(d,n,1)}function r(c,d,h){h!==0&&(s.drawArraysInstanced(n,c,d,h),e.update(d,n,h))}function a(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let f=0;for(let g=0;g<h;g++)f+=d[g];e.update(f,n,1)}function l(c,d,h,u){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],d[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,d,0,u,0,h);let g=0;for(let v=0;v<h;v++)g+=d[v]*u[v];e.update(g,n,1)}}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function vm(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){return!(A!==pn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const C=A===Ns&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Bn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Sn&&!C)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:E,maxSamples:w}}function xm(s){const t=this;let e=null,n=0,i=!1,o=!1;const r=new ai,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||i;return i=u,n=h.length,f},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||o&&!m)o?d(null):c();else{const y=o?0:n,_=y*4;let x=p.clippingState||null;l.value=x,x=d(g,u,_,f);for(let E=0;E!==_;++E)x[E]=e[E];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,f,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,x=f;_!==v;++_,x+=4)r.copy(h[_]).applyMatrix4(y,a),r.normal.toArray(m,x),m[x+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function _m(s){let t=new WeakMap;function e(r,a){return a===Ur?r.mapping=qi:a===Nr&&(r.mapping=Yi),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Ur||a===Nr)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Du(l.height);return c.fromEquirectangularTexture(s,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const Gi=4,bl=[.125,.215,.35,.446,.526,.582],hi=20,vr=new qc,El=new G;let xr=null,_r=0,Mr=0,yr=!1;const li=(1+Math.sqrt(5))/2,ki=1/li,Tl=[new N(-li,ki,0),new N(li,ki,0),new N(-ki,0,li),new N(ki,0,li),new N(0,li,-ki),new N(0,li,ki),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Mm=new N;class Al{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,o={}){const{size:r=256,position:a=Mm}=o;xr=this._renderer.getRenderTarget(),_r=this._renderer.getActiveCubeFace(),Mr=this._renderer.getActiveMipmapLevel(),yr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xr,_r,Mr),this._renderer.xr.enabled=yr,t.scissorTest=!1,fo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qi||t.mapping===Yi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xr=this._renderer.getRenderTarget(),_r=this._renderer.getActiveCubeFace(),Mr=this._renderer.getActiveMipmapLevel(),yr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Ns,format:pn,colorSpace:$i,depthBuffer:!1},i=Cl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cl(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ym(o)),this._blurMaterial=Sm(o,t,e)}return i}_compileMaterial(t){const e=new St(this._lodPlanes[0],t);this._renderer.compile(e,vr)}_sceneToCubeUV(t,e,n,i,o){const l=new Ze(90,1,e,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(El),h.toneMapping=$n,h.autoClear=!1;const g=new _i({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),v=new St(new Vt,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(El),m=!0);for(let y=0;y<6;y++){const _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+d[y],o.y,o.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+d[y],o.z)):(l.up.set(0,c[y],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+d[y]));const x=this._cubeSize;fo(i,_*x,y>2?x:0,x,x),h.setRenderTarget(i),m&&h.render(v,l),h.render(t,l)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===qi||t.mapping===Yi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rl());const o=i?this._cubemapMaterial:this._equirectMaterial,r=new St(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;fo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,vr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Tl[(i-o-1)%Tl.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,i,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",o),this._halfBlur(r,t,n,n,i,"longitudinal",o)}_halfBlur(t,e,n,i,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new St(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*hi-1),v=o/g,m=isFinite(o)?1+Math.floor(d*v):hi;m>hi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hi}`);const p=[];let y=0;for(let A=0;A<hi;++A){const C=A/v,S=Math.exp(-C*C/2);p.push(S),A===0?y+=S:A<m&&(y+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-n;const x=this._sizeLods[i],E=3*x*(i>_-Gi?i-_+Gi:0),w=4*(this._cubeSize-x);fo(e,E,w,3*x,2*x),l.setRenderTarget(e),l.render(h,vr)}}function ym(s){const t=[],e=[],n=[];let i=s;const o=s-Gi+1+bl.length;for(let r=0;r<o;r++){const a=Math.pow(2,i);e.push(a);let l=1/a;r>s-Gi?l=bl[r-s+Gi-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*f),_=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let w=0;w<f;w++){const A=w%3*2/3-1,C=w>2?0:-1,S=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];y.set(S,v*g*w),_.set(u,m*g*w);const M=[w,w,w,w,w,w];x.set(M,p*g*w)}const E=new Me;E.setAttribute("position",new fe(y,v)),E.setAttribute("uv",new fe(_,m)),E.setAttribute("faceIndex",new fe(x,p)),t.push(E),i>Gi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Cl(s,t,e){const n=new pi(s,t,e);return n.texture.mapping=Fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Sm(s,t,e){const n=new Float32Array(hi),i=new N(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ia(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Rl(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ia(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Pl(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ia(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Ia(){return`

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
	`}function wm(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ur||l===Nr,d=l===qi||l===Yi;if(c||d){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Al(s)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||d&&f&&i(f)?(e===null&&(e=new Al(s)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function i(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function bm(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&wo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Em(s,t,e,n){const i={},o=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",r),delete i[u.id];const f=o.get(u);f&&(t.remove(f),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const f in u)t.update(u[f],s.ARRAY_BUFFER)}function c(h){const u=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let _=0,x=y.length;_<x;_+=3){const E=y[_+0],w=y[_+1],A=y[_+2];u.push(E,w,w,A,A,E)}}else if(g!==void 0){const y=g.array;v=g.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const E=_+0,w=_+1,A=_+2;u.push(E,w,w,A,A,E)}}else return;const m=new(bc(u)?Pc:Rc)(u,1);m.version=v;const p=o.get(h);p&&t.remove(p),o.set(h,m)}function d(h){const u=o.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return o.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function Tm(s,t,e){let n;function i(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function l(u,f){s.drawElements(n,f,o,u*r),e.update(f,n,1)}function c(u,f,g){g!==0&&(s.drawElementsInstanced(n,f,o,u*r,g),e.update(f,n,g))}function d(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function h(u,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/r,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,o,u,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*v[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Am(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=a*(o/3);break;case s.LINES:e.lines+=a*(o/2);break;case s.LINE_STRIP:e.lines+=a*(o-1);break;case s.LINE_LOOP:e.lines+=a*o;break;case s.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Cm(s,t,e){const n=new WeakMap,i=new me;function o(r,a,l){const c=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(a);if(u===void 0||u.count!==h){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;f===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=a.attributes.position.count*_,E=1;x>t.maxTextureSize&&(E=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const w=new Float32Array(x*E*4*h),A=new Ec(w,x,E,h);A.type=Sn,A.needsUpdate=!0;const C=_*4;for(let M=0;M<h;M++){const T=m[M],U=p[M],F=y[M],I=x*E*4*M;for(let D=0;D<T.count;D++){const O=D*C;f===!0&&(i.fromBufferAttribute(T,D),w[I+O+0]=i.x,w[I+O+1]=i.y,w[I+O+2]=i.z,w[I+O+3]=0),g===!0&&(i.fromBufferAttribute(U,D),w[I+O+4]=i.x,w[I+O+5]=i.y,w[I+O+6]=i.z,w[I+O+7]=0),v===!0&&(i.fromBufferAttribute(F,D),w[I+O+8]=i.x,w[I+O+9]=i.y,w[I+O+10]=i.z,w[I+O+11]=F.itemSize===4?i.w:1)}}u={count:h,texture:A,size:new At(x,E)},n.set(a,u),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:o}}function Rm(s,t,e,n){let i=new WeakMap;function o(l){const c=n.render.frame,d=l.geometry,h=t.get(l,d);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return h}function r(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}const $c=new He,Ll=new Oc(1,1),Zc=new Ec,Jc=new mu,Kc=new Ic,Dl=[],Il=[],Fl=new Float32Array(16),Ul=new Float32Array(9),Nl=new Float32Array(4);function is(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let o=Dl[i];if(o===void 0&&(o=new Float32Array(i),Dl[i]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,s[r].toArray(o,a)}return o}function Le(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function De(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ko(s,t){let e=Il[t];e===void 0&&(e=new Int32Array(t),Il[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Pm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2fv(this.addr,t),De(e,t)}}function Dm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;s.uniform3fv(this.addr,t),De(e,t)}}function Im(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4fv(this.addr,t),De(e,t)}}function Fm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Nl.set(n),s.uniformMatrix2fv(this.addr,!1,Nl),De(e,n)}}function Um(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Ul.set(n),s.uniformMatrix3fv(this.addr,!1,Ul),De(e,n)}}function Nm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Fl.set(n),s.uniformMatrix4fv(this.addr,!1,Fl),De(e,n)}}function Om(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function zm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2iv(this.addr,t),De(e,t)}}function km(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3iv(this.addr,t),De(e,t)}}function Bm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4iv(this.addr,t),De(e,t)}}function Gm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Hm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2uiv(this.addr,t),De(e,t)}}function Vm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3uiv(this.addr,t),De(e,t)}}function Wm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4uiv(this.addr,t),De(e,t)}}function Xm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(Ll.compareFunction=wc,o=Ll):o=$c,e.setTexture2D(t||o,i)}function qm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Jc,i)}function Ym(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Kc,i)}function $m(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Zc,i)}function Zm(s){switch(s){case 5126:return Pm;case 35664:return Lm;case 35665:return Dm;case 35666:return Im;case 35674:return Fm;case 35675:return Um;case 35676:return Nm;case 5124:case 35670:return Om;case 35667:case 35671:return zm;case 35668:case 35672:return km;case 35669:case 35673:return Bm;case 5125:return Gm;case 36294:return Hm;case 36295:return Vm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return $m}}function Jm(s,t){s.uniform1fv(this.addr,t)}function Km(s,t){const e=is(t,this.size,2);s.uniform2fv(this.addr,e)}function jm(s,t){const e=is(t,this.size,3);s.uniform3fv(this.addr,e)}function Qm(s,t){const e=is(t,this.size,4);s.uniform4fv(this.addr,e)}function t0(s,t){const e=is(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function e0(s,t){const e=is(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function n0(s,t){const e=is(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function i0(s,t){s.uniform1iv(this.addr,t)}function s0(s,t){s.uniform2iv(this.addr,t)}function o0(s,t){s.uniform3iv(this.addr,t)}function r0(s,t){s.uniform4iv(this.addr,t)}function a0(s,t){s.uniform1uiv(this.addr,t)}function l0(s,t){s.uniform2uiv(this.addr,t)}function c0(s,t){s.uniform3uiv(this.addr,t)}function h0(s,t){s.uniform4uiv(this.addr,t)}function u0(s,t,e){const n=this.cache,i=t.length,o=ko(e,i);Le(n,o)||(s.uniform1iv(this.addr,o),De(n,o));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||$c,o[r])}function d0(s,t,e){const n=this.cache,i=t.length,o=ko(e,i);Le(n,o)||(s.uniform1iv(this.addr,o),De(n,o));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Jc,o[r])}function f0(s,t,e){const n=this.cache,i=t.length,o=ko(e,i);Le(n,o)||(s.uniform1iv(this.addr,o),De(n,o));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Kc,o[r])}function p0(s,t,e){const n=this.cache,i=t.length,o=ko(e,i);Le(n,o)||(s.uniform1iv(this.addr,o),De(n,o));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Zc,o[r])}function m0(s){switch(s){case 5126:return Jm;case 35664:return Km;case 35665:return jm;case 35666:return Qm;case 35674:return t0;case 35675:return e0;case 35676:return n0;case 5124:case 35670:return i0;case 35667:case 35671:return s0;case 35668:case 35672:return o0;case 35669:case 35673:return r0;case 5125:return a0;case 36294:return l0;case 36295:return c0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return u0;case 35679:case 36299:case 36307:return d0;case 35680:case 36300:case 36308:case 36293:return f0;case 36289:case 36303:case 36311:case 36292:return p0}}class g0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Zm(e.type)}}class v0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=m0(e.type)}}class x0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let o=0,r=i.length;o!==r;++o){const a=i[o];a.setValue(t,e[a.id],n)}}}const Sr=/(\w+)(\])?(\[|\.)?/g;function Ol(s,t){s.seq.push(t),s.map[t.id]=t}function _0(s,t,e){const n=s.name,i=n.length;for(Sr.lastIndex=0;;){const o=Sr.exec(n),r=Sr.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){Ol(e,c===void 0?new g0(a,s,t):new v0(a,s,t));break}else{let h=e.map[a];h===void 0&&(h=new x0(a),Ol(e,h)),e=h}}}class bo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=t.getActiveUniform(e,i),r=t.getUniformLocation(e,o.name);_0(o,r,this)}}setValue(t,e,n,i){const o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,o=t.length;i!==o;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function zl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const M0=37297;let y0=0;function S0(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=i;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const kl=new jt;function w0(s){re._getMatrix(kl,re.workingColorSpace,s);const t=`mat3( ${kl.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(s)){case Ao:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Bl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const o=/ERROR: 0:(\d+)/.exec(i);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+i+`

`+S0(s.getShaderSource(t),r)}else return i}function b0(s,t){const e=w0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function E0(s,t){let e;switch(t){case Ah:e="Linear";break;case Ch:e="Reinhard";break;case Rh:e="Cineon";break;case uc:e="ACESFilmic";break;case Lh:e="AgX";break;case Dh:e="Neutral";break;case Ph:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const po=new N;function T0(){re.getLuminanceCoefficients(po);const s=po.x.toFixed(4),t=po.y.toFixed(4),e=po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_s).join(`
`)}function C0(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function R0(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(t,i),r=o.name;let a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:s.getAttribLocation(t,r),locationSize:a}}return e}function _s(s){return s!==""}function Gl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const P0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ma(s){return s.replace(P0,D0)}const L0=new Map;function D0(s,t){let e=Qt[t];if(e===void 0){const n=L0.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ma(e)}const I0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vl(s){return s.replace(I0,F0)}function F0(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function Wl(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function U0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===lc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===cc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Fn&&(t="SHADOWMAP_TYPE_VSM"),t}function N0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case qi:case Yi:t="ENVMAP_TYPE_CUBE";break;case Fo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function O0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Yi:t="ENVMAP_MODE_REFRACTION";break}return t}function z0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case hc:t="ENVMAP_BLENDING_MULTIPLY";break;case Eh:t="ENVMAP_BLENDING_MIX";break;case Th:t="ENVMAP_BLENDING_ADD";break}return t}function k0(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function B0(s,t,e,n){const i=s.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=U0(e),c=N0(e),d=O0(e),h=z0(e),u=k0(e),f=A0(e),g=C0(o),v=i.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_s).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_s).join(`
`),p.length>0&&(p+=`
`)):(m=[Wl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_s).join(`
`),p=[Wl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?Qt.tonemapping_pars_fragment:"",e.toneMapping!==$n?E0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,b0("linearToOutputTexel",e.outputColorSpace),T0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_s).join(`
`)),r=ma(r),r=Gl(r,e),r=Hl(r,e),a=ma(a),a=Gl(a,e),a=Hl(a,e),r=Vl(r),a=Vl(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ga?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ga?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=y+m+r,x=y+p+a,E=zl(i,i.VERTEX_SHADER,_),w=zl(i,i.FRAGMENT_SHADER,x);i.attachShader(v,E),i.attachShader(v,w),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(T){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(v).trim(),F=i.getShaderInfoLog(E).trim(),I=i.getShaderInfoLog(w).trim();let D=!0,O=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,E,w);else{const H=Bl(i,E,"vertex"),P=Bl(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+H+`
`+P)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(F===""||I==="")&&(O=!1);O&&(T.diagnostics={runnable:D,programLog:U,vertexShader:{log:F,prefix:m},fragmentShader:{log:I,prefix:p}})}i.deleteShader(E),i.deleteShader(w),C=new bo(i,v),S=R0(i,v)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,M0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=y0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=w,this}let G0=0;class H0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new V0(t),e.set(t,n)),n}}class V0{constructor(t){this.id=G0++,this.code=t,this.usedTimes=0}}function W0(s,t,e,n,i,o,r){const a=new Ac,l=new H0,c=new Set,d=[],h=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,T,U,F){const I=U.fog,D=F.geometry,O=S.isMeshStandardMaterial?U.environment:null,H=(S.isMeshStandardMaterial?e:t).get(S.envMap||O),P=H&&H.mapping===Fo?H.image.height:null,k=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const V=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,J=V!==void 0?V.length:0;let et=0;D.morphAttributes.position!==void 0&&(et=1),D.morphAttributes.normal!==void 0&&(et=2),D.morphAttributes.color!==void 0&&(et=3);let xt,q,W,dt;if(k){const Jt=Mn[k];xt=Jt.vertexShader,q=Jt.fragmentShader}else xt=S.vertexShader,q=S.fragmentShader,l.update(S),W=l.getVertexShaderID(S),dt=l.getFragmentShaderID(S);const Q=s.getRenderTarget(),ft=s.state.buffers.depth.getReversed(),Gt=F.isInstancedMesh===!0,Dt=F.isBatchedMesh===!0,Wt=!!S.map,Ht=!!S.matcap,kt=!!H,z=!!S.aoMap,le=!!S.lightMap,at=!!S.bumpMap,mt=!!S.normalMap,ut=!!S.displacementMap,Ct=!!S.emissiveMap,lt=!!S.metalnessMap,L=!!S.roughnessMap,b=S.anisotropy>0,X=S.clearcoat>0,nt=S.dispersion>0,rt=S.iridescence>0,Y=S.sheen>0,Mt=S.transmission>0,ct=b&&!!S.anisotropyMap,pt=X&&!!S.clearcoatMap,Rt=X&&!!S.clearcoatNormalMap,it=X&&!!S.clearcoatRoughnessMap,ht=rt&&!!S.iridescenceMap,vt=rt&&!!S.iridescenceThicknessMap,yt=Y&&!!S.sheenColorMap,_t=Y&&!!S.sheenRoughnessMap,It=!!S.specularMap,wt=!!S.specularColorMap,Ft=!!S.specularIntensityMap,B=Mt&&!!S.transmissionMap,st=Mt&&!!S.thicknessMap,K=!!S.gradientMap,ot=!!S.alphaMap,bt=S.alphaTest>0,Tt=!!S.alphaHash,Bt=!!S.extensions;let ie=$n;S.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ie=s.toneMapping);const ge={shaderID:k,shaderType:S.type,shaderName:S.name,vertexShader:xt,fragmentShader:q,defines:S.defines,customVertexShaderID:W,customFragmentShaderID:dt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Dt,batchingColor:Dt&&F._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&F.instanceColor!==null,instancingMorph:Gt&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Q===null?s.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:$i,alphaToCoverage:!!S.alphaToCoverage,map:Wt,matcap:Ht,envMap:kt,envMapMode:kt&&H.mapping,envMapCubeUVHeight:P,aoMap:z,lightMap:le,bumpMap:at,normalMap:mt,displacementMap:u&&ut,emissiveMap:Ct,normalMapObjectSpace:mt&&S.normalMapType===Nh,normalMapTangentSpace:mt&&S.normalMapType===Sc,metalnessMap:lt,roughnessMap:L,anisotropy:b,anisotropyMap:ct,clearcoat:X,clearcoatMap:pt,clearcoatNormalMap:Rt,clearcoatRoughnessMap:it,dispersion:nt,iridescence:rt,iridescenceMap:ht,iridescenceThicknessMap:vt,sheen:Y,sheenColorMap:yt,sheenRoughnessMap:_t,specularMap:It,specularColorMap:wt,specularIntensityMap:Ft,transmission:Mt,transmissionMap:B,thicknessMap:st,gradientMap:K,opaque:S.transparent===!1&&S.blending===Hi&&S.alphaToCoverage===!1,alphaMap:ot,alphaTest:bt,alphaHash:Tt,combine:S.combine,mapUv:Wt&&v(S.map.channel),aoMapUv:z&&v(S.aoMap.channel),lightMapUv:le&&v(S.lightMap.channel),bumpMapUv:at&&v(S.bumpMap.channel),normalMapUv:mt&&v(S.normalMap.channel),displacementMapUv:ut&&v(S.displacementMap.channel),emissiveMapUv:Ct&&v(S.emissiveMap.channel),metalnessMapUv:lt&&v(S.metalnessMap.channel),roughnessMapUv:L&&v(S.roughnessMap.channel),anisotropyMapUv:ct&&v(S.anisotropyMap.channel),clearcoatMapUv:pt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Rt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ht&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:_t&&v(S.sheenRoughnessMap.channel),specularMapUv:It&&v(S.specularMap.channel),specularColorMapUv:wt&&v(S.specularColorMap.channel),specularIntensityMapUv:Ft&&v(S.specularIntensityMap.channel),transmissionMapUv:B&&v(S.transmissionMap.channel),thicknessMapUv:st&&v(S.thicknessMap.channel),alphaMapUv:ot&&v(S.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(mt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!D.attributes.uv&&(Wt||ot),fog:!!I,useFog:S.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ft,skinning:F.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:et,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&T.length>0,shadowMapType:s.shadowMap.type,toneMapping:ie,decodeVideoTexture:Wt&&S.map.isVideoTexture===!0&&re.getTransfer(S.map.colorSpace)===pe,decodeVideoTextureEmissive:Ct&&S.emissiveMap.isVideoTexture===!0&&re.getTransfer(S.emissiveMap.colorSpace)===pe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Oe,flipSided:S.side===Ye,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Bt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&S.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ge.vertexUv1s=c.has(1),ge.vertexUv2s=c.has(2),ge.vertexUv3s=c.has(3),c.clear(),ge}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const T in S.defines)M.push(T),M.push(S.defines[T]);return S.isRawShaderMaterial===!1&&(y(M,S),_(M,S),M.push(s.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function _(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const M=g[S.type];let T;if(M){const U=Mn[M];T=Cu.clone(U.uniforms)}else T=S.uniforms;return T}function E(S,M){let T;for(let U=0,F=d.length;U<F;U++){const I=d[U];if(I.cacheKey===M){T=I,++T.usedTimes;break}}return T===void 0&&(T=new B0(s,M,S,o),d.push(T)),T}function w(S){if(--S.usedTimes===0){const M=d.indexOf(S);d[M]=d[d.length-1],d.pop(),S.destroy()}}function A(S){l.remove(S)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:E,releaseProgram:w,releaseShaderCache:A,programs:d,dispose:C}}function X0(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,l){s.get(r)[a]=l}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function q0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Xl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ql(){const s=[];let t=0;const e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function r(h,u,f,g,v,m){let p=s[t];return p===void 0?(p={id:h.id,object:h,geometry:u,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},s[t]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),t++,p}function a(h,u,f,g,v,m){const p=r(h,u,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(h,u,f,g,v,m){const p=r(h,u,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(h,u){e.length>1&&e.sort(h||q0),n.length>1&&n.sort(u||Xl),i.length>1&&i.sort(u||Xl)}function d(){for(let h=t,u=s.length;h<u;h++){const f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:a,unshift:l,finish:d,sort:c}}function Y0(){let s=new WeakMap;function t(n,i){const o=s.get(n);let r;return o===void 0?(r=new ql,s.set(n,[r])):i>=o.length?(r=new ql,o.push(r)):r=o[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function $0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new G};break;case"SpotLight":e={position:new N,direction:new N,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new G,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new G,groundColor:new G};break;case"RectAreaLight":e={color:new G,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function Z0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let J0=0;function K0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function j0(s){const t=new $0,e=Z0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);const i=new N,o=new ne,r=new ne;function a(c){let d=0,h=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,y=0,_=0,x=0,E=0,w=0,A=0;c.sort(K0);for(let S=0,M=c.length;S<M;S++){const T=c[S],U=T.color,F=T.intensity,I=T.distance,D=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)d+=U.r*F,h+=U.g*F,u+=U.b*F;else if(T.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(T.sh.coefficients[O],F);A++}else if(T.isDirectionalLight){const O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const H=T.shadow,P=e.get(T);P.shadowIntensity=H.intensity,P.shadowBias=H.bias,P.shadowNormalBias=H.normalBias,P.shadowRadius=H.radius,P.shadowMapSize=H.mapSize,n.directionalShadow[f]=P,n.directionalShadowMap[f]=D,n.directionalShadowMatrix[f]=T.shadow.matrix,y++}n.directional[f]=O,f++}else if(T.isSpotLight){const O=t.get(T);O.position.setFromMatrixPosition(T.matrixWorld),O.color.copy(U).multiplyScalar(F),O.distance=I,O.coneCos=Math.cos(T.angle),O.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),O.decay=T.decay,n.spot[v]=O;const H=T.shadow;if(T.map&&(n.spotLightMap[E]=T.map,E++,H.updateMatrices(T),T.castShadow&&w++),n.spotLightMatrix[v]=H.matrix,T.castShadow){const P=e.get(T);P.shadowIntensity=H.intensity,P.shadowBias=H.bias,P.shadowNormalBias=H.normalBias,P.shadowRadius=H.radius,P.shadowMapSize=H.mapSize,n.spotShadow[v]=P,n.spotShadowMap[v]=D,x++}v++}else if(T.isRectAreaLight){const O=t.get(T);O.color.copy(U).multiplyScalar(F),O.halfWidth.set(T.width*.5,0,0),O.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=O,m++}else if(T.isPointLight){const O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),O.distance=T.distance,O.decay=T.decay,T.castShadow){const H=T.shadow,P=e.get(T);P.shadowIntensity=H.intensity,P.shadowBias=H.bias,P.shadowNormalBias=H.normalBias,P.shadowRadius=H.radius,P.shadowMapSize=H.mapSize,P.shadowCameraNear=H.camera.near,P.shadowCameraFar=H.camera.far,n.pointShadow[g]=P,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=T.shadow.matrix,_++}n.point[g]=O,g++}else if(T.isHemisphereLight){const O=t.get(T);O.skyColor.copy(T.color).multiplyScalar(F),O.groundColor.copy(T.groundColor).multiplyScalar(F),n.hemi[p]=O,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==_||C.numSpotShadows!==x||C.numSpotMaps!==E||C.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,C.directionalLength=f,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=_,C.numSpotShadows=x,C.numSpotMaps=E,C.numLightProbes=A,n.version=J0++)}function l(c,d){let h=0,u=0,f=0,g=0,v=0;const m=d.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const _=c[p];if(_.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),h++}else if(_.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(_.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),r.identity(),o.copy(_.matrixWorld),o.premultiply(m),r.extractRotation(o),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(_.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function Yl(s){const t=new j0(s),e=[],n=[];function i(d){c.camera=d,e.length=0,n.length=0}function o(d){e.push(d)}function r(d){n.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function Q0(s){let t=new WeakMap;function e(i,o=0){const r=t.get(i);let a;return r===void 0?(a=new Yl(s),t.set(i,[a])):o>=r.length?(a=new Yl(s),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const tg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eg=`uniform sampler2D shadow_pass;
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
}`;function ng(s,t,e){let n=new Ra;const i=new At,o=new At,r=new me,a=new Sd({depthPacking:Uh}),l=new wd,c={},d=e.maxTextureSize,h={[Jn]:Ye,[Ye]:Jn,[Oe]:Oe},u=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:tg,fragmentShader:eg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Me;g.setAttribute("position",new fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new St(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lc;let p=this.type;this.render=function(w,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const S=s.getRenderTarget(),M=s.getActiveCubeFace(),T=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Yn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const F=p!==Fn&&this.type===Fn,I=p===Fn&&this.type!==Fn;for(let D=0,O=w.length;D<O;D++){const H=w[D],P=H.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;i.copy(P.mapSize);const k=P.getFrameExtents();if(i.multiply(k),o.copy(P.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(o.x=Math.floor(d/k.x),i.x=o.x*k.x,P.mapSize.x=o.x),i.y>d&&(o.y=Math.floor(d/k.y),i.y=o.y*k.y,P.mapSize.y=o.y)),P.map===null||F===!0||I===!0){const J=this.type!==Fn?{minFilter:Qe,magFilter:Qe}:{};P.map!==null&&P.map.dispose(),P.map=new pi(i.x,i.y,J),P.map.texture.name=H.name+".shadowMap",P.camera.updateProjectionMatrix()}s.setRenderTarget(P.map),s.clear();const V=P.getViewportCount();for(let J=0;J<V;J++){const et=P.getViewport(J);r.set(o.x*et.x,o.y*et.y,o.x*et.z,o.y*et.w),U.viewport(r),P.updateMatrices(H,J),n=P.getFrustum(),x(A,C,P.camera,H,this.type)}P.isPointLightShadow!==!0&&this.type===Fn&&y(P,C),P.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,M,T)};function y(w,A){const C=t.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new pi(i.x,i.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(A,null,C,u,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(A,null,C,f,v,null)}function _(w,A,C,S){let M=null;const T=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)M=T;else if(M=C.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const U=M.uuid,F=A.uuid;let I=c[U];I===void 0&&(I={},c[U]=I);let D=I[F];D===void 0&&(D=M.clone(),I[F]=D,A.addEventListener("dispose",E)),M=D}if(M.visible=A.visible,M.wireframe=A.wireframe,S===Fn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:h[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const U=s.properties.get(M);U.light=C}return M}function x(w,A,C,S,M){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Fn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const F=t.update(w),I=w.material;if(Array.isArray(I)){const D=F.groups;for(let O=0,H=D.length;O<H;O++){const P=D[O],k=I[P.materialIndex];if(k&&k.visible){const V=_(w,k,S,M);w.onBeforeShadow(s,w,A,C,F,V,P),s.renderBufferDirect(C,null,F,V,w,P),w.onAfterShadow(s,w,A,C,F,V,P)}}}else if(I.visible){const D=_(w,I,S,M);w.onBeforeShadow(s,w,A,C,F,D,null),s.renderBufferDirect(C,null,F,D,w,null),w.onAfterShadow(s,w,A,C,F,D,null)}}const U=w.children;for(let F=0,I=U.length;F<I;F++)x(U[F],A,C,S,M)}function E(w){w.target.removeEventListener("dispose",E);for(const C in c){const S=c[C],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const ig={[Cr]:Rr,[Pr]:Ir,[Lr]:Fr,[Xi]:Dr,[Rr]:Cr,[Ir]:Pr,[Fr]:Lr,[Dr]:Xi};function sg(s,t){function e(){let B=!1;const st=new me;let K=null;const ot=new me(0,0,0,0);return{setMask:function(bt){K!==bt&&!B&&(s.colorMask(bt,bt,bt,bt),K=bt)},setLocked:function(bt){B=bt},setClear:function(bt,Tt,Bt,ie,ge){ge===!0&&(bt*=ie,Tt*=ie,Bt*=ie),st.set(bt,Tt,Bt,ie),ot.equals(st)===!1&&(s.clearColor(bt,Tt,Bt,ie),ot.copy(st))},reset:function(){B=!1,K=null,ot.set(-1,0,0,0)}}}function n(){let B=!1,st=!1,K=null,ot=null,bt=null;return{setReversed:function(Tt){if(st!==Tt){const Bt=t.get("EXT_clip_control");Tt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),st=Tt;const ie=bt;bt=null,this.setClear(ie)}},getReversed:function(){return st},setTest:function(Tt){Tt?Q(s.DEPTH_TEST):ft(s.DEPTH_TEST)},setMask:function(Tt){K!==Tt&&!B&&(s.depthMask(Tt),K=Tt)},setFunc:function(Tt){if(st&&(Tt=ig[Tt]),ot!==Tt){switch(Tt){case Cr:s.depthFunc(s.NEVER);break;case Rr:s.depthFunc(s.ALWAYS);break;case Pr:s.depthFunc(s.LESS);break;case Xi:s.depthFunc(s.LEQUAL);break;case Lr:s.depthFunc(s.EQUAL);break;case Dr:s.depthFunc(s.GEQUAL);break;case Ir:s.depthFunc(s.GREATER);break;case Fr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ot=Tt}},setLocked:function(Tt){B=Tt},setClear:function(Tt){bt!==Tt&&(st&&(Tt=1-Tt),s.clearDepth(Tt),bt=Tt)},reset:function(){B=!1,K=null,ot=null,bt=null,st=!1}}}function i(){let B=!1,st=null,K=null,ot=null,bt=null,Tt=null,Bt=null,ie=null,ge=null;return{setTest:function(Jt){B||(Jt?Q(s.STENCIL_TEST):ft(s.STENCIL_TEST))},setMask:function(Jt){st!==Jt&&!B&&(s.stencilMask(Jt),st=Jt)},setFunc:function(Jt,ve,ye){(K!==Jt||ot!==ve||bt!==ye)&&(s.stencilFunc(Jt,ve,ye),K=Jt,ot=ve,bt=ye)},setOp:function(Jt,ve,ye){(Tt!==Jt||Bt!==ve||ie!==ye)&&(s.stencilOp(Jt,ve,ye),Tt=Jt,Bt=ve,ie=ye)},setLocked:function(Jt){B=Jt},setClear:function(Jt){ge!==Jt&&(s.clearStencil(Jt),ge=Jt)},reset:function(){B=!1,st=null,K=null,ot=null,bt=null,Tt=null,Bt=null,ie=null,ge=null}}}const o=new e,r=new n,a=new i,l=new WeakMap,c=new WeakMap;let d={},h={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,_=null,x=null,E=null,w=null,A=new G(0,0,0),C=0,S=!1,M=null,T=null,U=null,F=null,I=null;const D=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,H=0;const P=s.getParameter(s.VERSION);P.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(P)[1]),O=H>=1):P.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),O=H>=2);let k=null,V={};const J=s.getParameter(s.SCISSOR_BOX),et=s.getParameter(s.VIEWPORT),xt=new me().fromArray(J),q=new me().fromArray(et);function W(B,st,K,ot){const bt=new Uint8Array(4),Tt=s.createTexture();s.bindTexture(B,Tt),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Bt=0;Bt<K;Bt++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(st,0,s.RGBA,1,1,ot,0,s.RGBA,s.UNSIGNED_BYTE,bt):s.texImage2D(st+Bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,bt);return Tt}const dt={};dt[s.TEXTURE_2D]=W(s.TEXTURE_2D,s.TEXTURE_2D,1),dt[s.TEXTURE_CUBE_MAP]=W(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[s.TEXTURE_2D_ARRAY]=W(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),dt[s.TEXTURE_3D]=W(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Q(s.DEPTH_TEST),r.setFunc(Xi),at(!1),mt(Oa),Q(s.CULL_FACE),z(Yn);function Q(B){d[B]!==!0&&(s.enable(B),d[B]=!0)}function ft(B){d[B]!==!1&&(s.disable(B),d[B]=!1)}function Gt(B,st){return h[B]!==st?(s.bindFramebuffer(B,st),h[B]=st,B===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=st),B===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=st),!0):!1}function Dt(B,st){let K=f,ot=!1;if(B){K=u.get(st),K===void 0&&(K=[],u.set(st,K));const bt=B.textures;if(K.length!==bt.length||K[0]!==s.COLOR_ATTACHMENT0){for(let Tt=0,Bt=bt.length;Tt<Bt;Tt++)K[Tt]=s.COLOR_ATTACHMENT0+Tt;K.length=bt.length,ot=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,ot=!0);ot&&s.drawBuffers(K)}function Wt(B){return g!==B?(s.useProgram(B),g=B,!0):!1}const Ht={[ci]:s.FUNC_ADD,[lh]:s.FUNC_SUBTRACT,[ch]:s.FUNC_REVERSE_SUBTRACT};Ht[hh]=s.MIN,Ht[uh]=s.MAX;const kt={[dh]:s.ZERO,[fh]:s.ONE,[ph]:s.SRC_COLOR,[Tr]:s.SRC_ALPHA,[Mh]:s.SRC_ALPHA_SATURATE,[xh]:s.DST_COLOR,[gh]:s.DST_ALPHA,[mh]:s.ONE_MINUS_SRC_COLOR,[Ar]:s.ONE_MINUS_SRC_ALPHA,[_h]:s.ONE_MINUS_DST_COLOR,[vh]:s.ONE_MINUS_DST_ALPHA,[yh]:s.CONSTANT_COLOR,[Sh]:s.ONE_MINUS_CONSTANT_COLOR,[wh]:s.CONSTANT_ALPHA,[bh]:s.ONE_MINUS_CONSTANT_ALPHA};function z(B,st,K,ot,bt,Tt,Bt,ie,ge,Jt){if(B===Yn){v===!0&&(ft(s.BLEND),v=!1);return}if(v===!1&&(Q(s.BLEND),v=!0),B!==ah){if(B!==m||Jt!==S){if((p!==ci||x!==ci)&&(s.blendEquation(s.FUNC_ADD),p=ci,x=ci),Jt)switch(B){case Hi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case To:s.blendFunc(s.ONE,s.ONE);break;case za:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ka:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Hi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case To:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case za:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ka:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,_=null,E=null,w=null,A.set(0,0,0),C=0,m=B,S=Jt}return}bt=bt||st,Tt=Tt||K,Bt=Bt||ot,(st!==p||bt!==x)&&(s.blendEquationSeparate(Ht[st],Ht[bt]),p=st,x=bt),(K!==y||ot!==_||Tt!==E||Bt!==w)&&(s.blendFuncSeparate(kt[K],kt[ot],kt[Tt],kt[Bt]),y=K,_=ot,E=Tt,w=Bt),(ie.equals(A)===!1||ge!==C)&&(s.blendColor(ie.r,ie.g,ie.b,ge),A.copy(ie),C=ge),m=B,S=!1}function le(B,st){B.side===Oe?ft(s.CULL_FACE):Q(s.CULL_FACE);let K=B.side===Ye;st&&(K=!K),at(K),B.blending===Hi&&B.transparent===!1?z(Yn):z(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),o.setMask(B.colorWrite);const ot=B.stencilWrite;a.setTest(ot),ot&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ct(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Q(s.SAMPLE_ALPHA_TO_COVERAGE):ft(s.SAMPLE_ALPHA_TO_COVERAGE)}function at(B){M!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),M=B)}function mt(B){B!==oh?(Q(s.CULL_FACE),B!==T&&(B===Oa?s.cullFace(s.BACK):B===rh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ft(s.CULL_FACE),T=B}function ut(B){B!==U&&(O&&s.lineWidth(B),U=B)}function Ct(B,st,K){B?(Q(s.POLYGON_OFFSET_FILL),(F!==st||I!==K)&&(s.polygonOffset(st,K),F=st,I=K)):ft(s.POLYGON_OFFSET_FILL)}function lt(B){B?Q(s.SCISSOR_TEST):ft(s.SCISSOR_TEST)}function L(B){B===void 0&&(B=s.TEXTURE0+D-1),k!==B&&(s.activeTexture(B),k=B)}function b(B,st,K){K===void 0&&(k===null?K=s.TEXTURE0+D-1:K=k);let ot=V[K];ot===void 0&&(ot={type:void 0,texture:void 0},V[K]=ot),(ot.type!==B||ot.texture!==st)&&(k!==K&&(s.activeTexture(K),k=K),s.bindTexture(B,st||dt[B]),ot.type=B,ot.texture=st)}function X(){const B=V[k];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function nt(){try{s.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function rt(){try{s.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Y(){try{s.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Mt(){try{s.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ct(){try{s.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pt(){try{s.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Rt(){try{s.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function it(){try{s.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ht(){try{s.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function vt(){try{s.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function yt(B){xt.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),xt.copy(B))}function _t(B){q.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),q.copy(B))}function It(B,st){let K=c.get(st);K===void 0&&(K=new WeakMap,c.set(st,K));let ot=K.get(B);ot===void 0&&(ot=s.getUniformBlockIndex(st,B.name),K.set(B,ot))}function wt(B,st){const ot=c.get(st).get(B);l.get(st)!==ot&&(s.uniformBlockBinding(st,ot,B.__bindingPointIndex),l.set(st,ot))}function Ft(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},k=null,V={},h={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,_=null,x=null,E=null,w=null,A=new G(0,0,0),C=0,S=!1,M=null,T=null,U=null,F=null,I=null,xt.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Q,disable:ft,bindFramebuffer:Gt,drawBuffers:Dt,useProgram:Wt,setBlending:z,setMaterial:le,setFlipSided:at,setCullFace:mt,setLineWidth:ut,setPolygonOffset:Ct,setScissorTest:lt,activeTexture:L,bindTexture:b,unbindTexture:X,compressedTexImage2D:nt,compressedTexImage3D:rt,texImage2D:ht,texImage3D:vt,updateUBOMapping:It,uniformBlockBinding:wt,texStorage2D:Rt,texStorage3D:it,texSubImage2D:Y,texSubImage3D:Mt,compressedTexSubImage2D:ct,compressedTexSubImage3D:pt,scissor:yt,viewport:_t,reset:Ft}}function og(s,t,e,n,i,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,b){return f?new OffscreenCanvas(L,b):Ro("canvas")}function v(L,b,X){let nt=1;const rt=lt(L);if((rt.width>X||rt.height>X)&&(nt=X/Math.max(rt.width,rt.height)),nt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Y=Math.floor(nt*rt.width),Mt=Math.floor(nt*rt.height);h===void 0&&(h=g(Y,Mt));const ct=b?g(Y,Mt):h;return ct.width=Y,ct.height=Mt,ct.getContext("2d").drawImage(L,0,0,Y,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Y+"x"+Mt+")."),ct}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){s.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(L,b,X,nt,rt=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Y=b;if(b===s.RED&&(X===s.FLOAT&&(Y=s.R32F),X===s.HALF_FLOAT&&(Y=s.R16F),X===s.UNSIGNED_BYTE&&(Y=s.R8)),b===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(Y=s.R8UI),X===s.UNSIGNED_SHORT&&(Y=s.R16UI),X===s.UNSIGNED_INT&&(Y=s.R32UI),X===s.BYTE&&(Y=s.R8I),X===s.SHORT&&(Y=s.R16I),X===s.INT&&(Y=s.R32I)),b===s.RG&&(X===s.FLOAT&&(Y=s.RG32F),X===s.HALF_FLOAT&&(Y=s.RG16F),X===s.UNSIGNED_BYTE&&(Y=s.RG8)),b===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(Y=s.RG8UI),X===s.UNSIGNED_SHORT&&(Y=s.RG16UI),X===s.UNSIGNED_INT&&(Y=s.RG32UI),X===s.BYTE&&(Y=s.RG8I),X===s.SHORT&&(Y=s.RG16I),X===s.INT&&(Y=s.RG32I)),b===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),X===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),X===s.UNSIGNED_INT&&(Y=s.RGB32UI),X===s.BYTE&&(Y=s.RGB8I),X===s.SHORT&&(Y=s.RGB16I),X===s.INT&&(Y=s.RGB32I)),b===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),X===s.UNSIGNED_INT&&(Y=s.RGBA32UI),X===s.BYTE&&(Y=s.RGBA8I),X===s.SHORT&&(Y=s.RGBA16I),X===s.INT&&(Y=s.RGBA32I)),b===s.RGB&&X===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),b===s.RGBA){const Mt=rt?Ao:re.getTransfer(nt);X===s.FLOAT&&(Y=s.RGBA32F),X===s.HALF_FLOAT&&(Y=s.RGBA16F),X===s.UNSIGNED_BYTE&&(Y=Mt===pe?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(L,b){let X;return L?b===null||b===fi||b===Rs?X=s.DEPTH24_STENCIL8:b===Sn?X=s.DEPTH32F_STENCIL8:b===Cs&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===fi||b===Rs?X=s.DEPTH_COMPONENT24:b===Sn?X=s.DEPTH_COMPONENT32F:b===Cs&&(X=s.DEPTH_COMPONENT16),X}function E(L,b){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Qe&&L.minFilter!==yn?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function w(L){const b=L.target;b.removeEventListener("dispose",w),C(b),b.isVideoTexture&&d.delete(b)}function A(L){const b=L.target;b.removeEventListener("dispose",A),M(b)}function C(L){const b=n.get(L);if(b.__webglInit===void 0)return;const X=L.source,nt=u.get(X);if(nt){const rt=nt[b.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&S(L),Object.keys(nt).length===0&&u.delete(X)}n.remove(L)}function S(L){const b=n.get(L);s.deleteTexture(b.__webglTexture);const X=L.source,nt=u.get(X);delete nt[b.__cacheKey],r.memory.textures--}function M(L){const b=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(b.__webglFramebuffer[nt]))for(let rt=0;rt<b.__webglFramebuffer[nt].length;rt++)s.deleteFramebuffer(b.__webglFramebuffer[nt][rt]);else s.deleteFramebuffer(b.__webglFramebuffer[nt]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[nt])}else{if(Array.isArray(b.__webglFramebuffer))for(let nt=0;nt<b.__webglFramebuffer.length;nt++)s.deleteFramebuffer(b.__webglFramebuffer[nt]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let nt=0;nt<b.__webglColorRenderbuffer.length;nt++)b.__webglColorRenderbuffer[nt]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[nt]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const X=L.textures;for(let nt=0,rt=X.length;nt<rt;nt++){const Y=n.get(X[nt]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),r.memory.textures--),n.remove(X[nt])}n.remove(L)}let T=0;function U(){T=0}function F(){const L=T;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),T+=1,L}function I(L){const b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function D(L,b){const X=n.get(L);if(L.isVideoTexture&&ut(L),L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){const nt=L.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(X,L,b);return}}e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+b)}function O(L,b){const X=n.get(L);if(L.version>0&&X.__version!==L.version){q(X,L,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+b)}function H(L,b){const X=n.get(L);if(L.version>0&&X.__version!==L.version){q(X,L,b);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+b)}function P(L,b){const X=n.get(L);if(L.version>0&&X.__version!==L.version){W(X,L,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+b)}const k={[As]:s.REPEAT,[ui]:s.CLAMP_TO_EDGE,[Or]:s.MIRRORED_REPEAT},V={[Qe]:s.NEAREST,[Ih]:s.NEAREST_MIPMAP_NEAREST,[zs]:s.NEAREST_MIPMAP_LINEAR,[yn]:s.LINEAR,[Ho]:s.LINEAR_MIPMAP_NEAREST,[di]:s.LINEAR_MIPMAP_LINEAR},J={[Oh]:s.NEVER,[Vh]:s.ALWAYS,[zh]:s.LESS,[wc]:s.LEQUAL,[kh]:s.EQUAL,[Hh]:s.GEQUAL,[Bh]:s.GREATER,[Gh]:s.NOTEQUAL};function et(L,b){if(b.type===Sn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===yn||b.magFilter===Ho||b.magFilter===zs||b.magFilter===di||b.minFilter===yn||b.minFilter===Ho||b.minFilter===zs||b.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,k[b.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,k[b.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,k[b.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,V[b.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,V[b.minFilter]),b.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,J[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Qe||b.minFilter!==zs&&b.minFilter!==di||b.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function xt(L,b){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",w));const nt=b.source;let rt=u.get(nt);rt===void 0&&(rt={},u.set(nt,rt));const Y=I(b);if(Y!==L.__cacheKey){rt[Y]===void 0&&(rt[Y]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,X=!0),rt[Y].usedTimes++;const Mt=rt[L.__cacheKey];Mt!==void 0&&(rt[L.__cacheKey].usedTimes--,Mt.usedTimes===0&&S(b)),L.__cacheKey=Y,L.__webglTexture=rt[Y].texture}return X}function q(L,b,X){let nt=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(nt=s.TEXTURE_3D);const rt=xt(L,b),Y=b.source;e.bindTexture(nt,L.__webglTexture,s.TEXTURE0+X);const Mt=n.get(Y);if(Y.version!==Mt.__version||rt===!0){e.activeTexture(s.TEXTURE0+X);const ct=re.getPrimaries(re.workingColorSpace),pt=b.colorSpace===Nn?null:re.getPrimaries(b.colorSpace),Rt=b.colorSpace===Nn||ct===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let it=v(b.image,!1,i.maxTextureSize);it=Ct(b,it);const ht=o.convert(b.format,b.colorSpace),vt=o.convert(b.type);let yt=_(b.internalFormat,ht,vt,b.colorSpace,b.isVideoTexture);et(nt,b);let _t;const It=b.mipmaps,wt=b.isVideoTexture!==!0,Ft=Mt.__version===void 0||rt===!0,B=Y.dataReady,st=E(b,it);if(b.isDepthTexture)yt=x(b.format===Ls,b.type),Ft&&(wt?e.texStorage2D(s.TEXTURE_2D,1,yt,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,yt,it.width,it.height,0,ht,vt,null));else if(b.isDataTexture)if(It.length>0){wt&&Ft&&e.texStorage2D(s.TEXTURE_2D,st,yt,It[0].width,It[0].height);for(let K=0,ot=It.length;K<ot;K++)_t=It[K],wt?B&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,_t.width,_t.height,ht,vt,_t.data):e.texImage2D(s.TEXTURE_2D,K,yt,_t.width,_t.height,0,ht,vt,_t.data);b.generateMipmaps=!1}else wt?(Ft&&e.texStorage2D(s.TEXTURE_2D,st,yt,it.width,it.height),B&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,it.width,it.height,ht,vt,it.data)):e.texImage2D(s.TEXTURE_2D,0,yt,it.width,it.height,0,ht,vt,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){wt&&Ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,st,yt,It[0].width,It[0].height,it.depth);for(let K=0,ot=It.length;K<ot;K++)if(_t=It[K],b.format!==pn)if(ht!==null)if(wt){if(B)if(b.layerUpdates.size>0){const bt=wl(_t.width,_t.height,b.format,b.type);for(const Tt of b.layerUpdates){const Bt=_t.data.subarray(Tt*bt/_t.data.BYTES_PER_ELEMENT,(Tt+1)*bt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,Tt,_t.width,_t.height,1,ht,Bt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,_t.width,_t.height,it.depth,ht,_t.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,yt,_t.width,_t.height,it.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?B&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,_t.width,_t.height,it.depth,ht,vt,_t.data):e.texImage3D(s.TEXTURE_2D_ARRAY,K,yt,_t.width,_t.height,it.depth,0,ht,vt,_t.data)}else{wt&&Ft&&e.texStorage2D(s.TEXTURE_2D,st,yt,It[0].width,It[0].height);for(let K=0,ot=It.length;K<ot;K++)_t=It[K],b.format!==pn?ht!==null?wt?B&&e.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,_t.width,_t.height,ht,_t.data):e.compressedTexImage2D(s.TEXTURE_2D,K,yt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?B&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,_t.width,_t.height,ht,vt,_t.data):e.texImage2D(s.TEXTURE_2D,K,yt,_t.width,_t.height,0,ht,vt,_t.data)}else if(b.isDataArrayTexture)if(wt){if(Ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,st,yt,it.width,it.height,it.depth),B)if(b.layerUpdates.size>0){const K=wl(it.width,it.height,b.format,b.type);for(const ot of b.layerUpdates){const bt=it.data.subarray(ot*K/it.data.BYTES_PER_ELEMENT,(ot+1)*K/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ot,it.width,it.height,1,ht,vt,bt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ht,vt,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,yt,it.width,it.height,it.depth,0,ht,vt,it.data);else if(b.isData3DTexture)wt?(Ft&&e.texStorage3D(s.TEXTURE_3D,st,yt,it.width,it.height,it.depth),B&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ht,vt,it.data)):e.texImage3D(s.TEXTURE_3D,0,yt,it.width,it.height,it.depth,0,ht,vt,it.data);else if(b.isFramebufferTexture){if(Ft)if(wt)e.texStorage2D(s.TEXTURE_2D,st,yt,it.width,it.height);else{let K=it.width,ot=it.height;for(let bt=0;bt<st;bt++)e.texImage2D(s.TEXTURE_2D,bt,yt,K,ot,0,ht,vt,null),K>>=1,ot>>=1}}else if(It.length>0){if(wt&&Ft){const K=lt(It[0]);e.texStorage2D(s.TEXTURE_2D,st,yt,K.width,K.height)}for(let K=0,ot=It.length;K<ot;K++)_t=It[K],wt?B&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,ht,vt,_t):e.texImage2D(s.TEXTURE_2D,K,yt,ht,vt,_t);b.generateMipmaps=!1}else if(wt){if(Ft){const K=lt(it);e.texStorage2D(s.TEXTURE_2D,st,yt,K.width,K.height)}B&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht,vt,it)}else e.texImage2D(s.TEXTURE_2D,0,yt,ht,vt,it);m(b)&&p(nt),Mt.__version=Y.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function W(L,b,X){if(b.image.length!==6)return;const nt=xt(L,b),rt=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+X);const Y=n.get(rt);if(rt.version!==Y.__version||nt===!0){e.activeTexture(s.TEXTURE0+X);const Mt=re.getPrimaries(re.workingColorSpace),ct=b.colorSpace===Nn?null:re.getPrimaries(b.colorSpace),pt=b.colorSpace===Nn||Mt===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const Rt=b.isCompressedTexture||b.image[0].isCompressedTexture,it=b.image[0]&&b.image[0].isDataTexture,ht=[];for(let ot=0;ot<6;ot++)!Rt&&!it?ht[ot]=v(b.image[ot],!0,i.maxCubemapSize):ht[ot]=it?b.image[ot].image:b.image[ot],ht[ot]=Ct(b,ht[ot]);const vt=ht[0],yt=o.convert(b.format,b.colorSpace),_t=o.convert(b.type),It=_(b.internalFormat,yt,_t,b.colorSpace),wt=b.isVideoTexture!==!0,Ft=Y.__version===void 0||nt===!0,B=rt.dataReady;let st=E(b,vt);et(s.TEXTURE_CUBE_MAP,b);let K;if(Rt){wt&&Ft&&e.texStorage2D(s.TEXTURE_CUBE_MAP,st,It,vt.width,vt.height);for(let ot=0;ot<6;ot++){K=ht[ot].mipmaps;for(let bt=0;bt<K.length;bt++){const Tt=K[bt];b.format!==pn?yt!==null?wt?B&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,bt,0,0,Tt.width,Tt.height,yt,Tt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,bt,It,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,bt,0,0,Tt.width,Tt.height,yt,_t,Tt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,bt,It,Tt.width,Tt.height,0,yt,_t,Tt.data)}}}else{if(K=b.mipmaps,wt&&Ft){K.length>0&&st++;const ot=lt(ht[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,st,It,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(it){wt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,ht[ot].width,ht[ot].height,yt,_t,ht[ot].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,It,ht[ot].width,ht[ot].height,0,yt,_t,ht[ot].data);for(let bt=0;bt<K.length;bt++){const Bt=K[bt].image[ot].image;wt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,bt+1,0,0,Bt.width,Bt.height,yt,_t,Bt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,bt+1,It,Bt.width,Bt.height,0,yt,_t,Bt.data)}}else{wt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,yt,_t,ht[ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,It,yt,_t,ht[ot]);for(let bt=0;bt<K.length;bt++){const Tt=K[bt];wt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,bt+1,0,0,yt,_t,Tt.image[ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,bt+1,It,yt,_t,Tt.image[ot])}}}m(b)&&p(s.TEXTURE_CUBE_MAP),Y.__version=rt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function dt(L,b,X,nt,rt,Y){const Mt=o.convert(X.format,X.colorSpace),ct=o.convert(X.type),pt=_(X.internalFormat,Mt,ct,X.colorSpace),Rt=n.get(b),it=n.get(X);if(it.__renderTarget=b,!Rt.__hasExternalTextures){const ht=Math.max(1,b.width>>Y),vt=Math.max(1,b.height>>Y);rt===s.TEXTURE_3D||rt===s.TEXTURE_2D_ARRAY?e.texImage3D(rt,Y,pt,ht,vt,b.depth,0,Mt,ct,null):e.texImage2D(rt,Y,pt,ht,vt,0,Mt,ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),mt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,rt,it.__webglTexture,0,at(b)):(rt===s.TEXTURE_2D||rt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,rt,it.__webglTexture,Y),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Q(L,b,X){if(s.bindRenderbuffer(s.RENDERBUFFER,L),b.depthBuffer){const nt=b.depthTexture,rt=nt&&nt.isDepthTexture?nt.type:null,Y=x(b.stencilBuffer,rt),Mt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=at(b);mt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct,Y,b.width,b.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,Y,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Y,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Mt,s.RENDERBUFFER,L)}else{const nt=b.textures;for(let rt=0;rt<nt.length;rt++){const Y=nt[rt],Mt=o.convert(Y.format,Y.colorSpace),ct=o.convert(Y.type),pt=_(Y.internalFormat,Mt,ct,Y.colorSpace),Rt=at(b);X&&mt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Rt,pt,b.width,b.height):mt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Rt,pt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,pt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ft(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(b.depthTexture);nt.__renderTarget=b,(!nt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),D(b.depthTexture,0);const rt=nt.__webglTexture,Y=at(b);if(b.depthTexture.format===Ps)mt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,rt,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,rt,0);else if(b.depthTexture.format===Ls)mt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,rt,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Gt(L){const b=n.get(L),X=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){const nt=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),nt){const rt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,nt.removeEventListener("dispose",rt)};nt.addEventListener("dispose",rt),b.__depthDisposeCallback=rt}b.__boundDepthTexture=nt}if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");ft(b.__webglFramebuffer,L)}else if(X){b.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[nt]),b.__webglDepthbuffer[nt]===void 0)b.__webglDepthbuffer[nt]=s.createRenderbuffer(),Q(b.__webglDepthbuffer[nt],L,!1);else{const rt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Q(b.__webglDepthbuffer,L,!1);else{const nt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,rt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Dt(L,b,X){const nt=n.get(L);b!==void 0&&dt(nt.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Gt(L)}function Wt(L){const b=L.texture,X=n.get(L),nt=n.get(b);L.addEventListener("dispose",A);const rt=L.textures,Y=L.isWebGLCubeRenderTarget===!0,Mt=rt.length>1;if(Mt||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=b.version,r.memory.textures++),Y){X.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer[ct]=[];for(let pt=0;pt<b.mipmaps.length;pt++)X.__webglFramebuffer[ct][pt]=s.createFramebuffer()}else X.__webglFramebuffer[ct]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer=[];for(let ct=0;ct<b.mipmaps.length;ct++)X.__webglFramebuffer[ct]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Mt)for(let ct=0,pt=rt.length;ct<pt;ct++){const Rt=n.get(rt[ct]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=s.createTexture(),r.memory.textures++)}if(L.samples>0&&mt(L)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ct=0;ct<rt.length;ct++){const pt=rt[ct];X.__webglColorRenderbuffer[ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[ct]);const Rt=o.convert(pt.format,pt.colorSpace),it=o.convert(pt.type),ht=_(pt.internalFormat,Rt,it,pt.colorSpace,L.isXRRenderTarget===!0),vt=at(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,vt,ht,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,X.__webglColorRenderbuffer[ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),Q(X.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),et(s.TEXTURE_CUBE_MAP,b);for(let ct=0;ct<6;ct++)if(b.mipmaps&&b.mipmaps.length>0)for(let pt=0;pt<b.mipmaps.length;pt++)dt(X.__webglFramebuffer[ct][pt],L,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,pt);else dt(X.__webglFramebuffer[ct],L,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(b)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ct=0,pt=rt.length;ct<pt;ct++){const Rt=rt[ct],it=n.get(Rt);e.bindTexture(s.TEXTURE_2D,it.__webglTexture),et(s.TEXTURE_2D,Rt),dt(X.__webglFramebuffer,L,Rt,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,0),m(Rt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ct=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ct=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ct,nt.__webglTexture),et(ct,b),b.mipmaps&&b.mipmaps.length>0)for(let pt=0;pt<b.mipmaps.length;pt++)dt(X.__webglFramebuffer[pt],L,b,s.COLOR_ATTACHMENT0,ct,pt);else dt(X.__webglFramebuffer,L,b,s.COLOR_ATTACHMENT0,ct,0);m(b)&&p(ct),e.unbindTexture()}L.depthBuffer&&Gt(L)}function Ht(L){const b=L.textures;for(let X=0,nt=b.length;X<nt;X++){const rt=b[X];if(m(rt)){const Y=y(L),Mt=n.get(rt).__webglTexture;e.bindTexture(Y,Mt),p(Y),e.unbindTexture()}}}const kt=[],z=[];function le(L){if(L.samples>0){if(mt(L)===!1){const b=L.textures,X=L.width,nt=L.height;let rt=s.COLOR_BUFFER_BIT;const Y=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=n.get(L),ct=b.length>1;if(ct)for(let pt=0;pt<b.length;pt++)e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let pt=0;pt<b.length;pt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(rt|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(rt|=s.STENCIL_BUFFER_BIT)),ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[pt]);const Rt=n.get(b[pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Rt,0)}s.blitFramebuffer(0,0,X,nt,0,0,X,nt,rt,s.NEAREST),l===!0&&(kt.length=0,z.length=0,kt.push(s.COLOR_ATTACHMENT0+pt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(kt.push(Y),z.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ct)for(let pt=0;pt<b.length;pt++){e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[pt]);const Rt=n.get(b[pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,Rt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const b=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function at(L){return Math.min(i.maxSamples,L.samples)}function mt(L){const b=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ut(L){const b=r.render.frame;d.get(L)!==b&&(d.set(L,b),L.update())}function Ct(L,b){const X=L.colorSpace,nt=L.format,rt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==$i&&X!==Nn&&(re.getTransfer(X)===pe?(nt!==pn||rt!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),b}function lt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=U,this.setTexture2D=D,this.setTexture2DArray=O,this.setTexture3D=H,this.setTextureCube=P,this.rebindTextures=Dt,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=mt}function rg(s,t){function e(n,i=Nn){let o;const r=re.getTransfer(i);if(n===Bn)return s.UNSIGNED_BYTE;if(n===Ma)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ya)return s.UNSIGNED_SHORT_5_5_5_1;if(n===mc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===fc)return s.BYTE;if(n===pc)return s.SHORT;if(n===Cs)return s.UNSIGNED_SHORT;if(n===_a)return s.INT;if(n===fi)return s.UNSIGNED_INT;if(n===Sn)return s.FLOAT;if(n===Ns)return s.HALF_FLOAT;if(n===gc)return s.ALPHA;if(n===vc)return s.RGB;if(n===pn)return s.RGBA;if(n===xc)return s.LUMINANCE;if(n===_c)return s.LUMINANCE_ALPHA;if(n===Ps)return s.DEPTH_COMPONENT;if(n===Ls)return s.DEPTH_STENCIL;if(n===Sa)return s.RED;if(n===wa)return s.RED_INTEGER;if(n===Mc)return s.RG;if(n===ba)return s.RG_INTEGER;if(n===Ea)return s.RGBA_INTEGER;if(n===xo||n===_o||n===Mo||n===yo)if(r===pe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===xo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_o)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===xo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_o)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zr||n===kr||n===Br||n===Gr)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===zr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Br)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hr||n===Vr||n===Wr)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Hr||n===Vr)return r===pe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Wr)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xr||n===qr||n===Yr||n===$r||n===Zr||n===Jr||n===Kr||n===jr||n===Qr||n===ta||n===ea||n===na||n===ia||n===sa)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Xr)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qr)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yr)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$r)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zr)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jr)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kr)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jr)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qr)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ta)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ea)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===na)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ia)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sa)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===So||n===oa||n===ra)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===So)return r===pe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oa)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ra)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yc||n===aa||n===la||n===ca)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===So)return o.COMPRESSED_RED_RGTC1_EXT;if(n===aa)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===la)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ca)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const ag=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lg=`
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

}`;class cg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new He,o=t.properties.get(i);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new gn({vertexShader:ag,fragmentShader:lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new St(new Ge(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hg extends es{constructor(t,e){super();const n=this;let i=null,o=1,r=null,a="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,g=null;const v=new cg,m=e.getContextAttributes();let p=null,y=null;const _=[],x=[],E=new At;let w=null;const A=new Ze;A.viewport=new me;const C=new Ze;C.viewport=new me;const S=[A,C],M=new Pd;let T=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let W=_[q];return W===void 0&&(W=new lr,_[q]=W),W.getTargetRaySpace()},this.getControllerGrip=function(q){let W=_[q];return W===void 0&&(W=new lr,_[q]=W),W.getGripSpace()},this.getHand=function(q){let W=_[q];return W===void 0&&(W=new lr,_[q]=W),W.getHandSpace()};function F(q){const W=x.indexOf(q.inputSource);if(W===-1)return;const dt=_[W];dt!==void 0&&(dt.update(q.inputSource,q.frame,c||r),dt.dispatchEvent({type:q.type,data:q.inputSource}))}function I(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",I),i.removeEventListener("inputsourceschange",D);for(let q=0;q<_.length;q++){const W=x[q];W!==null&&(x[q]=null,_[q].disconnect(W))}T=null,U=null,v.reset(),t.setRenderTarget(p),f=null,u=null,h=null,i=null,y=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",I),i.addEventListener("inputsourceschange",D),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Q=null,ft=null;m.depth&&(ft=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=m.stencil?Ls:Ps,Q=m.stencil?Rs:fi);const Gt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:o};h=new XRWebGLBinding(i,e),u=h.createProjectionLayer(Gt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new pi(u.textureWidth,u.textureHeight,{format:pn,type:Bn,depthTexture:new Oc(u.textureWidth,u.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const dt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(i,e,dt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new pi(f.framebufferWidth,f.framebufferHeight,{format:pn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),xt.setContext(i),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function D(q){for(let W=0;W<q.removed.length;W++){const dt=q.removed[W],Q=x.indexOf(dt);Q>=0&&(x[Q]=null,_[Q].disconnect(dt))}for(let W=0;W<q.added.length;W++){const dt=q.added[W];let Q=x.indexOf(dt);if(Q===-1){for(let Gt=0;Gt<_.length;Gt++)if(Gt>=x.length){x.push(dt),Q=Gt;break}else if(x[Gt]===null){x[Gt]=dt,Q=Gt;break}if(Q===-1)break}const ft=_[Q];ft&&ft.connect(dt)}}const O=new N,H=new N;function P(q,W,dt){O.setFromMatrixPosition(W.matrixWorld),H.setFromMatrixPosition(dt.matrixWorld);const Q=O.distanceTo(H),ft=W.projectionMatrix.elements,Gt=dt.projectionMatrix.elements,Dt=ft[14]/(ft[10]-1),Wt=ft[14]/(ft[10]+1),Ht=(ft[9]+1)/ft[5],kt=(ft[9]-1)/ft[5],z=(ft[8]-1)/ft[0],le=(Gt[8]+1)/Gt[0],at=Dt*z,mt=Dt*le,ut=Q/(-z+le),Ct=ut*-z;if(W.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ct),q.translateZ(ut),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),ft[10]===-1)q.projectionMatrix.copy(W.projectionMatrix),q.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const lt=Dt+ut,L=Wt+ut,b=at-Ct,X=mt+(Q-Ct),nt=Ht*Wt/L*lt,rt=kt*Wt/L*lt;q.projectionMatrix.makePerspective(b,X,nt,rt,lt,L),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function k(q,W){W===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(W.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let W=q.near,dt=q.far;v.texture!==null&&(v.depthNear>0&&(W=v.depthNear),v.depthFar>0&&(dt=v.depthFar)),M.near=C.near=A.near=W,M.far=C.far=A.far=dt,(T!==M.near||U!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),T=M.near,U=M.far),A.layers.mask=q.layers.mask|2,C.layers.mask=q.layers.mask|4,M.layers.mask=A.layers.mask|C.layers.mask;const Q=q.parent,ft=M.cameras;k(M,Q);for(let Gt=0;Gt<ft.length;Gt++)k(ft[Gt],Q);ft.length===2?P(M,A,C):M.projectionMatrix.copy(A.projectionMatrix),V(q,M,Q)};function V(q,W,dt){dt===null?q.matrix.copy(W.matrixWorld):(q.matrix.copy(dt.matrixWorld),q.matrix.invert(),q.matrix.multiply(W.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(W.projectionMatrix),q.projectionMatrixInverse.copy(W.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Zi*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let J=null;function et(q,W){if(d=W.getViewerPose(c||r),g=W,d!==null){const dt=d.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Q=!1;dt.length!==M.cameras.length&&(M.cameras.length=0,Q=!0);for(let Dt=0;Dt<dt.length;Dt++){const Wt=dt[Dt];let Ht=null;if(f!==null)Ht=f.getViewport(Wt);else{const z=h.getViewSubImage(u,Wt);Ht=z.viewport,Dt===0&&(t.setRenderTargetTextures(y,z.colorTexture,z.depthStencilTexture),t.setRenderTarget(y))}let kt=S[Dt];kt===void 0&&(kt=new Ze,kt.layers.enable(Dt),kt.viewport=new me,S[Dt]=kt),kt.matrix.fromArray(Wt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Wt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),Dt===0&&(M.matrix.copy(kt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Q===!0&&M.cameras.push(kt)}const ft=i.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&h){const Dt=h.getDepthInformation(dt[0]);Dt&&Dt.isValid&&Dt.texture&&v.init(t,Dt,i.renderState)}}for(let dt=0;dt<_.length;dt++){const Q=x[dt],ft=_[dt];Q!==null&&ft!==void 0&&ft.update(Q,W,c||r)}J&&J(q,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),g=null}const xt=new Yc;xt.setAnimationLoop(et),this.setAnimationLoop=function(q){J=q},this.dispose=function(){}}}const si=new mn,ug=new ne;function dg(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Lc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),h(m,p)):p.isMeshPhongMaterial?(o(m,p),d(m,p)):p.isMeshStandardMaterial?(o(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),v(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ye&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ye&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),_=y.envMap,x=y.envMapRotation;_&&(m.envMap.value=_,si.copy(x),si.x*=-1,si.y*=-1,si.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),m.envMapRotation.value.setFromMatrix4(ug.makeRotationFromEuler(si)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ye&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function fg(s,t,e,n){let i={},o={},r=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){const x=_.program;n.uniformBlockBinding(y,x)}function c(y,_){let x=i[y.id];x===void 0&&(g(y),x=d(y),i[y.id]=x,y.addEventListener("dispose",m));const E=_.program;n.updateUBOMapping(y,E);const w=t.render.frame;o[y.id]!==w&&(u(y),o[y.id]=w)}function d(y){const _=h();y.__bindingPointIndex=_;const x=s.createBuffer(),E=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,E,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,x),x}function h(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const _=i[y.id],x=y.uniforms,E=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let w=0,A=x.length;w<A;w++){const C=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,M=C.length;S<M;S++){const T=C[S];if(f(T,w,S,E)===!0){const U=T.__offset,F=Array.isArray(T.value)?T.value:[T.value];let I=0;for(let D=0;D<F.length;D++){const O=F[D],H=v(O);typeof O=="number"||typeof O=="boolean"?(T.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,U+I,T.__data)):O.isMatrix3?(T.__data[0]=O.elements[0],T.__data[1]=O.elements[1],T.__data[2]=O.elements[2],T.__data[3]=0,T.__data[4]=O.elements[3],T.__data[5]=O.elements[4],T.__data[6]=O.elements[5],T.__data[7]=0,T.__data[8]=O.elements[6],T.__data[9]=O.elements[7],T.__data[10]=O.elements[8],T.__data[11]=0):(O.toArray(T.__data,I),I+=H.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,T.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,_,x,E){const w=y.value,A=_+"_"+x;if(E[A]===void 0)return typeof w=="number"||typeof w=="boolean"?E[A]=w:E[A]=w.clone(),!0;{const C=E[A];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return E[A]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(y){const _=y.uniforms;let x=0;const E=16;for(let A=0,C=_.length;A<C;A++){const S=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,T=S.length;M<T;M++){const U=S[M],F=Array.isArray(U.value)?U.value:[U.value];for(let I=0,D=F.length;I<D;I++){const O=F[I],H=v(O),P=x%E,k=P%H.boundary,V=P+k;x+=k,V!==0&&E-V<H.storage&&(x+=E-V),U.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=H.storage}}}const w=x%E;return w>0&&(x+=E-w),y.__size=x,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){const _=y.target;_.removeEventListener("dispose",m);const x=r.indexOf(_.__bindingPointIndex);r.splice(x,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete o[_.id]}function p(){for(const y in i)s.deleteBuffer(i[y]);r=[],i={},o={}}return{bind:l,update:c,dispose:p}}class pg{constructor(t={}){const{canvas:e=ru(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let E=!1;this._outputColorSpace=Be;let w=0,A=0,C=null,S=-1,M=null;const T=new me,U=new me;let F=null;const I=new G(0);let D=0,O=e.width,H=e.height,P=1,k=null,V=null;const J=new me(0,0,O,H),et=new me(0,0,O,H);let xt=!1;const q=new Ra;let W=!1,dt=!1;const Q=new ne,ft=new ne,Gt=new N,Dt=new me,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ht=!1;function kt(){return C===null?P:1}let z=n;function le(R,$){return e.getContext(R,$)}try{const R={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xa}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),z===null){const $="webgl2";if(z=le($,R),z===null)throw le($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let at,mt,ut,Ct,lt,L,b,X,nt,rt,Y,Mt,ct,pt,Rt,it,ht,vt,yt,_t,It,wt,Ft,B;function st(){at=new bm(z),at.init(),wt=new rg(z,at),mt=new vm(z,at,t,wt),ut=new sg(z,at),mt.reverseDepthBuffer&&u&&ut.buffers.depth.setReversed(!0),Ct=new Am(z),lt=new X0,L=new og(z,at,ut,lt,mt,wt,Ct),b=new _m(x),X=new wm(x),nt=new Dd(z),Ft=new mm(z,nt),rt=new Em(z,nt,Ct,Ft),Y=new Rm(z,rt,nt,Ct),yt=new Cm(z,mt,L),it=new xm(lt),Mt=new W0(x,b,X,at,mt,Ft,it),ct=new dg(x,lt),pt=new Y0,Rt=new Q0(at),vt=new pm(x,b,X,ut,Y,f,l),ht=new ng(x,Y,mt),B=new fg(z,Ct,mt,ut),_t=new gm(z,at,Ct),It=new Tm(z,at,Ct),Ct.programs=Mt.programs,x.capabilities=mt,x.extensions=at,x.properties=lt,x.renderLists=pt,x.shadowMap=ht,x.state=ut,x.info=Ct}st();const K=new hg(x,z);this.xr=K,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const R=at.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=at.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(R){R!==void 0&&(P=R,this.setSize(O,H,!1))},this.getSize=function(R){return R.set(O,H)},this.setSize=function(R,$,j=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,H=$,e.width=Math.floor(R*P),e.height=Math.floor($*P),j===!0&&(e.style.width=R+"px",e.style.height=$+"px"),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(O*P,H*P).floor()},this.setDrawingBufferSize=function(R,$,j){O=R,H=$,P=j,e.width=Math.floor(R*j),e.height=Math.floor($*j),this.setViewport(0,0,R,$)},this.getCurrentViewport=function(R){return R.copy(T)},this.getViewport=function(R){return R.copy(J)},this.setViewport=function(R,$,j,tt){R.isVector4?J.set(R.x,R.y,R.z,R.w):J.set(R,$,j,tt),ut.viewport(T.copy(J).multiplyScalar(P).round())},this.getScissor=function(R){return R.copy(et)},this.setScissor=function(R,$,j,tt){R.isVector4?et.set(R.x,R.y,R.z,R.w):et.set(R,$,j,tt),ut.scissor(U.copy(et).multiplyScalar(P).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(R){ut.setScissorTest(xt=R)},this.setOpaqueSort=function(R){k=R},this.setTransparentSort=function(R){V=R},this.getClearColor=function(R){return R.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(R=!0,$=!0,j=!0){let tt=0;if(R){let Z=!1;if(C!==null){const Et=C.texture.format;Z=Et===Ea||Et===ba||Et===wa}if(Z){const Et=C.texture.type,Lt=Et===Bn||Et===fi||Et===Cs||Et===Rs||Et===Ma||Et===ya,Ut=vt.getClearColor(),Nt=vt.getClearAlpha(),Zt=Ut.r,$t=Ut.g,Xt=Ut.b;Lt?(g[0]=Zt,g[1]=$t,g[2]=Xt,g[3]=Nt,z.clearBufferuiv(z.COLOR,0,g)):(v[0]=Zt,v[1]=$t,v[2]=Xt,v[3]=Nt,z.clearBufferiv(z.COLOR,0,v))}else tt|=z.COLOR_BUFFER_BIT}$&&(tt|=z.DEPTH_BUFFER_BIT),j&&(tt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),vt.dispose(),pt.dispose(),Rt.dispose(),lt.dispose(),b.dispose(),X.dispose(),Y.dispose(),Ft.dispose(),B.dispose(),Mt.dispose(),K.dispose(),K.removeEventListener("sessionstart",Ue),K.removeEventListener("sessionend",vn),Ve.stop()};function ot(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const R=Ct.autoReset,$=ht.enabled,j=ht.autoUpdate,tt=ht.needsUpdate,Z=ht.type;st(),Ct.autoReset=R,ht.enabled=$,ht.autoUpdate=j,ht.needsUpdate=tt,ht.type=Z}function Tt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Bt(R){const $=R.target;$.removeEventListener("dispose",Bt),ie($)}function ie(R){ge(R),lt.remove(R)}function ge(R){const $=lt.get(R).programs;$!==void 0&&($.forEach(function(j){Mt.releaseProgram(j)}),R.isShaderMaterial&&Mt.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,j,tt,Z,Et){$===null&&($=Wt);const Lt=Z.isMesh&&Z.matrixWorld.determinant()<0,Ut=Kn(R,$,j,tt,Z);ut.setMaterial(tt,Lt);let Nt=j.index,Zt=1;if(tt.wireframe===!0){if(Nt=rt.getWireframeAttribute(j),Nt===void 0)return;Zt=2}const $t=j.drawRange,Xt=j.attributes.position;let oe=$t.start*Zt,ce=($t.start+$t.count)*Zt;Et!==null&&(oe=Math.max(oe,Et.start*Zt),ce=Math.min(ce,(Et.start+Et.count)*Zt)),Nt!==null?(oe=Math.max(oe,0),ce=Math.min(ce,Nt.count)):Xt!=null&&(oe=Math.max(oe,0),ce=Math.min(ce,Xt.count));const be=ce-oe;if(be<0||be===1/0)return;Ft.setup(Z,tt,Ut,j,Nt);let Se,ae=_t;if(Nt!==null&&(Se=nt.get(Nt),ae=It,ae.setIndex(Se)),Z.isMesh)tt.wireframe===!0?(ut.setLineWidth(tt.wireframeLinewidth*kt()),ae.setMode(z.LINES)):ae.setMode(z.TRIANGLES);else if(Z.isLine){let qt=tt.linewidth;qt===void 0&&(qt=1),ut.setLineWidth(qt*kt()),Z.isLineSegments?ae.setMode(z.LINES):Z.isLineLoop?ae.setMode(z.LINE_LOOP):ae.setMode(z.LINE_STRIP)}else Z.isPoints?ae.setMode(z.POINTS):Z.isSprite&&ae.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)wo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ae.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))ae.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const qt=Z._multiDrawStarts,Ne=Z._multiDrawCounts,he=Z._multiDrawCount,cn=Nt?nt.get(Nt).bytesPerElement:1,Mi=lt.get(tt).currentProgram.getUniforms();for(let Je=0;Je<he;Je++)Mi.setValue(z,"_gl_DrawID",Je),ae.render(qt[Je]/cn,Ne[Je])}else if(Z.isInstancedMesh)ae.renderInstances(oe,be,Z.count);else if(j.isInstancedBufferGeometry){const qt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ne=Math.min(j.instanceCount,qt);ae.renderInstances(oe,be,Ne)}else ae.render(oe,be)};function Jt(R,$,j){R.transparent===!0&&R.side===Oe&&R.forceSinglePass===!1?(R.side=Ye,R.needsUpdate=!0,tn(R,$,j),R.side=Jn,R.needsUpdate=!0,tn(R,$,j),R.side=Oe):tn(R,$,j)}this.compile=function(R,$,j=null){j===null&&(j=R),p=Rt.get(j),p.init($),_.push(p),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),R!==j&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();const tt=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Et=Z.material;if(Et)if(Array.isArray(Et))for(let Lt=0;Lt<Et.length;Lt++){const Ut=Et[Lt];Jt(Ut,j,Z),tt.add(Ut)}else Jt(Et,j,Z),tt.add(Et)}),p=_.pop(),tt},this.compileAsync=function(R,$,j=null){const tt=this.compile(R,$,j);return new Promise(Z=>{function Et(){if(tt.forEach(function(Lt){lt.get(Lt).currentProgram.isReady()&&tt.delete(Lt)}),tt.size===0){Z(R);return}setTimeout(Et,10)}at.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let ve=null;function ye(R){ve&&ve(R)}function Ue(){Ve.stop()}function vn(){Ve.start()}const Ve=new Yc;Ve.setAnimationLoop(ye),typeof self<"u"&&Ve.setContext(self),this.setAnimationLoop=function(R){ve=R,K.setAnimationLoop(R),R===null?Ve.stop():Ve.start()},K.addEventListener("sessionstart",Ue),K.addEventListener("sessionend",vn),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera($),$=K.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,$,C),p=Rt.get(R,_.length),p.init($),_.push(p),ft.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),q.setFromProjectionMatrix(ft),dt=this.localClippingEnabled,W=it.init(this.clippingPlanes,dt),m=pt.get(R,y.length),m.init(),y.push(m),K.enabled===!0&&K.isPresenting===!0){const Et=x.xr.getDepthSensingMesh();Et!==null&&an(Et,$,-1/0,x.sortObjects)}an(R,$,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(k,V),Ht=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Ht&&vt.addToRenderList(m,R),this.info.render.frame++,W===!0&&it.beginShadows();const j=p.state.shadowsArray;ht.render(j,R,$),W===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=m.opaque,Z=m.transmissive;if(p.setupLights(),$.isArrayCamera){const Et=$.cameras;if(Z.length>0)for(let Lt=0,Ut=Et.length;Lt<Ut;Lt++){const Nt=Et[Lt];ln(tt,Z,R,Nt)}Ht&&vt.render(R);for(let Lt=0,Ut=Et.length;Lt<Ut;Lt++){const Nt=Et[Lt];ss(m,R,Nt,Nt.viewport)}}else Z.length>0&&ln(tt,Z,R,$),Ht&&vt.render(R),ss(m,R,$);C!==null&&A===0&&(L.updateMultisampleRenderTarget(C),L.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(x,R,$),Ft.resetDefaultState(),S=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],W===!0&&it.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function an(R,$,j,tt){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||q.intersectsSprite(R)){tt&&Dt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ft);const Lt=Y.update(R),Ut=R.material;Ut.visible&&m.push(R,Lt,Ut,j,Dt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||q.intersectsObject(R))){const Lt=Y.update(R),Ut=R.material;if(tt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Dt.copy(R.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Dt.copy(Lt.boundingSphere.center)),Dt.applyMatrix4(R.matrixWorld).applyMatrix4(ft)),Array.isArray(Ut)){const Nt=Lt.groups;for(let Zt=0,$t=Nt.length;Zt<$t;Zt++){const Xt=Nt[Zt],oe=Ut[Xt.materialIndex];oe&&oe.visible&&m.push(R,Lt,oe,j,Dt.z,Xt)}}else Ut.visible&&m.push(R,Lt,Ut,j,Dt.z,null)}}const Et=R.children;for(let Lt=0,Ut=Et.length;Lt<Ut;Lt++)an(Et[Lt],$,j,tt)}function ss(R,$,j,tt){const Z=R.opaque,Et=R.transmissive,Lt=R.transparent;p.setupLightsView(j),W===!0&&it.setGlobalState(x.clippingPlanes,j),tt&&ut.viewport(T.copy(tt)),Z.length>0&&xn(Z,$,j),Et.length>0&&xn(Et,$,j),Lt.length>0&&xn(Lt,$,j),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function ln(R,$,j,tt){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[tt.id]===void 0&&(p.state.transmissionRenderTarget[tt.id]=new pi(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Ns:Bn,minFilter:di,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));const Et=p.state.transmissionRenderTarget[tt.id],Lt=tt.viewport||T;Et.setSize(Lt.z*x.transmissionResolutionScale,Lt.w*x.transmissionResolutionScale);const Ut=x.getRenderTarget();x.setRenderTarget(Et),x.getClearColor(I),D=x.getClearAlpha(),D<1&&x.setClearColor(16777215,.5),x.clear(),Ht&&vt.render(j);const Nt=x.toneMapping;x.toneMapping=$n;const Zt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),p.setupLightsView(tt),W===!0&&it.setGlobalState(x.clippingPlanes,tt),xn(R,j,tt),L.updateMultisampleRenderTarget(Et),L.updateRenderTargetMipmap(Et),at.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Xt=0,oe=$.length;Xt<oe;Xt++){const ce=$[Xt],be=ce.object,Se=ce.geometry,ae=ce.material,qt=ce.group;if(ae.side===Oe&&be.layers.test(tt.layers)){const Ne=ae.side;ae.side=Ye,ae.needsUpdate=!0,Ce(be,j,tt,Se,ae,qt),ae.side=Ne,ae.needsUpdate=!0,$t=!0}}$t===!0&&(L.updateMultisampleRenderTarget(Et),L.updateRenderTargetMipmap(Et))}x.setRenderTarget(Ut),x.setClearColor(I,D),Zt!==void 0&&(tt.viewport=Zt),x.toneMapping=Nt}function xn(R,$,j){const tt=$.isScene===!0?$.overrideMaterial:null;for(let Z=0,Et=R.length;Z<Et;Z++){const Lt=R[Z],Ut=Lt.object,Nt=Lt.geometry,Zt=Lt.group;let $t=Lt.material;$t.allowOverride===!0&&tt!==null&&($t=tt),Ut.layers.test(j.layers)&&Ce(Ut,$,j,Nt,$t,Zt)}}function Ce(R,$,j,tt,Z,Et){R.onBeforeRender(x,$,j,tt,Z,Et),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(x,$,j,tt,R,Et),Z.transparent===!0&&Z.side===Oe&&Z.forceSinglePass===!1?(Z.side=Ye,Z.needsUpdate=!0,x.renderBufferDirect(j,$,tt,Z,R,Et),Z.side=Jn,Z.needsUpdate=!0,x.renderBufferDirect(j,$,tt,Z,R,Et),Z.side=Oe):x.renderBufferDirect(j,$,tt,Z,R,Et),R.onAfterRender(x,$,j,tt,Z,Et)}function tn(R,$,j){$.isScene!==!0&&($=Wt);const tt=lt.get(R),Z=p.state.lights,Et=p.state.shadowsArray,Lt=Z.state.version,Ut=Mt.getParameters(R,Z.state,Et,$,j),Nt=Mt.getProgramCacheKey(Ut);let Zt=tt.programs;tt.environment=R.isMeshStandardMaterial?$.environment:null,tt.fog=$.fog,tt.envMap=(R.isMeshStandardMaterial?X:b).get(R.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&R.envMap===null?$.environmentRotation:R.envMapRotation,Zt===void 0&&(R.addEventListener("dispose",Bt),Zt=new Map,tt.programs=Zt);let $t=Zt.get(Nt);if($t!==void 0){if(tt.currentProgram===$t&&tt.lightsStateVersion===Lt)return Tn(R,Ut),$t}else Ut.uniforms=Mt.getUniforms(R),R.onBeforeCompile(Ut,x),$t=Mt.acquireProgram(Ut,Nt),Zt.set(Nt,$t),tt.uniforms=Ut.uniforms;const Xt=tt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xt.clippingPlanes=it.uniform),Tn(R,Ut),tt.needsLights=eh(R),tt.lightsStateVersion=Lt,tt.needsLights&&(Xt.ambientLightColor.value=Z.state.ambient,Xt.lightProbe.value=Z.state.probe,Xt.directionalLights.value=Z.state.directional,Xt.directionalLightShadows.value=Z.state.directionalShadow,Xt.spotLights.value=Z.state.spot,Xt.spotLightShadows.value=Z.state.spotShadow,Xt.rectAreaLights.value=Z.state.rectArea,Xt.ltc_1.value=Z.state.rectAreaLTC1,Xt.ltc_2.value=Z.state.rectAreaLTC2,Xt.pointLights.value=Z.state.point,Xt.pointLightShadows.value=Z.state.pointShadow,Xt.hemisphereLights.value=Z.state.hemi,Xt.directionalShadowMap.value=Z.state.directionalShadowMap,Xt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Xt.spotShadowMap.value=Z.state.spotShadowMap,Xt.spotLightMatrix.value=Z.state.spotLightMatrix,Xt.spotLightMap.value=Z.state.spotLightMap,Xt.pointShadowMap.value=Z.state.pointShadowMap,Xt.pointShadowMatrix.value=Z.state.pointShadowMatrix),tt.currentProgram=$t,tt.uniformsList=null,$t}function en(R){if(R.uniformsList===null){const $=R.currentProgram.getUniforms();R.uniformsList=bo.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function Tn(R,$){const j=lt.get(R);j.outputColorSpace=$.outputColorSpace,j.batching=$.batching,j.batchingColor=$.batchingColor,j.instancing=$.instancing,j.instancingColor=$.instancingColor,j.instancingMorph=$.instancingMorph,j.skinning=$.skinning,j.morphTargets=$.morphTargets,j.morphNormals=$.morphNormals,j.morphColors=$.morphColors,j.morphTargetsCount=$.morphTargetsCount,j.numClippingPlanes=$.numClippingPlanes,j.numIntersection=$.numClipIntersection,j.vertexAlphas=$.vertexAlphas,j.vertexTangents=$.vertexTangents,j.toneMapping=$.toneMapping}function Kn(R,$,j,tt,Z){$.isScene!==!0&&($=Wt),L.resetTextureUnits();const Et=$.fog,Lt=tt.isMeshStandardMaterial?$.environment:null,Ut=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:$i,Nt=(tt.isMeshStandardMaterial?X:b).get(tt.envMap||Lt),Zt=tt.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,$t=!!j.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Xt=!!j.morphAttributes.position,oe=!!j.morphAttributes.normal,ce=!!j.morphAttributes.color;let be=$n;tt.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(be=x.toneMapping);const Se=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ae=Se!==void 0?Se.length:0,qt=lt.get(tt),Ne=p.state.lights;if(W===!0&&(dt===!0||R!==M)){const We=R===M&&tt.id===S;it.setState(tt,R,We)}let he=!1;tt.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Ne.state.version||qt.outputColorSpace!==Ut||Z.isBatchedMesh&&qt.batching===!1||!Z.isBatchedMesh&&qt.batching===!0||Z.isBatchedMesh&&qt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&qt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&qt.instancing===!1||!Z.isInstancedMesh&&qt.instancing===!0||Z.isSkinnedMesh&&qt.skinning===!1||!Z.isSkinnedMesh&&qt.skinning===!0||Z.isInstancedMesh&&qt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&qt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&qt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&qt.instancingMorph===!1&&Z.morphTexture!==null||qt.envMap!==Nt||tt.fog===!0&&qt.fog!==Et||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==it.numPlanes||qt.numIntersection!==it.numIntersection)||qt.vertexAlphas!==Zt||qt.vertexTangents!==$t||qt.morphTargets!==Xt||qt.morphNormals!==oe||qt.morphColors!==ce||qt.toneMapping!==be||qt.morphTargetsCount!==ae)&&(he=!0):(he=!0,qt.__version=tt.version);let cn=qt.currentProgram;he===!0&&(cn=tn(tt,$,Z));let Mi=!1,Je=!1,os=!1;const xe=cn.getUniforms(),nn=qt.uniforms;if(ut.useProgram(cn.program)&&(Mi=!0,Je=!0,os=!0),tt.id!==S&&(S=tt.id,Je=!0),Mi||M!==R){ut.buffers.depth.getReversed()?(Q.copy(R.projectionMatrix),lu(Q),cu(Q),xe.setValue(z,"projectionMatrix",Q)):xe.setValue(z,"projectionMatrix",R.projectionMatrix),xe.setValue(z,"viewMatrix",R.matrixWorldInverse);const $e=xe.map.cameraPosition;$e!==void 0&&$e.setValue(z,Gt.setFromMatrixPosition(R.matrixWorld)),mt.logarithmicDepthBuffer&&xe.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&xe.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,Je=!0,os=!0)}if(Z.isSkinnedMesh){xe.setOptional(z,Z,"bindMatrix"),xe.setOptional(z,Z,"bindMatrixInverse");const We=Z.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),xe.setValue(z,"boneTexture",We.boneTexture,L))}Z.isBatchedMesh&&(xe.setOptional(z,Z,"batchingTexture"),xe.setValue(z,"batchingTexture",Z._matricesTexture,L),xe.setOptional(z,Z,"batchingIdTexture"),xe.setValue(z,"batchingIdTexture",Z._indirectTexture,L),xe.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&xe.setValue(z,"batchingColorTexture",Z._colorsTexture,L));const sn=j.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&yt.update(Z,j,cn),(Je||qt.receiveShadow!==Z.receiveShadow)&&(qt.receiveShadow=Z.receiveShadow,xe.setValue(z,"receiveShadow",Z.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(nn.envMap.value=Nt,nn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&$.environment!==null&&(nn.envMapIntensity.value=$.environmentIntensity),Je&&(xe.setValue(z,"toneMappingExposure",x.toneMappingExposure),qt.needsLights&&Os(nn,os),Et&&tt.fog===!0&&ct.refreshFogUniforms(nn,Et),ct.refreshMaterialUniforms(nn,tt,P,H,p.state.transmissionRenderTarget[R.id]),bo.upload(z,en(qt),nn,L)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(bo.upload(z,en(qt),nn,L),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&xe.setValue(z,"center",Z.center),xe.setValue(z,"modelViewMatrix",Z.modelViewMatrix),xe.setValue(z,"normalMatrix",Z.normalMatrix),xe.setValue(z,"modelMatrix",Z.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const We=tt.uniformsGroups;for(let $e=0,Go=We.length;$e<Go;$e++){const jn=We[$e];B.update(jn,cn),B.bind(jn,cn)}}return cn}function Os(R,$){R.ambientLightColor.needsUpdate=$,R.lightProbe.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function eh(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,$,j){const tt=lt.get(R);tt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),lt.get(R.texture).__webglTexture=$,lt.get(R.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:j,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,$){const j=lt.get(R);j.__webglFramebuffer=$,j.__useDefaultFramebuffer=$===void 0};const nh=z.createFramebuffer();this.setRenderTarget=function(R,$=0,j=0){C=R,w=$,A=j;let tt=!0,Z=null,Et=!1,Lt=!1;if(R){const Nt=lt.get(R);if(Nt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(z.FRAMEBUFFER,null),tt=!1;else if(Nt.__webglFramebuffer===void 0)L.setupRenderTarget(R);else if(Nt.__hasExternalTextures)L.rebindTextures(R,lt.get(R.texture).__webglTexture,lt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Xt=R.depthTexture;if(Nt.__boundDepthTexture!==Xt){if(Xt!==null&&lt.has(Xt)&&(R.width!==Xt.image.width||R.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(R)}}const Zt=R.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Lt=!0);const $t=lt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray($t[$])?Z=$t[$][j]:Z=$t[$],Et=!0):R.samples>0&&L.useMultisampledRTT(R)===!1?Z=lt.get(R).__webglMultisampledFramebuffer:Array.isArray($t)?Z=$t[j]:Z=$t,T.copy(R.viewport),U.copy(R.scissor),F=R.scissorTest}else T.copy(J).multiplyScalar(P).floor(),U.copy(et).multiplyScalar(P).floor(),F=xt;if(j!==0&&(Z=nh),ut.bindFramebuffer(z.FRAMEBUFFER,Z)&&tt&&ut.drawBuffers(R,Z),ut.viewport(T),ut.scissor(U),ut.setScissorTest(F),Et){const Nt=lt.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+$,Nt.__webglTexture,j)}else if(Lt){const Nt=lt.get(R.texture),Zt=$;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Nt.__webglTexture,j,Zt)}else if(R!==null&&j!==0){const Nt=lt.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Nt.__webglTexture,j)}S=-1},this.readRenderTargetPixels=function(R,$,j,tt,Z,Et,Lt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ut=Ut[Lt]),Ut){ut.bindFramebuffer(z.FRAMEBUFFER,Ut);try{const Nt=R.texture,Zt=Nt.format,$t=Nt.type;if(!mt.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!mt.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-tt&&j>=0&&j<=R.height-Z&&z.readPixels($,j,tt,Z,wt.convert(Zt),wt.convert($t),Et)}finally{const Nt=C!==null?lt.get(C).__webglFramebuffer:null;ut.bindFramebuffer(z.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(R,$,j,tt,Z,Et,Lt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ut=Ut[Lt]),Ut)if($>=0&&$<=R.width-tt&&j>=0&&j<=R.height-Z){ut.bindFramebuffer(z.FRAMEBUFFER,Ut);const Nt=R.texture,Zt=Nt.format,$t=Nt.type;if(!mt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!mt.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Xt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Xt),z.bufferData(z.PIXEL_PACK_BUFFER,Et.byteLength,z.STREAM_READ),z.readPixels($,j,tt,Z,wt.convert(Zt),wt.convert($t),0);const oe=C!==null?lt.get(C).__webglFramebuffer:null;ut.bindFramebuffer(z.FRAMEBUFFER,oe);const ce=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await au(z,ce,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Xt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Et),z.deleteBuffer(Xt),z.deleteSync(ce),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,$=null,j=0){const tt=Math.pow(2,-j),Z=Math.floor(R.image.width*tt),Et=Math.floor(R.image.height*tt),Lt=$!==null?$.x:0,Ut=$!==null?$.y:0;L.setTexture2D(R,0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,Lt,Ut,Z,Et),ut.unbindTexture()};const ih=z.createFramebuffer(),sh=z.createFramebuffer();this.copyTextureToTexture=function(R,$,j=null,tt=null,Z=0,Et=null){Et===null&&(Z!==0?(wo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=Z,Z=0):Et=0);let Lt,Ut,Nt,Zt,$t,Xt,oe,ce,be;const Se=R.isCompressedTexture?R.mipmaps[Et]:R.image;if(j!==null)Lt=j.max.x-j.min.x,Ut=j.max.y-j.min.y,Nt=j.isBox3?j.max.z-j.min.z:1,Zt=j.min.x,$t=j.min.y,Xt=j.isBox3?j.min.z:0;else{const sn=Math.pow(2,-Z);Lt=Math.floor(Se.width*sn),Ut=Math.floor(Se.height*sn),R.isDataArrayTexture?Nt=Se.depth:R.isData3DTexture?Nt=Math.floor(Se.depth*sn):Nt=1,Zt=0,$t=0,Xt=0}tt!==null?(oe=tt.x,ce=tt.y,be=tt.z):(oe=0,ce=0,be=0);const ae=wt.convert($.format),qt=wt.convert($.type);let Ne;$.isData3DTexture?(L.setTexture3D($,0),Ne=z.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(L.setTexture2DArray($,0),Ne=z.TEXTURE_2D_ARRAY):(L.setTexture2D($,0),Ne=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,$.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,$.unpackAlignment);const he=z.getParameter(z.UNPACK_ROW_LENGTH),cn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Mi=z.getParameter(z.UNPACK_SKIP_PIXELS),Je=z.getParameter(z.UNPACK_SKIP_ROWS),os=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Se.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Se.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Zt),z.pixelStorei(z.UNPACK_SKIP_ROWS,$t),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Xt);const xe=R.isDataArrayTexture||R.isData3DTexture,nn=$.isDataArrayTexture||$.isData3DTexture;if(R.isDepthTexture){const sn=lt.get(R),We=lt.get($),$e=lt.get(sn.__renderTarget),Go=lt.get(We.__renderTarget);ut.bindFramebuffer(z.READ_FRAMEBUFFER,$e.__webglFramebuffer),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,Go.__webglFramebuffer);for(let jn=0;jn<Nt;jn++)xe&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,lt.get(R).__webglTexture,Z,Xt+jn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,lt.get($).__webglTexture,Et,be+jn)),z.blitFramebuffer(Zt,$t,Lt,Ut,oe,ce,Lt,Ut,z.DEPTH_BUFFER_BIT,z.NEAREST);ut.bindFramebuffer(z.READ_FRAMEBUFFER,null),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||lt.has(R)){const sn=lt.get(R),We=lt.get($);ut.bindFramebuffer(z.READ_FRAMEBUFFER,ih),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,sh);for(let $e=0;$e<Nt;$e++)xe?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,sn.__webglTexture,Z,Xt+$e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,sn.__webglTexture,Z),nn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,We.__webglTexture,Et,be+$e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,We.__webglTexture,Et),Z!==0?z.blitFramebuffer(Zt,$t,Lt,Ut,oe,ce,Lt,Ut,z.COLOR_BUFFER_BIT,z.NEAREST):nn?z.copyTexSubImage3D(Ne,Et,oe,ce,be+$e,Zt,$t,Lt,Ut):z.copyTexSubImage2D(Ne,Et,oe,ce,Zt,$t,Lt,Ut);ut.bindFramebuffer(z.READ_FRAMEBUFFER,null),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else nn?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(Ne,Et,oe,ce,be,Lt,Ut,Nt,ae,qt,Se.data):$.isCompressedArrayTexture?z.compressedTexSubImage3D(Ne,Et,oe,ce,be,Lt,Ut,Nt,ae,Se.data):z.texSubImage3D(Ne,Et,oe,ce,be,Lt,Ut,Nt,ae,qt,Se):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Et,oe,ce,Lt,Ut,ae,qt,Se.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Et,oe,ce,Se.width,Se.height,ae,Se.data):z.texSubImage2D(z.TEXTURE_2D,Et,oe,ce,Lt,Ut,ae,qt,Se);z.pixelStorei(z.UNPACK_ROW_LENGTH,he),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,cn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Mi),z.pixelStorei(z.UNPACK_SKIP_ROWS,Je),z.pixelStorei(z.UNPACK_SKIP_IMAGES,os),Et===0&&$.generateMipmaps&&z.generateMipmap(Ne),ut.unbindTexture()},this.copyTextureToTexture3D=function(R,$,j=null,tt=null,Z=0){return wo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,$,j,tt,Z)},this.initRenderTarget=function(R){lt.get(R).__webglFramebuffer===void 0&&L.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),ut.unbindTexture()},this.resetState=function(){w=0,A=0,C=null,ut.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}function ts(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function Bo(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function mg(){const s=["WULING","HEHUAN","KUNYANG","YUANFENG","TATAKA","YUSHAN","TAROKO","CHILAI"],t=s[Math.floor(Math.random()*s.length)],e=2600+Math.floor(Math.random()*680);return`${t}-${e}`}class ga{perm=new Uint8Array(512);constructor(t){const e=Bo(t),n=new Uint8Array(256);for(let i=0;i<256;i++)n[i]=i;for(let i=255;i>0;i--){const o=Math.floor(e()*(i+1)),r=n[i];n[i]=n[o],n[o]=r}for(let i=0;i<512;i++)this.perm[i]=n[i&255]}fade(t){return t*t*t*(t*(t*6-15)+10)}lerp(t,e,n){return t+n*(e-t)}grad(t,e,n){const i=t&7,o=i<4?e:n,r=i<4?n:e;return((i&1)!==0?-o:o)+((i&2)!==0?-2*r:2*r)}sample(t,e){const n=Math.floor(t),i=Math.floor(e),o=t-n,r=e-i,a=n&255,l=i&255,c=this.fade(o),d=this.fade(r),h=this.perm,u=h[h[a]+l],f=h[h[a]+l+1],g=h[h[a+1]+l],v=h[h[a+1]+l+1],m=this.lerp(this.grad(u,o,r),this.grad(g,o-1,r),c),p=this.lerp(this.grad(f,o,r-1),this.grad(v,o-1,r-1),c);return this.lerp(m,p,d)*.48}fbm(t,e,n=4,i=2.03,o=.5){let r=0,a=.5,l=1,c=0;for(let d=0;d<n;d++)r+=a*this.sample(t*l,e*l),c+=a,l*=i,a*=o;return r/c}ridged(t,e,n=4){let i=0,o=.5,r=1,a=1,l=0;for(let c=0;c<n;c++){let d=1-Math.abs(this.sample(t*r,e*r));d=d*d*a,a=Math.min(1,Math.max(0,d*1.85)),i+=d*o,l+=o,r*=2.06,o*=.48}return i/l}erodedMountain(t,e){const n=this.fbm(t*.0021+11.4,e*.0021-7.8,3)*115,i=this.fbm(t*.0021-19.2,e*.0021+23.1,3)*115,o=t+n,r=e+i,a=this.ridged(o*.0024,r*.0024,4),l=this.ridged(o*.0068+4.3,r*.0068-2.9,3),c=Math.abs(this.sample(o*.0135+1.7,r*.0135-3.4)),d=Math.abs(this.sample(o*.027-6.1,r*.027+8.2)),h=Yt(.28,0,c)*.72+Yt(.22,0,d)*.28,u=this.fbm(o*.032,r*.032,3),f=this.fbm(t*.0095-31.2,e*.0095+14.6,3),g=Yt(.36,.62,f);return{height:a*.68+l*.36-h*.24+u*.08,gully:h,screeScar:g,strata:u}}}function gt(s,t,e){return s<t?t:s>e?e:s}function Yt(s,t,e){const n=gt((e-s)/(t-s),0,1);return n*n*(3-2*n)}function zt(s,t,e){return s+(t-s)*e}class gg{ctx=null;isStarted=!1;masterGain=null;ambientGain=null;musicGain=null;engOscA=null;engOscB=null;engFilter=null;engGain=null;tireFilter=null;tireGain=null;windFilter=null;windGain=null;rainFilter=null;rainGain=null;creekFilter=null;creekGain=null;padOscs=[];padFilter=null;padGain=null;delayNode=null;chordTimer=0;chordIndex=0;noteTimer=2.4;muted=!1;musicEnabled=!0;masterVol=.72;ambientVol=.75;musicVol=.48;vehicleType="coupe";chords=[[146.83,220,277.18,369.99],[123.47,185,277.18,329.63],[98,196,246.94,369.99],[110,164.81,246.94,329.63]];bellScale=[587.33,659.25,739.99,880,987.77,1108.73];unlock(){if(this.isStarted){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,this.isStarted=!0;const n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=3,n.connect(e.destination),this.masterGain=e.createGain(),this.masterGain.gain.value=1e-4,this.masterGain.connect(n),this.ambientGain=e.createGain(),this.ambientGain.gain.value=this.ambientVol,this.ambientGain.connect(this.masterGain),this.musicGain=e.createGain(),this.musicGain.gain.value=this.musicEnabled?this.musicVol:0,this.musicGain.connect(this.masterGain),this.engOscA=e.createOscillator(),this.engOscB=e.createOscillator(),this.engFilter=e.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.frequency.value=240,this.engFilter.Q.value=1.6,this.engGain=e.createGain(),this.engGain.gain.value=.08,this.engOscA.connect(this.engFilter),this.engOscB.connect(this.engFilter),this.engFilter.connect(this.engGain),this.engGain.connect(this.ambientGain),this.engOscA.start(),this.engOscB.start(),this.applyVehicleVoice(this.vehicleType);const i=e.sampleRate*4,o=e.createBuffer(1,i,e.sampleRate),r=o.getChannelData(0);let a=0,l=0,c=0,d=0,h=0,u=0,f=0;for(let C=0;C<i;C++){const S=Math.random()*2-1;a=.99886*a+S*.0555179,l=.99332*l+S*.0750759,c=.969*c+S*.153852,d=.8665*d+S*.3104856,h=.55*h+S*.5329522,u=-.7616*u-S*.016898,r[C]=(a+l+c+d+h+u+f+S*.5362)*.045,f=S*.115926}const g=()=>{const C=e.createBufferSource();return C.buffer=o,C.loop=!0,C.start(),C},v=g();this.tireFilter=e.createBiquadFilter(),this.tireFilter.type="bandpass",this.tireFilter.frequency.value=180,this.tireFilter.Q.value=.85,this.tireGain=e.createGain(),this.tireGain.gain.value=.02,v.connect(this.tireFilter),this.tireFilter.connect(this.tireGain),this.tireGain.connect(this.ambientGain);const m=g();this.windFilter=e.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=520,this.windFilter.Q.value=1.8,this.windGain=e.createGain(),this.windGain.gain.value=.03,m.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.ambientGain);const p=g();this.rainFilter=e.createBiquadFilter(),this.rainFilter.type="highpass",this.rainFilter.frequency.value=1850,this.rainGain=e.createGain(),this.rainGain.gain.value=0,p.connect(this.rainFilter),this.rainFilter.connect(this.rainGain),this.rainGain.connect(this.ambientGain);const y=g();this.creekFilter=e.createBiquadFilter(),this.creekFilter.type="bandpass",this.creekFilter.frequency.value=920,this.creekFilter.Q.value=.75,this.creekGain=e.createGain(),this.creekGain.gain.value=.05,y.connect(this.creekFilter),this.creekFilter.connect(this.creekGain),this.creekGain.connect(this.ambientGain),this.padFilter=e.createBiquadFilter(),this.padFilter.type="lowpass",this.padFilter.frequency.value=620,this.padFilter.Q.value=.7,this.padGain=e.createGain(),this.padGain.gain.value=.095,this.delayNode=e.createDelay(1.2),this.delayNode.delayTime.value=.54;const _=e.createGain();_.gain.value=.36;const x=e.createBiquadFilter();x.type="lowpass",x.frequency.value=1400,this.padFilter.connect(this.padGain),this.padGain.connect(this.musicGain),this.padGain.connect(this.delayNode),this.delayNode.connect(x),x.connect(_),_.connect(this.delayNode),x.connect(this.musicGain);const E=this.chords[0];this.padOscs=E.map((C,S)=>{const M=e.createOscillator();M.type=S%2===0?"sine":"triangle",M.frequency.value=C,M.detune.value=(S-1.5)*4.5;const T=e.createGain();return T.gain.value=S===0?.35:.22,M.connect(T),T.connect(this.padFilter),M.start(),M});const w=e.currentTime,A=this.muted?1e-4:this.masterVol;this.masterGain.gain.exponentialRampToValueAtTime(Math.max(1e-4,A),w+1.4)}isActive(){return this.isStarted&&this.ctx!==null&&this.ctx.state==="running"}setVehicleType(t){this.vehicleType=t,this.isStarted&&this.applyVehicleVoice(t)}applyVehicleVoice(t){!this.engOscA||!this.engOscB||(t==="moto"?(this.engOscA.type="sine",this.engOscB.type="triangle"):t==="coach"?(this.engOscA.type="sawtooth",this.engOscB.type="sine"):(this.engOscA.type="triangle",this.engOscB.type="sawtooth"))}setVolumes(t,e,n,i,o){if(this.muted=t,this.musicEnabled=e,this.masterVol=gt(n,0,1),this.ambientVol=gt(i,0,1),this.musicVol=gt(o,0,1),!this.ctx||!this.masterGain||!this.ambientGain||!this.musicGain)return;const r=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:this.masterVol,r,.08),this.ambientGain.gain.setTargetAtTime(this.ambientVol,r,.08),this.musicGain.gain.setTargetAtTime(this.musicEnabled?this.musicVol:0,r,.25)}update(t,e,n,i,o,r=0,a=0){if(!this.ctx||!this.isStarted||this.ctx.state!=="running")return;const l=this.ctx.currentTime,c=gt(e/120,0,1.2),d=gt((i-2550)/700,0,1),h=1-gt(a,0,1)*.88;if(this.engOscA&&this.engOscB&&this.engFilter&&this.engGain){let u=62+c*92+n*16,f=1.5,g=180+c*420+n*180,v=.065+c*.055+n*.04;this.vehicleType==="moto"?(u=115+c*195+n*24,f=1.498,g=340+c*680,v=.055+c*.05+n*.03):this.vehicleType==="coach"&&(u=44+c*58+n*12,f=2,g=135+c*220+n*95,v=.075+c*.05+n*.035),this.engOscA.frequency.setTargetAtTime(u,l,.08),this.engOscB.frequency.setTargetAtTime(u*f,l,.08),this.engFilter.frequency.setTargetAtTime(g*(1+a*.35),l,.1),this.engFilter.Q.setTargetAtTime(1.6+a*2.4,l,.14),this.engGain.gain.setTargetAtTime(v*(1+a*.32),l,.1)}if(this.tireFilter&&this.tireGain&&(this.tireFilter.frequency.setTargetAtTime(140+c*320+a*160,l,.12),this.tireFilter.Q.setTargetAtTime(.85+a*1.4,l,.14),this.tireGain.gain.setTargetAtTime(gt(c*(.34+a*.2),0,.52),l,.12)),this.windFilter&&this.windGain){const u=340+c*520+d*260,f=(.04+d*.085+c*c*.2)*h;this.windFilter.frequency.setTargetAtTime(u,l,.2),this.windGain.gain.setTargetAtTime(f,l,.2)}if(this.rainGain&&this.rainGain.gain.setTargetAtTime(o*.38*h,l,.24),this.creekFilter&&this.creekGain){const u=780+r*640+Math.sin(l*1.4)*65,f=(.065+r*.28)*h;this.creekFilter.frequency.setTargetAtTime(u,l,.16),this.creekGain.gain.setTargetAtTime(f,l,.18)}if(this.musicEnabled&&!this.muted&&this.padOscs.length>0&&this.padFilter){if(this.chordTimer+=t,this.chordTimer>9.5){this.chordTimer=0,this.chordIndex=(this.chordIndex+1)%this.chords.length;const f=this.chords[this.chordIndex];for(let g=0;g<this.padOscs.length;g++)this.padOscs[g].frequency.setTargetAtTime(f[g],l,1.6)}const u=480+Math.sin(l*.22)*180+d*220;this.padFilter.frequency.setTargetAtTime(u,l,.4),this.noteTimer-=t,this.noteTimer<=0&&(this.noteTimer=3.2+Math.random()*4.5,this.triggerAlpineNote())}}triggerAlpineNote(){if(!this.ctx||!this.delayNode||!this.musicGain)return;const t=this.ctx.currentTime,e=this.bellScale[Math.floor(Math.random()*this.bellScale.length)],n=this.ctx.createOscillator();n.type="sine",n.frequency.value=e;const i=this.ctx.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.065,t+.04),i.gain.exponentialRampToValueAtTime(1e-4,t+3.4),n.connect(i),i.connect(this.delayNode),i.connect(this.musicGain),n.start(t),n.stop(t+3.6)}dispose(){this.ctx&&(this.ctx.close(),this.ctx=null)}}class vg{keys=new Set;callbacks;canvas;isDragging=!1;lastPointerX=0;lastPointerY=0;prevGamepadButtons=[];touchSteer=0;touchThrottle=0;touchBrake=0;constructor(t,e){this.canvas=t,this.callbacks=e,this.bindEvents()}bindEvents(){window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("blur",this.handleBlur),this.canvas.addEventListener("pointerdown",this.handlePointerDown),window.addEventListener("pointermove",this.handlePointerMove),window.addEventListener("pointerup",this.handlePointerUp),this.canvas.addEventListener("wheel",this.handleWheel,{passive:!0})}isTypingInInput(t){if(!(t instanceof HTMLElement))return!1;const e=t.tagName;return e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||t.isContentEditable}handleKeyDown=t=>{if(this.isTypingInInput(t.target)){t.key==="Escape"&&(t.target.blur(),this.callbacks.onCloseDrawer());return}this.callbacks.onFirstInteraction();const e=t.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&t.preventDefault(),!t.repeat)switch(e){case"KeyE":this.callbacks.onToggleAutosteer();break;case"KeyC":this.callbacks.onCycleCamera();break;case"KeyL":this.callbacks.onCycleHeadlights();break;case"KeyH":this.callbacks.onToggleHud();break;case"KeyR":this.callbacks.onResetRoad();break;case"KeyM":this.callbacks.onToggleMap();break;case"KeyN":this.callbacks.onToggleMute();break;case"KeyA":case"ArrowLeft":this.callbacks.onQuickForkSelect("left");break;case"KeyD":case"ArrowRight":this.callbacks.onQuickForkSelect("right");break;case"KeyQ":case"Equal":this.callbacks.onAdjustCruise(5);break;case"KeyZ":case"Minus":this.callbacks.onAdjustCruise(-5);break;case"Slash":t.shiftKey&&this.callbacks.onToggleHelp();break;case"Escape":this.callbacks.onCloseDrawer();break;case"Digit1":case"Digit2":case"Digit3":case"Digit4":case"Digit5":this.callbacks.onQuickLightingPreset(Number(e.slice(5))-1);break}this.keys.add(e)};handleKeyUp=t=>{this.keys.delete(t.code)};handleBlur=()=>{this.keys.clear(),this.isDragging=!1,this.callbacks.onPointerUp()};handlePointerDown=t=>{this.callbacks.onFirstInteraction(),t.button===0&&(this.isDragging=!0,this.lastPointerX=t.clientX,this.lastPointerY=t.clientY)};handlePointerMove=t=>{if(!this.isDragging)return;const e=t.clientX-this.lastPointerX,n=t.clientY-this.lastPointerY;this.lastPointerX=t.clientX,this.lastPointerY=t.clientY,this.callbacks.onPointerDrag(e,n)};handlePointerUp=()=>{this.isDragging&&(this.isDragging=!1,this.callbacks.onPointerUp())};handleWheel=t=>{this.callbacks.onWheel(t.deltaY)};getDrivingInput(){let t=this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0,e=this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0,n=0;(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(n-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(n+=1);let i=this.keys.has("Space");Math.abs(this.touchSteer)>.01&&(n=this.touchSteer),this.touchThrottle>t&&(t=this.touchThrottle),this.touchBrake>e&&(e=this.touchBrake);const r=(navigator.getGamepads?navigator.getGamepads():[]).find(a=>a&&a.connected);if(r){const l=Math.abs(r.axes[0]??0)>.14?r.axes[0]:0;Math.abs(l)>Math.abs(n)&&(n=l);const c=r.buttons[7]?.value??0,d=r.buttons[6]?.value??0;c>t&&(t=c),d>e&&(e=d),r.buttons[0]?.pressed&&(i=!0);const h=(u,f)=>{const g=!!r.buttons[u]?.pressed;g&&!this.prevGamepadButtons[u]&&(this.callbacks.onFirstInteraction(),f()),this.prevGamepadButtons[u]=g};h(3,()=>this.callbacks.onCycleCamera()),h(2,()=>this.callbacks.onToggleAutosteer()),h(1,()=>this.callbacks.onCycleHeadlights())}return{throttle:t,brake:e,steer:n,handbrake:i}}dispose(){window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("blur",this.handleBlur),this.canvas.removeEventListener("pointerdown",this.handlePointerDown),window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerup",this.handlePointerUp),this.canvas.removeEventListener("wheel",this.handleWheel)}}const Us=[{id:"snow-pearl",name:"雪白珍珠",hex:"#EDEFF2",metalness:.25,roughness:.24},{id:"wuling-slate",name:"武嶺岩灰",hex:"#4B555E",metalness:.55,roughness:.28},{id:"fir-emerald",name:"冷杉墨綠",hex:"#234234",metalness:.45,roughness:.26},{id:"dawn-copper",name:"晨曦銅金",hex:"#B4693E",metalness:.58,roughness:.25},{id:"darksky-navy",name:"暗空深藍",hex:"#1F314D",metalness:.52,roughness:.25}],Bi={low:{id:"low",label:"流暢",maxDpr:1.25,shadowMapSize:1024,shadowsEnabled:!1,chunksAhead:9,chunksBehind:2,treeMultiplier:.55,grassMultiplier:.45,cloudPuffs:40,terrainCols:30,terrainRows:12},balanced:{id:"balanced",label:"平衡",maxDpr:1.75,shadowMapSize:2048,shadowsEnabled:!0,chunksAhead:12,chunksBehind:2,treeMultiplier:1,grassMultiplier:1,cloudPuffs:72,terrainCols:40,terrainRows:16},ultra:{id:"ultra",label:"極致",maxDpr:2,shadowMapSize:2048,shadowsEnabled:!0,chunksAhead:15,chunksBehind:3,treeMultiplier:1.35,grassMultiplier:1.5,cloudPuffs:108,terrainCols:48,terrainRows:20}};class xg{mode="chase";baseFov=62;currentPos=new N;currentLook=new N;initialized=!1;orbitYaw=.42;orbitPitch=.24;orbitDistance=7.4;chaseGlanceYaw=0;chaseGlancePitch=0;isPointerDragging=!1;smoothedTunnelBlend=0;tmpPos=new N;tmpLook=new N;tmpUp=new N(0,1,0);setMode(t,e){this.mode=t,e.setCockpitViewMode(t==="cockpit"),t==="orbit"&&(this.orbitDistance=e.type==="coach"?13.5:e.type==="moto"?5.6:7.4),this.initialized=!1}cycleMode(t){const e=["chase","cockpit","hood","orbit"],n=e[(e.indexOf(this.mode)+1)%e.length];return this.setMode(n,t),n}onPointerDrag(t,e){this.isPointerDragging=!0;const n=.0052;this.mode==="orbit"?(this.orbitYaw-=t*n,this.orbitPitch=gt(this.orbitPitch+e*n,.06,1.15)):this.mode==="chase"&&(this.chaseGlanceYaw=gt(this.chaseGlanceYaw-t*n,-1.6,1.6),this.chaseGlancePitch=gt(this.chaseGlancePitch+e*n,-.18,.65))}onPointerUp(){this.isPointerDragging=!1}onWheel(t){this.mode==="orbit"&&(this.orbitDistance=gt(this.orbitDistance+t*.006,3.6,22))}snapToTarget(){this.initialized=!1}update(t,e,n,i,o){const r=Math.min(t,.05),a=Math.abs(o.speedMs)*3.6,l=this.mode==="orbit"?0:gt((a-45)*.09,0,8.5),c=this.baseFov+l;if(Math.abs(n.fov-c)>.02&&(n.fov=zt(n.fov,c,1-Math.exp(-5*r)),n.updateProjectionMatrix()),!this.isPointerDragging&&this.mode==="chase"){const g=Math.exp(-3.2*r);this.chaseGlanceYaw*=g,this.chaseGlancePitch*=g}if(i.root.updateMatrixWorld(!0),this.mode==="cockpit"){this.tmpPos.copy(i.cockpitAnchor);const g=Math.sin(e*26)*.0022*gt(a/80,0,1);this.tmpPos.y+=g,i.bodyGroup.localToWorld(this.tmpPos);const v=gt(o.roadSample.curvature*140,-2.8,2.8);this.tmpLook.set(i.cockpitAnchor.x+v,i.cockpitAnchor.y-.18,i.cockpitAnchor.z-22),i.bodyGroup.localToWorld(this.tmpLook),n.position.copy(this.tmpPos);const m=i.type==="moto"?.42:.25;this.tmpUp.set(0,1,0).applyAxisAngle(new N(0,0,1),o.bodyRoll*m),this.tmpUp.applyQuaternion(o.quaternion).normalize(),n.up.copy(this.tmpUp),n.lookAt(this.tmpLook);return}if(n.up.set(0,1,0),this.mode==="hood"){this.tmpPos.copy(i.hoodAnchor),i.bodyGroup.localToWorld(this.tmpPos);const g=gt(o.roadSample.curvature*160,-3.5,3.5);this.tmpLook.set(g,i.hoodAnchor.y-.2,i.hoodAnchor.z-26),i.bodyGroup.localToWorld(this.tmpLook),n.position.copy(this.tmpPos),n.lookAt(this.tmpLook);return}const h=o.roadSample.tunnelFactor>.05||o.roadSample.portalDist>-16?1:0;if(this.smoothedTunnelBlend=zt(this.smoothedTunnelBlend,h,1-Math.exp(-5.5*r)),this.mode==="orbit"){const g=o.position.clone().add(new N(0,i.type==="coach"?1.85:.95,0)),v=-o.roadSample.heading+this.orbitYaw,m=zt(this.orbitDistance,Math.min(this.orbitDistance,6.4),this.smoothedTunnelBlend),p=zt(this.orbitPitch,Math.min(this.orbitPitch,.24),this.smoothedTunnelBlend),y=Math.cos(p)*m,_=Math.sin(p)*m;if(this.tmpPos.set(g.x+Math.sin(v)*y,g.y+_,g.z+Math.cos(v)*y),this.smoothedTunnelBlend>.15){const x=o.roadSample.position.y+4.85;this.tmpPos.y>x&&(this.tmpPos.y=zt(this.tmpPos.y,x,this.smoothedTunnelBlend))}if(this.tmpLook.copy(g),!this.initialized)this.currentPos.copy(this.tmpPos),this.currentLook.copy(this.tmpLook),this.initialized=!0;else{const x=1-Math.exp(-10*r);this.currentPos.lerp(this.tmpPos,x),this.currentLook.lerp(this.tmpLook,x)}n.position.copy(this.currentPos),n.lookAt(this.currentLook);return}const u=i.chaseOffset.clone();if(this.smoothedTunnelBlend>.01){const g=i.type==="coach"?4.2:2.35,v=i.type==="coach"?9.6:6.2;u.y=zt(u.y,Math.min(u.y,g),this.smoothedTunnelBlend),u.z=zt(u.z,Math.min(u.z,v),this.smoothedTunnelBlend)}if(Math.abs(this.chaseGlanceYaw)>.001||Math.abs(this.chaseGlancePitch)>.001){const g=u.length(),v=Math.asin(gt(u.y/g,-.9,.9)),m=gt(v+this.chaseGlancePitch,.08,zt(.95,.25,this.smoothedTunnelBlend));u.set(Math.sin(this.chaseGlanceYaw)*Math.cos(m)*g,Math.sin(m)*g,Math.cos(this.chaseGlanceYaw)*Math.cos(m)*g)}const f=gt(-o.roadSample.curvature*58,-1.35,1.35)*(1-this.smoothedTunnelBlend*.78);if(u.x+=f,this.tmpPos.copy(u),i.root.localToWorld(this.tmpPos),this.smoothedTunnelBlend>.2){const g=o.roadSample.position.y+4.9;this.tmpPos.y>g&&(this.tmpPos.y=zt(this.tmpPos.y,g,this.smoothedTunnelBlend))}if(this.tmpLook.copy(i.chaseLookOffset),this.tmpLook.x+=gt(o.roadSample.curvature*140,-3,3),i.root.localToWorld(this.tmpLook),!this.initialized)this.currentPos.copy(this.tmpPos),this.currentLook.copy(this.tmpLook),this.initialized=!0;else{const g=1-Math.exp(-6.5*r),v=1-Math.exp(-9.5*r);this.currentPos.lerp(this.tmpPos,g),this.currentLook.lerp(this.tmpLook,v)}n.position.copy(this.currentPos),n.lookAt(this.currentLook)}}function $l(s,t,e){const n=Us.find(i=>i.id===t)??Us[0];return s==="moto"?Mg(n,e):s==="coach"?yg(n,e):_g(n,e)}function Fa(s){const t=document.createElement("canvas");t.width=512,t.height=192;const e=t.getContext("2d"),n=new Ae(t);n.colorSpace=Be;let i="";const o=(r,a,l,c,d)=>{const h=Math.round(r),u=Math.round(a),f=Math.round(c*12),g=`${h}|${u}|${l?1:0}|${f}|${d?1:0}`;if(g===i)return;i=g,e.fillStyle="#090d10",e.fillRect(0,0,512,192),e.strokeStyle="rgba(220, 232, 236, 0.14)",e.lineWidth=3,e.beginPath(),e.roundRect(8,8,496,176,36),e.stroke();const v=(m,p,y,_,x)=>{e.strokeStyle="rgba(255,255,255,0.12)",e.lineWidth=10,e.lineCap="round",e.beginPath(),e.arc(m,p,y,Math.PI*.78,Math.PI*2.22),e.stroke(),e.strokeStyle=x,e.beginPath(),e.arc(m,p,y,Math.PI*.78,Math.PI*(.78+1.44*Math.min(1,Math.max(0,_)))),e.stroke()};v(118,102,54,r/145,s),v(394,102,54,.18+c*.82,"#69b87a"),e.fillStyle="#f2f4f2",e.textAlign="center",e.textBaseline="middle",e.font='600 44px "Barlow Semi Condensed", sans-serif',e.fillText(String(h),118,96),e.fillStyle="#9aa8ae",e.font='500 15px "Barlow", sans-serif',e.fillText("KM/H",118,130),e.fillStyle="#f2f4f2",e.font='600 32px "Barlow Semi Condensed", sans-serif',e.fillText(String(u),394,96),e.fillStyle="#9aa8ae",e.font='500 15px "Barlow", sans-serif',e.fillText("ALT M",394,128),e.fillStyle="#8fa0a8",e.font='600 16px "Barlow", sans-serif',e.fillText("台14甲 · WULING",256,56),l?(e.fillStyle="rgba(232, 168, 37, 0.18)",e.strokeStyle="#e8a825",e.lineWidth=2,e.beginPath(),e.roundRect(190,82,132,34,17),e.fill(),e.stroke(),e.fillStyle="#f5c242",e.font='600 15px "Barlow", sans-serif',e.fillText("AUTOSTEER",256,100)):(e.fillStyle="rgba(240, 244, 242, 0.08)",e.beginPath(),e.roundRect(198,82,116,34,17),e.fill(),e.fillStyle="#a9b4b8",e.font='500 15px "Barlow", sans-serif',e.fillText("MANUAL",256,100)),e.fillStyle=d?"#64b8ff":"rgba(255,255,255,0.22)",e.font='600 14px "Barlow", sans-serif',e.fillText(d?"HEADLIGHTS ON":"LIGHTS AUTO",256,146),n.needsUpdate=!0};return o(0,3e3,!0,.3,!1),{texture:n,update:o}}function jc(s,t="#f4f5f2",e="#161a1e"){const n=document.createElement("canvas");n.width=256,n.height=96;const i=n.getContext("2d");i.fillStyle=t,i.fillRect(0,0,256,96),i.strokeStyle="#20262b",i.lineWidth=5,i.strokeRect(4,4,248,88),i.fillStyle=e,i.font='700 48px "Barlow Semi Condensed", sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(s,128,52);const o=new Ae(n);return o.colorSpace=Be,o}function Io(s,t,e,n){const i=new ee,o=new Te(s,s,t,24);o.rotateZ(Math.PI*.5);const r=new St(o,e);r.castShadow=!0;const a=new Te(s*.64,s*.64,t+.015,16);a.rotateZ(Math.PI*.5);const l=new St(a,n),c=new Vt(t+.024,s*1.12,s*.14);for(let d=0;d<3;d++){const h=new St(c,e);h.rotation.x=d/3*Math.PI,i.add(h)}return i.add(r,l),i}function Ua(s,t,e,n,i){const o=new Td(16773590,0,110,Math.PI*.27,.58,1.35);o.position.set(0,1.05,-1.8);const r=new we;r.position.set(0,-1.4,-28),s.add(o,r),o.target=r;const a=new Ge(n,i);a.rotateX(-Math.PI*.5);const l=new _i({map:t.headlightBeam,color:new G("#fff4dc"),transparent:!0,opacity:0,blending:To,depthWrite:!1}),c=new St(a,l);c.position.set(0,.14,-i*.5-1.45),c.renderOrder=4,s.add(c);const d=new Fc({map:t.lightGlow,color:new G("#fff2d4"),transparent:!0,opacity:0,blending:To,depthWrite:!1});for(const h of e){const u=new Nu(d);u.position.copy(h),u.scale.set(.85,.85,.85),s.add(u)}return{spot:o,beamMat:l,spriteMat:d,dispose:()=>{a.dispose(),l.dispose(),d.dispose()}}}function _g(s,t){const e=new ee,n=new ee,i=new ee,o=new ee;e.add(n),n.add(i,o);const r=new Ot({color:new G(s.hex),metalness:s.metalness,roughness:s.roughness}),a=new Ot({color:"#171b1f",roughness:.55,metalness:.25}),l=new Ot({color:"#1b242c",roughness:.1,metalness:.82,transparent:!0,opacity:.88}),c=new Ot({color:"#1d2023",roughness:.86,metalness:.05}),d=new Ot({color:"#cfd5dc",roughness:.26,metalness:.84}),h=new Ot({color:"#ffffff",emissive:"#fff3d6",emissiveIntensity:.6,roughness:.15}),u=new Ot({color:"#9c1616",emissive:"#ff2424",emissiveIntensity:.45,roughness:.2}),f=new Ki;f.moveTo(-2.06,.34),f.lineTo(-2.12,.88),f.quadraticCurveTo(-1.85,.96,-1.1,.95),f.lineTo(.88,.92),f.quadraticCurveTo(1.6,.84,2.08,.64),f.quadraticCurveTo(2.18,.52,2.12,.32),f.lineTo(-2.06,.34);const g=new gi(f,{depth:1.72,bevelEnabled:!0,bevelThickness:.09,bevelSize:.07,bevelSegments:4});g.translate(0,0,-.86),g.rotateY(Math.PI*.5);const v=new St(g,r);v.castShadow=!0,v.receiveShadow=!0,i.add(v);const m=new Ki;m.moveTo(-1.62,.92),m.quadraticCurveTo(-.88,1.35,-.15,1.36),m.quadraticCurveTo(.38,1.34,.86,.92),m.lineTo(-1.62,.92);const p=new gi(m,{depth:1.24,bevelEnabled:!0,bevelThickness:.1,bevelSize:.06,bevelSegments:4});p.translate(0,0,-.62),p.rotateY(Math.PI*.5);const y=new St(p,r);y.castShadow=!0,i.add(y);const _=new St(new Vt(1.44,.28,.24),a);_.position.set(0,.38,2.14);const x=new St(new Vt(1.82,.18,3.85),a);x.position.set(0,.32,.02),i.add(_,x);const E=new St(new Ge(1.12,.62),l);E.position.set(0,1.15,1.26),E.rotation.x=-.96,i.add(E);const w=new St(new Ge(1.16,.68),l);w.position.set(0,1.14,-.62),w.rotation.x=-.88,w.rotation.y=Math.PI,i.add(w);for(const Q of[-1,1]){const ft=new St(new Ge(1.52,.29),l);ft.position.set(Q*.725,1.12,.18),ft.rotation.y=Q*Math.PI*.5,i.add(ft)}for(const Q of[-1,1]){const ft=new St(new Vt(.22,.055,.12),a);ft.position.set(Q*.94,.96,-.52);const Gt=new St(new Vt(.18,.11,.15),r);Gt.position.set(Q*1.03,.98,-.5),i.add(ft,Gt)}for(const Q of[-1,1]){const ft=new St(new Vt(.42,.085,.12),h);ft.position.set(Q*.64,.68,-2.14),ft.rotation.y=Q*-.18,i.add(ft)}const A=new St(new Vt(1.66,.14,.08),a);A.position.set(0,.82,2.2),i.add(A);for(const Q of[-1,1]){const ft=new St(new Vt(.52,.085,.05),u);ft.position.set(Q*.54,.82,2.23),i.add(ft)}const C=new St(new Te(.055,.055,.03,16),d);C.rotation.x=Math.PI*.5,C.position.set(0,.82,2.24),i.add(C);const S=jc("TW-3275","#f5d238","#15181c"),M=new Ot({map:S,roughness:.42}),T=new St(new Ge(.54,.19),M);T.position.set(0,.57,2.245),i.add(T);const U=[],F=[],I=[{x:-.89,z:-1.34,front:!0},{x:.89,z:-1.34,front:!0},{x:-.9,z:1.32,front:!1},{x:.9,z:1.32,front:!1}];for(const Q of I){const ft=new ee;ft.position.set(Q.x,.35,Q.z);const Gt=Io(.35,.24,c,d);ft.add(Gt),n.add(ft),Q.front&&U.push(ft),F.push(Gt)}const D=Fa("#5bc4f5"),O=new Ot({color:"#15191d",roughness:.78}),H=new St(new Vt(1.56,.34,.52),O);H.position.set(0,.82,-.78),o.add(H);const P=new St(new Vt(1.52,.06,1.05),r);P.position.set(0,.85,-1.55),P.rotation.x=.08,o.add(P);const k=new _i({map:D.texture}),V=new St(new Ge(.42,.155),k);V.position.set(-.34,.95,-.62),V.rotation.x=-.18,o.add(V);const J=new ee;J.position.set(-.34,.92,-.36),J.rotation.x=-.34;const et=new St(new Oo(.165,.02,10,28),a),xt=new St(new Te(.05,.05,.035,14),a);xt.rotation.x=Math.PI*.5;const q=new St(new Vt(.3,.028,.02),d),W=new St(new Vt(.032,.14,.02),d);W.position.y=-.08,J.add(et,xt,q,W),o.add(J);for(const Q of[-1,1]){const ft=new St(new Vt(.065,.58,.075),a);ft.position.set(Q*.74,1.15,-.58),ft.rotation.x=.62,ft.rotation.z=Q*.14,o.add(ft)}o.visible=!1;const dt=Ua(n,t,[new N(-.64,.66,-2.2),new N(.64,.66,-2.2)],7.8,38);return{type:"coupe",root:e,bodyGroup:n,cockpitGroup:o,exteriorGroup:i,steeringWheel:J,frontWheelPivots:U,spinningWheels:F,cockpitAnchor:new N(-.34,1.13,.04),hoodAnchor:new N(0,1.14,-.92),chaseOffset:new N(0,2.25,5.75),chaseLookOffset:new N(0,1.05,-8),halfWidth:1.02,setPaint:Q=>{r.color.set(Q.hex),r.metalness=Q.metalness,r.roughness=Q.roughness},setLights:(Q,ft,Gt)=>{const Dt=Q?1:0,Wt=.55+Gt*1.15;h.emissiveIntensity=Q?2.4:.25,dt.spot.intensity=Dt*(24+Gt*78),dt.beamMat.opacity=Dt*(.28+Gt*.52),dt.spriteMat.opacity=Dt*(.42+Gt*.45),u.emissiveIntensity=ft?3.2:Q?1.25*Wt:.25},updateDashboard:D.update,setCockpitViewMode:Q=>{o.visible=Q,i.visible=!Q},dispose:()=>{dt.dispose(),D.texture.dispose(),S.dispose()}}}function Mg(s,t){const e=new ee,n=new ee,i=new ee,o=new ee;e.add(n),n.add(i,o);const r=new Ot({color:new G(s.hex),metalness:s.metalness,roughness:s.roughness}),a=new Ot({color:"#14181c",roughness:.48,metalness:.35}),l=new Ot({color:"#121820",roughness:.08,metalness:.85,transparent:!0,opacity:.9}),c=new Ot({color:"#1b1e21",roughness:.86}),d=new Ot({color:"#d7dce2",roughness:.28,metalness:.82}),h=new Ot({color:"#ffffff",emissive:"#fff4da",emissiveIntensity:.8}),u=new Ot({color:"#9e1616",emissive:"#ff2626",emissiveIntensity:.5}),f=new Ki;f.moveTo(-.96,.46),f.lineTo(-1.08,.96),f.quadraticCurveTo(-.68,1.06,-.12,1.38),f.quadraticCurveTo(.48,1.44,.92,.96),f.quadraticCurveTo(1.22,.72,1.15,.44),f.lineTo(-.96,.46);const g=new gi(f,{depth:.44,bevelEnabled:!0,bevelThickness:.15,bevelSize:.09,bevelSegments:4});g.translate(0,0,-.22),g.rotateY(Math.PI*.5);const v=g.attributes.position;for(let k=0;k<v.count;k++){const V=v.getZ(k);if(V>.2){const J=1-Math.min(.42,(V-.2)*.36);v.setX(k,v.getX(k)*J)}}g.computeVertexNormals();const m=new St(g,r);m.castShadow=!0,i.add(m);const p=new Qi(.42,18,14);p.scale(.88,1.04,1.52);const y=new St(p,l);y.position.set(0,1.18,-.16),i.add(y);const _=new St(new Vt(.3,.1,.08),h);_.position.set(0,.76,-1.24);const x=new St(new Vt(.24,.46,.08),a);x.position.set(0,.76,1.15);const E=new St(new Vt(.22,.1,.05),u);E.position.set(0,.94,1.19),i.add(_,x,E);const w=new ee;w.position.set(0,.34,-.84);const A=Io(.34,.19,c,d);w.add(A);const C=Io(.35,.24,c,d);C.position.set(0,.35,.82),n.add(w,C);const S=Fa("#38c7f4"),M=new Ot({color:"#252c34",roughness:.45,metalness:.38}),T=new St(new Vt(.76,.24,.22),M);T.position.set(0,.995,-.88),T.rotation.x=-.24,o.add(T);const U=new St(new Vt(.72,.032,.18),M);U.position.set(0,1.115,-.84),U.rotation.x=-.14,o.add(U);const F=new _i({map:S.texture}),I=new St(new Ge(.56,.21),F);I.position.set(0,1.03,-.755),I.rotation.x=-.2,o.add(I);const D=new Ot({color:"#88a8be",emissive:"#3b5266",emissiveIntensity:.32,roughness:.08,metalness:.88});for(const k of[-1,1]){const V=new St(new Vt(.32,.032,.045),M);V.position.set(k*.46,.99,-.82),V.rotation.z=k*.34;const J=new St(new Vt(.19,.105,.038),M);J.position.set(k*.62,1.075,-.8),J.rotation.y=k*-.18;const et=new St(new Ge(.16,.08),D);et.position.set(k*.62,1.075,-.778),et.rotation.y=k*-.18,o.add(V,J,et)}const O=new ee;O.position.set(0,.84,-.64);const H=new St(new Te(.018,.018,.56,10),M);H.rotation.z=Math.PI*.5,O.add(H),o.add(O),o.visible=!1;const P=Ua(n,t,[new N(0,.76,-1.3)],6.6,40);return{type:"moto",root:e,bodyGroup:n,cockpitGroup:o,exteriorGroup:i,steeringWheel:O,frontWheelPivots:[w],spinningWheels:[A,C],cockpitAnchor:new N(0,1.21,-.1),hoodAnchor:new N(0,1.12,-.85),chaseOffset:new N(0,1.85,4.35),chaseLookOffset:new N(0,.92,-8),halfWidth:.62,setPaint:k=>{r.color.set(k.hex),r.metalness=k.metalness,r.roughness=k.roughness},setLights:(k,V,J)=>{const et=k?1:0;h.emissiveIntensity=k?2.6:.25,P.spot.intensity=et*(26+J*82),P.beamMat.opacity=et*(.34+J*.54),P.spriteMat.opacity=et*(.45+J*.45),u.emissiveIntensity=V?3.2:k?1.35:.25},updateDashboard:S.update,setCockpitViewMode:k=>{o.visible=k,i.visible=!k},dispose:()=>{P.dispose(),S.texture.dispose()}}}function yg(s,t){const e=new ee,n=new ee,i=new ee,o=new ee;e.add(n),n.add(i,o);const r=new Ot({color:new G(s.hex),metalness:s.metalness*.7,roughness:s.roughness+.06}),a=new Ot({color:"#1a1f24",roughness:.55}),l=new Ot({color:"#1b2024",emissive:"#f5b868",emissiveIntensity:0,roughness:.1,metalness:.75}),c=new Ot({color:"#1d2023",roughness:.88}),d=new Ot({color:"#cfd6dc",roughness:.3,metalness:.8}),h=new Ot({color:"#ffffff",emissive:"#fff2d0",emissiveIntensity:.6}),u=new Ot({color:"#9c1616",emissive:"#ff2222",emissiveIntensity:.4}),f=new Ki;f.moveTo(-4.7,.5),f.lineTo(-4.75,3.15),f.quadraticCurveTo(-4.65,3.35,-4.35,3.35),f.lineTo(3.95,3.35),f.quadraticCurveTo(4.65,3.32,4.78,2.55),f.lineTo(4.85,.85),f.quadraticCurveTo(4.82,.5,4.5,.5),f.lineTo(-4.7,.5);const g=new gi(f,{depth:2.26,bevelEnabled:!0,bevelThickness:.12,bevelSize:.1,bevelSegments:3});g.translate(0,0,-1.13),g.rotateY(Math.PI*.5);const v=new St(g,r);v.castShadow=!0,v.receiveShadow=!0,i.add(v);const m=new St(new Vt(1.5,.24,3.2),r);m.position.set(0,3.52,-.4),i.add(m);const p=new St(new Vt(2.34,1.85,.18),l);p.position.set(0,2.22,-4.84),p.rotation.x=.08;const y=new St(new Vt(2.54,1.28,7.6),l);y.position.set(0,2.38,-.2);const _=new St(new Vt(2.42,.26,9.2),a);_.position.set(0,.52,0),i.add(p,y,_);for(const V of[-1,1]){const J=new St(new Vt(.16,.42,.18),a);J.position.set(V*1.42,2.35,-4.75);const et=new St(new Vt(.28,.06,.08),a);et.position.set(V*1.32,2.52,-4.7),i.add(J,et)}for(const V of[-1,1]){const J=new St(new Vt(.45,.14,.1),h);J.position.set(V*.84,.92,-4.92);const et=new St(new Vt(.42,.22,.08),u);et.position.set(V*.92,1.15,4.84),i.add(J,et)}const x=jc("KKB-3275","#f3f4f2","#171c22"),E=new Ot({map:x,roughness:.45}),w=new St(new Ge(.62,.22),E);w.position.set(0,.88,4.86),i.add(w);const A=[],C=[],S=[{x:-1.16,z:-2.85,front:!0},{x:1.16,z:-2.85,front:!0},{x:-1.16,z:2.55,front:!1},{x:1.16,z:2.55,front:!1}];for(const V of S){const J=new ee;J.position.set(V.x,.5,V.z);const et=Io(.5,.34,c,d);J.add(et),n.add(J),V.front&&A.push(J),C.push(et)}const M=Fa("#e8a825"),T=new Ot({color:"#1b2024",roughness:.78}),U=new St(new Vt(2.32,.38,.72),T);U.position.set(0,1.72,-4.42),o.add(U);const F=new _i({map:M.texture}),I=new St(new Ge(.48,.18),F);I.position.set(-.62,1.92,-4.34),I.rotation.x=-.35,o.add(I);const D=new ee;D.position.set(-.62,1.88,-3.96),D.rotation.x=-.78;const O=new St(new Oo(.22,.022,10,28),a),H=new St(new Vt(.42,.032,.02),a);D.add(O,H),o.add(D);const P=new St(new Vt(2.38,.18,.36),a);P.position.set(0,2.86,-4.45),o.add(P);for(const V of[-1,1]){const J=new St(new Vt(.09,1.25,.09),a);J.position.set(V*1.14,2.34,-4.46),o.add(J)}o.visible=!1;const k=Ua(n,t,[new N(-.84,.92,-5),new N(.84,.92,-5)],9.2,44);return k.spot.position.set(0,1.25,-4.6),k.spot.target.position.set(0,-1.6,-34),{type:"coach",root:e,bodyGroup:n,cockpitGroup:o,exteriorGroup:i,steeringWheel:D,frontWheelPivots:A,spinningWheels:C,cockpitAnchor:new N(-.62,2.32,-3.55),hoodAnchor:new N(0,2.1,-4.85),chaseOffset:new N(0,4.1,10.6),chaseLookOffset:new N(0,1.9,-10),halfWidth:1.28,setPaint:V=>{r.color.set(V.hex),r.metalness=V.metalness*.7,r.roughness=V.roughness+.06},setLights:(V,J,et)=>{const xt=V?1:0;h.emissiveIntensity=V?2.4:.25,k.spot.intensity=xt*(30+et*88),k.beamMat.opacity=xt*(.3+et*.52),k.spriteMat.opacity=xt*(.45+et*.45),u.emissiveIntensity=J?3.2:V?1.3:.25,l.emissiveIntensity=V?.14+et*.34:0},updateDashboard:M.update,setCockpitViewMode:V=>{o.visible=V,i.visible=!V},dispose:()=>{k.dispose(),M.texture.dispose(),x.dispose()}}}const zn=2500,Dn=1420,wr=520,Zl=["合歡主峰","奇萊北峰","畢祿山","屏風山","合歡北峰","石門山","志佳陽大山","無明山","鈴鳴山","閂山","佳陽山","小劍山","大劍山","雪山東峰","中央尖山","南湖大山","審馬陣山","品田山","桃山","池有山","喀拉業山","守城大山","北東眼山","白姑大山"];class Qc{noise;seedInt;constructor(t){this.seedInt=ts(t),this.noise=new ga(this.seedInt)}hash2(t,e,n=0){let i=Math.imul(t,374761393)^Math.imul(e,668265263)^this.seedInt+n;i=Math.imul(i^i>>>13,1274126177);const o=((i^i>>>16)>>>0)/4294967296;let r=Math.imul(t,1274126177)^Math.imul(e,374761393)^this.seedInt+n+2654435769;r=Math.imul(r^r>>>13,668265263);const a=((r^r>>>16)>>>0)/4294967296;return[o,a]}worley(t,e,n=0){const i=Math.floor(t),o=Math.floor(e);let r=1e9,a=1e9;for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++){const d=i+c,h=o+l,[u,f]=this.hash2(d,h,n),g=d+.16+u*.68,v=h+.16+f*.68,m=g-t,p=v-e,y=Math.sqrt(m*m+p*p);y<r?(a=r,r=y):y<a&&(a=y)}return{edge:gt(a-r,0,1.25),f1:gt(r,0,1.4)}}sampleFast(t,e){const n=this.noise.fbm(t*28e-5+4.3,e*28e-5-7.1,3),i=gt(.5+n*.72,0,1),o=Yt(.25,.78,1-i),r=zt(395,225,o)+this.noise.fbm(t*55e-5-11.2,e*55e-5+5.8,2)*32,a=this.noise.fbm(t*58e-5+13.7,e*58e-5-9.2,3)*235,l=this.noise.fbm(t*58e-5-21.4,e*58e-5+17.8,3)*235,c=t+a,d=e+l,u=this.worley(c/Dn,d/Dn,0).edge*(Dn*.5),f=this.noise.fbm(t*.0032+2.1,e*.0032-3.7,2),g=Math.abs(u-Math.abs(f)*14*o),m=gt(u/370,0,1.32),p=Math.min(1.22,Math.pow(m,1.06)),y=27,_=345,x=Math.max(0,u-y),E=gt(x/_,0,1),w=Yt(0,y,u)*.014,A=1-Math.pow(1-Math.pow(E,1.82),1.62),C=Math.min(1.18,w+A*1.04),S=zt(p,C,o),M=this.worley(c/wr+7.3,d/wr-4.1,1013),T=M.edge*(wr*.5),U=Yt(y*o+20,y*o+92,u),F=Yt(0,.72,M.edge),I=Math.pow(gt(1-T/58,0,1),1.32)*U,D=this.noise.ridged(c*88e-5,d*88e-5,4),O=this.noise.ridged(c*.0022-3.2,d*.0022+6.7,3),H=this.noise.fbm(c*.0046,d*.0046,3),P=Yt(.08,.85,S),k=S*zt(142,162,o)+P*(D*105+F*(28+O*34)+H*14)-I*(20+D*16),V=zt(2.3,5.4,o),J=Yt(V*1.48,V*.35,g),et=Yt(4.2,1.1,T)*U*.88,xt=gt(Math.max(J,et),0,1),q=J*zt(2,2.5,o)+et*1.4,W=o*Yt(y+14,y-4,u)*(1-J*.72),dt=r+k-q,Q=gt(D*.6+O*.4,0,1);return{y:dt,streamMask:xt,uFactor:o,alluvialFloorMask:W,ridgeMask:Q,majorValleyDistM:u,valleyFloorY:r}}evalDendriticGully(t,e,n,i,o,r){const a=Math.hypot(n,i),l=Yt(.12,.38,a)*(1-o*.94)*(1-r);let c=0,d=0;if(l>.01&&a>.02){const u=-n/a,f=-i/a,g=-f,v=u,m=t*g+e*v,p=t*u+e*f,y=this.noise.fbm(t*.0082+3.1,e*.0082-5.7,2)*28,_=(m+y)*.072+Math.sin(p*.016)*.85,x=1-Math.abs(Math.sin(_)),E=Math.pow(1-x,1.6),w=this.noise.fbm(t*.0185-11.2,e*.0185+8.4,2)*12,A=(m*2+p*.4+w)*.085,C=1-Math.abs(Math.sin(A)),S=Math.pow(1-C,1.75)*(.35+.65*E);d=gt((E*.68+S*.32)*l,0,1),c=(E*4.4+S*1.8)*l}const h=this.noise.fbm(t*.019,e*.019,2)*(1.1+.9*(1-o));return{depth:c,gullyMask:d,fineMicro:h}}sample(t,e){const n=this.sampleFast(t,e),i=18,o=this.sampleFast(t+i,e).y,r=this.sampleFast(t,e+i).y,a=(o-n.y)/i,l=(r-n.y)/i,c=this.evalDendriticGully(t,e,a,l,n.alluvialFloorMask,n.streamMask);return{y:n.y-c.depth+c.fineMicro,streamMask:n.streamMask,uFactor:n.uFactor,alluvialFloorMask:n.alluvialFloorMask,gullyMask:c.gullyMask,ridgeMask:n.ridgeMask,majorValleyDistM:n.majorValleyDistM,valleyFloorY:n.valleyFloorY}}sampleHeight(t,e){return this.sampleFast(t,e).y}getPeaksInBounds(t,e,n,i){const o=[],r=Math.floor(t/Dn)-1,a=Math.floor(e/Dn)+1,l=Math.floor(n/Dn)-1,c=Math.floor(i/Dn)+1;for(let d=l;d<=c;d++)for(let h=r;h<=a;h++){const[u,f]=this.hash2(h,d,0),g=(h+.16+u*.68)*Dn,v=(d+.16+f*.68)*Dn;let m=g,p=v,y=-1e9;for(let w=-240;w<=240;w+=80)for(let A=-240;A<=240;A+=80){const C=g+A,S=v+w,M=this.sampleFast(C,S).y;M>y&&(y=M,m=C,p=S)}if(m<t||m>e||p<n||p>i)continue;const _=Math.round(zn+y);if(_<2850)continue;const x=Math.abs(Math.imul(h,73856093)^Math.imul(d,19349663)^this.seedInt),E=Zl[x%Zl.length];o.push({id:`${h},${d}`,name:E,x:m,z:p,altitudeMeters:_})}return o}}const Sg=7.4,Pe=Sg*.5,Ms=Pe*.5,Eo=[{code:"台14甲",label:"合歡山公路",mapColor:"#38bdf8",shieldColor:"#1b5da3"},{code:"台8線",label:"中橫公路",mapColor:"#f59e0b",shieldColor:"#1b5da3"},{code:"台7甲",label:"中橫宜蘭支線",mapColor:"#34d399",shieldColor:"#1b5da3"},{code:"台21線",label:"新中橫公路",mapColor:"#fb7185",shieldColor:"#1b5da3"},{code:"投89線",label:"力行產業道路",mapColor:"#a78bfa",shieldColor:"#2d7a4f"}],vs=["大禹嶺","梨山","武嶺","昆陽","碧綠神木","慈恩","思源埡口","松雪樓","翠峰","鳶峰","關原","洛韶","福壽山","小風口","克難關","合歡溪口","天祥","華岡","梅峰","德基","佳陽","新白楊","金馬隧道口","武陵口"],Jl=["合歡隧道","碧綠隧道","大禹嶺隧道","松雪隧道","關原隧道","匡廬隧道","金馬隧道","衡山隧道","翠峰隧道","雲嶺隧道"],Fe=6,wg=new N(0,1,0);class bg{id;route;destinationName;startJunctionId;endJunctionId;branchSide;length;minS;nodes;tunnels;minX;maxX;minZ;maxZ;startOffsetNodes;constructor(t){this.id=t.id,this.route=t.route,this.destinationName=t.destinationName,this.startJunctionId=t.startJunctionId,this.endJunctionId=t.endJunctionId,this.branchSide=t.branchSide,this.nodes=t.nodes,this.startOffsetNodes=t.startOffsetNodes,this.tunnels=t.tunnels,this.minS=-t.startOffsetNodes*Fe,this.length=(t.nodes.length-1-t.startOffsetNodes)*Fe;let e=1/0,n=-1/0,i=1/0,o=-1/0;for(const r of t.nodes)r.x<e&&(e=r.x),r.x>n&&(n=r.x),r.z<i&&(i=r.z),r.z>o&&(o=r.z);this.minX=e,this.maxX=n,this.minZ=i,this.maxZ=o}sample(t,e){const n=gt(t,this.minS,this.length),i=n/Fe+this.startOffsetNodes,o=gt(Math.floor(i),0,this.nodes.length-2),r=o+1,a=gt(i-o,0,1),l=this.nodes[o],c=this.nodes[r],d=this.nodes[Math.max(0,o-1)],h=this.nodes[Math.min(this.nodes.length-1,r+1)],u=a*a,f=u*a,g=mo(d.x,l.x,c.x,h.x,a,u,f),v=mo(d.y,l.y,c.y,h.y,a,u,f),m=mo(d.z,l.z,c.z,h.z,a,u,f),p=br(d.x,l.x,c.x,h.x,a,u),y=br(d.y,l.y,c.y,h.y,a,u),_=br(d.z,l.z,c.z,h.z,a,u),x=Math.hypot(p,_)||1,E=Math.hypot(p,y,_)||1,w=Math.atan2(p,-_),A=gt(y/x,-.075,.075),C=mo(d.curvature,l.curvature,c.curvature,h.curvature,a,u,f),S=zt(l.cliffSide,c.cliffSide,a),M=zt(l.terrainY,c.terrainY,a),T=zt(l.bridgeFactor,c.bridgeFactor,a),U=zt(l.tunnelFactor,c.tunnelFactor,a),F=zt(l.portalDist,c.portalDist,a),I=zt(l.uFactor,c.uFactor,a),D=e??{edgeId:this.id,s:n,position:new N,tangent:new N,right:new N,up:new N,heading:0,curvature:0,grade:0,altitudeMeters:zn,cliffSide:1,bankAngle:0,terrainY:0,bridgeFactor:0,bridgeClearance:0,tunnelFactor:0,portalDist:-999,uFactor:0};D.edgeId=this.id,D.s=n,D.position.set(g,v,m),D.tangent.set(p/E,y/E,_/E),D.right.crossVectors(D.tangent,wg).normalize(),D.up.crossVectors(D.right,D.tangent).normalize();const O=gt(-C*4,-.04,.04);if(Math.abs(O)>1e-4){const H=Math.cos(O),P=Math.sin(O),k=D.right.x,V=D.right.y,J=D.right.z,et=D.up.x,xt=D.up.y,q=D.up.z;D.right.set(k*H+et*P,V*H+xt*P,J*H+q*P).normalize(),D.up.set(et*H-k*P,xt*H-V*P,q*H-J*P).normalize()}return D.heading=w,D.curvature=C,D.grade=A,D.altitudeMeters=zn+v,D.cliffSide=S,D.bankAngle=O,D.terrainY=M,D.bridgeFactor=T,D.bridgeClearance=Math.max(0,v-M),D.tunnelFactor=U,D.portalDist=F,D.uFactor=I,D}}class Kl{tectonic;edges=new Map;junctions=new Map;rootEdgeId=0;rng;nextEdgeId=0;nextJunctionId=1;nextTunnelId=1;junctionNameCursor=0;version=1;constructor(t){this.tectonic=new Qc(t),this.rng=Bo(ts(t)^1367130551),this.initNetwork()}getGraphVersion(){return this.version}getEdge(t){return this.edges.get(t)??this.edges.get(this.rootEdgeId)}getJunction(t){return this.junctions.get(t)}sample(t,e,n){return this.getEdge(t).sample(e,n)}initNetwork(){let t=0,e=0,n=0,i=1/0;for(let d=-260;d<=260;d+=40)for(let h=-260;h<=260;h+=40){const u=this.tectonic.sample(h,d),f=this.tectonic.sampleHeight(h-22,d),g=this.tectonic.sampleHeight(h+22,d),v=this.tectonic.sampleHeight(h,d-22),m=this.tectonic.sampleHeight(h,d+22),p=(g-f)/44,y=(m-v)/44,_=Math.hypot(p,y),x=Math.abs(_-.42)*260,E=Math.abs(u.majorValleyDistM-105)*1.15,w=u.y-u.valleyFloorY,A=Math.abs(w-36)*1.6,C=u.streamMask*600+u.alluvialFloorMask*260,S=_>.04?Math.atan2(-y,-p):0,M=x+E+A+C;M<i&&(i=M,t=h,e=d,n=S)}const r=this.tectonic.sample(t,e).y+.35,a=this.pickJunctionName(),l=this.buildSmoothEdge({id:this.nextEdgeId++,route:Eo[0],destinationName:a,startJunctionId:null,branchSide:"root",startX:t,startY:r,startZ:e,startHeading:n,startGrade:0,targetLength:624,backLeadNodes:20,tryTunnel:!0,initialTurnBias:0,depth:0});this.edges.set(l.id,l);const c=this.junctions.get(l.endJunctionId);if(c){if(this.expandJunction(c.id),c.leftEdgeId!==null){const d=this.edges.get(c.leftEdgeId).endJunctionId;this.expandJunction(d)}if(c.rightEdgeId!==null){const d=this.edges.get(c.rightEdgeId).endJunctionId;this.expandJunction(d)}}}pickJunctionName(){const t=this.junctionNameCursor++;if(t<vs.length)return vs[t];const e=vs[t%vs.length],n=Math.floor(t/vs.length)+1;return`${e} ${n}號口`}pickChildRoutes(t){const e=Eo.filter(i=>i.code!==t.code),n=e[Math.floor(this.rng()*e.length)];return this.rng()<.5?[t,n]:[n,t]}ensureExpandedAround(t,e,n=720,i=2){let o=0;const r=n*n;if(e!==void 0){const d=this.edges.get(e);if(d){const h=this.junctions.get(d.endJunctionId);h&&!h.expanded&&(this.expandJunction(h.id),o++)}}if(o>=i)return!0;let a=0;const l=1600*1600;for(const d of this.junctions.values()){const h=d.x-t.x,u=d.z-t.z;h*h+u*u<l&&a++}if(a>=14)return o>0;const c=[];for(const d of this.junctions.values()){if(d.expanded)continue;const h=d.x-t.x,u=d.z-t.z,f=h*h+u*u;f<=r&&c.push({id:d.id,dSq:f})}c.sort((d,h)=>d.dSq-h.dSq);for(const d of c){if(o>=i)break;this.expandJunction(d.id),o++}return o>0}expandJunction(t){const e=this.junctions.get(t);if(!e||e.expanded)return;e.expanded=!0;const i=(e.parentEdgeId!==null?this.edges.get(e.parentEdgeId):void 0)?.route??Eo[0],[o,r]=this.pickChildRoutes(i),a=-(.54+this.rng()*.16),l=.54+this.rng()*.16,c=768+Math.floor(this.rng()*44)*Fe,d=768+Math.floor(this.rng()*44)*Fe,h=this.pickJunctionName(),u=this.pickJunctionName(),f=this.buildSmoothEdge({id:this.nextEdgeId++,route:o,destinationName:h,startJunctionId:e.id,branchSide:"left",startX:e.x,startY:e.y,startZ:e.z,startHeading:e.inHeading,startGrade:e.grade,targetLength:c,backLeadNodes:0,tryTunnel:this.rng()<.65,initialTurnBias:a,depth:e.depth+1});this.edges.set(f.id,f),e.leftEdgeId=f.id;const g=this.buildSmoothEdge({id:this.nextEdgeId++,route:r,destinationName:u,startJunctionId:e.id,branchSide:"right",startX:e.x,startY:e.y,startZ:e.z,startHeading:e.inHeading,startGrade:e.grade,targetLength:d,backLeadNodes:0,tryTunnel:this.rng()<.65,initialTurnBias:l,depth:e.depth+1});this.edges.set(g.id,g),e.rightEdgeId=g.id,this.version++}sampleRoadRepulsion(t,e,n){let i=0;const o=175;for(const r of this.edges.values()){if(t<r.minX-o||t>r.maxX+o||e<r.minZ-o||e>r.maxZ+o)continue;const a=n!==null&&(r.endJunctionId===n||r.startJunctionId===n);for(let l=0;l<r.nodes.length;l+=4){const c=r.nodes[l];if(a){const h=this.junctions.get(n);if(h&&Math.hypot(c.x-h.x,c.z-h.z)<115)continue}const d=Math.hypot(t-c.x,e-c.z);if(d<o){const h=1-d/o;i+=h*h*240}}}return i}buildSmoothEdge(t){const r=Math.max(40,Math.round(t.targetLength/Fe)),a=[],l=[];if(t.backLeadNodes>0){const F=[];let I=t.startX,D=t.startY,O=t.startZ,H=0;const P=Math.sin(t.startHeading),k=Math.cos(t.startHeading),V=k,J=P;for(let et=1;et<=t.backLeadNodes;et++){I-=P*Fe,O+=k*Fe;const xt=this.tectonic.sample(I,O),q=gt((xt.y+.35-D)/36,-.062,.062);H=zt(H,q,.25),D+=H*Fe;const W=this.tectonic.sampleHeight(I-V*20,O-J*20),dt=this.tectonic.sampleHeight(I+V*20,O+J*20);F.push({s:-et*Fe,x:I,y:D,z:O,terrainY:xt.y,heading:t.startHeading,curvature:0,grade:-H,cliffSide:gt((W-dt)/9,-1,1),bridgeFactor:Yt(6.4,11.5,D-xt.y),tunnelFactor:0,portalDist:-999,uFactor:xt.uFactor})}F.reverse(),a.push(...F)}const c=this.tectonic.sample(t.startX,t.startZ),d=Math.cos(t.startHeading),h=Math.sin(t.startHeading),u=gt((this.tectonic.sampleHeight(t.startX-d*20,t.startZ-h*20)-this.tectonic.sampleHeight(t.startX+d*20,t.startZ+h*20))/9,-1,1);a.push({s:0,x:t.startX,y:t.startY,z:t.startZ,terrainY:c.y,heading:t.startHeading,curvature:0,grade:gt(t.startGrade,-.068,.068),cliffSide:u,bridgeFactor:0,tunnelFactor:0,portalDist:-999,uFactor:c.uFactor});const f=t.branchSide==="right"?-1:1,g=t.branchSide==="root"?0:10,v=t.startHeading+t.initialTurnBias,m=7;let p=!t.tryTunnel;const y=240+this.rng()*Math.max(80,t.targetLength-520);for(let F=1;F<=r;F++){const I=a[a.length-1],D=F*Fe;let O=I.curvature,H=I.heading;if(F<=g){const L=F/g,b=zt(t.startHeading,v,Yt(0,1,L)),X=gt((b-I.heading)/22,-.015,.015);O=gt(I.curvature+gt(X-I.curvature,-.0014*1.4,.0014*1.4),-.015,.015),H=I.heading+(I.curvature+O)*.5*Fe}else if(F>r-m)O=zt(I.curvature,0,.34),H=I.heading+(I.curvature+O)*.5*Fe;else{let L=I.heading,b=1/0;const X=!p&&D>=y&&D<=y+96;D>y+96&&(p=!0);for(let rt=-6;rt<=6;rt++){const Y=rt*.14,Mt=I.heading+Y,ct=Math.sin(Mt),pt=Math.cos(Mt),Rt=I.x+ct*36,it=I.z-pt*36,ht=I.x+ct*78,vt=I.z-pt*78,yt=I.x+ct*138,_t=I.z-pt*138,It=this.tectonic.sampleFast(Rt,it),wt=this.tectonic.sampleFast(ht,vt),Ft=this.tectonic.sampleFast(yt,_t),B=wt.valleyFloorY+zt(44,34,wt.uFactor),st=Ft.valleyFloorY+zt(44,34,Ft.uFactor),K=X?.45:3.8,ot=Math.max(0,It.y-(I.y+3))*K,bt=Math.max(0,wt.y-(I.y+5.8))*(K*.62),Tt=Math.max(0,I.y-4.8-It.y)*2.1,Bt=Math.max(0,I.y-8.5-wt.y)*1.3,ie=Math.abs(It.y-I.y)*(X?.35:1.35),ge=Math.abs(wt.y-zt(I.y,B,.25))*.85,Jt=Math.abs(Ft.y-st)*.4,ve=It.streamMask*320+wt.streamMask*180+It.alluvialFloorMask*230+wt.alluvialFloorMask*150+(wt.majorValleyDistM<45?(45-wt.majorValleyDistM)*2.2:0)+(Ft.majorValleyDistM>260?(Ft.majorValleyDistM-260)*.45:0),ye=pt,Ue=ct,vn=this.tectonic.sampleHeight(ht-ye*20,vt-Ue*20),Ve=this.tectonic.sampleHeight(ht+ye*20,vt+Ue*20),an=Math.abs(vn-Ve),ss=(vn-Ve)*f>3?-12:0,ln=(an>5.2?-24:an<1.8?22:0)+ss,xn=X&&wt.y-I.y>9.5&&wt.y-I.y<34?-55:0,Ce=F>14?this.sampleRoadRepulsion(ht,vt,t.startJunctionId):0,tn=Y*Y*52,en=ot+bt+Tt+Bt+ie+ge+Jt+ve+ln+xn+Ce+tn;en<b&&(b=en,L=Mt)}const nt=gt((L-I.heading)/44,-.015,.015);O=gt(I.curvature+gt(nt-I.curvature,-.0014,.0014),-.015,.015),H=I.heading+(I.curvature+O)*.5*Fe}const P=(I.heading+H)*.5,k=I.x+Math.sin(P)*Fe,V=I.z-Math.cos(P)*Fe,J=this.tectonic.sampleFast(k,V),et=J.y,xt=Math.cos(H),q=Math.sin(H),W=this.tectonic.sampleHeight(k-xt*20,V-q*20),dt=this.tectonic.sampleHeight(k+xt*20,V+q*20),Q=gt((W-dt)/9,-1,1),ft=zt(I.cliffSide,Q,.14),Gt=this.tectonic.sampleHeight(k+Math.sin(H)*32,V-Math.cos(H)*32),Dt=this.tectonic.sampleHeight(k+Math.sin(H)*68,V-Math.cos(H)*68),Wt=J.valleyFloorY+zt(40,30,J.uFactor),Ht=Yt(r-14,r,F),kt=zt(et*.38+Gt*.34+Dt*.2+Wt*.08+.35,et+.35,Ht*.65),z=gt((kt-I.y)/52,-.068,.068),le=gt(I.grade+gt(z-I.grade,-.0038,.0038),-.068,.068),at=gt(I.y+le*Fe,140,920),mt=at-et,Ct=F>8&&F<r-8?Yt(6.4,11.4,mt):0,lt=zt(I.bridgeFactor,Ct,.28);a.push({s:D,x:k,y:at,z:V,terrainY:et,heading:H,curvature:O,grade:le,cliffSide:ft,bridgeFactor:lt,tunnelFactor:0,portalDist:-999,uFactor:J.uFactor})}const _=t.backLeadNodes+(t.branchSide==="root"?1:2),x=a.length-3;if(x-_>6){const F=new Float64Array(a.length),I=new Float64Array(a.length),D=new Float64Array(a.length);for(let O=0;O<6;O++){for(let H=_;H<=x;H++){const P=a[H-1],k=a[H],V=a[H+1];F[H]=P.x*.24+k.x*.52+V.x*.24,I[H]=P.y*.26+k.y*.48+V.y*.26,D[H]=P.z*.24+k.z*.52+V.z*.24}for(let H=_;H<=x;H++)a[H].x=F[H],a[H].y=I[H],a[H].z=D[H]}}for(let F=1;F<a.length-1;F++){const I=a[F-1],D=a[F],O=a[F+1],H=O.x-I.x,P=O.y-I.y,k=O.z-I.z,V=Math.hypot(H,k)||1;D.heading=Math.atan2(H,-k),D.grade=gt(P/V,-.072,.072),D.terrainY=this.tectonic.sampleHeight(D.x,D.z);const J=F-t.backLeadNodes,et=J<8||J>r-8;D.bridgeFactor=et?0:Yt(6.4,11.4,D.y-D.terrainY)}const E=a[a.length-1],w=a[a.length-2];E.heading=Math.atan2(E.x-w.x,-(E.z-w.z)),E.grade=gt((E.y-w.y)/(Math.hypot(E.x-w.x,E.z-w.z)||1),-.07,.07),E.terrainY=this.tectonic.sampleHeight(E.x,E.z),E.bridgeFactor=0;for(let F=1;F<a.length-1;F++){const I=a[F-1],D=a[F],O=a[F+1];let H=O.heading-I.heading;for(;H>Math.PI;)H-=Math.PI*2;for(;H<-Math.PI;)H+=Math.PI*2;const P=Math.hypot(O.x-I.x,O.z-I.z)||Fe*2;D.curvature=gt(H/P,-.018,.018)}const A=t.backLeadNodes+14,C=a.length-16;let S=-1,M=0;for(let F=A;F<=C;F++){const I=a[F],D=I.terrainY-I.y;if(D>=8)S<0?(S=F,M=D):D>M&&(M=D);else if(S>=0){const O=F-1;if(O-S>=8&&M>=10.6){const P=a[S].s,k=a[O].s,V=this.nextTunnelId++,J=Jl[(V-1)%Jl.length];l.push({id:V,edgeId:t.id,name:J,sEnter:P,sExit:k,length:k-P});for(let et=Math.max(t.backLeadNodes+4,S-5);et<=Math.min(a.length-6,O+5);et++){const xt=a[et];if(et>=S&&et<=O)xt.tunnelFactor=1,xt.bridgeFactor=0,xt.portalDist=Math.min(xt.s-P,k-xt.s);else if(xt.tunnelFactor<.5){const W=-Math.min(Math.abs(xt.s-P),Math.abs(k-xt.s));W>xt.portalDist&&(xt.portalDist=W)}}}S=-1,M=0}}for(let F=0;F<2;F++)for(let I=t.backLeadNodes+2;I<a.length-2;I++)a[I].tunnelFactor>.5||(a[I].bridgeFactor=a[I-1].bridgeFactor*.25+a[I].bridgeFactor*.5+a[I+1].bridgeFactor*.25);const T=this.nextJunctionId++,U={id:T,name:t.destinationName,x:E.x,y:E.y,z:E.z,inHeading:E.heading,grade:E.grade,altitudeMeters:zn+E.y,parentEdgeId:t.id,leftEdgeId:null,rightEdgeId:null,expanded:!1,depth:t.depth+1};return this.junctions.set(T,U),new bg({id:t.id,route:t.route,destinationName:t.destinationName,startJunctionId:t.startJunctionId,endJunctionId:T,branchSide:t.branchSide,nodes:a,startOffsetNodes:t.backLeadNodes,tunnels:l})}getSegmentsForTileBounds(t,e,n,i,o=64){const r=[],a=t-o,l=e+o,c=n-o,d=i+o;for(const h of this.edges.values()){if(h.maxX<a||h.minX>l||h.maxZ<c||h.minZ>d)continue;const u=h.nodes;for(let f=0;f<u.length-1;f++){const g=u[f],v=u[f+1],m=Math.min(g.x,v.x);if(Math.max(g.x,v.x)<a||m>l)continue;const y=Math.min(g.z,v.z);Math.max(g.z,v.z)<c||y>d||r.push({x0:g.x,y0:g.y,z0:g.z,x1:v.x,y1:v.y,z1:v.z,isBridge0:g.bridgeFactor,isBridge1:v.bridgeFactor,isTunnel0:g.tunnelFactor,isTunnel1:v.tunnelFactor,portalDist0:g.portalDist,portalDist1:v.portalDist,halfWidth:Pe})}}return r}findNavigationPlan(t,e){const n=this.edges.get(t),i=this.junctions.get(e);if(!n||!i)return null;if(n.endJunctionId===e)return{targetJunctionId:e,targetName:i.name,edgeIds:new Set([t]),turnsByJunction:new Map};const o=[{edgeId:t,parent:null,viaJunctionId:null,turn:null}],r=new Set([t]);for(;o.length>0;){const a=o.shift(),l=this.edges.get(a.edgeId);if(!l)continue;if(l.endJunctionId===e){const d=new Set,h=new Map;let u=a;for(;u;)d.add(u.edgeId),u.viaJunctionId!==null&&u.turn!==null&&h.set(u.viaJunctionId,u.turn),u=u.parent;return{targetJunctionId:e,targetName:i.name,edgeIds:d,turnsByJunction:h}}const c=this.junctions.get(l.endJunctionId);!c||!c.expanded||(c.leftEdgeId!==null&&!r.has(c.leftEdgeId)&&(r.add(c.leftEdgeId),o.push({edgeId:c.leftEdgeId,parent:a,viaJunctionId:c.id,turn:"left"})),c.rightEdgeId!==null&&!r.has(c.rightEdgeId)&&(r.add(c.rightEdgeId),o.push({edgeId:c.rightEdgeId,parent:a,viaJunctionId:c.id,turn:"right"})))}return null}getUpcomingFork(t,e,n,i=210){const o=this.getEdge(t),r=o.length-e;if(r<-5||r>i)return null;const a=this.junctions.get(o.endJunctionId);if(!a||(a.expanded||this.expandJunction(a.id),a.leftEdgeId===null||a.rightEdgeId===null))return null;const l=this.edges.get(a.leftEdgeId),c=this.edges.get(a.rightEdgeId);return{junctionId:a.id,junctionName:a.name,distanceMeters:Math.max(0,r),leftEdgeId:l.id,leftRouteCode:l.route.code,leftDestName:l.destinationName,rightEdgeId:c.id,rightRouteCode:c.route.code,rightDestName:c.destinationName,selectedBranch:n}}sampleAhead(t,e,n,i,o){let r=this.getEdge(t),a=e+n,l=0;for(;a>r.length&&l<3;){const c=this.junctions.get(r.endJunctionId);if(!c)break;c.expanded||this.expandJunction(c.id);const d=i==="left"?c.leftEdgeId:c.rightEdgeId;if(d===null)break;a-=r.length,r=this.getEdge(d),l++}return r.sample(a,o)}getUpcomingCurve(t,e,n,i=240,o=20){const r=this.sample(t,e),a=Math.cos(r.heading),l=Math.sin(r.heading),c=[],d=this.sample(t,e);for(let h=0;h<o;h++){const u=h/(o-1)*i;this.sampleAhead(t,e,u,n,d);const f=d.position.x-r.position.x,g=d.position.z-r.position.z,v=f*a+g*l,m=f*l-g*a;c.push({x:gt(v/130,-1,1),y:gt(m/i,0,1)})}return c}}function mo(s,t,e,n,i,o,r){return .5*(2*t+(-s+e)*i+(2*s-5*t+4*e-n)*o+(-s+3*t-3*e+n)*r)}function br(s,t,e,n,i,o){return .5*(-s+e+2*(2*s-5*t+4*e-n)*i+3*(-s+3*t-3*e+n)*o)}const jl={coupe:{maxSpeedMs:138/3.6,accel:10.2,brakeDecel:20,drag:.0042,steerRate:1.95,maxBodyRoll:.068,isLeaningMoto:!1,wheelRadius:.35,halfWidth:1.02},moto:{maxSpeedMs:146/3.6,accel:12,brakeDecel:21,drag:.0038,steerRate:2.35,maxBodyRoll:.45,isLeaningMoto:!0,wheelRadius:.34,halfWidth:.62},coach:{maxSpeedMs:104/3.6,accel:6.2,brakeDecel:14.5,drag:.0052,steerRate:1.48,maxBodyRoll:.088,isLeaningMoto:!1,wheelRadius:.5,halfWidth:1.28}};class Eg{state;spec;speedHistory=[];manualSteerHold=0;userOverrodeForkForJunctionId=-1;constructor(t,e){this.spec=jl[e];const n=t.sample(t.rootEdgeId,0);this.state={edgeId:t.rootEdgeId,roadS:0,selectedBranch:"right",lateralOffset:Ms,headingOffset:0,speedMs:66/3.6,steerAngle:0,wheelSpin:0,bodyRoll:0,bodyPitch:0,position:new N,quaternion:new bn,forward:new N(0,0,-1),roadSample:n,odometerMeters:0,avg5kmKmh:66,throttleApplied:.35,brakingApplied:!1},this.syncWorldPose(t)}setVehicleType(t){this.spec=jl[t],this.state.speedMs=Math.min(this.state.speedMs,this.spec.maxSpeedMs)}selectForkBranch(t,e){this.state.selectedBranch=t,this.userOverrodeForkForJunctionId=e}teleportTo(t,e,n){const i=t.getEdge(e);this.state.edgeId=i.id,this.state.roadS=gt(n,i.minS,Math.max(0,i.length-12)),this.state.lateralOffset=Ms,this.state.headingOffset=0,this.state.steerAngle=0,this.state.bodyRoll=0,this.state.bodyPitch=0,this.state.speedMs=Math.max(this.state.speedMs,52/3.6),this.userOverrodeForkForJunctionId=-1,this.syncWorldPose(t)}resetToRoad(t,e=!1){this.state.lateralOffset=Ms,this.state.headingOffset=0,this.state.steerAngle=0,this.state.bodyRoll=0,this.state.bodyPitch=0,this.userOverrodeForkForJunctionId=-1,e?(this.state.edgeId=t.rootEdgeId,this.state.roadS=0,this.state.odometerMeters=0,this.state.speedMs=66/3.6,this.speedHistory=[]):this.state.speedMs=Math.max(this.state.speedMs,36/3.6),this.syncWorldPose(t)}update(t,e,n,i,o,r){const a=Math.min(t,.05),l=this.state,c=this.spec;let d=!1,h=null,u=!1;const f=e.getEdge(l.edgeId),g=f.endJunctionId,v=f.length-l.roadS;if(r&&this.userOverrodeForkForJunctionId!==g){const q=r.turnsByJunction.get(g);q&&(l.selectedBranch=q)}const m=v<210?.38:.14;i&&Math.abs(n.steer)>.15?(this.manualSteerHold+=a,this.manualSteerHold>m&&(d=!0,i=!1,this.manualSteerHold=0)):this.manualSteerHold=0;const p=f.sample(l.roadS);let y=0,_=n.throttle,x=n.brake;if(i){const q=e.sampleAhead(l.edgeId,l.roadS,14,l.selectedBranch),W=e.sampleAhead(l.edgeId,l.roadS,32,l.selectedBranch),dt=e.sampleAhead(l.edgeId,l.roadS,64,l.selectedBranch),Q=Math.max(Math.abs(p.curvature),Math.abs(q.curvature),Math.abs(W.curvature),Math.abs(dt.curvature)*.85),ft=v<55?(l.selectedBranch==="left"?-1.15:.35)*(1-v/55):0,Dt=Ms+gt(W.curvature*14,-.28,.28)+ft-l.lateralOffset,Ht=gt(Dt*.095,-.26,.26)-l.headingOffset,kt=(p.curvature*.65+q.curvature*.35)*24;y=gt(Ht*2.1+kt,-1,1);const z=gt(122/(1+Q*62),42,c.maxSpeedMs*3.6),le=Math.min(o,z,c.maxSpeedMs*3.6)/3.6;if(n.throttle>.05)_=n.throttle,x=0;else if(n.brake>.05)_=0,x=n.brake;else{const at=le-l.speedMs;at>.35?(_=gt(at*.24,0,.82),x=0):at<-.6?(_=0,x=gt(-at*.14,0,.58)):(_=.08,x=0)}}else y=n.steer;const E=1-Math.exp(-8.5*a);l.steerAngle=zt(l.steerAngle,y,E);const w=l.speedMs,A=gt(l.speedMs/c.maxSpeedMs,0,1),C=_*c.accel*(1-.55*A*A),S=-9.81*p.grade*.45,M=-c.drag*l.speedMs*Math.abs(l.speedMs)-.14*Math.sign(l.speedMs),T=x*c.brakeDecel+(n.handbrake?14:0);let U=C+S+M;l.speedMs>.05?(U-=T,l.speedMs=Math.max(0,l.speedMs+U*a)):x>.2&&!i?l.speedMs=gt(l.speedMs-x*4.5*a,-7,c.maxSpeedMs):l.speedMs=Math.max(0,l.speedMs+Math.max(0,C)*a),l.speedMs=gt(l.speedMs,-7,c.maxSpeedMs);const F=Math.abs(l.speedMs),I=gt(F/7.5,0,1)*(1-.48*A),D=l.steerAngle*c.steerRate*I*Math.sign(l.speedMs||1),O=l.speedMs*Math.cos(l.headingOffset)*a,H=l.speedMs*Math.sin(l.headingOffset)*a;if(l.roadS+=O,l.lateralOffset+=H,l.headingOffset+=(D-p.curvature*l.speedMs)*a,l.headingOffset=gt(l.headingOffset,-.78,.78),!i&&Math.abs(n.steer)<.05&&F>4&&(l.headingOffset*=Math.exp(-.65*a)),l.roadS>=f.length){const q=e.getJunction(f.endJunctionId);if(q){q.expanded||e.expandJunction(q.id),r&&r.targetJunctionId===q.id&&(u=!0);let W=l.selectedBranch;i||(W=l.lateralOffset+l.headingOffset*9.5<.65?"left":"right");const dt=W==="left"?q.leftEdgeId:q.rightEdgeId;if(dt!==null){const Q=l.roadS-f.length;l.edgeId=dt,l.roadS=Q,this.userOverrodeForkForJunctionId=-1,l.selectedBranch=W==="left"?"right":"left",h=e.getEdge(dt)}else l.roadS=f.length}}else if(l.roadS<f.minS)if(f.startJunctionId!==null){const q=e.getJunction(f.startJunctionId);if(q&&q.parentEdgeId!==null){const W=e.getEdge(q.parentEdgeId);l.edgeId=W.id,l.roadS=Math.max(W.minS,W.length+(l.roadS-f.minS))}else l.roadS=f.minS}else l.roadS=f.minS;const P=Pe-c.halfWidth+.28;l.lateralOffset>P?(l.lateralOffset=P,l.headingOffset>0&&(l.headingOffset*=.25),l.speedMs*=Math.max(.86,1-.55*a)):l.lateralOffset<-P&&(l.lateralOffset=-P,l.headingOffset<0&&(l.headingOffset*=.25),l.speedMs*=Math.max(.86,1-.55*a));const k=(l.speedMs-w)/a,V=l.speedMs*D,J=gt(k*.0048,-.045,.045),et=c.isLeaningMoto?gt(-V*.046,-c.maxBodyRoll,c.maxBodyRoll):gt(V*.011,-c.maxBodyRoll,c.maxBodyRoll),xt=1-Math.exp(-7.2*a);for(l.bodyPitch=zt(l.bodyPitch,J,xt),l.bodyRoll=zt(l.bodyRoll,et,xt),l.wheelSpin+=l.speedMs/c.wheelRadius*a,l.odometerMeters+=Math.abs(O),l.throttleApplied=_,l.brakingApplied=x>.12||n.handbrake,this.speedHistory.push({s:l.odometerMeters,speedMs:l.speedMs});this.speedHistory.length>2&&l.odometerMeters-this.speedHistory[0].s>5e3;)this.speedHistory.shift();if(this.speedHistory.length>0){let q=0;const W=Math.max(1,Math.floor(this.speedHistory.length/40));let dt=0;for(let Q=0;Q<this.speedHistory.length;Q+=W)q+=this.speedHistory[Q].speedMs,dt++;l.avg5kmKmh=q/Math.max(1,dt)*3.6}return this.syncWorldPose(e),{disengagedAutosteer:d,enteredEdge:h,arrivedAtTarget:u}}syncWorldPose(t){const e=this.state,n=t.sample(e.edgeId,e.roadS);e.roadSample=n,e.position.copy(n.position).addScaledVector(n.right,e.lateralOffset).addScaledVector(n.up,.05);const i=n.heading+e.headingOffset,o=Math.atan(n.grade),r=new mn(o,-i,n.bankAngle,"YXZ");e.quaternion.setFromEuler(r),e.forward.set(0,0,-1).applyQuaternion(e.quaternion).normalize()}}const va={dawn:6.15,noon:12.6,sunset:17.85,twilight:18.65,night:22.5},oi=[{hour:0,zenith:new G("#04070f"),midSky:new G("#0b1322"),horizon:new G("#182334"),sunColor:new G("#8eb0d8"),fogColor:new G("#101926"),cloudTop:new G("#303d52"),cloudShadow:new G("#131b28"),hemiSky:new G("#2a3e5e"),hemiGround:new G("#141b1e"),sunIntensity:.42,hemiIntensity:.48,exposure:1.05,sunElevationDeg:-26,sunAzimuthDeg:205,starOpacity:1,skyCloudTint:new G("#263245")},{hour:5.1,zenith:new G("#111d36"),midSky:new G("#2c3c5c"),horizon:new G("#9c6b64"),sunColor:new G("#ffaa70"),fogColor:new G("#4a4c62"),cloudTop:new G("#b58d82"),cloudShadow:new G("#363e54"),hemiSky:new G("#5a6a8c"),hemiGround:new G("#232a28"),sunIntensity:.72,hemiIntensity:.62,exposure:1.04,sunElevationDeg:-2,sunAzimuthDeg:78,starOpacity:.42,skyCloudTint:new G("#d89c7f")},{hour:6.15,zenith:new G("#2b5284"),midSky:new G("#7090b2"),horizon:new G("#f4ae70"),sunColor:new G("#ffc47d"),fogColor:new G("#d9a982"),cloudTop:new G("#ffdfc0"),cloudShadow:new G("#7b88a6"),hemiSky:new G("#b4c8e2"),hemiGround:new G("#5f6344"),sunIntensity:2.65,hemiIntensity:1.08,exposure:1.08,sunElevationDeg:11.5,sunAzimuthDeg:68,starOpacity:0,skyCloudTint:new G("#ffd0a2")},{hour:9.2,zenith:new G("#2663b8"),midSky:new G("#6fa6de"),horizon:new G("#c2ddf0"),sunColor:new G("#fff4df"),fogColor:new G("#adcce3"),cloudTop:new G("#fafaf7"),cloudShadow:new G("#8ba3bc"),hemiSky:new G("#99c2ea"),hemiGround:new G("#4d5939"),sunIntensity:2.75,hemiIntensity:1,exposure:1.02,sunElevationDeg:39,sunAzimuthDeg:52,starOpacity:0,skyCloudTint:new G("#ffffff")},{hour:12.6,zenith:new G("#1f5fc2"),midSky:new G("#64a2e3"),horizon:new G("#bedaf0"),sunColor:new G("#fff9ee"),fogColor:new G("#a9cae3"),cloudTop:new G("#fcfcfa"),cloudShadow:new G("#8ea5bc"),hemiSky:new G("#9bc5ee"),hemiGround:new G("#54623c"),sunIntensity:3.05,hemiIntensity:1.08,exposure:1,sunElevationDeg:59,sunAzimuthDeg:18,starOpacity:0,skyCloudTint:new G("#ffffff")},{hour:17.85,zenith:new G("#303c62"),midSky:new G("#8c616a"),horizon:new G("#f29263"),sunColor:new G("#ff9d5c"),fogColor:new G("#cf8a6e"),cloudTop:new G("#ffc49a"),cloudShadow:new G("#5a546d"),hemiSky:new G("#d89c88"),hemiGround:new G("#6b5842"),sunIntensity:2.55,hemiIntensity:1.18,exposure:1.08,sunElevationDeg:9.8,sunAzimuthDeg:-68,starOpacity:.05,skyCloudTint:new G("#ffad84")},{hour:18.65,zenith:new G("#232542"),midSky:new G("#4c476b"),horizon:new G("#8c718c"),sunColor:new G("#b69cc8"),fogColor:new G("#5a5272"),cloudTop:new G("#887c9b"),cloudShadow:new G("#322f4a"),hemiSky:new G("#6a628a"),hemiGround:new G("#24262c"),sunIntensity:.68,hemiIntensity:.64,exposure:1.04,sunElevationDeg:-3.5,sunAzimuthDeg:-82,starOpacity:.36,skyCloudTint:new G("#997f9c")},{hour:22.5,zenith:new G("#050812"),midSky:new G("#0c1424"),horizon:new G("#192536"),sunColor:new G("#90b2da"),fogColor:new G("#111a28"),cloudTop:new G("#324056"),cloudShadow:new G("#141c29"),hemiSky:new G("#2d4264"),hemiGround:new G("#151c1f"),sunIntensity:.44,hemiIntensity:.5,exposure:1.06,sunElevationDeg:-24,sunAzimuthDeg:-135,starOpacity:1,skyCloudTint:new G("#283549")},{hour:24,zenith:new G("#04070f"),midSky:new G("#0b1322"),horizon:new G("#182334"),sunColor:new G("#8eb0d8"),fogColor:new G("#101926"),cloudTop:new G("#303d52"),cloudShadow:new G("#131b28"),hemiSky:new G("#2a3e5e"),hemiGround:new G("#141b1e"),sunIntensity:.42,hemiIntensity:.48,exposure:1.05,sunElevationDeg:-26,sunAzimuthDeg:-155,starOpacity:1,skyCloudTint:new G("#263245")}];class Tg{skyMesh;sunLight;hemiLight;fog;skyMaterial;out={sunDir:new N(.4,.6,-.6),sunColor:new G("#fff4df"),skyColor:new G("#9bc5ee"),cloudTopColor:new G,cloudShadowColor:new G,horizonFogColor:new G,fogDensity:8e-4,nightFactor:0,fogFactor:0,rainFactor:0,autoHeadlightsNeeded:!1};curFogWeight=0;curRainWeight=0;curCloudSeaWeight=1;cZenith=new G;cMid=new G;cHorizon=new G;cSun=new G;cFog=new G;cSkyCloud=new G;cHemiSky=new G;cHemiGround=new G;cOvercast=new G("#6e7b86");cNightFog=new G("#151e2c");constructor(t,e){const n=new Qi(3600,40,24);this.skyMaterial=new gn({side:Ye,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uZenith:{value:new G("#1f5fc2")},uMidSky:{value:new G("#64a2e3")},uHorizon:{value:new G("#bedaf0")},uSunDir:{value:new N(.3,.5,-.8)},uSunColor:{value:new G("#fff5df")},uCloudTint:{value:new G("#ffffff")},uCloudCover:{value:.45},uStarOpacity:{value:0}},vertexShader:`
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
        uniform float uStarOpacity;

        varying vec3 vDir;

        float hash21(vec2 p) {
          p = fract(p * vec2(234.34, 435.345));
          p += dot(p, p + 34.23);
          return fract(p.x * p.y);
        }

        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
            mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          for (int i = 0; i < 4; i++) {
            v += a * vnoise(p);
            p = p * 2.08 + vec2(11.7, 5.3);
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec3 dir = normalize(vDir);
          float elev = clamp(dir.y, -0.35, 1.0);

          // Multi-stop alpine sky gradient
          float tLow = smoothstep(-0.04, 0.24, elev);
          float tHigh = smoothstep(0.16, 0.85, elev);
          vec3 col = mix(uHorizon, uMidSky, tLow);
          col = mix(col, uZenith, tHigh);

          // Horizon warm/cool scattering halo near sun
          vec3 sunDir = normalize(uSunDir);
          float sunDot = max(dot(dir, sunDir), 0.0);
          float sunAbove = smoothstep(-0.18, 0.06, sunDir.y);

          float mieHalo = pow(sunDot, 7.0) * 0.36 + pow(sunDot, 42.0) * 0.55;
          float sunDisc = smoothstep(0.9986, 0.9996, sunDot) * 2.2;
          col += uSunColor * (mieHalo + sunDisc) * sunAbove * (1.0 - uCloudCover * 0.35);

          // High-altitude wispy alpine clouds (catching sunset/dawn coral-gold light!)
          if (elev > 0.015) {
            vec2 cloudUv = dir.xz / (elev + 0.16) * 0.72 + vec2(uTime * 0.0055, uTime * 0.0028);
            float c1 = fbm(cloudUv * 1.45);
            float c2 = fbm(cloudUv * 3.1 - vec2(uTime * 0.007, 0.0));
            float cloudVal = c1 * 0.7 + c2 * 0.3;
            float cloudMask = smoothstep(0.56 - uCloudCover * 0.28, 0.84, cloudVal);
            float horizonFade = smoothstep(0.015, 0.16, elev) * (1.0 - smoothstep(0.75, 0.98, elev) * 0.35);
            vec3 litCloud = mix(uCloudTint * 0.78, uCloudTint * 1.12 + uSunColor * 0.22 * pow(sunDot, 3.0), cloudVal);
            col = mix(col, litCloud, cloudMask * horizonFade * (0.45 + uCloudCover * 0.4));
          }

          // Hehuanshan Dark Sky Park Stars & Diagonal Milky Way band!
          if (uStarOpacity > 0.01 && elev > 0.03) {
            float skyFade = smoothstep(0.03, 0.25, elev) * uStarOpacity * (1.0 - uCloudCover * 0.55);
            // Crisp twinkling star grid in spherical projection
            vec2 starUv = vec2(atan(dir.z, dir.x), asin(clamp(dir.y, -1.0, 1.0))) * 78.0;
            vec2 cell = floor(starUv);
            vec2 local = fract(starUv) - 0.5;
            float rnd = hash21(cell);
            if (rnd > 0.962) {
              float d = length(local);
              float twinkle = 0.65 + 0.35 * sin(uTime * (2.0 + rnd * 5.0) + rnd * 62.0);
              float starBright = smoothstep(0.26, 0.02, d) * ((rnd - 0.962) / 0.038) * twinkle;
              vec3 starTint = mix(vec3(0.82, 0.90, 1.0), vec3(1.0, 0.92, 0.78), fract(rnd * 37.0));
              col += starTint * starBright * skyFade * 1.35;
            }
            // Subtle diagonal Milky Way luminescence arching across the alpine zenith
            float mwPlane = abs(dot(dir, normalize(vec3(0.55, 0.42, 0.72))));
            float mwBand = exp(-mwPlane * 6.5) * fbm(dir.xz * 4.5 + dir.y * 2.0);
            col += vec3(0.24, 0.32, 0.48) * mwBand * skyFade * 0.48;
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `}),this.skyMesh=new St(n,this.skyMaterial),this.skyMesh.frustumCulled=!1,t.add(this.skyMesh),this.sunLight=new Rd(16774623,2.8),this.sunLight.castShadow=e.shadowsEnabled,this.sunLight.shadow.mapSize.set(e.shadowMapSize,e.shadowMapSize),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=260;const i=62;this.sunLight.shadow.camera.left=-i,this.sunLight.shadow.camera.right=i,this.sunLight.shadow.camera.top=i,this.sunLight.shadow.camera.bottom=-i,this.sunLight.shadow.bias=-5e-4,t.add(this.sunLight),t.add(this.sunLight.target),this.hemiLight=new bd(10208750,5069371,.95),t.add(this.hemiLight),this.fog=new Ca(11127523,88e-5),t.fog=this.fog}applyQuality(t){this.sunLight.castShadow=t.shadowsEnabled,this.sunLight.shadow.mapSize.width!==t.shadowMapSize&&(this.sunLight.shadow.mapSize.set(t.shadowMapSize,t.shadowMapSize),this.sunLight.shadow.map&&(this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null))}update(t,e,n,i,o,r){const a=(n%24+24)%24;let l=oi[0],c=oi[1];for(let A=0;A<oi.length-1;A++)if(a>=oi[A].hour&&a<=oi[A+1].hour){l=oi[A],c=oi[A+1];break}const d=Math.max(.001,c.hour-l.hour),h=Yt(0,1,(a-l.hour)/d),u=1-Math.exp(-2.2*Math.min(t,.1));this.curFogWeight=zt(this.curFogWeight,i==="fog"?1:0,u),this.curRainWeight=zt(this.curRainWeight,i==="rain"?1:0,u),this.curCloudSeaWeight=zt(this.curCloudSeaWeight,i==="cloudsea"?1:0,u),this.cZenith.copy(l.zenith).lerp(c.zenith,h),this.cMid.copy(l.midSky).lerp(c.midSky,h),this.cHorizon.copy(l.horizon).lerp(c.horizon,h),this.cSun.copy(l.sunColor).lerp(c.sunColor,h),this.cFog.copy(l.fogColor).lerp(c.fogColor,h),this.cSkyCloud.copy(l.skyCloudTint).lerp(c.skyCloudTint,h),this.cHemiSky.copy(l.hemiSky).lerp(c.hemiSky,h),this.cHemiGround.copy(l.hemiGround).lerp(c.hemiGround,h),this.out.cloudTopColor.copy(l.cloudTop).lerp(c.cloudTop,h),this.out.cloudShadowColor.copy(l.cloudShadow).lerp(c.cloudShadow,h);const f=Vi.degToRad(zt(l.sunElevationDeg,c.sunElevationDeg,h)),g=Vi.degToRad(zt(l.sunAzimuthDeg,c.sunAzimuthDeg,h)),v=zt(l.starOpacity,c.starOpacity,h),m=gt(Yt(8,-8,Vi.radToDeg(f)),0,1),p=gt(this.curFogWeight*.72+this.curRainWeight*.78,0,.85),y=this.cOvercast.clone().lerp(this.cNightFog,m*.88);this.cZenith.lerp(y,p*.75),this.cMid.lerp(y,p*.75),this.cHorizon.lerp(y,p*.65),this.cFog.lerp(y,p*.7),this.out.cloudTopColor.lerp(y,p*.45);const _=f>-.05?Math.max(.08,f):.62;this.out.sunDir.set(Math.sin(g)*Math.cos(_),Math.sin(_),-Math.cos(g)*Math.cos(_)).normalize(),this.skyMesh.position.copy(o);const x=this.skyMaterial.uniforms;x.uTime.value=e,x.uZenith.value.copy(this.cZenith),x.uMidSky.value.copy(this.cMid),x.uHorizon.value.copy(this.cHorizon),x.uSunDir.value.set(Math.sin(g)*Math.cos(f),Math.sin(f),-Math.cos(g)*Math.cos(f)),x.uSunColor.value.copy(this.cSun),x.uCloudTint.value.copy(this.cSkyCloud),x.uCloudCover.value=gt(.32+this.curCloudSeaWeight*.24+this.curFogWeight*.45+this.curRainWeight*.55,.2,.95),x.uStarOpacity.value=v*(1-p*.85);const E=1-p*.55;this.sunLight.color.copy(this.cSun),this.sunLight.intensity=zt(l.sunIntensity,c.sunIntensity,h)*E,this.sunLight.position.copy(o).addScaledVector(this.out.sunDir,110),this.sunLight.target.position.copy(o),this.sunLight.target.updateMatrixWorld(),this.hemiLight.color.copy(this.cHemiSky),this.hemiLight.groundColor.copy(this.cHemiGround),this.hemiLight.intensity=zt(l.hemiIntensity,c.hemiIntensity,h)*(1-this.curRainWeight*.22);const w=68e-5+this.curCloudSeaWeight*62e-5+this.curRainWeight*.002+this.curFogWeight*.0074+m*55e-5;return this.fog.color.copy(this.cFog),this.fog.density=w,r.toneMappingExposure=zt(l.exposure,c.exposure,h),this.out.sunColor.copy(this.cSun),this.out.skyColor.copy(this.cMid),this.out.horizonFogColor.copy(this.cFog),this.out.fogDensity=w,this.out.nightFactor=m,this.out.fogFactor=this.curFogWeight,this.out.rainFactor=this.curRainWeight,this.out.autoHeadlightsNeeded=m>.34||this.curFogWeight>.45||this.curRainWeight>.5,this.out}dispose(){this.skyMesh.geometry.dispose(),this.skyMaterial.dispose()}}function Ag(s){const t=[],e=new Map,n=new Map,i=new Map,o=new Map,r=new Map,a=(T,U=!0,F=!1)=>(T.colorSpace=U?Be:Nn,T.anisotropy=Math.min(16,s),F&&(T.wrapS=As,T.wrapT=As),T.needsUpdate=!0,t.push(T),T),{roadColor:l,roadRoughness:c,roadBump:d}=Cg(a),h=Rg(a),u=Fg(a),f=Ug(a),g=Lg(a),v=Ig(a),m=Ql(a,1),p=Ql(a,-1),y=Og(a),_=Bg(a),x=Gg(a),E=Hg(a);return{roadColor:l,roadRoughness:c,roadBump:d,roadStencil14A:h,terrainDetail:u,retainingWall:f,tunnelLiner:g,tunnelClearanceSign:v,chevronRight:m,chevronLeft:p,goreChevron:y,cloudPuff:_,lightGlow:x,headlightBeam:E,getKmSignTexture:(T,U="台14甲")=>{const F=`${U}:${T}`,I=e.get(F);if(I)return I;const D=Ng(a,T,U);return e.set(F,D),D},getAltitudeSignTexture:T=>{const U=n.get(T);if(U)return U;const F=kg(a,T);return n.set(T,F),F},getBridgePlaqueTexture:T=>{const U=i.get(T);if(U)return U;const F=Pg(a,T);return i.set(T,F),F},getTunnelPlaqueTexture:(T,U)=>{const F=`${T}:${Math.round(U)}`,I=o.get(F);if(I)return I;const D=Dg(a,T,Math.round(U));return o.set(F,D),D},getForkGantryTexture:(T,U,F,I,D)=>{const O=`${T}|${U}|${F}|${I}|${D}`,H=r.get(O);if(H)return H;const P=zg(a,T,U,F,I,D);return r.set(O,P),P},dispose:()=>{for(const T of t)T.dispose()}}}function Cg(s){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d"),o=document.createElement("canvas");o.width=512,o.height=512;const r=o.getContext("2d"),a=document.createElement("canvas");a.width=512,a.height=512;const l=a.getContext("2d");i.fillStyle="#5c6167",i.fillRect(0,0,512,512),r.fillStyle="#c8c8c8",r.fillRect(0,0,512,512),l.fillStyle="#808080",l.fillRect(0,0,512,512);const c=i.createLinearGradient(0,0,26,0);c.addColorStop(0,"rgba(98, 92, 82, 0.55)"),c.addColorStop(1,"rgba(98, 92, 82, 0)"),i.fillStyle=c,i.fillRect(0,0,26,512);const d=i.createLinearGradient(512,0,486,0);d.addColorStop(0,"rgba(98, 92, 82, 0.55)"),d.addColorStop(1,"rgba(98, 92, 82, 0)"),i.fillStyle=d,i.fillRect(486,0,26,512);const h=p=>{const y=i.createLinearGradient(p-42,0,p+42,0);y.addColorStop(0,"rgba(20, 22, 26, 0)"),y.addColorStop(.5,"rgba(22, 24, 28, 0.22)"),y.addColorStop(1,"rgba(20, 22, 26, 0)"),i.fillStyle=y,i.fillRect(p-42,0,84,512);const _=r.createLinearGradient(p-38,0,p+38,0);_.addColorStop(0,"rgba(155, 155, 155, 0)"),_.addColorStop(.5,"rgba(140, 140, 140, 0.45)"),_.addColorStop(1,"rgba(155, 155, 155, 0)"),r.fillStyle=_,r.fillRect(p-38,0,76,512)};h(512*.22),h(512*.36),h(512*.64),h(512*.78);let u=1337;const f=()=>(u=u*1664525+1013904223>>>0,u/4294967296),g=i.getImageData(0,0,512,512),v=l.getImageData(0,0,512,512),m=r.getImageData(0,0,512,512);for(let p=0;p<g.data.length;p+=4){const y=(f()-.5)*28,_=(f()-.5)*14;g.data[p]=Math.min(255,Math.max(0,g.data[p]+y)),g.data[p+1]=Math.min(255,Math.max(0,g.data[p+1]+y)),g.data[p+2]=Math.min(255,Math.max(0,g.data[p+2]+y));const x=Math.min(255,Math.max(0,128+y*2.1+_));v.data[p]=x,v.data[p+1]=x,v.data[p+2]=x;const E=Math.min(255,Math.max(95,m.data[p]+y*.9));m.data[p]=E,m.data[p+1]=E,m.data[p+2]=E}i.putImageData(g,0,0),l.putImageData(v,0,0),r.putImageData(m,0,0),i.fillStyle="rgba(218, 92, 68, 0.88)",i.fillRect(24,0,8,512),i.fillRect(480,0,8,512),i.fillStyle="rgba(232, 174, 36, 0.92)",i.fillRect(512*.5-11,0,7,512),i.fillRect(512*.5+4,0,7,512),i.strokeStyle="rgba(34, 37, 40, 0.36)",i.lineWidth=2;for(let p=0;p<6;p++){i.beginPath();let y=f()*512,_=f()*512;i.moveTo(y,_);for(let x=0;x<5;x++)y+=(f()-.5)*48,_+=f()*32,i.lineTo(y,_);i.stroke()}i.fillStyle="rgba(84, 88, 92, 0.32)";for(let p=0;p<240;p++){const y=f()<.5?245+f()*22:f()<.5?24+f()*8:480+f()*8,_=f()*512;i.fillRect(y,_,1+f()*2,1+f()*3)}return r.fillStyle="rgba(130, 130, 130, 0.6)",r.fillRect(24,0,8,512),r.fillRect(480,0,8,512),r.fillRect(512*.5-11,0,7,512),r.fillRect(512*.5+4,0,7,512),{roadColor:s(new Ae(n),!0,!0),roadRoughness:s(new Ae(o),!1,!0),roadBump:s(new Ae(a),!1,!0)}}function Rg(s){const t=document.createElement("canvas");t.width=256,t.height=768;const e=t.getContext("2d");e.clearRect(0,0,256,768),e.save(),e.fillStyle="rgba(232, 234, 232, 0.78)",e.strokeStyle="rgba(28, 32, 36, 0.42)",e.lineWidth=5,e.textAlign="center",e.textBaseline="middle";const n=["線","甲","14","台"],i=[110,290,480,660];for(let o=0;o<n.length;o++)e.save(),e.translate(128,i[o]),e.scale(1,1.48),e.font=n[o]==="14"?'700 94px "Barlow Semi Condensed", sans-serif':'700 98px "Noto Sans TC", sans-serif',e.strokeText(n[o],0,0),e.fillText(n[o],0,0),e.restore();return e.restore(),s(new Ae(t),!0,!1)}function Pg(s,t){const e=document.createElement("canvas");e.width=384,e.height=128;const n=e.getContext("2d");return n.fillStyle="#e7e9e6",n.fillRect(0,0,384,128),n.strokeStyle="#1f5a96",n.lineWidth=10,n.strokeRect(8,8,368,112),n.fillStyle="#1a232b",n.textAlign="center",n.textBaseline="middle",n.font='700 54px "Noto Sans TC", sans-serif',n.fillText(t,192,66),s(new Ae(e),!0,!1)}function Lg(s){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");i.fillStyle="#3a3f42",i.fillRect(0,0,512,512);const o=i.createLinearGradient(0,0,0,512);o.addColorStop(0,"rgba(20, 22, 24, 0)"),o.addColorStop(.5,"rgba(16, 18, 20, 0.44)"),o.addColorStop(1,"rgba(20, 22, 24, 0)"),i.fillStyle=o,i.fillRect(0,0,512,512);let r=9187;const a=()=>(r=r*1664525+1013904223>>>0,r/4294967296);for(let c=0;c<160;c++){const d=a()*512,h=a()*512,u=8+a()*26;i.fillStyle=c%2===0?"rgba(24, 28, 30, 0.14)":"rgba(92, 98, 102, 0.1)",i.beginPath(),i.arc(d,h,u,0,Math.PI*2),i.fill()}i.strokeStyle="rgba(20, 23, 25, 0.55)",i.lineWidth=4;for(let c=0;c<512;c+=128)i.beginPath(),i.moveTo(c,0),i.lineTo(c,512),i.stroke();const l=104;i.fillStyle="#c8cec9",i.fillRect(0,0,512,l),i.fillRect(0,512-l,512,l),i.strokeStyle="rgba(96, 104, 102, 0.35)",i.lineWidth=1.5;for(let c=0;c<512;c+=32)i.beginPath(),i.moveTo(c,0),i.lineTo(c,l),i.moveTo(c,512-l),i.lineTo(c,512),i.stroke();for(let c=26;c<l;c+=26)i.beginPath(),i.moveTo(0,c),i.lineTo(512,c),i.moveTo(0,512-c),i.lineTo(512,512-c),i.stroke();return i.fillStyle="#d29c30",i.fillRect(0,l-7,512,7),i.fillRect(0,512-l,512,7),s(new Ae(n),!0,!0)}function Dg(s,t,e){const n=document.createElement("canvas");n.width=512,n.height=144;const i=n.getContext("2d");return i.fillStyle="#176643",i.fillRect(0,0,512,144),i.strokeStyle="#eef4f0",i.lineWidth=8,i.strokeRect(8,8,496,128),i.fillStyle="#ffffff",i.textAlign="center",i.textBaseline="middle",i.font='700 54px "Noto Sans TC", sans-serif',i.fillText(t,206,74),i.fillStyle="rgba(255, 255, 255, 0.35)",i.fillRect(358,26,3,92),i.fillStyle="#f6d66b",i.font='700 36px "Barlow Semi Condensed", sans-serif',i.fillText(`${e}M`,432,58),i.fillStyle="#dff2e8",i.font='600 20px "Noto Sans TC", sans-serif',i.fillText("請開頭燈",432,98),s(new Ae(n),!0,!1)}function Ig(s){const t=document.createElement("canvas");t.width=256,t.height=144;const e=t.getContext("2d");return e.fillStyle="#f2be22",e.fillRect(0,0,256,144),e.strokeStyle="#1a1d20",e.lineWidth=10,e.strokeRect(8,8,240,128),e.fillStyle="#15181a",e.textAlign="center",e.textBaseline="middle",e.font='700 34px "Noto Sans TC", sans-serif',e.fillText("限高",128,46),e.font='700 52px "Barlow Semi Condensed", sans-serif',e.fillText("4.2 M",128,98),s(new Ae(t),!0,!1)}function Fg(s){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),i=n.createImageData(256,256);let o=4201;const r=()=>(o=o*1664525+1013904223>>>0,o/4294967296);for(let l=0;l<256;l++)for(let c=0;c<256;c++){const d=(l*256+c)*4,h=Math.sin(l/256*Math.PI*16+Math.sin(c/256*Math.PI*4)*1.4)*20,u=(r()-.5)*44,f=Math.min(255,Math.max(0,128+h+u));i.data[d]=f,i.data[d+1]=f,i.data[d+2]=f,i.data[d+3]=255}n.putImageData(i,0,0);const a=s(new Ae(e),!1,!0);return a.repeat.set(8,8),a}function Ug(s){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.fillStyle="#7e837f",n.fillRect(0,0,256,256);for(let o=0;o<42;o++){const r=o*59%256,a=o*83%256,l=18+o%24;n.fillStyle=o%3===0?"rgba(66, 76, 58, 0.22)":"rgba(92, 95, 90, 0.2)",n.beginPath(),n.arc(r,a,l,0,Math.PI*2),n.fill()}n.strokeStyle="rgba(46, 50, 48, 0.36)",n.lineWidth=3,n.beginPath(),n.moveTo(0,128),n.lineTo(256,128),n.moveTo(128,0),n.lineTo(128,256),n.stroke(),n.fillStyle="rgba(28, 32, 30, 0.65)";for(const[o,r]of[[64,188],[192,188],[64,68],[192,68]])n.beginPath(),n.arc(o,r,5.5,0,Math.PI*2),n.fill();const i=s(new Ae(e),!0,!0);return i.repeat.set(2,1),i}function Ql(s,t){const e=document.createElement("canvas");e.width=192,e.height=256;const n=e.getContext("2d");return n.fillStyle="#f2b818",n.fillRect(0,0,192,256),n.strokeStyle="#181a1c",n.lineWidth=8,n.strokeRect(8,8,176,240),n.fillStyle="#151719",n.save(),n.translate(96,128),n.scale(t,1),n.beginPath(),n.moveTo(-42,-88),n.lineTo(10,-88),n.lineTo(60,0),n.lineTo(10,88),n.lineTo(-42,88),n.lineTo(8,0),n.closePath(),n.fill(),n.restore(),s(new Ae(e),!0,!1)}function Ng(s,t,e="台14甲"){const n=document.createElement("canvas");n.width=256,n.height=384;const i=n.getContext("2d");i.fillStyle="#eef1ee",i.fillRect(0,0,256,384),i.strokeStyle="#1d6b45",i.lineWidth=14,i.strokeRect(10,10,236,364);const o=e.startsWith("投");i.fillStyle=o?"#2a7b4f":"#1b5da3",i.beginPath(),i.moveTo(56,44),i.lineTo(200,44),i.lineTo(212,74),i.quadraticCurveTo(212,165,128,196),i.quadraticCurveTo(44,165,44,74),i.closePath(),i.fill(),i.strokeStyle="#ffffff",i.lineWidth=5,i.stroke();const r=e.slice(0,1),a=e.slice(1).replace("線","");return i.fillStyle="#ffffff",i.textAlign="center",i.textBaseline="middle",i.font='700 32px "Noto Sans TC", sans-serif',i.fillText(r,128,86),i.font='700 50px "Barlow Semi Condensed", sans-serif',i.fillText(a,128,142),i.fillStyle="#1a2024",i.font='700 78px "Barlow Semi Condensed", sans-serif',i.fillText(`${t}K`,128,286),i.fillStyle="#4e5b61",i.font='600 24px "Noto Sans TC", sans-serif',i.fillText("中央山脈公路",128,342),s(new Ae(n),!0,!1)}function Og(s){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#f2b818",e.fillRect(0,0,256,256),e.strokeStyle="#181a1c",e.lineWidth=10,e.strokeRect(8,8,240,240),e.fillStyle="#16181a";for(let n=32;n<240;n+=64)e.beginPath(),e.moveTo(128,n),e.lineTo(232,n+54),e.lineTo(232,n+82),e.lineTo(128,n+28),e.lineTo(24,n+82),e.lineTo(24,n+54),e.closePath(),e.fill();return s(new Ae(t),!0,!1)}function zg(s,t,e,n,i,o){const l=document.createElement("canvas");l.width=1024,l.height=288;const c=l.getContext("2d");c.fillStyle="#146441",c.fillRect(0,0,1024,288),c.strokeStyle="#f2f6f3",c.lineWidth=10,c.strokeRect(10,10,1004,268),c.fillStyle="rgba(255, 255, 255, 0.42)",c.fillRect(1024*.5-2,74,4,190),c.fillStyle="rgba(10, 38, 24, 0.48)",c.fillRect(15,15,994,56),c.fillStyle="#f7d874",c.textAlign="center",c.textBaseline="middle",c.font='700 32px "Noto Sans TC", sans-serif',c.fillText(`前方岔路 · ${t}`,1024*.5,44);const d=(h,u,f,g)=>{c.fillStyle=f.startsWith("投")?"#26784b":"#1b5da3",c.strokeStyle="#ffffff",c.lineWidth=4,c.beginPath(),c.roundRect(h-196,102,136,62,14),c.fill(),c.stroke(),c.fillStyle="#ffffff",c.textAlign="center",c.textBaseline="middle",c.font='700 34px "Noto Sans TC", sans-serif',c.fillText(f,h-128,135),c.textAlign="left",c.font='700 52px "Noto Sans TC", sans-serif',c.fillText(g,h-42,136),c.fillStyle="#ffffff",c.textAlign="center",c.font='700 56px "Noto Sans TC", sans-serif',c.fillText(u,h,224)};return d(1024*.25,"↖ 左線",e,n),d(1024*.75,"右線 ↗",i,o),s(new Ae(l),!0,!1)}function kg(s,t){const e=document.createElement("canvas");e.width=512,e.height=256;const n=e.getContext("2d");n.fillStyle="#252b29",n.fillRect(0,0,512,256),n.strokeStyle="#d4b472",n.lineWidth=8,n.strokeRect(14,14,484,228),n.strokeStyle="#e8a825",n.lineWidth=4,n.beginPath(),n.moveTo(192,68),n.lineTo(232,36),n.lineTo(256,56),n.lineTo(286,32),n.lineTo(320,68),n.stroke(),n.fillStyle="#f2f4f2",n.textAlign="center",n.textBaseline="middle";const i=t>=3250?"武嶺稜線 · 海拔":"台14甲 · 海拔";return n.font='600 32px "Noto Sans TC", sans-serif',n.fillText(i,256,108),n.fillStyle="#f5c242",n.font='700 76px "Barlow Semi Condensed", sans-serif',n.fillText(`${t} M`,256,178),s(new Ae(e),!0,!1)}function Bg(s){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),i=[{x:128,y:132,r:92,a:.42},{x:92,y:126,r:70,a:.36},{x:168,y:128,r:72,a:.36},{x:126,y:102,r:66,a:.34}];for(const o of i){const r=n.createRadialGradient(o.x,o.y,o.r*.1,o.x,o.y,o.r);r.addColorStop(0,`rgba(255, 255, 255, ${o.a})`),r.addColorStop(.55,`rgba(250, 252, 255, ${o.a*.55})`),r.addColorStop(1,"rgba(255, 255, 255, 0)"),n.fillStyle=r,n.fillRect(0,0,256,256)}return s(new Ae(e),!0,!1)}function Gg(s){const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d"),i=n.createRadialGradient(64,64,2,64,64,64);return i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.25,"rgba(255, 248, 232, 0.65)"),i.addColorStop(.6,"rgba(255, 238, 200, 0.18)"),i.addColorStop(1,"rgba(255, 238, 200, 0)"),n.fillStyle=i,n.fillRect(0,0,128,128),s(new Ae(e),!0,!1)}function Hg(s){const n=document.createElement("canvas");n.width=256,n.height=512;const i=n.getContext("2d"),o=i.createRadialGradient(256*.5,512*.92,12,256*.5,512*.55,512*.56);return o.addColorStop(0,"rgba(255, 248, 228, 0.95)"),o.addColorStop(.32,"rgba(255, 245, 220, 0.58)"),o.addColorStop(.68,"rgba(240, 236, 224, 0.18)"),o.addColorStop(1,"rgba(240, 236, 224, 0)"),i.save(),i.beginPath(),i.moveTo(256*.42,512),i.lineTo(256*.04,512*.06),i.quadraticCurveTo(256*.5,-512*.04,256*.96,512*.06),i.lineTo(256*.58,512),i.closePath(),i.clip(),i.fillStyle=o,i.fillRect(0,0,256,512),i.restore(),s(new Ae(n),!0,!1)}const Ts=80,tc=["合歡溪橋","昆陽溪橋","碧綠溪橋","塔次基里橋","鳶峰溪橋","白楊溪橋","慈恩溪橋"];class Vg{key;edgeId;chunkIndex;sStart;sEnd;centerPos;group=new ee;ownedGeometries=[];ownedMaterials=[];constructor(t,e,n,i){this.edgeId=t.id,this.chunkIndex=e,this.key=`${t.id}:${e}`,this.sStart=Math.max(t.minS,e*Ts),this.sEnd=Math.min(t.length,(e+1)*Ts);const o=t.sample((this.sStart+this.sEnd)*.5);this.centerPos=o.position.clone(),!(this.sEnd-this.sStart<1)&&(this.buildRoadRibbon(t,n),this.buildTunnels(t,n,i),this.buildBarriersAndBridges(t,n,i),this.buildTaiwanRoadProps(t,n,i))}getOpenIntervals(t,e=-1e9,n=.6){const i=Math.max(this.sStart,e);if(this.sEnd-i<1.2)return[];let o=[[i,this.sEnd]];for(const r of t.tunnels){const a=r.sEnter-n,l=r.sExit+n;if(l<=i||a>=this.sEnd)continue;const c=[];for(const[d,h]of o)l<=d||a>=h?c.push([d,h]):(d<a&&c.push([d,a]),l<h&&c.push([l,h]));o=c}return o.filter(([r,a])=>a-r>=1.4)}buildRoadRibbon(t,e){const n=this.sEnd-this.sStart,i=Math.max(6,Math.ceil(n/2)),o=Pe,r=Pe+.55,a=4,l=(i+1)*a,c=new Float32Array(l*3),d=new Float32Array(l*2),h=[],u=t.sample(this.sStart);for(let v=0;v<=i;v++){const m=zt(this.sStart,this.sEnd,v/i);t.sample(m,u);const p=m/16,y=t.branchSide==="right"&&m<34?(1-m/34)*.014:0,_=[-r,-o,o,r],x=[-.22+y,.05+y,.05+y,-.22+y],E=[0,.03,.97,1];for(let w=0;w<a;w++){const A=v*a+w,C=_[w],S=x[w];c[A*3]=u.position.x+u.right.x*C+u.up.x*S,c[A*3+1]=u.position.y+u.right.y*C+u.up.y*S,c[A*3+2]=u.position.z+u.right.z*C+u.up.z*S,d[A*2]=E[w],d[A*2+1]=p}if(v<i){const w=v*a,A=(v+1)*a;for(let C=0;C<a-1;C++){const S=w+C,M=w+C+1,T=A+C,U=A+C+1;h.push(S,M,T,M,U,T)}}}const f=new Me;f.setAttribute("position",new fe(c,3)),f.setAttribute("uv",new fe(d,2)),f.setIndex(h),f.computeVertexNormals(),this.ownedGeometries.push(f);const g=new St(f,e.roadMaterial);if(g.receiveShadow=!0,this.group.add(g),t.route.code==="台14甲"&&this.chunkIndex>=0&&this.chunkIndex%2===0){const v=this.sStart+Math.min(28,n*.5);v>42&&v<t.length-30&&t.sample(v).tunnelFactor<.1&&this.placeRoadStencil14A(t,v,e)}}buildTunnels(t,e,n){const i=t.sample(this.sStart),o=[{u:-4.35,y:-.35},{u:-4.35,y:1.25},{u:-4.35,y:2.55}],r=12;for(let l=1;l<r;l++){const c=Math.PI-l/r*Math.PI;o.push({u:Math.cos(c)*4.35,y:2.55+Math.sin(c)*3.45})}o.push({u:4.35,y:2.55},{u:4.35,y:1.25},{u:4.35,y:-.35});const a=o.map(l=>{const c=Math.max(0,l.y-2.55),d=Math.hypot(l.u,c)||1;return{u:l.u+l.u/d*.62,y:l.y<=0?-.55:l.y+c/d*.62}});for(const l of t.tunnels){if(l.sExit<this.sStart-2||l.sEnter>this.sEnd+2)continue;const c=Math.max(this.sStart,l.sEnter-.6),d=Math.min(this.sEnd,l.sExit+.6);if(d-c>=1){const h=Math.max(4,Math.ceil((d-c)/3.2));this.buildRangeExtrudedRibbon(t,c,d,h,0,o,e.tunnelLinerMaterial,.085),this.buildRangeExtrudedRibbon(t,c,d,h,0,a,e.tunnelLightFixtureMaterial,.06);for(const v of[-1,1])this.buildRangeExtrudedRibbon(t,c,d,h,0,[{u:v*(Pe+.02),y:-.15},{u:v*(Pe+.05),y:.34},{u:v*4.38,y:.34},{u:v*4.38,y:-.15}],e.concreteCurbMaterial);const u=Math.ceil((c+4)/14)*14,f=[],g=[];for(let v=u;v<=d-3;v+=14){t.sample(v,i);const m=i.tangent.clone().negate(),p=new ne().makeBasis(i.right,i.up,m),y=i.position.clone().addScaledVector(i.up,5.82);f.push({pos:y,basis:p});for(const _ of[-1,1]){const x=i.position.clone().addScaledVector(i.right,_*4.24).addScaledVector(i.up,1.18);g.push(p.clone().setPosition(x))}}if(f.length>0){const v=new Vt(.42,.14,2.35),m=new Vt(.32,.06,2.15);this.ownedGeometries.push(v,m);const p=new Un(v,e.tunnelLightFixtureMaterial,f.length),y=new Un(m,e.tunnelLightEmissiveMaterial,f.length);for(let _=0;_<f.length;_++){const x=f[_];p.setMatrixAt(_,x.basis.clone().setPosition(x.pos));const E=x.pos.clone().add(new N(0,-.075,0));y.setMatrixAt(_,x.basis.clone().setPosition(E))}p.instanceMatrix.needsUpdate=!0,y.instanceMatrix.needsUpdate=!0,this.group.add(p,y)}if(g.length>0){const v=new Vt(.06,.28,.72);this.ownedGeometries.push(v);const m=new Un(v,e.tunnelMarkerMaterial,g.length);for(let p=0;p<g.length;p++)m.setMatrixAt(p,g[p]);m.instanceMatrix.needsUpdate=!0,this.group.add(m)}}l.sEnter>=this.sStart&&l.sEnter<this.sEnd&&this.placeTunnelPortal(t,l.name,l.length,l.sEnter,!0,e,n),l.sExit>=this.sStart&&l.sExit<this.sEnd&&this.placeTunnelPortal(t,l.name,l.length,l.sExit,!1,e,n)}}placeTunnelPortal(t,e,n,i,o,r,a){const l=t.sample(i),c=new ee;c.position.copy(l.position);const d=o?l.right.clone():l.right.clone().negate(),h=l.up.clone(),u=o?l.tangent.clone().negate():l.tangent.clone(),f=new ne().makeBasis(d,h,u);c.quaternion.setFromRotationMatrix(f);const g=new Ki;g.moveTo(-8.6,-1.6),g.lineTo(8.6,-1.6),g.lineTo(8.6,5.8),g.lineTo(6.6,7.6),g.lineTo(-6.6,7.6),g.lineTo(-8.6,5.8),g.closePath();const v=new da;v.moveTo(-4.32,-1.6),v.lineTo(-4.32,2.55);const m=16;for(let U=1;U<=m;U++){const F=Math.PI-U/m*Math.PI;v.lineTo(Math.cos(F)*4.32,2.55+Math.sin(F)*3.44)}v.lineTo(4.32,-1.6),v.closePath(),g.holes.push(v);const p=new gi(g,{depth:6.4,bevelEnabled:!1,curveSegments:12});p.translate(0,0,-6.25),this.ownedGeometries.push(p);const y=new St(p,r.tunnelPortalMaterial);y.receiveShadow=!0,y.castShadow=!0,c.add(y);const _=new Vt(14.2,.52,6.8);this.ownedGeometries.push(_);const x=new St(_,r.bridgeConcreteMaterial);x.position.set(0,7.55,-2.95),c.add(x);const E=new Vt(.9,6.4,3.6);this.ownedGeometries.push(E);for(const U of[-1,1]){const F=new St(E,r.tunnelPortalMaterial);F.position.set(U*5.65,2.2,1.35),F.rotation.y=U*-.28,c.add(F)}const w=a.getTunnelPlaqueTexture(e,n),A=new Ot({map:w,emissiveMap:w,emissive:new G("#d8f8e4"),emissiveIntensity:.24,roughness:.42});this.ownedMaterials.push(A);const C=new Vt(3.55,.96,.12);this.ownedGeometries.push(C);const S=new St(C,A);S.position.set(-.75,6.68,.24),c.add(S);const M=new Vt(1.48,.84,.12);this.ownedGeometries.push(M);const T=new St(M,r.tunnelClearanceMaterial);T.position.set(2.55,6.68,.24),c.add(T),this.group.add(c)}placeRoadStencil14A(t,e,n){const l=new Float32Array(42),c=new Float32Array(28),d=[],h=t.sample(e);for(let g=0;g<=6;g++){const v=g/6,m=e-8.4*.5+v*8.4;t.sample(m,h);for(let p=0;p<2;p++){const y=Ms+(p===0?-1.12:1.12),_=g*2+p;l[_*3]=h.position.x+h.right.x*y+h.up.x*.075,l[_*3+1]=h.position.y+h.right.y*y+h.up.y*.075,l[_*3+2]=h.position.z+h.right.z*y+h.up.z*.075,c[_*2]=p,c[_*2+1]=v}if(g<6){const p=g*2,y=(g+1)*2;d.push(p,p+1,y,p+1,y+1,y)}}const u=new Me;u.setAttribute("position",new fe(l,3)),u.setAttribute("uv",new fe(c,2)),u.setIndex(d),u.computeVertexNormals(),this.ownedGeometries.push(u);const f=new St(u,n.roadStencilMaterial);f.receiveShadow=!0,this.group.add(f)}buildBarriersAndBridges(t,e,n){const o=t.sample((this.sStart+this.sEnd)*.5).cliffSide>=0?1:-1,r=-o,a=t.branchSide==="left"?1:t.branchSide==="right"?-1:0,l=o===a?38:-1e9,c=r===a?38:-1e9,d=this.getOpenIntervals(t,l,.4),h=this.getOpenIntervals(t,c,.4),u=t.sample(this.sStart);let f=-1,g=-1;for(let _=this.sStart;_<=this.sEnd;_+=4)t.sample(_,u),u.bridgeFactor>.35&&u.tunnelFactor<.1&&_>34&&_<t.length-20&&(f<0&&(f=_),g=_);if(f>=0&&g-f>=8){const _=Math.max(4,Math.ceil((g-f)/4));this.buildRangeExtrudedRibbon(t,f,g,_,0,[{u:-4.25,y:-.02},{u:-4.12,y:-1.25},{u:Pe+.42,y:-1.25},{u:Pe+.55,y:-.02}],e.bridgeConcreteMaterial);for(const x of[-1,1])this.buildRangeExtrudedRibbon(t,f,g,_,x*(Pe+.38),[{u:-.16*x,y:-.2},{u:-.14*x,y:.94},{u:.16*x,y:.94},{u:.18*x,y:-.2}],e.bridgeConcreteMaterial);for(let x=f+8;x<g-4;x+=18){t.sample(x,u);const E=Math.max(10,u.bridgeClearance+12),w=new Te(.62,.78,E,10);this.ownedGeometries.push(w);for(const A of[-1,1]){const C=new St(w,e.bridgeConcreteMaterial);C.position.copy(u.position).addScaledVector(u.right,A*2.45).addScaledVector(u.up,-E*.5-.6),this.group.add(C)}}if(f>this.sStart+2){const x=Math.abs(Math.floor((t.id*7+f)/120)),E=tc[x%tc.length],w=n.getBridgePlaqueTexture(E),A=new Ot({map:w,roughness:.45});this.ownedMaterials.push(A),t.sample(f+1.5,u);const C=new ee;C.position.copy(u.position).addScaledVector(u.right,Pe+.65).addScaledVector(u.up,1.32),C.rotation.y=-u.heading-.12;const S=new Vt(1.18,.42,.06),M=new Te(.04,.04,.6,6);this.ownedGeometries.push(S,M);const T=new St(S,A),U=new St(M,e.signPostMaterial);U.position.set(0,-.35,-.04),C.add(T,U),this.group.add(C)}}const m=(Pe+.42)*o;for(const[_,x]of d){const E=Math.max(2,Math.ceil((x-_)/4.2));this.buildRangeExtrudedRibbon(t,_,x,E,m,[{u:-.22*o,y:-.24},{u:-.2*o,y:.14},{u:.24*o,y:.14},{u:.34*o,y:-.45}],e.concreteCurbMaterial),this.buildRangeExtrudedRibbon(t,_,x,E,m,[{u:-.05*o,y:.46},{u:-.05*o,y:.78},{u:.05*o,y:.78},{u:.05*o,y:.46}],e.guardrailSteelMaterial)}const p=(Pe+.44)*r;for(const[_,x]of h){const E=Math.max(2,Math.ceil((x-_)/4.2));this.buildRangeExtrudedRibbon(t,_,x,E,p,[{u:-.22*r,y:-.26},{u:-.18*r,y:.24},{u:.26*r,y:.24},{u:.65*r,y:.1},{u:.95*r,y:.36},{u:1.05*r,y:-.32}],e.concreteCurbMaterial)}const y=[];for(let _=this.sStart+2;_<this.sEnd;_+=4)_<l||(t.sample(_,u),!(u.bridgeFactor>.35||u.tunnelFactor>.15)&&y.push({pos:u.position.clone().addScaledVector(u.right,m+.06*o),heading:u.heading}));if(y.length>0){const _=new Vt(.1,.92,.1),x=new Te(.062,.062,.032,10);x.rotateX(Math.PI*.5),this.ownedGeometries.push(_,x);const E=new Un(_,e.guardrailPostMaterial,y.length),w=new Un(x,e.guardrailDiscMaterial,y.length),A=new ne,C=new bn,S=new N(1,1,1),M=new N(0,1,0),T=new N;for(let U=0;U<y.length;U++){const F=y[U];C.setFromAxisAngle(M,-F.heading),T.copy(F.pos).setY(F.pos.y+.38),A.compose(T,C,S),E.setMatrixAt(U,A),T.copy(F.pos).setY(F.pos.y+.91),S.setScalar(U%2===0?1:.001),A.compose(T,C,S),w.setMatrixAt(U,A),S.setScalar(1)}E.instanceMatrix.needsUpdate=!0,w.instanceMatrix.needsUpdate=!0,this.group.add(E,w)}}buildRangeExtrudedRibbon(t,e,n,i,o,r,a,l=.14){const c=r.length,d=(i+1)*c,h=new Float32Array(d*3),u=new Float32Array(d*2),f=[],g=t.sample(e);for(let p=0;p<=i;p++){const y=zt(e,n,p/i);t.sample(y,g);for(let _=0;_<c;_++){const x=p*c+_,E=o+r[_].u,w=r[_].y;h[x*3]=g.position.x+g.right.x*E+g.up.x*w,h[x*3+1]=g.position.y+g.right.y*E+g.up.y*w,h[x*3+2]=g.position.z+g.right.z*E+g.up.z*w,u[x*2]=y*l,u[x*2+1]=_/(c-1)}if(p<i){const _=p*c,x=(p+1)*c;for(let E=0;E<c-1;E++){const w=_+E,A=_+E+1,C=x+E,S=x+E+1;f.push(w,A,C,A,S,C)}}}const v=new Me;v.setAttribute("position",new fe(h,3)),v.setAttribute("uv",new fe(u,2)),v.setIndex(f),v.computeVertexNormals(),this.ownedGeometries.push(v);const m=new St(v,a);m.receiveShadow=!0,this.group.add(m)}buildTaiwanRoadProps(t,e,n){const i=t.sample(this.sStart),o=new ne,r=new bn,a=new N,l=new N(1,1,1),c=new N(0,1,0),d=10,h=[];for(let p=this.sStart+5;p<this.sEnd;p+=d)t.branchSide!=="root"&&p<22||h.push(p);if(h.length>0){const p=new Un(e.catEyeGeometry,e.catEyeAmberMaterial,h.length),y=new Un(e.catEyeGeometry,e.catEyeWhiteMaterial,h.length*2);for(let _=0;_<h.length;_++)t.sample(h[_],i),r.setFromAxisAngle(c,-i.heading),a.copy(i.position).addScaledVector(i.up,.068),o.compose(a,r,l),p.setMatrixAt(_,o),a.copy(i.position).addScaledVector(i.right,-3.45).addScaledVector(i.up,.068),o.compose(a,r,l),y.setMatrixAt(_*2,o),a.copy(i.position).addScaledVector(i.right,Pe-.25).addScaledVector(i.up,.068),o.compose(a,r,l),y.setMatrixAt(_*2+1,o);p.instanceMatrix.needsUpdate=!0,y.instanceMatrix.needsUpdate=!0,this.group.add(p,y)}const u=t.branchSide==="left"?1:t.branchSide==="right"?-1:0;let f=!1;for(let p=this.sStart+10;p<this.sEnd;p+=18){if(p<42||p>t.length-36||(t.sample(p,i),i.tunnelFactor>.1||Math.abs(i.portalDist)<6))continue;const y=Math.abs(i.curvature);if(y>.0062){const _=i.curvature>0?-1:1;if(p<52&&_===u)continue;const x=i.position.clone().addScaledVector(i.right,_*(Pe+.78)),E=new ee;E.position.copy(x),E.rotation.y=-i.heading+_*.14;const w=new Te(.036,.036,1.85,6),A=new Vt(.62,.82,.045);this.ownedGeometries.push(w,A);const C=new St(w,e.signPostMaterial);C.position.set(0,.92,-.045);const S=new St(A,i.curvature>0?e.chevronRightMaterial:e.chevronLeftMaterial);S.position.set(0,1.62,0),E.add(C,S),this.group.add(E),!f&&y>.0095&&(f=!0,this.placeConvexMirror(i,_,e))}}if(this.chunkIndex>=0&&this.chunkIndex%4===1){const p=this.sStart+Math.min(36,(this.sEnd-this.sStart)*.5);if(p>48&&p<t.length-45&&(t.sample(p,i),i.bridgeFactor<.3&&i.tunnelFactor<.1&&Math.abs(i.portalDist)>8)){const y=12+(t.id*5+this.chunkIndex)%88;this.placeKmSign(i,y,t.route.code,e,n)}}const g=t.sample(this.sStart),v=t.sample(this.sEnd),m=[2600,2700,2800,2900,3e3,3100,3200,3275];for(const p of m)if(g.altitudeMeters<p&&v.altitudeMeters>=p||g.altitudeMeters>p&&v.altitudeMeters<=p){const y=gt((p-g.altitudeMeters)/(v.altitudeMeters-g.altitudeMeters||1),.15,.85),_=zt(this.sStart,this.sEnd,y);_>45&&_<t.length-45&&(t.sample(_,i),i.bridgeFactor<.3&&i.tunnelFactor<.1&&Math.abs(i.portalDist)>10&&this.placeAltitudeMilestoneSign(i,p,e,n));break}}placeConvexMirror(t,e,n){const i=new ee;i.position.copy(t.position).addScaledVector(t.right,e*(Pe+.92)),i.rotation.y=-t.heading+e*.42;const o=new Te(.05,.055,3.1,8),r=new Qi(.46,14,10,0,Math.PI*2,0,Math.PI*.56),a=new Qi(.42,14,10,0,Math.PI*2,0,Math.PI*.45);this.ownedGeometries.push(o,r,a);const l=new St(o,n.signPostMaterial);l.position.y=1.55;const c=new St(r,n.mirrorHoodMaterial);c.rotation.x=Math.PI*.5,c.position.set(0,2.75,.02);const d=new St(a,n.mirrorGlassMaterial);d.rotation.x=Math.PI*.5,d.position.set(0,2.75,.06),i.add(l,c,d),this.group.add(i)}placeKmSign(t,e,n,i,o){const r=new ee;r.position.copy(t.position).addScaledVector(t.right,Pe+.85),r.rotation.y=-t.heading-.12;const a=new Te(.04,.04,1.9,6),l=new Vt(.68,1.02,.05);this.ownedGeometries.push(a,l);const c=new Ot({map:o.getKmSignTexture(e,n),roughness:.48,metalness:.08});this.ownedMaterials.push(c);const d=new St(a,i.signPostMaterial);d.position.set(0,.95,-.055);const h=new St(l,c);h.position.set(0,1.72,0),r.add(d,h),this.group.add(r)}placeAltitudeMilestoneSign(t,e,n,i){const o=t.cliffSide>=0?-1:1,r=new ee;r.position.copy(t.position).addScaledVector(t.right,o*(Pe+1.05)),r.rotation.y=-t.heading+o*.18;const a=new Te(.06,.065,2.5,6),l=new Vt(2.15,1.08,.09);this.ownedGeometries.push(a,l);const c=new Ot({map:i.getAltitudeSignTexture(e),roughness:.55,metalness:.08});this.ownedMaterials.push(c);const d=new St(a,n.signPostMaterial);d.position.set(-.78,1.25,-.06);const h=new St(a,n.signPostMaterial);h.position.set(.78,1.25,-.06);const u=new St(l,c);u.position.set(0,2.25,0),r.add(d,h,u),this.group.add(r)}dispose(){for(const t of this.ownedGeometries)t.dispose();for(const t of this.ownedMaterials)t.dispose()}}let ec="",go=null;function Wg(s){return go&&ec===s||(ec=s,go=new Qc(s)),go}function Xg(s){const t=[];let e=0;for(let n=-s;n<=s;n++)for(let i=-s;i<=s;i++){const o=Math.sqrt(i*i+n*n);if(o<=s){const r=Math.max(.01,1-o/(s+.15));t.push({dx:i,dz:n,w:r}),e+=r}}for(const n of t)n.w/=e;return t}const nc=Xg(2);function th(s){const{tx:t,tz:e,tileSize:n,gridVerts:i,padCells:o,droplets:r,thermalIterations:a,seed:l,roadSegments:c}=s,d=Wg(l),h=n/(i-1),u=i+o*2,f=u*u,g=t*n-o*h,v=e*n-o*h,m=new Float32Array(f),p=new Float32Array(f),y=new Float32Array(f),_=new Float32Array(f),x=new Float32Array(f),E=new Float32Array(f),w=new Float32Array(f);for(let Y=0;Y<u;Y++){const Mt=v+Y*h,ct=Y*u;for(let pt=0;pt<u;pt++){const Rt=g+pt*h,it=d.sampleFast(Rt,Mt);w[ct+pt]=it.y,y[ct+pt]=it.streamMask,_[ct+pt]=it.alluvialFloorMask}}const A=3,C=2*A*h;for(let Y=0;Y<u;Y++){const Mt=v+Y*h,ct=Y*u,pt=Math.max(0,Y-A),Rt=Math.min(u-1,Y+A),it=Math.max(1,Rt-pt)*h;for(let ht=0;ht<u;ht++){const vt=g+ht*h,yt=Math.max(0,ht-A),_t=Math.min(u-1,ht+A),It=Math.max(1,_t-yt)*h,wt=ct+ht,Ft=(w[ct+_t]-w[ct+yt])/(It||C),B=(w[Rt*u+ht]-w[pt*u+ht])/(it||C),st=d.evalDendriticGully(vt,Mt,Ft,B,_[wt],y[wt]),K=w[wt]-st.depth+st.fineMicro;m[wt]=K,p[wt]=K,x[wt]=st.gullyMask*.9}}const S=ts(`${l}:${t}:${e}:erosion2`),M=Bo(S),T=42,U=.12,F=3.2,I=.03,D=.19,O=.26,H=.025,P=4,k=2.4;for(let Y=0;Y<r;Y++){let Mt=3+M()*(u-7),ct=3+M()*(u-7),pt=0,Rt=0,it=1,ht=1,vt=0;for(let yt=0;yt<T;yt++){const _t=Math.floor(Mt),It=Math.floor(ct);if(_t<2||_t>=u-3||It<2||It>=u-3)break;const wt=Mt-_t,Ft=ct-It,B=It*u+_t,st=m[B],K=m[B+1],ot=m[B+u],bt=m[B+u+1],Tt=(K-st)*(1-Ft)+(bt-ot)*Ft,Bt=(ot-st)*(1-wt)+(bt-K)*wt,ie=st*(1-wt)*(1-Ft)+K*wt*(1-Ft)+ot*(1-wt)*Ft+bt*wt*Ft;pt=pt*U-Tt*(1-U),Rt=Rt*U-Bt*(1-U);const ge=Math.sqrt(pt*pt+Rt*Rt);if(ge<1e-5){const Ce=M()*Math.PI*2;pt=Math.cos(Ce),Rt=Math.sin(Ce)}else pt/=ge,Rt/=ge;const Jt=Mt+pt,ve=ct+Rt,ye=Math.floor(Jt),Ue=Math.floor(ve);if(ye<2||ye>=u-3||Ue<2||Ue>=u-3)break;const vn=Jt-ye,Ve=ve-Ue,an=Ue*u+ye,ln=m[an]*(1-vn)*(1-Ve)+m[an+1]*vn*(1-Ve)+m[an+u]*(1-vn)*Ve+m[an+u+1]*vn*Ve-ie,xn=Math.max(-ln*it*ht*F,I);if(vt>xn||ln>0){const Ce=ln>0?Math.min(ln,vt):(vt-xn)*O;vt-=Ce;const tn=(1-wt)*(1-Ft),en=wt*(1-Ft),Tn=(1-wt)*Ft,Kn=wt*Ft;m[B]+=Ce*tn,m[B+1]+=Ce*en,m[B+u]+=Ce*Tn,m[B+u+1]+=Ce*Kn,E[B]+=Ce*tn,E[B+1]+=Ce*en,E[B+u]+=Ce*Tn,E[B+u+1]+=Ce*Kn}else{const Ce=1-_[B]*.72,tn=Math.min((xn-vt)*D,-ln*.8,k)*Ce;for(let en=0;en<nc.length;en++){const Tn=nc[en],Kn=(It+Tn.dz)*u+(_t+Tn.dx),Os=tn*Tn.w;m[Kn]-=Os,x[Kn]+=Os}vt+=tn}it=Math.sqrt(Math.max(.05,it*it+Math.max(-2,-ln)*P)),ht*=1-H,Mt=Jt,ct=ve}}const V=h*.94,J=.3,et=new Float32Array(f);for(let Y=0;Y<a;Y++){et.set(m);for(let Mt=2;Mt<u-2;Mt++){const ct=Mt*u;for(let pt=2;pt<u-2;pt++){const Rt=ct+pt,it=m[Rt];let ht=0,vt=0;const yt=Rt-1,_t=Rt+1,It=Rt-u,wt=Rt+u,Ft=it-m[yt],B=it-m[_t],st=it-m[It],K=it-m[wt];if(Ft>V&&(vt+=Ft-V,Ft>ht&&(ht=Ft)),B>V&&(vt+=B-V,B>ht&&(ht=B)),st>V&&(vt+=st-V,st>ht&&(ht=st)),K>V&&(vt+=K-V,K>ht&&(ht=K)),vt>.001){const ot=J*(ht-V);if(et[Rt]-=ot,x[Rt]+=ot*.42,Ft>V){const bt=ot*((Ft-V)/vt);et[yt]+=bt,E[yt]+=bt*.48}if(B>V){const bt=ot*((B-V)/vt);et[_t]+=bt,E[_t]+=bt*.48}if(st>V){const bt=ot*((st-V)/vt);et[It]+=bt,E[It]+=bt*.48}if(K>V){const bt=ot*((K-V)/vt);et[wt]+=bt,E[wt]+=bt*.48}}}}m.set(et)}const xt=8;for(let Y=0;Y<i;Y++){const Mt=Math.min(Y,i-1-Y),ct=Yt(0,xt,Mt),Rt=(Y+o)*u;for(let it=0;it<i;it++){const ht=Math.min(it,i-1-it),vt=ct*Yt(0,xt,ht);if(vt<.999){const yt=Rt+(it+o);m[yt]=zt(p[yt],m[yt],vt)}}}const q=new Float32Array(f),W=new Float32Array(f),dt=new Float32Array(f);q.fill(1);const Q=new Int32Array(f);for(let Y=0;Y<f;Y++)Q[Y]=Y;Q.sort((Y,Mt)=>m[Mt]-m[Y]);const ft=[-1,0,1,-1,1,-1,0,1],Gt=[-1,-1,-1,0,0,1,1,1],Dt=[1.4142,1,1.4142,1,1,1.4142,1,1.4142],Wt=new Float32Array(8);for(let Y=0;Y<f;Y++){const Mt=Q[Y],ct=Math.floor(Mt/u),pt=Mt-ct*u;if(pt===0||pt===u-1||ct===0||ct===u-1)continue;const Rt=m[Mt];let it=0,ht=0,vt=0;for(let yt=0;yt<8;yt++){const _t=(ct+Gt[yt])*u+(pt+ft[yt]),It=Rt-m[_t];if(It>0){const wt=(It/Dt[yt])**1.45;Wt[yt]=wt,it+=wt,ht+=ft[yt]/Dt[yt]*wt,vt+=Gt[yt]/Dt[yt]*wt}else Wt[yt]=0}if(it>1e-6){const yt=q[Mt],_t=1/it;for(let wt=0;wt<8;wt++)if(Wt[wt]>0){const Ft=(ct+Gt[wt])*u+(pt+ft[wt]);q[Ft]+=yt*Wt[wt]*_t}const It=Math.hypot(ht,vt)||1;W[Mt]=ht/It,dt[Mt]=vt/It}else W[Mt]=0,dt[Mt]=-1}for(let Y=1;Y<u-1;Y++){const Mt=Y*u;for(let ct=1;ct<u-1;ct++){const pt=Mt+ct,Rt=y[pt],it=q[pt],ht=Yt(.28,.92,Rt)*260,vt=Yt(260,620,it)*Yt(.08,.45,Rt)*140;q[pt]=ht+vt}}for(let Y=1;Y<i-1;Y++){const Mt=Math.min(Y,i-1-Y),ct=Yt(0,6,Mt),Rt=(Y+o)*u;for(let it=1;it<i-1;it++){const ht=Math.min(it,i-1-it),vt=ct*Yt(0,6,ht),yt=Rt+(it+o),_t=q[yt];if(_t>85){const It=Math.min(1.65,(_t-85)/160*1.25)*vt;m[yt]-=It,x[yt]+=It*.45}}}const Ht=new Float32Array(f),kt=new Uint8Array(f);if(c.length>0)for(let ct=1;ct<u-1;ct++){const pt=v+ct*h,Rt=ct*u;for(let it=1;it<u-1;it++){const ht=g+it*h;let vt=900,yt=0,_t=0,It=0,wt=-999,Ft=3.7;for(let B=0;B<c.length;B++){const st=c[B],K=Math.min(st.x0,st.x1)-30,ot=Math.max(st.x0,st.x1)+30;if(ht<K||ht>ot)continue;const bt=Math.min(st.z0,st.z1)-30,Tt=Math.max(st.z0,st.z1)+30;if(pt<bt||pt>Tt)continue;const Bt=st.x1-st.x0,ie=st.z1-st.z0,ge=Bt*Bt+ie*ie||1,Jt=gt(((ht-st.x0)*Bt+(pt-st.z0)*ie)/ge,0,1),ve=st.x0+Bt*Jt,ye=st.z0+ie*Jt,Ue=(ht-ve)*(ht-ve)+(pt-ye)*(pt-ye);Ue<vt&&(vt=Ue,yt=zt(st.y0,st.y1,Jt),_t=zt(st.isBridge0,st.isBridge1,Jt),It=zt(st.isTunnel0,st.isTunnel1,Jt),wt=zt(st.portalDist0,st.portalDist1,Jt),Ft=st.halfWidth)}if(vt<900){const B=Math.sqrt(vt),st=Rt+it,K=m[st];if(It>.5){if(wt>=-.6&&wt<=4.6&&B<=Ft+.95){kt[st]=1,m[st]=Math.max(K,yt+6.9);continue}if(wt>4.6&&wt<16&&B<Ft+6.8){const Tt=Yt(4.6,15.5,wt),Bt=Yt(Ft+1.5,Ft+6.8,B),ie=Math.max(yt+6.9,zt(yt+7.1,K,Math.max(Tt,Bt)));m[st]=Math.max(ie,yt+6.85);continue}if(B<Ft+3.2&&K<yt+6.85){const Tt=Yt(Ft+.8,Ft+3.2,B);m[st]=zt(yt+6.85,K,Tt)}continue}if(_t>.35&&K<yt-1.5)continue;const ot=K>yt-.15,bt=ot?Ft+2.15:Ft+1.45;if(B<=bt){const Tt=yt-.32,Bt=Math.max(0,K-Tt);m[st]=_t>.35?Math.min(K,Tt):Tt,Ht[st]=gt(Bt*.35,0,1),_t<.35&&(q[st]=0)}else{const Tt=B-bt,Bt=yt-.32,ie=Math.max(0,K-Bt),ge=30-bt-.5,Jt=ot?gt(12.5+Math.max(0,ie-5.5)*1.15,12.5,ge):13.5,ve=Yt(0,Jt,Tt),ye=ot?Math.pow(ve,1.32):Math.pow(ve,.86),Ue=zt(Bt,K,ye);m[st]=_t>.35?Math.min(K,Ue):Ue,Tt<6&&_t<.35&&(q[st]*=Yt(1.2,6,Tt)),ot&&K-Ue>.25&&(Ht[st]=gt((1-ve*.85)*Yt(.25,3,ie),0,1))}}}}const z=i*i,le=new Float32Array(z),at=new Float32Array(z*3),mt=new Float32Array(z),ut=new Float32Array(z),Ct=new Float32Array(z),lt=new Float32Array(z),L=new Float32Array(z),b=new Float32Array(z),X=new Float32Array(z),nt=new Uint8Array(z),rt=h*2;for(let Y=0;Y<i;Y++){const ct=(Y+o)*u,pt=Y*i;for(let Rt=0;Rt<i;Rt++){const it=Rt+o,ht=ct+it,vt=pt+Rt;le[vt]=m[ht],mt[vt]=x[ht],ut[vt]=E[ht],Ct[vt]=q[ht],lt[vt]=W[ht],L[vt]=dt[ht],b[vt]=Ht[ht],X[vt]=_[ht],nt[vt]=kt[ht];const yt=(m[ht+1]-m[ht-1])/rt,_t=(m[ht+u]-m[ht-u])/rt,It=1/Math.sqrt(yt*yt+1+_t*_t);at[vt*3]=-yt*It,at[vt*3+1]=It,at[vt*3+2]=-_t*It}}return{jobId:s.jobId,tx:t,tz:e,gridVerts:i,heights:le,normals:at,erosion:mt,sediment:ut,flow:Ct,flowDirX:lt,flowDirZ:L,roadCut:b,alluvialFloor:X,tunnelHole:nt}}typeof self<"u"&&typeof self.postMessage=="function"&&(self.onmessage=s=>{const t=th(s.data);self.postMessage(t,[t.heights.buffer,t.normals.buffer,t.erosion.buffer,t.sediment.buffer,t.flow.buffer,t.flowDirX.buffer,t.flowDirZ.buffer,t.roadCut.buffer,t.alluvialFloor.buffer,t.tunnelHole.buffer])});const Re=256,ri=97,qg=14,vo=115,Yg=new G("#343a3c"),$g=new G("#5a5b55"),Zg=new G("#8e8368"),ic=new G("#233f24"),Jg=new G("#244026"),sc=new G("#35562c"),oc=new G("#546f34"),Kg=new G("#8a834e"),jg=new G("#475c35"),Qg=new G("#6f726c"),tv=new G("#31383c");class ev{root=new ee;assets;network;seed;quality;tiles=new Map;inflightKeys=new Set;pendingQueue=[];workers=[];workerBusy=[];jobCounter=1;generationEpoch=1;lastCenterTx=Number.NaN;lastCenterTz=Number.NaN;constructor(t,e,n,i){this.seed=t,this.network=e,this.assets=n,this.quality=i,this.initWorkers()}initWorkers(){for(let e=0;e<2;e++){const n=new Worker(new URL("/mountain/assets/ErosionWorker-oFb2H-yU.js",import.meta.url),{type:"module"});n.onmessage=i=>{this.workerBusy[e]=!1,this.handleWorkerResponse(i.data),this.pumpWorkerQueue()},this.workers.push(n),this.workerBusy.push(!1)}}getDropletCount(){return this.quality.id==="ultra"?12500:this.quality.id==="low"?6e3:9e3}getTileRadius(){return this.quality.id==="ultra"?3:2}resetWorld(t,e){this.generationEpoch++,this.seed=t,this.network=e,this.clearAllTiles(),this.pendingQueue=[],this.inflightKeys.clear(),this.lastCenterTx=Number.NaN,this.lastCenterTz=Number.NaN}setQuality(t,e){const n=t.id!==this.quality.id&&(t.treeMultiplier!==this.quality.treeMultiplier||t.grassMultiplier!==this.quality.grassMultiplier||t.shadowsEnabled!==this.quality.shadowsEnabled);this.quality=t,n&&(this.generationEpoch++,this.clearAllTiles(),this.pendingQueue=[],this.inflightKeys.clear(),this.lastCenterTx=Number.NaN,this.lastCenterTz=Number.NaN),this.updateStreaming(e,!1)}primeAround(t){const e=Math.floor(t.x/Re),n=Math.floor(t.z/Re),i=`${e},${n}`;if(!this.tiles.has(i)){const o=this.createTileRequest(e,n,Math.min(this.getDropletCount(),4500)),r=th(o);this.mountTileFromResponse(r)}this.lastCenterTx=Number.NaN,this.updateStreaming(t,!1)}updateStreaming(t,e=!1){const n=Math.floor(t.x/Re),i=Math.floor(t.z/Re);if(!e&&n===this.lastCenterTx&&i===this.lastCenterTz)return;this.lastCenterTx=n,this.lastCenterTz=i;const o=this.getTileRadius(),r=o+1;for(const[a,l]of this.tiles.entries())(Math.abs(l.tx-n)>r||Math.abs(l.tz-i)>r)&&(this.disposeTile(l),this.tiles.delete(a));this.pendingQueue=this.pendingQueue.filter(a=>{const l=Math.abs(a.request.tx-n)<=o&&Math.abs(a.request.tz-i)<=o;return l||this.inflightKeys.delete(a.key),l});for(let a=-o;a<=o;a++)for(let l=-o;l<=o;l++){const c=n+l,d=i+a,h=`${c},${d}`;if(this.tiles.has(h)||this.inflightKeys.has(h))continue;this.inflightKeys.add(h);const u=this.createTileRequest(c,d,this.getDropletCount()),f=l*l+a*a;this.pendingQueue.push({key:h,request:u,distSq:f})}this.pendingQueue.sort((a,l)=>a.distSq-l.distSq),this.pumpWorkerQueue()}createTileRequest(t,e,n){const i=t*Re,o=i+Re,r=e*Re,a=r+Re,l=this.network.getSegmentsForTileBounds(i,o,r,a,74);return{jobId:this.generationEpoch<<20|this.jobCounter++&1048575,tx:t,tz:e,tileSize:Re,gridVerts:ri,padCells:qg,droplets:n,thermalIterations:4,seed:this.seed,roadSegments:l}}pumpWorkerQueue(){for(let t=0;t<this.workers.length;t++){if(this.workerBusy[t])continue;const e=this.pendingQueue.shift();if(!e)return;this.workerBusy[t]=!0,this.workers[t].postMessage(e.request)}}handleWorkerResponse(t){const e=t.jobId>>>20,n=`${t.tx},${t.tz}`;this.inflightKeys.delete(n),e===this.generationEpoch&&(this.tiles.has(n)||this.mountTileFromResponse(t))}sampleNearbyWaterIntensity(t,e){const n=Math.floor(t/Re),i=Math.floor(e/Re),o=this.tiles.get(`${n},${i}`);if(!o)return 0;const r=Re/(ri-1),a=gt(Math.round((t-n*Re)/r),0,ri-1),l=gt(Math.round((e-i*Re)/r),0,ri-1);let c=0;for(let d=-20;d<=20;d+=5){const h=gt(l+d,0,ri-1);for(let u=-20;u<=20;u+=5){const f=gt(a+u,0,ri-1),g=o.flow[h*ri+f];g>c&&(c=g)}}return Yt(vo,250,c)}mountTileFromResponse(t){const{tx:e,tz:n,gridVerts:i,heights:o,normals:r,erosion:a,sediment:l,flow:c,flowDirX:d,flowDirZ:h,roadCut:u,alluvialFloor:f,tunnelHole:g}=t,v=`${e},${n}`,m=new ee,p=[],y=Re/(i-1),_=e*Re,x=n*Re,E=Bo(ts(`${this.seed}:${e}:${n}:deco2`)),w=i*i,A=new Float32Array(w*3),C=new Float32Array(w*2),S=[];for(let P=0;P<i;P++){const k=x+P*y,V=P*i;for(let J=0;J<i;J++){const et=V+J,xt=_+J*y;A[et*3]=xt,A[et*3+1]=o[et],A[et*3+2]=k,C[et*2]=J/(i-1),C[et*2+1]=P/(i-1)}}for(let P=0;P<i-1;P++){const k=P*i,V=(P+1)*i;for(let J=0;J<i-1;J++){const et=k+J,xt=k+J+1,q=V+J,W=V+J+1;g[et]||g[xt]||g[q]||g[W]||S.push(et,q,xt,xt,q,W)}}const M=new Me;M.setAttribute("position",new fe(A,3)),M.setAttribute("normal",new fe(r,3)),M.setAttribute("uv",new fe(C,2)),M.setIndex(S);const T=M.attributes.normal,U=new Float32Array(w*3),F=new G,I=new G;for(let P=0;P<w;P++){const k=o[P],V=T.getY(P),J=1-gt(V,0,1),et=zn+k,xt=a[P],q=l[P],W=c[P],dt=u[P],Q=f[P];if(et<2840){const Ht=Yt(2550,2840,et);F.copy(Jg).lerp(sc,Ht*.72)}else if(et<3050){const Ht=Yt(2840,3050,et);F.copy(sc).lerp(oc,Ht)}else{const Ht=Yt(3050,3290,et);F.copy(oc).lerp(Kg,.22+Ht*.56)}if(Q>.05){F.lerp(jg,Q*.72);const Ht=Q*Yt(28,95,W+q*35);F.lerp(Qg,Ht*.58)}const ft=gt(Yt(.18,1.2,q)*.4+Yt(.35,.9,xt)*.35,0,.65);F.lerp(ic,ft);const Gt=gt(Yt(.28,.56,J)+Yt(1.25,3,xt)*.35+dt*.85,0,1);I.copy(Yg).lerp($g,gt(.24+(1-dt)*.48,0,.85));const Dt=Yt(1.3,3.6,xt)*Yt(.18,.45,J);I.lerp(Zg,Dt*.68),dt>.12&&I.lerp(ic,gt((V-.14)*.75,0,.44)),F.lerp(I,Gt);const Wt=Yt(55,130,W);F.lerp(tv,Wt*.85),U[P*3]=F.r,U[P*3+1]=F.g,U[P*3+2]=F.b}M.setAttribute("color",new fe(U,3)),p.push(M);const D=new St(M,this.assets.terrainMaterial);D.receiveShadow=!0,m.add(D);const O=this.buildFlowWaterGeometry(i,_,x,y,o,c,d,h,T);if(O){p.push(O);const P=new St(O,this.assets.streamMaterial);P.renderOrder=1,m.add(P)}const H=this.network.getSegmentsForTileBounds(_,_+Re,x,x+Re,14);this.scatterExactSurfaceEcology(m,_,x,y,i,o,a,c,u,f,T,H,E),this.root.add(m),this.tiles.set(v,{key:v,tx:e,tz:n,group:m,heights:o,flow:c,geometries:p})}buildFlowWaterGeometry(t,e,n,i,o,r,a,l,c){const d=[],h=[],u=[],f=[],g=[],v=new Int32Array(t*t).fill(-1);let m=0;const p=_=>{let x=v[_];if(x!==-1)return x;x=m++,v[_]=x;const E=Math.floor(_/t),w=_-E*t,A=e+w*i,C=n+E*i,S=r[_],M=gt((S-vo*.62)/145,0,1),T=zt(-.45,.44,Yt(0,.36,M));return d.push(A,o[_]+T,C),h.push(c.getX(_),c.getY(_),c.getZ(_)),u.push(a[_],l[_]),f.push(M),x};for(let _=0;_<t-1;_++){const x=_*t,E=(_+1)*t;for(let w=0;w<t-1;w++){const A=x+w,C=x+w+1,S=E+w,M=E+w+1;if(Math.max(r[A],r[C],r[S],r[M])<vo)continue;const U=p(A),F=p(C),I=p(S),D=p(M);g.push(U,I,F,F,I,D)}}if(g.length===0)return null;const y=new Me;return y.setAttribute("position",new ue(d,3)),y.setAttribute("normal",new ue(h,3)),y.setAttribute("aFlowDir",new ue(u,2)),y.setAttribute("aFlowFlux",new ue(f,1)),y.setIndex(g),y}scatterExactSurfaceEcology(t,e,n,i,o,r,a,l,c,d,h,u,f){const g=[],v=[],m=[],p=[],y=[],_=[],x=(M,T)=>{const U=gt(Math.floor(M),0,o-2),F=gt(Math.floor(T),0,o-2),I=M-U,D=T-F,O=F*o+U,H=O+1,P=O+o,k=P+1,V=r[O]*(1-I)*(1-D)+r[H]*I*(1-D)+r[P]*(1-I)*D+r[k]*I*D,J=Math.min(r[O],r[H],r[P],r[k]),et=h.getY(O)*(1-I)*(1-D)+h.getY(H)*I*(1-D)+h.getY(P)*(1-I)*D+h.getY(k)*I*D,xt=Math.max(a[O],a[H],a[P],a[k]),q=Math.max(l[O],l[H],l[P],l[k]),W=Math.max(c[O],c[H],c[P],c[k]),dt=Math.max(d[O],d[H],d[P],d[k]);return{h:V,minH:J,slope:1-gt(et,0,1),er:xt,fl:q,cut:W,alluvial:dt}},E=(M,T,U)=>{const F=U*U;for(let I=0;I<u.length;I++){const D=u[I],O=Math.min(D.x0,D.x1)-U,H=Math.max(D.x0,D.x1)+U;if(M<O||M>H)continue;const P=Math.min(D.z0,D.z1)-U,k=Math.max(D.z0,D.z1)+U;if(T<P||T>k)continue;const V=D.x1-D.x0,J=D.z1-D.z0,et=V*V+J*J||1,xt=gt(((M-D.x0)*V+(T-D.z0)*J)/et,0,1),q=zt(D.isTunnel0,D.isTunnel1,xt),W=zt(D.portalDist0,D.portalDist1,xt);if(q>.5&&W>11.5)continue;const dt=D.x0+V*xt,Q=D.z0+J*xt,ft=q>.5?U+3.2:U;if((M-dt)*(M-dt)+(T-Q)*(T-Q)<ft*ft||(M-dt)*(M-dt)+(T-Q)*(T-Q)<F)return!0}return!1},w=Math.round(1650*this.quality.treeMultiplier);for(let M=0;M<w;M++){const T=1+f()*(o-3),U=1+f()*(o-3),F=e+T*i,I=n+U*i;if(E(F,I,6.4))continue;const D=x(T,U);if(D.fl>95||D.slope>.45||D.er>3.2||D.cut>.42||D.alluvial>.45&&f()<.72)continue;const O=zn+D.h,H=1-Yt(3140,3360,O);if(f()>H)continue;const P=zt(1.2,.72,Yt(2700,3300,O)),k=(.76+f()*.66)*P,V=.84+f()*.28,J=new G(V*(.92+f()*.12),V*1.04,V*(.9+f()*.12)),et=Yt(2840,3150,O)*.52+.32;f()<et?g.push({pos:new N(F,D.minH-.55,I),rotY:f()*Math.PI*2,sx:k*(.9+f()*.26),sy:k*(.9+f()*.34),tint:J}):v.push({pos:new N(F,D.minH-.68,I),rotY:f()*Math.PI*2,sx:k*(.95+f()*.42),sy:k*(.8+f()*.36),tint:J})}const A=Math.round(680*this.quality.treeMultiplier);for(let M=0;M<A;M++){const T=1+f()*(o-3),U=1+f()*(o-3),F=e+T*i,I=n+U*i;if(E(F,I,4.8))continue;const D=x(T,U);if(D.fl>110||D.slope>.46||D.cut>.55)continue;const O=zn+D.h,H=.65+f()*1.08,P=O>3060&&f()>.58,k=.86+f()*.26;m.push({pos:new N(F,D.minH-.35,I),rotY:f()*Math.PI*2,sx:H*(.85+f()*.4),sy:H*(.68+f()*.42),tint:P?new G(k*1.12,k*1.02,k*.74):new G(k*.92,k*1.04,k*.9)})}const C=Math.round(860*this.quality.grassMultiplier);for(let M=0;M<C;M++){let T,U;if(u.length>0&&M<C*.5){const V=u[Math.floor(f()*u.length)],J=f(),et=zt(V.x0,V.x1,J)+(f()-.5)*38,xt=zt(V.z0,V.z1,J)+(f()-.5)*38;if(T=(et-e)/i,U=(xt-n)/i,T<1||T>o-3||U<1||U>o-3)continue}else T=1+f()*(o-3),U=1+f()*(o-3);const F=e+T*i,I=n+U*i;if(E(F,I,4.4))continue;const D=x(T,U);if(D.fl>110||D.slope>.54||D.cut>.55)continue;const O=zn+D.h,H=.78+f()*.88,P=Yt(2880,3230,O),k=.88+f()*.24;p.push({pos:new N(F,D.minH-.12,I),rotY:f()*Math.PI*2,sx:H*(.9+f()*.45),sy:H*(.75+f()*.55),tint:new G(k*zt(.92,1.12,P),k*zt(1.04,1.02,P),k*zt(.84,.76,P))})}const S=Math.round(70*this.quality.treeMultiplier);for(let M=0;M<S;M++){const T=1+f()*(o-3),U=1+f()*(o-3),F=e+T*i,I=n+U*i;if(E(F,I,6.2))continue;const D=x(T,U);if(D.er<.45||D.slope>.34)continue;const O=.5+f()*1.15,H=.78+f()*.3;y.push({pos:new N(F,D.minH-O*.45,I),rotY:f()*Math.PI*2,sx:O*(.85+f()*.45),sy:O*(.58+f()*.4),tint:new G(H*1.03,H,H*.96)})}for(let M=2;M<o-2;M+=2)for(let T=2;T<o-2;T+=2){if(l[M*o+T]<vo||f()>.36)continue;const F=T+(f()-.5)*1,I=M+(f()-.5)*1,D=e+F*i,O=n+I*i;if(E(D,O,6.5))continue;const H=x(F,I);if(H.slope>.35)continue;const P=.55+f()*1.1,k=.82+f()*.28;_.push({pos:new N(D,H.minH-P*.38,O),rotY:f()*Math.PI*2,sx:P*(.85+f()*.45),sy:P*(.52+f()*.36),tint:new G(k,k*1.02,k*1.05)})}this.addInstanced(t,this.assets.firGeometry,this.assets.firMaterial,g,this.quality.shadowsEnabled),this.addInstanced(t,this.assets.broadleafGeometry,this.assets.broadleafMaterial,v,this.quality.shadowsEnabled),this.addInstanced(t,this.assets.juniperGeometry,this.assets.juniperMaterial,m,!1),this.addInstanced(t,this.assets.grassGeometry,this.assets.grassMaterial,p,!1),this.addInstanced(t,this.assets.boulderGeometry,this.assets.boulderMaterial,y,!1),this.addInstanced(t,this.assets.riverBoulderGeometry,this.assets.riverBoulderMaterial,_,!1)}addInstanced(t,e,n,i,o){if(i.length===0)return;const r=new Un(e,n,i.length),a=new ne,l=new bn,c=new N,d=new N(0,1,0);for(let h=0;h<i.length;h++){const u=i[h];l.setFromAxisAngle(d,u.rotY),c.set(u.sx,u.sy,u.sx),a.compose(u.pos,l,c),r.setMatrixAt(h,a),r.setColorAt(h,u.tint)}r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.castShadow=o,r.receiveShadow=!0,t.add(r)}disposeTile(t){this.root.remove(t.group);for(const e of t.geometries)e.dispose()}clearAllTiles(){for(const t of this.tiles.values())this.disposeTile(t);this.tiles.clear()}dispose(){this.clearAllTiles();for(const t of this.workers)t.terminate();this.workers=[]}}function nv(s){const t={uTime:{value:0}},e=new Ot({map:s.roadColor,roughnessMap:s.roadRoughness,bumpMap:s.roadBump,bumpScale:.045,roughness:.86,metalness:.04}),n=new Ot({map:s.roadStencil14A,transparent:!0,roughness:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),i=new Ot({vertexColors:!0,roughness:.94,metalness:.02,flatShading:!1});i.onBeforeCompile=W=>{W.vertexShader=W.vertexShader.replace("#include <common>",`#include <common>
         varying vec3 vGeoWorldPos;
         varying vec3 vGeoWorldNormal;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
         vGeoWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
         vGeoWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`),W.fragmentShader=W.fragmentShader.replace("#include <common>",`#include <common>
         varying vec3 vGeoWorldPos;
         varying vec3 vGeoWorldNormal;

         float geoHash(vec2 p) {
           return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
         }
         float geoNoise(vec2 p) {
           vec2 i = floor(p);
           vec2 f = fract(p);
           vec2 u = f * f * (3.0 - 2.0 * f);
           return mix(
             mix(geoHash(i), geoHash(i + vec2(1.0, 0.0)), u.x),
             mix(geoHash(i + vec2(0.0, 1.0)), geoHash(i + vec2(1.0, 1.0)), u.x),
             u.y
           );
         }`).replace("#include <color_fragment>",`#include <color_fragment>
         vec3 wn = normalize(vGeoWorldNormal);
         float cliffMask = smoothstep(0.36, 0.66, 1.0 - clamp(wn.y, 0.0, 1.0));

         // Fractured metamorphic Taiwan slate strata strictly on steep rock cuts (>48°)
         float strataCoord = vGeoWorldPos.y * 0.72 + (vGeoWorldPos.x * 0.11 + vGeoWorldPos.z * 0.08);
         float strataWave = sin(strataCoord * 3.4 + geoNoise(vGeoWorldPos.xz * 0.08) * 4.5);
         float cragCrack = geoNoise(vec2(vGeoWorldPos.x * 0.28 + vGeoWorldPos.z * 0.22, vGeoWorldPos.y * 0.55));
         float fineRock = geoNoise(vec2(vGeoWorldPos.x + vGeoWorldPos.z, vGeoWorldPos.y * 2.4) * 0.65);
         float rockGrain = (strataWave * 0.12 + (cragCrack - 0.5) * 0.3 + (fineRock - 0.5) * 0.26) * cliffMask;

         // Velvety dappled Taiwan cloud-forest & Miscanthus/Yushan cane canopy texture (matches Photos 1, 5, 6, 7!)
         float canopyClump = (geoNoise(vGeoWorldPos.xz * 0.14) - 0.5) * 0.28;
         float leafGrain = (geoNoise(vGeoWorldPos.xz * 0.65) - 0.5) * 0.22
                         + (geoNoise(vGeoWorldPos.xz * 2.1) - 0.5) * 0.12;
         float microShade = 1.0 + rockGrain + (canopyClump + leafGrain) * (1.0 - cliffMask * 0.6);
         diffuseColor.rgb = clamp(diffuseColor.rgb * microShade, 0.0, 1.0);`)};const o=new Ot({color:new G("#a4a8a4"),roughness:.88,metalness:.02,side:Oe}),r=new Ot({color:new G("#b6bab6"),bumpMap:s.terrainDetail,bumpScale:.06,roughness:.86,metalness:.03,side:Oe}),a=new Ot({map:s.tunnelLiner,roughness:.84,metalness:.04,side:Oe}),l=new Ot({color:new G("#9ca19d"),map:s.retainingWall,roughness:.9,metalness:.02,side:Oe}),c=new Ot({color:new G("#282e32"),roughness:.55,metalness:.5}),d=new Ot({color:new G("#fff5dc"),emissive:new G("#ffda8c"),emissiveIntensity:3.2,roughness:.2}),h=new Ot({color:new G("#d2f4e2"),emissive:new G("#34d399"),emissiveIntensity:1.5,roughness:.25}),u=new Ot({map:s.tunnelClearanceSign,emissiveMap:s.tunnelClearanceSign,emissive:new G("#ffe082"),emissiveIntensity:.28,roughness:.42}),f=new Ot({color:new G("#c2cacf"),roughness:.36,metalness:.64,side:Oe}),g=new Ot({color:new G("#70787e"),roughness:.6,metalness:.5}),v=new Ot({color:new G("#f59e1d"),emissive:new G("#ffaa1e"),emissiveIntensity:.25,roughness:.25,metalness:.15}),m={uTime:{value:0},uSunDir:{value:new N(.4,.6,-.6)},uSunColor:{value:new G("#fff4df")},uSkyColor:{value:new G("#9bc5ee")},uFogColor:{value:new G("#a9cae3")},uFogDensity:{value:8e-4}},p=new gn({transparent:!0,depthWrite:!0,side:Oe,uniforms:m,vertexShader:`
      attribute vec2 aFlowDir;
      attribute float aFlowFlux;

      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying vec2 vFlowDir;
      varying float vFlowFlux;
      varying float vFogDepth;

      void main() {
        vFlowDir = aFlowDir;
        vFlowFlux = aFlowFlux;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vNormal = normalize(mat3(modelMatrix) * normal);
        vec4 mvPosition = viewMatrix * worldPos;
        vFogDepth = -mvPosition.z;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uSkyColor;
      uniform vec3 uFogColor;
      uniform float uFogDensity;

      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying vec2 vFlowDir;
      varying float vFlowFlux;
      varying float vFogDepth;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }

      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 3; i++) {
          v += a * vnoise(p);
          p = p * 2.1 + vec2(7.3, 13.1);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        // Feather out cleanly where flow drops below threshold at stream shoreline
        float shoreMask = smoothstep(0.04, 0.42, vFlowFlux);
        if (shoreMask < 0.02) discard;

        vec3 N = normalize(vNormal);
        float steepness = clamp(1.0 - abs(N.y), 0.0, 1.0);

        // Dual-phase flow advection along exact erosion-computed downhill vector!
        vec2 dir = length(vFlowDir) > 0.01 ? normalize(vFlowDir) : vec2(0.0, 1.0);
        float flowSpeed = mix(2.2, 6.2, steepness);
        vec2 baseCoord = vWorldPos.xz * 0.24;

        float phase0 = fract(uTime * 0.28);
        float phase1 = fract(uTime * 0.28 + 0.5);
        float blend = abs(2.0 * phase0 - 1.0);

        vec2 uv0 = baseCoord - dir * (phase0 * flowSpeed);
        vec2 uv1 = baseCoord - dir * (phase1 * flowSpeed);
        float n0 = fbm(uv0 + vec2(vWorldPos.y * 0.08));
        float n1 = fbm(uv1 + vec2(vWorldPos.y * 0.08));
        float ripple = mix(n0, n1, blend);

        float fine = fbm(baseCoord * 2.4 - dir * uTime * 1.45);
        vec3 perturbedN = normalize(N + vec3((ripple - 0.5) * 0.34, 0.0, (fine - 0.5) * 0.34));

        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        vec3 sunDir = normalize(uSunDir);
        float fresnel = pow(1.0 - max(dot(perturbedN, viewDir), 0.0), 3.0);
        vec3 halfVec = normalize(sunDir + viewDir);
        float spec = pow(max(dot(perturbedN, halfVec), 0.0), 64.0) * 1.4;

        // Physically lit alpine stream & foam (responds naturally to Dawn, Sunset, Twilight & Starry Night!)
        float lightLevel = clamp(uSunDir.y * 1.55 + 0.38, 0.14, 1.0);
        float depthT = clamp(vFlowFlux, 0.0, 1.0);
        vec3 shallowWater = vec3(0.18, 0.44, 0.45) * lightLevel;
        vec3 deepWater = vec3(0.06, 0.21, 0.26) * lightLevel;
        vec3 waterCol = mix(shallowWater, deepWater, depthT);
        waterCol = mix(waterCol, uSkyColor * (0.45 + 0.45 * lightLevel), clamp(fresnel * 0.62, 0.0, 0.72));

        // Sparkling whitewater rapids + cascading cliff waterfall foam!
        float shoreFoam = (1.0 - smoothstep(0.15, 0.55, vFlowFlux)) * smoothstep(0.35, 0.72, ripple);
        float rapidFoam = smoothstep(0.56, 0.76, ripple * 0.65 + fine * 0.35 + steepness * 0.28);
        float waterfallFoam = smoothstep(0.16, 0.54, steepness) * (0.45 + 0.55 * smoothstep(0.28, 0.7, ripple));
        float totalFoam = clamp(shoreFoam * 0.58 + rapidFoam * 0.5 + waterfallFoam * 0.92, 0.0, 1.0);

        vec3 foamColor = mix(uFogColor * 0.75, uSunColor * 0.32 + vec3(0.72, 0.78, 0.8), lightLevel);
        vec3 finalCol = mix(waterCol, foamColor, totalFoam);
        finalCol += uSunColor * spec * (1.0 - totalFoam * 0.45) * lightLevel;

        float alpha = clamp(mix(0.84, 0.98, totalFoam) * shoreMask, 0.0, 1.0);

        float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
        finalCol = mix(finalCol, uFogColor, clamp(fogFactor, 0.0, 1.0));

        gl_FragColor = vec4(finalCol, alpha);
      }
    `}),y=iv(),_=new Ot({vertexColors:!0,roughness:.9,metalness:0,flatShading:!0}),x=sv(),E=new Ot({vertexColors:!0,roughness:.92,metalness:0,flatShading:!0}),w=ov(),A=new Ot({vertexColors:!0,roughness:.9,metalness:0,flatShading:!0}),C=rv(),S=new Ot({vertexColors:!0,roughness:.86,metalness:0,side:Oe});S.onBeforeCompile=W=>{W.uniforms.uTime=t.uTime,W.vertexShader=W.vertexShader.replace("#include <common>",`#include <common>
       uniform float uTime;`),W.vertexShader=W.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       float tipFactor = clamp(position.y / 1.15, 0.0, 1.0);
       #ifdef USE_INSTANCING
         vec3 instPos = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
       #else
         vec3 instPos = vec3(0.0);
       #endif
       float sway = sin(uTime * 1.9 + instPos.x * 0.23 + instPos.z * 0.19) * 0.11
                  + cos(uTime * 3.1 + instPos.z * 0.37) * 0.035;
       transformed.x += sway * tipFactor * tipFactor;
       transformed.z += sway * 0.65 * tipFactor * tipFactor;`)};const M=av(),T=new Ot({vertexColors:!0,bumpMap:s.terrainDetail,bumpScale:.25,roughness:.9,metalness:.05,flatShading:!0}),U=lv(),F=new Ot({vertexColors:!0,roughness:.42,metalness:.12,flatShading:!1}),I=new Vt(.16,.045,.18),D=new Ot({color:new G("#f4b420"),emissive:new G("#ffaa14"),emissiveIntensity:.15,roughness:.3,metalness:.2}),O=new Ot({color:new G("#eef2f0"),emissive:new G("#e6f2ff"),emissiveIntensity:.12,roughness:.3,metalness:.2}),H=new Ot({map:s.chevronRight,emissiveMap:s.chevronRight,emissive:new G("#ffd044"),emissiveIntensity:.08,roughness:.45,metalness:.1}),P=new Ot({map:s.chevronLeft,emissiveMap:s.chevronLeft,emissive:new G("#ffd044"),emissiveIntensity:.08,roughness:.45,metalness:.1}),k=new Ot({map:s.goreChevron,emissiveMap:s.goreChevron,emissive:new G("#ffd044"),emissiveIntensity:.14,roughness:.4,metalness:.1}),V=new Ot({color:new G("#8c9498"),roughness:.55,metalness:.55}),J=new Ot({color:new G("#e65d1e"),emissive:new G("#ff7226"),emissiveIntensity:.1,roughness:.4}),et=new Ot({color:new G("#e85f1c"),roughness:.45,metalness:.12}),xt=new Ot({color:new G("#c8d4dc"),roughness:.08,metalness:.92});return{roadMaterial:e,roadStencilMaterial:n,terrainMaterial:i,concreteCurbMaterial:o,bridgeConcreteMaterial:r,tunnelLinerMaterial:a,tunnelPortalMaterial:l,tunnelLightFixtureMaterial:c,tunnelLightEmissiveMaterial:d,tunnelMarkerMaterial:h,tunnelClearanceMaterial:u,guardrailSteelMaterial:f,guardrailPostMaterial:g,guardrailDiscMaterial:v,streamMaterial:p,streamUniforms:m,firGeometry:y,firMaterial:_,broadleafGeometry:x,broadleafMaterial:E,juniperGeometry:w,juniperMaterial:A,grassGeometry:C,grassMaterial:S,boulderGeometry:M,boulderMaterial:T,riverBoulderGeometry:U,riverBoulderMaterial:F,catEyeAmberMaterial:D,catEyeWhiteMaterial:O,catEyeGeometry:I,chevronRightMaterial:H,chevronLeftMaterial:P,goreChevronMaterial:k,signPostMaterial:V,delineatorMaterial:J,mirrorHoodMaterial:et,mirrorGlassMaterial:xt,windUniforms:t,setReflectorGlow:(W,dt,Q)=>{const ft=Math.max(W,dt*.55);D.emissiveIntensity=.14+ft*2.4,O.emissiveIntensity=.12+ft*1.9,v.emissiveIntensity=.22+ft*2.1,H.emissiveIntensity=.08+ft*.72,P.emissiveIntensity=.08+ft*.72,k.emissiveIntensity=.14+ft*.85,J.emissiveIntensity=.08+ft*.85,e.roughness=.86-Q*.52,e.metalness=.04+Q*.28,i.roughness=.94-Q*.24},dispose:()=>{e.dispose(),n.dispose(),i.dispose(),o.dispose(),r.dispose(),a.dispose(),l.dispose(),c.dispose(),d.dispose(),h.dispose(),u.dispose(),f.dispose(),g.dispose(),v.dispose(),p.dispose(),y.dispose(),_.dispose(),x.dispose(),E.dispose(),w.dispose(),A.dispose(),C.dispose(),S.dispose(),M.dispose(),T.dispose(),U.dispose(),F.dispose(),I.dispose(),D.dispose(),O.dispose(),H.dispose(),P.dispose(),k.dispose(),V.dispose(),J.dispose(),et.dispose(),xt.dispose()}}}function Na(s){let t=0;const e=s.map(({geo:l,color:c})=>{const d=l.index?l.toNonIndexed():l.clone();return t+=d.attributes.position.count,{g:d,color:c}}),n=new Float32Array(t*3),i=new Float32Array(t*3),o=new Float32Array(t*3);let r=0;for(const{g:l,color:c}of e){l.computeVertexNormals();const d=l.attributes.position,h=l.attributes.normal;for(let u=0;u<d.count;u++){const f=(r+u)*3,g=d.getY(u),v=h.getY(u);n[f]=d.getX(u),n[f+1]=g,n[f+2]=d.getZ(u),i[f]=h.getX(u),i[f+1]=v,i[f+2]=h.getZ(u);const m=.84+Math.max(0,v)*.16+Math.min(.14,Math.max(0,g*.012));o[f]=Math.min(1,c.r*m),o[f+1]=Math.min(1,c.g*m),o[f+2]=Math.min(1,c.b*m)}r+=d.count,l.dispose()}const a=new Me;return a.setAttribute("position",new fe(n,3)),a.setAttribute("normal",new fe(i,3)),a.setAttribute("color",new fe(o,3)),a}function iv(){const s=[],t=new G("#66584c"),e=new Te(.22,.38,8.2,6);e.translate(0,2.9,0),s.push({geo:e,color:t});const n=new Te(.09,.22,6.6,6);n.rotateZ(.035),n.translate(.1,10.1,.04),s.push({geo:n,color:t});const i=[{y:4.5,angle:.15,reach:1.95,rx:2.35,ry:.62,rz:1.95,c:"#28452c"},{y:5.2,angle:2.25,reach:1.85,rx:2.2,ry:.58,rz:1.85,c:"#2e4e31"},{y:5.9,angle:4.35,reach:1.75,rx:2.1,ry:.56,rz:1.75,c:"#26422a"},{y:7.2,angle:1.05,reach:1.75,rx:2.15,ry:.56,rz:1.8,c:"#335536"},{y:7.9,angle:3.3,reach:1.65,rx:2,ry:.54,rz:1.7,c:"#2f5033"},{y:8.7,angle:5.4,reach:1.45,rx:1.85,ry:.52,rz:1.6,c:"#3a5f3c"},{y:10,angle:.6,reach:1.25,rx:1.75,ry:.5,rz:1.5,c:"#3f6741"},{y:10.9,angle:2.95,reach:1.05,rx:1.6,ry:.48,rz:1.4,c:"#3a603d"},{y:11.8,angle:4.9,reach:.8,rx:1.4,ry:.46,rz:1.25,c:"#457046"},{y:12.8,angle:1.7,reach:.25,rx:1.45,ry:.52,rz:1.3,c:"#497649"}];for(const o of i){const r=Math.cos(o.angle)*o.reach,a=Math.sin(o.angle)*o.reach,l=new Zn(1,0);l.scale(o.rx,o.ry,o.rz),l.rotateY(o.angle+.4),l.translate(r,o.y,a),s.push({geo:l,color:new G(o.c)});const c=new Zn(.76,0);c.scale(o.rx*.72,o.ry*.9,o.rz*.72),c.translate(r*1.18,o.y+.16,a*1.15),s.push({geo:c,color:new G(o.c)})}return Na(s)}function sv(){const s=[],t=new Te(.18,.32,5.2,6);t.translate(0,1.4,0),s.push({geo:t,color:new G("#5a4e42")});const e=[{x:0,y:4.8,z:0,rx:3.1,ry:2.3,rz:2.9,c:"#2a462b"},{x:1.8,y:4.1,z:1.1,rx:2.3,ry:1.85,rz:2.2,c:"#335433"},{x:-1.7,y:4.3,z:.9,rx:2.4,ry:1.9,rz:2.1,c:"#254026"},{x:.3,y:4.2,z:-1.7,rx:2.3,ry:1.8,rz:2.3,c:"#2f4e2f"},{x:.2,y:6.4,z:.1,rx:2.1,ry:1.65,rz:1.95,c:"#3c6139"}];for(const n of e){const i=new No(1,1);i.scale(n.rx,n.ry,n.rz),i.translate(n.x,n.y,n.z),s.push({geo:i,color:new G(n.c)})}return Na(s)}function ov(){const s=[],t=new Zn(1.1,0);t.scale(1.4,.72,1.25),t.translate(0,.45,0),s.push({geo:t,color:new G("#4a683b")});const e=new Zn(.84,0);e.scale(1.22,.64,1.12),e.translate(.78,.34,.34),s.push({geo:e,color:new G("#577742")});const n=new Zn(.78,0);return n.scale(1.18,.68,1.26),n.translate(-.7,.36,-.35),s.push({geo:n,color:new G("#3f5b34")}),Na(s)}function rv(){const s=[],t=[],e=[],n=new G("#5a7232"),i=new G("#b0b554"),o=5;for(let a=0;a<o;a++){const l=a/o*Math.PI*2+a%2*.28,c=.24+a%3*.08,d=.85+a%3*.18,h=.32,u=Math.cos(l)*.16,f=Math.sin(l)*.16,g=-Math.sin(l)*h,v=Math.cos(l)*h,m=Math.cos(l)*c,p=Math.sin(l)*c,y=[u-g,-.15,f-v],_=[u+g,-.15,f+v],x=[u+g*.52+m*.5,d*.55,f+v*.52+p*.5],E=[u-g*.52+m*.5,d*.55,f-v*.52+p*.5],w=[u+m*1.25,d,f+p*1.25],A=Math.cos(l),C=Math.sin(l),S=n.clone().lerp(i,.55),M=(T,U,F,I,D,O)=>{s.push(...T,...U,...F),t.push(A,.55,C,A,.55,C,A,.55,C),e.push(I.r,I.g,I.b,D.r,D.g,D.b,O.r,O.g,O.b)};M(y,_,x,n,n,S),M(y,x,E,n,S,S),M(E,x,w,S,S,i)}const r=new Me;return r.setAttribute("position",new ue(s,3)),r.setAttribute("normal",new ue(t,3)),r.setAttribute("color",new ue(e,3)),r}function av(){const s=new Zn(1,0).toNonIndexed(),t=s.attributes.position,e=new Float32Array(t.count*3),n=new G("#686762");for(let i=0;i<t.count;i++){let o=t.getX(i),r=t.getY(i),a=t.getZ(i);o*=1.25,r*=.72,a*=1.05,t.setXYZ(i,o,r+.15,a);const l=.8+(r+1)*.14;e[i*3]=n.r*l,e[i*3+1]=n.g*l,e[i*3+2]=n.b*l}return s.setAttribute("color",new fe(e,3)),s.computeVertexNormals(),s}function lv(){const s=new No(1,1),t=s.attributes.position,e=new Float32Array(t.count*3),n=new G("#4a5054"),i=new G("#7c7d78"),o=new G;for(let r=0;r<t.count;r++){let a=t.getX(r),l=t.getY(r),c=t.getZ(r);const d=1+.12*Math.sin(a*3.1+c*2.7);a*=1.32*d,l*=.65,c*=1.08*d,t.setXYZ(r,a,l+.08,c);const h=Math.min(1,Math.max(0,(l+.35)*1.1));o.copy(n).lerp(i,h*.65),e[r*3]=o.r,e[r*3+1]=o.g,e[r*3+2]=o.b}return s.setAttribute("color",new fe(e,3)),s.computeVertexNormals(),s}class cv{root=new ee;network;assets;tileManager;textures;noise;quality;roadChunks=new Map;junctionVisuals=new Map;lastStreamX=Number.NaN;lastStreamZ=Number.NaN;lastStreamGraphVer=-1;cloudSeaMesh;cloudSeaMaterial;cloudPuffsMesh=null;cloudPuffOffsets=[];farMountainsGroup=new ee;farMountainMeshes=[];rainPoints;rainMaterial;rainPositions;rainCount=900;tunnelLightNear;tunnelLightAhead;constructor(t,e,n){this.textures=e,this.quality=n,this.network=new Kl(t),this.noise=new ga(ts(t)),this.assets=nv(e),this.tileManager=new ev(t,this.network,this.assets,n),this.root.add(this.tileManager.root);const{mesh:i,material:o}=this.createCloudSeaBlanket();this.cloudSeaMesh=i,this.cloudSeaMaterial=o,this.root.add(this.cloudSeaMesh),this.rebuildCloudPuffs(n.cloudPuffs),this.buildFarMountainRanges(),this.root.add(this.farMountainsGroup);const{lines:r,material:a,positions:l}=this.createRainSystem();this.rainPoints=r,this.rainMaterial=a,this.rainPositions=l,this.root.add(this.rainPoints),this.tunnelLightNear=new Sl(16767126,0,42,1.35),this.tunnelLightAhead=new Sl(16767126,0,48,1.35),this.root.add(this.tunnelLightNear,this.tunnelLightAhead);const c=this.network.sample(this.network.rootEdgeId,0).position;this.tileManager.primeAround(c),this.updateStreaming(this.network.rootEdgeId,0,c,!0)}resetSeed(t){this.clearAllRoadChunks(),this.clearAllJunctionVisuals(),this.network=new Kl(t),this.noise=new ga(ts(t)),this.lastStreamX=Number.NaN,this.lastStreamZ=Number.NaN,this.lastStreamGraphVer=-1,this.tileManager.resetWorld(t,this.network);const e=this.network.sample(this.network.rootEdgeId,0).position;this.tileManager.primeAround(e),this.updateStreaming(this.network.rootEdgeId,0,e,!0)}teleportPrime(t,e,n){this.network.ensureExpandedAround(n,t,760,2),this.tileManager.primeAround(n),this.updateStreaming(t,e,n,!0)}setQuality(t,e,n,i){const o=t.cloudPuffs!==this.quality.cloudPuffs;this.quality=t,o&&this.rebuildCloudPuffs(t.cloudPuffs),this.tileManager.setQuality(t,i),this.updateStreaming(e,n,i,!0)}updateStreaming(t,e,n,i=!1){this.network.ensureExpandedAround(n,t,760,2),this.tileManager.updateStreaming(n,i);const o=this.network.getGraphVersion();if(!i&&o===this.lastStreamGraphVer){const h=n.x-this.lastStreamX,u=n.z-this.lastStreamZ;if(h*h+u*u<576)return}this.lastStreamX=n.x,this.lastStreamZ=n.z,this.lastStreamGraphVer=o;const r=this.quality.id==="ultra"?760:this.quality.id==="low"?520:640,a=r+140,l=r*r,c=a*a;for(const[h,u]of this.roadChunks.entries()){const f=u.centerPos.x-n.x,g=u.centerPos.z-n.z;f*f+g*g>c&&(this.root.remove(u.group),u.dispose(),this.roadChunks.delete(h))}const d=this.network.sample(t,0);for(const h of this.network.edges.values()){if(n.x<h.minX-r||n.x>h.maxX+r||n.z<h.minZ-r||n.z>h.maxZ+r)continue;const u=Math.floor(h.minS/Ts),f=Math.ceil(h.length/Ts)-1;for(let g=u;g<=f;g++){const v=`${h.id}:${g}`;if(this.roadChunks.has(v))continue;const m=Math.min(h.length,Math.max(h.minS,(g+.5)*Ts));h.sample(m,d);const p=d.position.x-n.x,y=d.position.z-n.z;if(p*p+y*y<=l){const _=new Vg(h,g,this.assets,this.textures);this.roadChunks.set(v,_),this.root.add(_.group)}}}for(const[h,u]of this.junctionVisuals.entries()){const f=this.network.getJunction(h);(!f||(f.x-n.x)**2+(f.z-n.z)**2>c)&&(this.disposeJunctionVisual(u),this.junctionVisuals.delete(h))}for(const h of this.network.junctions.values())if(!(!h.expanded||this.junctionVisuals.has(h.id))&&(h.x-n.x)**2+(h.z-n.z)**2<=l){const u=this.buildJunctionVisual(h);u&&(this.junctionVisuals.set(h.id,u),this.root.add(u.group))}}buildJunctionVisual(t){if(t.parentEdgeId===null||t.leftEdgeId===null||t.rightEdgeId===null)return null;const e=this.network.edges.get(t.parentEdgeId),n=this.network.edges.get(t.leftEdgeId),i=this.network.edges.get(t.rightEdgeId);if(!e||!n||!i)return null;const o=new ee,r=[],a=[],l=Math.max(20,e.length-58),c=e.sample(l);if(c.tunnelFactor<.1){const A=new ee;A.position.copy(c.position);const C=new ne().makeBasis(c.right,c.up,c.tangent.clone().negate());A.quaternion.setFromRotationMatrix(C);const S=Pe+1.05,M=new Te(.14,.17,7.6,8),T=new Vt(S*2+.5,.28,.28),U=new Vt(6.4,1.82,.14);r.push(M,T,U);const F=new St(M,this.assets.signPostMaterial);F.position.set(-S,3.3,0);const I=new St(M,this.assets.signPostMaterial);I.position.set(S,3.3,0);const D=new St(T,this.assets.signPostMaterial);D.position.set(0,6.45,0);const O=this.textures.getForkGantryTexture(t.name,n.route.code,n.destinationName,i.route.code,i.destinationName),H=new Ot({map:O,emissiveMap:O,emissive:new G("#d8f8e8"),emissiveIntensity:.25,roughness:.42});a.push(H);const P=new St(U,H);P.position.set(0,6.45,.18),A.add(F,I,D,P),o.add(A)}const d=n.sample(30),h=i.sample(30),u=d.position.clone().lerp(h.position,.5),f=d.tangent.clone().add(h.tangent).normalize(),g=new N().crossVectors(f,new N(0,1,0)).normalize(),v=new N().crossVectors(g,f).normalize(),m=new ee;m.position.copy(u),m.quaternion.setFromRotationMatrix(new ne().makeBasis(g,v,f.clone().negate()));const p=new Te(.55,.9,.42,6),y=new Te(.055,.06,2.2,8),_=new Vt(.95,.95,.08);r.push(p,y,_);const x=new St(p,this.assets.concreteCurbMaterial);x.position.set(0,.12,0);const E=new St(y,this.assets.signPostMaterial);E.position.set(0,1.1,-.05);const w=new St(_,this.assets.goreChevronMaterial);return w.position.set(0,1.95,.02),m.add(x,E,w),o.add(m),{junctionId:t.id,group:o,geometries:r,materials:a}}getWaterAudioIntensity(t,e){const n=this.tileManager.sampleNearbyWaterIntensity(t.x,t.z);return Math.min(1,Math.max(n,e*.72))}updateEnvironment(t,e,n,i,o,r,a,l,c,d,h,u,f,g,v=0,m=0,p=0){this.assets.windUniforms.uTime.value=e,this.assets.setReflectorGlow(Math.max(u,v*.85),f,g);const y=v>.02;if(this.tunnelLightNear.visible=y,this.tunnelLightAhead.visible=y,y){const A=this.network.sample(m,p+4),C=this.network.sample(m,p+24);this.tunnelLightNear.position.copy(A.position).addScaledVector(A.up,5.1),this.tunnelLightAhead.position.copy(C.position).addScaledVector(C.up,5.1),this.tunnelLightNear.intensity=v*26,this.tunnelLightAhead.intensity=v*22}const _=this.assets.streamUniforms;_.uTime.value=e,_.uSunDir.value.copy(i),_.uSunColor.value.copy(o),_.uSkyColor.value.copy(r),_.uFogColor.value.copy(c),_.uFogDensity.value=d;const x=h==="cloudsea"?n.y-82:h==="fog"?n.y-28:h==="rain"?n.y-95:n.y-160;this.cloudSeaMesh.position.set(n.x,Vi.lerp(this.cloudSeaMesh.position.y,x,t*1.4),n.z);const E=this.cloudSeaMaterial.uniforms;if(E.uTime.value=e,E.uWorldOffset.value.set(n.x,n.z),E.uSunDir.value.copy(i),E.uTopColor.value.copy(a),E.uShadowColor.value.copy(l),E.uFogColor.value.copy(c),E.uOpacity.value=h==="cloudsea"?.9:h==="fog"?.86:h==="rain"?.75:.48,this.cloudPuffsMesh){const A=new ne,C=new bn,S=new N,M=new N,T=new N(0,1,0),U=this.cloudPuffsMesh.material;U.color.copy(a),U.opacity=h==="cloudsea"?.34:h==="fog"?.46:h==="rain"?.28:.12;const F=this.cloudSeaMesh.position.y+18;for(let I=0;I<this.cloudPuffOffsets.length;I++){const D=this.cloudPuffOffsets[I],O=((D.x+e*D.speed)%1400+2100)%1400-700,H=((D.z+e*D.speed*.45)%1400+2100)%1400-700;S.set(n.x+O,F+D.y+Math.sin(e*.25+D.phase)*7,n.z+H),C.setFromAxisAngle(T,D.phase),M.set(D.scale,D.scale*.38,D.scale),A.compose(S,C,M),this.cloudPuffsMesh.setMatrixAt(I,A)}this.cloudPuffsMesh.instanceMatrix.needsUpdate=!0}this.farMountainsGroup.position.set(n.x,n.y-120,n.z);for(const A of this.farMountainMeshes){const C=new G("#283b34");A.mat.color.copy(c).lerp(C,A.depthTint*(1-u*.32))}const w=g*(1-v*.95);if(this.rainPoints.visible=w>.02,this.rainPoints.visible){this.rainMaterial.opacity=w*.48,this.rainPoints.position.set(n.x,n.y,n.z);const A=34*t,C=5.5*t;for(let S=0;S<this.rainCount;S++){const M=S*6;let T=this.rainPositions[M]-C,U=this.rainPositions[M+1]-A;const F=this.rainPositions[M+2];U<-12&&(U+=42,T=(Math.random()-.5)*62),T<-31&&(T+=62),this.rainPositions[M]=T,this.rainPositions[M+1]=U,this.rainPositions[M+2]=F,this.rainPositions[M+3]=T+.16,this.rainPositions[M+4]=U+1.05,this.rainPositions[M+5]=F}this.rainPoints.geometry.attributes.position.needsUpdate=!0}}createCloudSeaBlanket(){const t=new Ge(4600,4600,96,96);t.rotateX(-Math.PI*.5);const e=new gn({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uWorldOffset:{value:new At},uSunDir:{value:new N(.4,.5,-.6)},uTopColor:{value:new G("#f7f4ee")},uShadowColor:{value:new G("#8ba0b8")},uFogColor:{value:new G("#b6cce0")},uOpacity:{value:.9}},vertexShader:`
        uniform float uTime;
        uniform vec2 uWorldOffset;
        varying vec2 vWorldXZ;
        varying float vDist;
        varying float vBillow;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }
        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        void main() {
          vec3 pos = position;
          vec2 wxz = pos.xz + uWorldOffset;
          vec2 flow = wxz * 0.0024 + vec2(uTime * 0.014, uTime * 0.009);
          float n1 = vnoise(flow);
          float n2 = vnoise(flow * 2.3 - vec2(uTime * 0.02, 0.0));
          float billow = n1 * 0.65 + n2 * 0.35;
          pos.y += (billow - 0.5) * 44.0;
          vWorldXZ = wxz;
          vDist = length(position.xz);
          vBillow = billow;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uSunDir;
        uniform vec3 uTopColor;
        uniform vec3 uShadowColor;
        uniform vec3 uFogColor;
        uniform float uOpacity;

        varying vec2 vWorldXZ;
        varying float vDist;
        varying float vBillow;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }
        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }
        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          for (int i = 0; i < 4; i++) {
            v += a * vnoise(p);
            p = p * 2.04 + vec2(17.3, 9.1);
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec2 p = vWorldXZ * 0.0032 + vec2(uTime * 0.018, uTime * 0.011);
          float cloud = fbm(p);
          float fine = fbm(p * 2.6 - vec2(uTime * 0.025, -uTime * 0.01));
          float density = smoothstep(0.24, 0.78, cloud * 0.7 + fine * 0.3 + (vBillow - 0.45) * 0.35);

          float lit = smoothstep(0.32, 0.85, cloud * 0.55 + vBillow * 0.45);
          vec3 col = mix(uShadowColor, uTopColor, lit);

          float fogAmt = smoothstep(750.0, 2200.0, vDist);
          col = mix(col, uFogColor, fogAmt * 0.88);
          float edgeFade = 1.0 - smoothstep(1650.0, 2280.0, vDist);
          float alpha = density * uOpacity * edgeFade;
          if (alpha < 0.015) discard;

          gl_FragColor = vec4(col, alpha);
        }
      `}),n=new St(t,e);return n.position.y=360,n.renderOrder=2,{mesh:n,material:e}}rebuildCloudPuffs(t){this.cloudPuffsMesh&&(this.root.remove(this.cloudPuffsMesh),this.cloudPuffsMesh.geometry.dispose(),this.cloudPuffsMesh.material.dispose(),this.cloudPuffsMesh=null);const e=new Ge(1,1);e.rotateX(-Math.PI*.5);const n=new _i({map:this.textures.cloudPuff,transparent:!0,depthWrite:!1,opacity:.34,side:Oe});this.cloudPuffsMesh=new Un(e,n,t),this.cloudPuffsMesh.renderOrder=3,this.cloudPuffOffsets=[];for(let i=0;i<t;i++)this.cloudPuffOffsets.push({x:(Math.random()-.5)*1400,y:(Math.random()-.5)*45,z:(Math.random()-.5)*1400,scale:130+Math.random()*210,speed:4+Math.random()*8,phase:Math.random()*Math.PI*2});this.root.add(this.cloudPuffsMesh)}buildFarMountainRanges(){const t=[{innerR:680,outerR:1220,peakH:380,baseDrop:-240,phase:.4,depthTint:.56},{innerR:1220,outerR:1950,peakH:560,baseDrop:-220,phase:2.1,depthTint:.36},{innerR:1920,outerR:2900,peakH:760,baseDrop:-200,phase:4.3,depthTint:.2}];for(const e of t){const r=new Float32Array(4221),a=[];for(let h=0;h<=6;h++){const u=h/6,f=Vi.lerp(e.innerR,e.outerR,u);for(let g=0;g<=200;g++){const v=g/200*Math.PI*2,m=Math.cos(v)*f,p=Math.sin(v)*f,y=this.noise.erodedMountain(m*.72+e.phase*180,p*.72-e.phase*140),_=Math.sin(u*Math.PI),x=.55+.45*Math.sin(v*5+e.phase)*Math.cos(v*3-e.phase),E=e.baseDrop+_*e.peakH*(.42+y.height*.72)*x+u*70,w=h*201+g;r[w*3]=m,r[w*3+1]=E,r[w*3+2]=p}}for(let h=0;h<6;h++)for(let u=0;u<200;u++){const f=h*201+u,g=f+1,v=(h+1)*201+u,m=v+1;a.push(f,g,v,g,m,v)}const l=new Me;l.setAttribute("position",new fe(r,3)),l.setIndex(a),l.computeVertexNormals();const c=new Ot({color:new G("#475c6e"),roughness:1,metalness:0,flatShading:!1,fog:!0}),d=new St(l,c);this.farMountainsGroup.add(d),this.farMountainMeshes.push({mesh:d,mat:c,depthTint:e.depthTint})}}createRainSystem(){const t=new Float32Array(this.rainCount*6);for(let o=0;o<this.rainCount;o++){const r=(Math.random()-.5)*62,a=(Math.random()-.2)*42,l=(Math.random()-.5)*62,c=o*6;t[c]=r,t[c+1]=a,t[c+2]=l,t[c+3]=r+.16,t[c+4]=a+1.05,t[c+5]=l}const e=new Me;e.setAttribute("position",new fe(t,3));const n=new Nc({color:new G("#c8d8e6"),transparent:!0,opacity:.4,depthWrite:!1}),i=new Hu(e,n);return i.visible=!1,i.frustumCulled=!1,{lines:i,material:n,positions:t}}clearAllRoadChunks(){for(const t of this.roadChunks.values())this.root.remove(t.group),t.dispose();this.roadChunks.clear()}disposeJunctionVisual(t){this.root.remove(t.group);for(const e of t.geometries)e.dispose();for(const e of t.materials)e.dispose()}clearAllJunctionVisuals(){for(const t of this.junctionVisuals.values())this.disposeJunctionVisual(t);this.junctionVisuals.clear()}dispose(){this.clearAllRoadChunks(),this.clearAllJunctionVisuals(),this.tileManager.dispose(),this.assets.dispose(),this.cloudSeaMesh.geometry.dispose(),this.cloudSeaMaterial.dispose(),this.cloudPuffsMesh&&(this.cloudPuffsMesh.geometry.dispose(),this.cloudPuffsMesh.material.dispose());for(const t of this.farMountainMeshes)t.mesh.geometry.dispose(),t.mat.dispose();this.rainPoints.geometry.dispose(),this.rainMaterial.dispose()}}const se=(s,t=18)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`,Kt={brandCrest:(s=20)=>se('<path d="M2.5 18.5L9.2 7.5L13.5 13.8L16.8 9.2L21.5 18.5"/><path d="M2 18.5H22" stroke-opacity="0.45"/>',s),scene:()=>se('<path d="M3 18l5.5-8 4.2 5.2 2.8-3.7L21 18H3z"/><circle cx="17.5" cy="6.5" r="2.2"/>'),vehicle:()=>se('<path d="M3.5 14.5l1.6-4.8A2 2 0 0 1 7 8.3h10a2 2 0 0 1 1.9 1.4l1.6 4.8"/><path d="M2.5 14.5h19v3.2a1 1 0 0 1-1 1h-1.2a1.5 1.5 0 0 1-3 0H7.7a1.5 1.5 0 0 1-3 0H3.5a1 1 0 0 1-1-1v-3.2z"/>'),moto:()=>se('<circle cx="5.5" cy="16.5" r="3"/><circle cx="18.5" cy="16.5" r="3"/><path d="M8.5 16.5h4.2l3.3-6.5h-4l-2.5 3.2H6.8"/><path d="M14.5 7.5h3.2l1.8 3.5"/>'),coach:()=>se('<rect x="3" y="6" width="18" height="11" rx="2"/><path d="M3 12.5h18"/><circle cx="7" cy="18.2" r="1.4"/><circle cx="17" cy="18.2" r="1.4"/>'),camera:()=>se('<path d="M3 9a2 2 0 0 1 2-2h2.2l1.5-2h6.6l1.5 2H19a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z"/><circle cx="12" cy="13" r="3.2"/>'),audio:()=>se('<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 6a8.5 8.5 0 0 1 0 12"/>'),audioMuted:()=>se('<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M16 9l5 6"/><path d="M21 9l-5 6"/>'),settings:()=>se('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'),eyeOff:()=>se('<path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-10-8-10-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="M1 1l22 22"/>'),eye:()=>se('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>'),help:()=>se('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.8.8c0 1.6-2.3 2.1-2.3 3.4"/><circle cx="12" cy="17.2" r="0.6" fill="currentColor"/>'),headlight:(s=16)=>se('<path d="M9 6a6 6 0 0 0 0 12h2V6H9z"/><path d="M14.5 7.5l5-1"/><path d="M14.5 12h5.5"/><path d="M14.5 16.5l5 1"/>',s),shuffle:(s=16)=>se('<path d="M16 3h5v5"/><path d="M4 20L21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/>',s),reset:(s=16)=>se('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',s),close:(s=18)=>se('<path d="M18 6L6 18"/><path d="M6 6l12 12"/>',s),sunrise:(s=16)=>se('<path d="M12 3v3"/><path d="M4.9 10.9l2.1 2.1"/><path d="M19.1 10.9l-2.1 2.1"/><path d="M2 18h20"/><path d="M7 18a5 5 0 0 1 10 0"/>',s),sun:(s=16)=>se('<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M4.9 4.9l1.4 1.4"/><path d="M17.7 17.7l1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M4.9 19.1l1.4-1.4"/><path d="M17.7 6.3l1.4-1.4"/>',s),sunset:(s=16)=>se('<path d="M12 10V4"/><path d="M2 18h20"/><path d="M6 18a6 6 0 0 1 12 0"/><path d="M4 21h16" stroke-opacity="0.5"/>',s),twilight:(s=16)=>se('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',s),stars:(s=16)=>se('<path d="M12 3l1.4 3.6L17 8l-3.6 1.4L12 13l-1.4-3.6L7 8l3.6-1.4L12 3z"/><path d="M18.5 14l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z"/><circle cx="6" cy="17" r="1" fill="currentColor"/>',s),cloudSea:(s=16)=>se('<path d="M6.5 16h11a4 4 0 0 0 .5-7.95A5.5 5.5 0 0 0 7.2 6.8 3.8 3.8 0 0 0 6.5 16z"/><path d="M3 19.5h18" stroke-opacity="0.6"/>',s),fog:(s=16)=>se('<path d="M3 9h18"/><path d="M5 13.5h14"/><path d="M3 18h16"/>',s),rain:(s=16)=>se('<path d="M6 14h12a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 8.5 6 3.5 3.5 0 0 0 6 14z"/><path d="M8 17l-1 3"/><path d="M12 17l-1 3"/><path d="M16 17l-1 3"/>',s),music:(s=16)=>se('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',s),minus:(s=14)=>se('<path d="M5 12h14"/>',s),plus:(s=14)=>se('<path d="M12 5v14"/><path d="M5 12h14"/>',s),chevronLeft:(s=20)=>se('<path d="M15 18l-6-6 6-6"/>',s),chevronRight:(s=20)=>se('<path d="M9 18l6-6-6-6"/>',s),map:(s=18)=>se('<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5V6.5z"/><path d="M9 4v13.5"/><path d="M15 6.5V20"/>',s),forkLeft:(s=16)=>se('<path d="M16 19v-6.5a4 4 0 0 0-1.2-2.8L9 4"/><path d="M9 9.5V4h5.5"/>',s),forkRight:(s=16)=>se('<path d="M8 19v-6.5a4 4 0 0 1 1.2-2.8L15 4"/><path d="M15 9.5V4H9.5"/>',s),locate:(s=16)=>se('<circle cx="12" cy="12" r="3"/><path d="M12 2v3"/><path d="M12 19v3"/><path d="M2 12h3"/><path d="M19 12h3"/>',s),teleport:(s=15)=>se('<path d="M12 21s-6-5.3-6-10.5a6 6 0 1 1 12 0C18 15.7 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.2"/>',s),navRoute:(s=15)=>se('<path d="M3 11l19-8-8 19-2.8-8.2L3 11z"/>',s)},hv={chase:"追尾視角",cockpit:"第一人稱座艙",hood:"車頭視角",orbit:"自由環繞"};class uv{root;actions;settings;activeDrawer=null;toastTimer=null;entryCueDismissed=!1;elAltVal;elGradeVal;elZoneDot;elZoneName;elOdoVal;elOdoUnit;elSpeedVal;elSpeedUnit;elAvgVal;elCurvePath;elAutosteerBtn;elCruiseDown;elCruiseUp;elHeadlightChip;elCameraChip;elBrandSeed;elMuteBtn;elEntryCue;elToast;elDrawerAnchor;elTouchLayer;elForkBanner;elForkMeta;elForkLeftBtn;elForkRightBtn;elForkLeftRoute;elForkLeftDest;elForkRightRoute;elForkRightDest;activeForkJunctionId=-1;elTimeSliderVal=null;elTimeSliderInput=null;elFpsVal=null;tLeft=!1;tRight=!1;tGas=!1;tBrake=!1;constructor(t,e,n){this.root=t,this.settings={...e},this.actions=n,this.mountSkeleton(),this.syncSettingsUI(e),window.setTimeout(()=>this.dismissEntryCue(),7e3)}mountSkeleton(){this.root.innerHTML=`
      <div class="hud-scrim"></div>

      <div class="hud-entry-cue" id="hud-entry-cue">
        <div class="entry-title-row">
          <span class="entry-route-shield">台14甲</span>
          <span class="entry-name">雲嶺 3275</span>
        </div>
        <div class="entry-hint">自動巡航中 · 按 WASD / 方向鍵接手駕駛 · 拖曳畫面環顧山景</div>
      </div>

      <div class="hud-toast" id="hud-toast" role="status"></div>

      <!-- Receding Upcoming Mountain Highway Fork Selector Banner -->
      <div class="hud-fork-banner" id="hud-fork-banner" aria-live="polite">
        <div class="fork-meta-row" id="hud-fork-meta">前方 150M 岔路 · 大禹嶺</div>
        <div class="fork-choices-row">
          <button type="button" class="fork-branch-btn" id="btn-fork-left">
            <span class="fork-dir-icon">${Kt.forkLeft(16)}</span>
            <span class="fork-route-tag" id="fork-left-route">台8線</span>
            <span class="fork-dest-name" id="fork-left-dest">梨山</span>
            <kbd class="fork-keycap">A</kbd>
          </button>
          <button type="button" class="fork-branch-btn" id="btn-fork-right">
            <kbd class="fork-keycap">D</kbd>
            <span class="fork-route-tag" id="fork-right-route">台14甲</span>
            <span class="fork-dest-name" id="fork-right-dest">武嶺</span>
            <span class="fork-dir-icon">${Kt.forkRight(16)}</span>
          </button>
        </div>
      </div>

      <button type="button" class="hud-restore-pill" id="btn-restore-hud" aria-label="顯示介面">
        ${Kt.eye()}
        <span>顯示介面 (H)</span>
      </button>

      <div class="touch-controls-layer ${this.settings.touchControlsVisible?"":"hidden"}" id="touch-layer">
        <div class="touch-cluster">
          <button type="button" class="touch-btn" id="touch-left" aria-label="左轉">${Kt.chevronLeft()}</button>
          <button type="button" class="touch-btn" id="touch-right" aria-label="右轉">${Kt.chevronRight()}</button>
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
                ${Kt.minus()}
              </button>
              <button type="button" class="autosteer-pill active" id="btn-autosteer" aria-pressed="true" title="切換自動駕駛 (E)">
                AUTOSTEER
              </button>
              <button type="button" class="cruise-nudge-btn" id="btn-cruise-up" aria-label="提高巡航時速" title="提高巡航速 (+)">
                ${Kt.plus()}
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
                ${Kt.headlight(14)}
                <span>自動頭燈</span>
              </button>
              <button type="button" class="status-micro-btn" id="chip-camera" title="切換鏡頭 (C)">
                ${Kt.camera()}
                <span>追尾視角</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Bottom Minimal Navigation Dock -->
        <nav class="dock-row" aria-label="模擬器控制列">
          <div class="dock-brand">
            ${Kt.brandCrest(18)}
            <span class="dock-brand-name">雲嶺 3275</span>
            <span class="dock-brand-seed" id="hud-brand-seed">WULING-3275</span>
          </div>

          <div class="dock-tabs">
            <button type="button" class="dock-tab-btn" data-tab="scene" aria-expanded="false">
              ${Kt.scene()}<span>場景</span>
            </button>
            <button type="button" class="dock-tab-btn" data-tab="vehicle" aria-expanded="false">
              ${Kt.vehicle()}<span>載具</span>
            </button>
            <button type="button" class="dock-tab-btn" data-tab="camera" aria-expanded="false">
              ${Kt.camera()}<span>鏡頭</span>
            </button>
            <button type="button" class="dock-tab-btn" data-tab="audio" aria-expanded="false">
              ${Kt.music(18)}<span>聲景</span>
            </button>
            <button type="button" class="dock-tab-btn" data-tab="settings" aria-expanded="false">
              ${Kt.settings()}<span>設定</span>
            </button>
          </div>

          <div class="dock-actions">
            <button type="button" class="icon-action-btn" id="btn-open-map" aria-label="開啟互動地形地圖" title="地形公路地圖 (M)">
              ${Kt.map()}
            </button>
            <button type="button" class="icon-action-btn" id="btn-mute" aria-label="靜音或開啟音效" title="靜音 / 開啟 (N)">
              ${Kt.audio()}
            </button>
            <button type="button" class="icon-action-btn" id="btn-hide-hud" aria-label="純淨攝影模式" title="隱藏介面 (H)">
              ${Kt.eyeOff()}
            </button>
            <button type="button" class="icon-action-btn" id="btn-help" aria-label="操作快捷鍵" title="操作指南 (?)">
              ${Kt.help()}
            </button>
          </div>
        </nav>
      </div>
    `,this.elAltVal=this.root.querySelector("#hud-alt"),this.elGradeVal=this.root.querySelector("#hud-grade"),this.elZoneDot=this.root.querySelector("#hud-zone-dot"),this.elZoneName=this.root.querySelector("#hud-zone-name"),this.elOdoVal=this.root.querySelector("#hud-odo"),this.elOdoUnit=this.root.querySelector("#hud-odo-unit"),this.elSpeedVal=this.root.querySelector("#hud-speed"),this.elSpeedUnit=this.root.querySelector("#hud-speed-unit"),this.elAvgVal=this.root.querySelector("#hud-avg"),this.elCurvePath=this.root.querySelector("#hud-curve-path"),this.elAutosteerBtn=this.root.querySelector("#btn-autosteer"),this.elCruiseDown=this.root.querySelector("#btn-cruise-down"),this.elCruiseUp=this.root.querySelector("#btn-cruise-up"),this.elHeadlightChip=this.root.querySelector("#chip-headlight"),this.elCameraChip=this.root.querySelector("#chip-camera"),this.elBrandSeed=this.root.querySelector("#hud-brand-seed"),this.elMuteBtn=this.root.querySelector("#btn-mute"),this.elEntryCue=this.root.querySelector("#hud-entry-cue"),this.elToast=this.root.querySelector("#hud-toast"),this.elDrawerAnchor=this.root.querySelector("#hud-drawer-anchor"),this.elTouchLayer=this.root.querySelector("#touch-layer"),this.elForkBanner=this.root.querySelector("#hud-fork-banner"),this.elForkMeta=this.root.querySelector("#hud-fork-meta"),this.elForkLeftBtn=this.root.querySelector("#btn-fork-left"),this.elForkRightBtn=this.root.querySelector("#btn-fork-right"),this.elForkLeftRoute=this.root.querySelector("#fork-left-route"),this.elForkLeftDest=this.root.querySelector("#fork-left-dest"),this.elForkRightRoute=this.root.querySelector("#fork-right-route"),this.elForkRightDest=this.root.querySelector("#fork-right-dest"),this.bindStaticHandlers(),this.bindTouchHandlers()}bindStaticHandlers(){this.elAutosteerBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleAutosteer()}),this.elCruiseDown.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onAdjustCruise(-5)}),this.elCruiseUp.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onAdjustCruise(5)}),this.elHeadlightChip.addEventListener("click",()=>{this.actions.onUserInteraction();const t=["auto","on","off"],e=t[(t.indexOf(this.settings.headlightMode)+1)%t.length];this.actions.onSelectHeadlightMode(e)}),this.elCameraChip.addEventListener("click",()=>{this.actions.onUserInteraction();const t=["chase","cockpit","hood","orbit"],e=t[(t.indexOf(this.settings.cameraMode)+1)%t.length];this.actions.onSelectCamera(e)}),this.root.querySelectorAll(".dock-tab-btn").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction();const e=t.dataset.tab;this.toggleDrawer(e)})}),this.root.querySelector("#btn-open-map").addEventListener("click",()=>{this.actions.onUserInteraction(),this.closeDrawer(),this.actions.onToggleMap()}),this.elForkLeftBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.activeForkJunctionId>0&&this.actions.onSelectForkBranch("left",this.activeForkJunctionId)}),this.elForkRightBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.activeForkJunctionId>0&&this.actions.onSelectForkBranch("right",this.activeForkJunctionId)}),this.elMuteBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMute()}),this.root.querySelector("#btn-hide-hud").addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleHudHidden()}),this.root.querySelector("#btn-restore-hud").addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleHudHidden()}),this.root.querySelector("#btn-help").addEventListener("click",()=>{this.actions.onUserInteraction(),this.toggleDrawer("help")}),document.getElementById("scene-canvas")?.addEventListener("pointerdown",()=>{this.activeDrawer&&this.closeDrawer()})}bindTouchHandlers(){const t=()=>{const n=(this.tRight?1:0)-(this.tLeft?1:0);this.actions.onTouchInput(n,this.tGas?1:0,this.tBrake?1:0)},e=(n,i)=>{const o=this.root.querySelector(n);if(!o)return;const r=a=>{a&&this.actions.onUserInteraction(),o.classList.toggle("pressed",a),i(a),t()};o.addEventListener("pointerdown",a=>{a.preventDefault(),o.setPointerCapture(a.pointerId),r(!0)}),o.addEventListener("pointerup",()=>r(!1)),o.addEventListener("pointercancel",()=>r(!1))};e("#touch-left",n=>this.tLeft=n),e("#touch-right",n=>this.tRight=n),e("#touch-gas",n=>this.tGas=n),e("#touch-brake",n=>this.tBrake=n)}dismissEntryCue(){this.entryCueDismissed||(this.entryCueDismissed=!0,this.elEntryCue.classList.add("faded"))}showToast(t){this.elToast.textContent=t,this.elToast.classList.add("visible"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.elToast.classList.remove("visible"),this.toastTimer=null},2200)}toggleDrawer(t){this.activeDrawer===t?this.closeDrawer():(this.activeDrawer=t,this.renderDrawer())}closeDrawer(){this.activeDrawer&&(this.activeDrawer=null,this.elDrawerAnchor.classList.remove("open"),this.updateDockTabHighlights())}updateDockTabHighlights(){this.root.querySelectorAll(".dock-tab-btn").forEach(e=>{const n=e.dataset.tab===this.activeDrawer;e.setAttribute("aria-expanded",n?"true":"false")}),this.root.querySelector("#btn-help")?.classList.toggle("active",this.activeDrawer==="help")}syncSettingsUI(t){this.settings={...t},this.root.classList.toggle("hud-hidden",t.hudHidden),this.elTouchLayer.classList.toggle("hidden",!t.touchControlsVisible||t.hudHidden),this.elBrandSeed.textContent=t.seed,this.elAutosteerBtn.classList.toggle("active",t.autosteer),this.elAutosteerBtn.setAttribute("aria-pressed",t.autosteer?"true":"false"),this.elAutosteerBtn.textContent=t.autosteer?`AUTOSTEER · ${Math.round(t.cruiseTargetKmh)}`:"MANUAL DRIVE",this.elCruiseDown.classList.toggle("hidden-nudge",!t.autosteer),this.elCruiseUp.classList.toggle("hidden-nudge",!t.autosteer),this.elMuteBtn.innerHTML=t.audioMuted?Kt.audioMuted():Kt.audio(),this.elMuteBtn.classList.toggle("active",t.audioMuted);const e=this.elCameraChip.querySelector("span");e&&(e.textContent=hv[t.cameraMode]),this.elSpeedUnit.textContent=t.speedUnit==="mph"?"MPH":"KM/H",this.elOdoUnit.textContent=t.speedUnit==="mph"?"MI":"KM",this.activeDrawer&&this.renderDrawer()}updateTelemetry(t,e){const i=this.settings.speedUnit==="mph"?.621371:1;this.elAltVal.textContent=Math.round(t.altitudeMeters).toLocaleString("en-US");const o=t.gradePercent>=0?"+":"";this.elGradeVal.textContent=`${o}${t.gradePercent.toFixed(1)}%`,this.elZoneDot.dataset.zone!==t.zoneId&&(this.elZoneDot.dataset.zone=t.zoneId,this.elZoneName.textContent=t.zoneName),this.elOdoVal.textContent=(t.odometerKm*i).toFixed(1),this.elSpeedVal.textContent=(t.speedKmh*i).toFixed(1),this.elAvgVal.textContent=(t.avg5kmKmh*i).toFixed(1),this.elHeadlightChip.classList.toggle("lit",t.headlightsActive);const r=this.elHeadlightChip.querySelector("span");if(r){const l=this.settings.headlightMode==="auto"?t.headlightsActive?"頭燈已啟":"自動頭燈":this.settings.headlightMode==="on"?"頭燈常亮":"頭燈關閉";r.textContent=l}if(t.upcomingCurvePoints.length>1){let l="";for(let c=0;c<t.upcomingCurvePoints.length;c++){const d=t.upcomingCurvePoints[c],h=(d.x*42).toFixed(1),u=(-d.y*52).toFixed(1);l+=c===0?`M ${h} ${u}`:` L ${h} ${u}`}this.elCurvePath.setAttribute("d",l)}const a=t.upcomingFork;if(a&&!this.settings.hudHidden){this.activeForkJunctionId=a.junctionId,this.elForkBanner.classList.add("visible");const l=Math.max(5,Math.round(a.distanceMeters/5)*5),c=t.navTargetName?` · 導航往 ${t.navTargetName}`:"";this.elForkMeta.textContent=`前方 ${l}M 岔路 · ${a.junctionName}${c}`,this.elForkLeftRoute.textContent=a.leftRouteCode,this.elForkLeftDest.textContent=a.leftDestName,this.elForkRightRoute.textContent=a.rightRouteCode,this.elForkRightDest.textContent=a.rightDestName,this.elForkLeftBtn.classList.toggle("selected",a.selectedBranch==="left"),this.elForkRightBtn.classList.toggle("selected",a.selectedBranch==="right")}else this.activeForkJunctionId=-1,this.elForkBanner.classList.remove("visible");this.activeDrawer==="scene"&&this.settings.autoTimeCycle&&this.elTimeSliderVal&&this.elTimeSliderInput&&(this.elTimeSliderVal.textContent=Er(e),this.elTimeSliderInput.value=e.toFixed(2)),this.activeDrawer==="settings"&&this.elFpsVal&&(this.elFpsVal.textContent=`${Math.round(t.fps)} FPS`)}renderDrawer(){this.elTimeSliderVal=null,this.elTimeSliderInput=null,this.elFpsVal=null,this.updateDockTabHighlights();let t="",e="";if(this.activeDrawer==="scene"){t="高山場景與天象";const n=[{id:"dawn",label:"晨曦雲海",icon:Kt.sunrise()},{id:"noon",label:"晴朗高山",icon:Kt.sun()},{id:"sunset",label:"金紅夕陽",icon:Kt.sunset()},{id:"twilight",label:"紫暮藍調",icon:Kt.twilight()},{id:"night",label:"暗空星空",icon:Kt.stars()}],i=[{id:"clear",label:"晴朗通透",icon:Kt.sun()},{id:"cloudsea",label:"雲海山嵐",icon:Kt.cloudSea()},{id:"fog",label:"午後濃霧",icon:Kt.fog()},{id:"rain",label:"高山細雨",icon:Kt.rain()}];e=`
        <div class="control-group">
          <div class="control-row-head">
            <span>高山天色預設（快捷鍵 1–5）</span>
          </div>
          <div class="choice-grid choice-grid-5">
            ${n.map(o=>`
              <button type="button" class="choice-btn ${this.settings.lightingPreset===o.id?"selected":""}" data-lighting="${o.id}">
                ${o.icon}
                <span>${o.label}</span>
              </button>`).join("")}
          </div>
        </div>

        <div class="control-group">
          <div class="control-row-head">
            <span>太陽時辰微調</span>
            <span class="control-val-mono" id="drawer-time-val">${Er(this.settings.timeOfDay)}</span>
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
            ${i.map(o=>`
              <button type="button" class="choice-btn ${this.settings.weatherPreset===o.id?"selected":""}" data-weather="${o.id}">
                ${o.icon}
                <span>${o.label}</span>
              </button>`).join("")}
          </div>
        </div>

        <div class="control-group">
          <div class="control-row-head"><span>無限山路種子碼（Seed）</span></div>
          <form class="seed-input-row" id="seed-form">
            <input type="text" class="seed-input" id="seed-input" value="${dv(this.settings.seed)}" maxlength="20" aria-label="山路種子碼" />
            <button type="submit" class="action-pill-btn primary">套用路段</button>
            <button type="button" class="action-pill-btn" id="btn-random-seed" title="隨機生成全新台灣山道">
              ${Kt.shuffle()}<span>換條山路</span>
            </button>
          </form>
        </div>
      `}else if(this.activeDrawer==="vehicle"){t="載具與塗裝";const n=[{id:"coupe",label:"雲嶺 GT 跑車",sub:"流線雙門 · 靈敏巡航",icon:Kt.vehicle()},{id:"moto",label:"稜線流線重機",sub:"過彎傾角 · 座艙雙鏡",icon:Kt.moto()},{id:"coach",label:"合歡觀光巴士",sub:"高視野 · 沉穩懸吊",icon:Kt.coach()}],i=[{id:"auto",label:"自動感應"},{id:"on",label:"頭燈常亮"},{id:"off",label:"關閉頭燈"}];e=`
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
            ${Us.map(o=>`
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
            ${Kt.reset()}<span>回正至右側車道（R）</span>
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
                <span>${Bi[o].label}</span>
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
          ${[["油門 / 煞車倒車","W S / ↑ ↓"],["左右轉向 / 岔路選向","A D / ← →"],["開啟互動地形地圖","M"],["自動巡航開關","E"],["增減巡航目標速","+ - / Q Z"],["切換四種鏡頭","C"],["切換車燈模式","L"],["隱藏介面攝影模式","H"],["回正至右側車道","R"],["快速切換五段天色","1 – 5"],["靜音 / 開啟聲景","N"],["拖曳畫面環顧山景","滑鼠左鍵"]].map(([i,o])=>`<div class="shortcut-item"><span>${i}</span><kbd class="keycap">${o}</kbd></div>`).join("")}
        </div>
        <div style="font-size:12px;color:var(--mist-dim);line-height:1.5">
          支援 Xbox / PlayStation 標準手把（左類比轉向、RT/LT 油門煞車、Y 換鏡頭、X 自動駕駛、B 車燈）。
        </div>
      `);this.elDrawerAnchor.innerHTML=`
      <div class="drawer-surface">
        <div class="drawer-header">
          <h2 class="drawer-title">${t}</h2>
          <button type="button" class="drawer-close-btn" id="drawer-close" aria-label="關閉面板">
            ${Kt.close()}
          </button>
        </div>
        <div class="drawer-body">${e}</div>
      </div>
    `,this.elDrawerAnchor.classList.add("open"),this.bindDrawerEvents()}bindDrawerEvents(){if(this.elDrawerAnchor.querySelector("#drawer-close")?.addEventListener("click",()=>this.closeDrawer()),this.activeDrawer==="scene")this.elDrawerAnchor.querySelectorAll("[data-lighting]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectLightingPreset(t.dataset.lighting)})}),this.elTimeSliderVal=this.elDrawerAnchor.querySelector("#drawer-time-val"),this.elTimeSliderInput=this.elDrawerAnchor.querySelector("#drawer-time-slider"),this.elTimeSliderInput?.addEventListener("input",()=>{const t=Number(this.elTimeSliderInput.value);this.elTimeSliderVal&&(this.elTimeSliderVal.textContent=Er(t)),this.actions.onSetTimeOfDay(t)}),this.elDrawerAnchor.querySelector("#switch-autotime")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleAutoTimeCycle()}),this.elDrawerAnchor.querySelectorAll("[data-weather]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectWeatherPreset(t.dataset.weather)})}),this.elDrawerAnchor.querySelector("#seed-form")?.addEventListener("submit",t=>{t.preventDefault();const n=this.elDrawerAnchor.querySelector("#seed-input")?.value.trim().toUpperCase();n&&this.actions.onApplySeed(n)}),this.elDrawerAnchor.querySelector("#btn-random-seed")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onRandomizeSeed()});else if(this.activeDrawer==="vehicle")this.elDrawerAnchor.querySelectorAll("[data-vehicle]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectVehicle(t.dataset.vehicle)})}),this.elDrawerAnchor.querySelectorAll("[data-paint]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectPaint(t.dataset.paint)})}),this.elDrawerAnchor.querySelectorAll("[data-hl]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectHeadlightMode(t.dataset.hl)})}),this.elDrawerAnchor.querySelector("#btn-reset-road")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onResetRoad()});else if(this.activeDrawer==="camera"){this.elDrawerAnchor.querySelectorAll("[data-cam]").forEach(n=>{n.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectCamera(n.dataset.cam)})});const t=this.elDrawerAnchor.querySelector("#drawer-fov-slider"),e=this.elDrawerAnchor.querySelector("#drawer-fov-val");t?.addEventListener("input",()=>{const n=Number(t.value);e&&(e.textContent=`${n}°`),this.actions.onSetFov(n)})}else if(this.activeDrawer==="audio"){this.elDrawerAnchor.querySelector("#switch-sound-on")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMute()}),this.elDrawerAnchor.querySelector("#switch-music-on")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMusic()});const t=this.elDrawerAnchor.querySelector("#vol-master"),e=this.elDrawerAnchor.querySelector("#vol-ambient"),n=this.elDrawerAnchor.querySelector("#vol-music"),i=this.elDrawerAnchor.querySelector("#vol-master-val"),o=this.elDrawerAnchor.querySelector("#vol-ambient-val"),r=this.elDrawerAnchor.querySelector("#vol-music-val"),a=()=>{this.actions.onUserInteraction();const l=Number(t?.value??this.settings.masterVolume),c=Number(e?.value??this.settings.ambientVolume),d=Number(n?.value??this.settings.musicVolume);i&&(i.textContent=`${Math.round(l*100)}%`),o&&(o.textContent=`${Math.round(c*100)}%`),r&&(r.textContent=`${Math.round(d*100)}%`),this.actions.onSetVolumes(l,c,d)};t?.addEventListener("input",a),e?.addEventListener("input",a),n?.addEventListener("input",a)}else this.activeDrawer==="settings"&&(this.elFpsVal=this.elDrawerAnchor.querySelector("#drawer-fps-val"),this.elDrawerAnchor.querySelectorAll("[data-quality]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectQuality(t.dataset.quality)})}),this.elDrawerAnchor.querySelectorAll("[data-unit]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectSpeedUnit(t.dataset.unit)})}),this.elDrawerAnchor.querySelector("#switch-touch")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleTouchControls()}))}}function Er(s){const t=(s%24+24)%24,e=Math.floor(t),n=Math.floor((t-e)*60);return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function dv(s){return s.replace(/[&<>"']/g,t=>{switch(t){case"&":return"&amp;";case"<":return"&lt;";case">":return"&gt;";case'"':return"&quot;";default:return"&#39;"}})}function rc(s){let t="dawn",e=1/0;for(const[n,i]of Object.entries(va)){const o=Math.min(Math.abs(s-i),24-Math.abs(s-i));o<e&&(e=o,t=n)}return t}const _n=1024,In=96;class fv{host;callbacks;network;isOpen=!1;reliefCache=new Map;maxCacheTiles=84;trail=[];minimapWrap;minimapCanvas;minimapCtx;elMiniRouteBadge;elMiniDestText;modalOverlay;fullCanvas;fullCtx;elFullMeta;elScaleLabel;elScaleBar;elClearNavBtn;elPopup;viewCenterX=0;viewCenterZ=0;zoomPxPerMeter=.24;isPanning=!1;panMoved=!1;panStartX=0;panStartY=0;panOriginWorldX=0;panOriginWorldZ=0;selectedJunctionId=null;hoveredJunctionId=null;vehX=0;vehZ=0;vehHeading=0;activeEdgeId=0;navPlan=null;constructor(t,e,n){this.host=t,this.network=e,this.callbacks=n,this.mountDOM(),this.bindEvents()}resetNetwork(t){this.network=t,this.reliefCache.clear(),this.trail=[],this.selectedJunctionId=null,this.hoveredJunctionId=null,this.navPlan=null,this.hidePopup()}setHudHidden(t){this.minimapWrap.classList.toggle("hidden-for-photo",t),t&&this.isOpen&&this.close()}open(){this.isOpen||(this.isOpen=!0,this.viewCenterX=this.vehX,this.viewCenterZ=this.vehZ,this.selectedJunctionId=null,this.hidePopup(),this.modalOverlay.classList.add("open"),this.resizeFullCanvas(),this.renderFullMap(4))}close(){this.isOpen&&(this.isOpen=!1,this.isPanning=!1,this.selectedJunctionId=null,this.hidePopup(),this.modalOverlay.classList.remove("open"))}toggle(){this.isOpen?this.close():this.open()}mountDOM(){const t=document.createElement("div");t.className="map-system-root",t.innerHTML=`
      <!-- Top-Right Compact Live Topographic Minimap -->
      <div class="minimap-card" id="minimap-card" role="button" tabindex="0" aria-label="開啟完整地形公路地圖 (M)" title="點擊或按 M 開啟完整地形地圖">
        <canvas class="minimap-canvas" id="minimap-canvas" width="336" height="336"></canvas>
        <div class="minimap-compass">N</div>
        <div class="minimap-header-pill">
          <span class="mini-route-badge" id="mini-route-badge">台14甲</span>
          <span class="mini-dest-text" id="mini-dest-text">往 大禹嶺</span>
        </div>
        <div class="minimap-footer-hint">
          ${Kt.map(12)}
          <span>地形地圖 · M</span>
        </div>
      </div>

      <!-- Full-Screen Interactive Google-Maps-Terrain Style Modal -->
      <div class="map-modal-overlay" id="map-modal-overlay" role="dialog" aria-modal="true" aria-label="中央山脈互動地形公路地圖">
        <div class="map-modal-surface">
          <div class="map-modal-topbar">
            <div class="map-title-group">
              ${Kt.map(18)}
              <div>
                <h2 class="map-modal-title">中央山脈地形與岔路導覽圖</h2>
                <div class="map-modal-meta" id="map-full-meta">拖曳平移 · 滾輪縮放 · 點擊任一岔路口可導航或傳送</div>
              </div>
            </div>
            <div class="map-top-actions">
              <button type="button" class="map-ctrl-btn accent hidden" id="btn-map-clear-nav">取消導航</button>
              <button type="button" class="map-ctrl-btn" id="btn-map-recenter" title="回到車輛位置">
                ${Kt.locate(15)}<span>回到車輛</span>
              </button>
              <button type="button" class="map-close-btn" id="btn-map-close" aria-label="關閉地圖 (Esc)">
                ${Kt.close(18)}
              </button>
            </div>
          </div>

          <div class="map-canvas-stage" id="map-canvas-stage">
            <canvas class="map-full-canvas" id="map-full-canvas"></canvas>

            <!-- Floating Junction Action Popover -->
            <div class="map-junction-popup hidden" id="map-junction-popup"></div>

            <!-- Zoom Controls -->
            <div class="map-zoom-stack">
              <button type="button" class="map-zoom-btn" id="btn-map-zoom-in" aria-label="放大地圖">${Kt.plus(16)}</button>
              <button type="button" class="map-zoom-btn" id="btn-map-zoom-out" aria-label="縮小地圖">${Kt.minus(16)}</button>
            </div>

            <!-- Bottom-Left Legend + Scale Bar -->
            <div class="map-bottom-legend">
              <div class="map-legend-items">
                ${Eo.map(e=>`<span class="map-legend-chip"><i style="background:${e.mapColor}"></i>${e.code}</span>`).join("")}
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
    `,this.host.appendChild(t),this.minimapWrap=t.querySelector("#minimap-card"),this.minimapCanvas=t.querySelector("#minimap-canvas"),this.minimapCtx=this.minimapCanvas.getContext("2d"),this.elMiniRouteBadge=t.querySelector("#mini-route-badge"),this.elMiniDestText=t.querySelector("#mini-dest-text"),this.modalOverlay=t.querySelector("#map-modal-overlay"),this.fullCanvas=t.querySelector("#map-full-canvas"),this.fullCtx=this.fullCanvas.getContext("2d"),this.elFullMeta=t.querySelector("#map-full-meta"),this.elScaleLabel=t.querySelector("#map-scale-label"),this.elScaleBar=t.querySelector("#map-scale-bar"),this.elClearNavBtn=t.querySelector("#btn-map-clear-nav"),this.elPopup=t.querySelector("#map-junction-popup")}bindEvents(){this.minimapWrap.addEventListener("click",()=>{this.callbacks.onUserInteraction(),this.open()}),this.minimapWrap.addEventListener("keydown",t=>{(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),this.open())}),this.modalOverlay.querySelector("#btn-map-close").addEventListener("click",()=>this.close()),this.modalOverlay.addEventListener("click",t=>{t.target===this.modalOverlay&&this.close()}),this.modalOverlay.querySelector("#btn-map-recenter").addEventListener("click",()=>{this.viewCenterX=this.vehX,this.viewCenterZ=this.vehZ,this.renderFullMap(4)}),this.elClearNavBtn.addEventListener("click",()=>{this.callbacks.onClearNavTarget(),this.hidePopup()}),this.modalOverlay.querySelector("#btn-map-zoom-in").addEventListener("click",()=>{this.zoomPxPerMeter=gt(this.zoomPxPerMeter*1.32,.085,1.15),this.renderFullMap(3)}),this.modalOverlay.querySelector("#btn-map-zoom-out").addEventListener("click",()=>{this.zoomPxPerMeter=gt(this.zoomPxPerMeter/1.32,.085,1.15),this.renderFullMap(3)}),this.fullCanvas.addEventListener("pointerdown",t=>{t.button===0&&(this.fullCanvas.setPointerCapture(t.pointerId),this.isPanning=!0,this.panMoved=!1,this.panStartX=t.clientX,this.panStartY=t.clientY,this.panOriginWorldX=this.viewCenterX,this.panOriginWorldZ=this.viewCenterZ)}),this.fullCanvas.addEventListener("pointermove",t=>{const e=this.fullCanvas.getBoundingClientRect(),n=t.clientX-e.left,i=t.clientY-e.top;if(this.isPanning){const o=t.clientX-this.panStartX,r=t.clientY-this.panStartY;Math.hypot(o,r)>4&&(this.panMoved=!0,this.hidePopup()),this.viewCenterX=this.panOriginWorldX-o/this.zoomPxPerMeter,this.viewCenterZ=this.panOriginWorldZ-r/this.zoomPxPerMeter,this.renderFullMap(2)}else{const o=this.hitTestJunction(n,i),r=o?o.id:null;r!==this.hoveredJunctionId&&(this.hoveredJunctionId=r,this.fullCanvas.style.cursor=o?"pointer":"grab")}}),this.fullCanvas.addEventListener("pointerup",t=>{if(this.isPanning&&(this.isPanning=!1,!this.panMoved)){const e=this.fullCanvas.getBoundingClientRect(),n=t.clientX-e.left,i=t.clientY-e.top,o=this.hitTestJunction(n,i);o?this.showJunctionPopup(o,n,i):this.hidePopup()}}),this.fullCanvas.addEventListener("wheel",t=>{t.preventDefault();const e=t.deltaY<0?1.18:1/1.18;this.zoomPxPerMeter=gt(this.zoomPxPerMeter*e,.085,1.15),this.hidePopup(),this.renderFullMap(3)},{passive:!1}),window.addEventListener("resize",()=>{this.isOpen&&(this.resizeFullCanvas(),this.renderFullMap(2))})}resizeFullCanvas(){const t=this.fullCanvas.parentElement;if(!t)return;const e=Math.min(window.devicePixelRatio||1,2),n=Math.max(320,t.clientWidth),i=Math.max(240,t.clientHeight);this.fullCanvas.width=Math.round(n*e),this.fullCanvas.height=Math.round(i*e),this.fullCtx.setTransform(e,0,0,e,0,0)}worldToScreenFull(t,e){const n=this.fullCanvas.clientWidth||800,i=this.fullCanvas.clientHeight||540;return{sx:n*.5+(t-this.viewCenterX)*this.zoomPxPerMeter,sy:i*.5+(e-this.viewCenterZ)*this.zoomPxPerMeter}}hitTestJunction(t,e){let n=null,i=20;for(const o of this.network.junctions.values()){const r=this.worldToScreenFull(o.x,o.z),a=Math.hypot(r.sx-t,r.sy-e);a<i&&(i=a,n=o)}return n}hidePopup(){this.selectedJunctionId=null,this.elPopup.classList.add("hidden")}showJunctionPopup(t,e,n){this.selectedJunctionId=t.id;const i=this.fullCanvas.clientWidth||800,o=this.fullCanvas.clientHeight||540;t.expanded||this.network.expandJunction(t.id);const r=t.leftEdgeId!==null?this.network.edges.get(t.leftEdgeId):null,a=t.rightEdgeId!==null?this.network.edges.get(t.rightEdgeId):null,l=(Math.hypot(t.x-this.vehX,t.z-this.vehZ)/1e3).toFixed(2),c=this.network.findNavigationPlan(this.activeEdgeId,t.id)!==null;this.elPopup.innerHTML=`
      <div class="popup-head">
        <span class="popup-name">${t.name}</span>
        <span class="popup-alt">${Math.round(t.altitudeMeters)}M · ${l}KM</span>
      </div>
      ${r&&a?`<div class="popup-branches">
               <span>↖ ${r.route.code} 往 ${r.destinationName}</span>
               <span>↗ ${a.route.code} 往 ${a.destinationName}</span>
             </div>`:""}
      <div class="popup-actions">
        ${c?`<button type="button" class="popup-btn primary" id="popup-nav-btn">${Kt.navRoute(14)}<span>導航至此</span></button>`:""}
        <button type="button" class="popup-btn" id="popup-tp-btn">${Kt.teleport(14)}<span>傳送至此</span></button>
      </div>
    `;const d=gt(e+16,14,Math.max(14,i-236)),h=gt(n-36,14,Math.max(14,o-140));this.elPopup.style.left=`${d}px`,this.elPopup.style.top=`${h}px`,this.elPopup.classList.remove("hidden"),this.elPopup.querySelector("#popup-nav-btn")?.addEventListener("click",()=>{this.callbacks.onSelectNavTarget(t.id),this.hidePopup()}),this.elPopup.querySelector("#popup-tp-btn")?.addEventListener("click",()=>{if(t.parentEdgeId!==null){const u=this.network.getEdge(t.parentEdgeId);this.callbacks.onTeleportToEdge(u.id,Math.max(0,u.length-68),t.name)}else t.leftEdgeId!==null&&this.callbacks.onTeleportToEdge(t.leftEdgeId,12,t.name);this.close()})}getOrBuildReliefTile(t,e,n){const i=`${t},${e}`,o=this.reliefCache.get(i);if(o)return o;if(n.remaining<=0)return null;if(n.remaining--,this.reliefCache.size>=this.maxCacheTiles){const S=this.reliefCache.keys().next().value;S&&this.reliefCache.delete(S)}const r=document.createElement("canvas");r.width=In,r.height=In;const a=r.getContext("2d"),l=a.createImageData(In,In),c=l.data,d=t*_n,h=e*_n,u=_n/In,f=In+2,g=new Float32Array(f*f),v=new Float32Array(f*f),m=new Float32Array(f*f),p=this.network.tectonic;for(let S=0;S<f;S++){const M=h+(S-1)*u,T=S*f;for(let U=0;U<f;U++){const F=d+(U-1)*u,I=p.sampleFast(F,M);g[T+U]=I.y,v[T+U]=I.streamMask,m[T+U]=I.alluvialFloorMask}}const y=-.62,_=.72,x=-.52,E=Math.hypot(y,_,x),w=y/E,A=_/E,C=x/E;for(let S=0;S<In;S++){const M=(S+1)*f;for(let T=0;T<In;T++){const U=M+(T+1),F=g[U],I=(g[U+1]-g[U-1])/(u*2),D=(g[U+f]-g[U-f])/(u*2),O=2.15,H=-I*O,P=1,k=-D*O,V=Math.hypot(H,P,k),J=gt((H*w+P*A+k*C)/V*1.15,.34,1.24),et=zn+F,xt=gt((et-2550)/780,0,1);let q=82+xt*74,W=122+xt*62,dt=96+xt*58;const Q=m[U];Q>.08&&(q+=Q*20,W+=Q*26,dt+=Q*14),q*=J,W*=J,dt*=J;const ft=Math.abs((et%40+40)%40-20);Math.abs((et%160+160)%160-80)>76.5?(q*=.82,W*=.84,dt*=.82):ft>18.2&&(q*=.92,W*=.93,dt*=.92);const Dt=v[U];if(Dt>.22){const Ht=gt((Dt-.22)/.55,0,1);q=q*(1-Ht)+84*Ht,W=W*(1-Ht)+174*Ht,dt=dt*(1-Ht)+224*Ht}const Wt=(S*In+T)*4;c[Wt]=gt(Math.round(q),0,255),c[Wt+1]=gt(Math.round(W),0,255),c[Wt+2]=gt(Math.round(dt),0,255),c[Wt+3]=255}}return a.putImageData(l,0,0),this.reliefCache.set(i,r),r}update(t,e,n,i,o){this.vehX=t,this.vehZ=e,this.vehHeading=n,this.activeEdgeId=i,this.navPlan=o;const r=this.trail[this.trail.length-1];(!r||Math.hypot(t-r.x,e-r.z)>=14)&&(this.trail.push({x:t,z:e}),this.trail.length>900&&this.trail.shift());const a=this.network.getEdge(i);this.elMiniRouteBadge.textContent=a.route.code,this.elMiniRouteBadge.style.backgroundColor=a.route.shieldColor,this.elMiniDestText.textContent=o?`導航 → ${o.targetName}`:`往 ${a.destinationName}`,this.elClearNavBtn.classList.toggle("hidden",!o),this.renderMinimap(),this.isOpen&&this.renderFullMap(2)}renderMinimap(){const t=this.minimapCtx,e=this.minimapCanvas.width,n=e*.5,i=.22;t.clearRect(0,0,e,e),t.fillStyle="#2e4138",t.fillRect(0,0,e,e);const o={remaining:1},r=n/i;if(this.drawReliefTiles(t,e,e,this.vehX,this.vehZ,i,o),this.drawRoadGraph(t,e,e,this.vehX,this.vehZ,i,!1),this.trail.length>1){t.save(),t.strokeStyle="rgba(255, 255, 255, 0.45)",t.lineWidth=2.4,t.setLineDash([4,4]),t.beginPath();let a=!1;for(const l of this.trail){if(Math.abs(l.x-this.vehX)>r*1.1||Math.abs(l.z-this.vehZ)>r*1.1)continue;const c=n+(l.x-this.vehX)*i,d=n+(l.z-this.vehZ)*i;a?t.lineTo(c,d):(t.moveTo(c,d),a=!0)}t.stroke(),t.restore()}for(const a of this.network.junctions.values()){const l=n+(a.x-this.vehX)*i,c=n+(a.z-this.vehZ)*i;if(l<-12||l>e+12||c<-12||c>e+12)continue;const d=this.navPlan?.targetJunctionId===a.id;t.fillStyle=d?"#fbbf24":"#f8fafc",t.strokeStyle="#0f172a",t.lineWidth=2.2,t.beginPath(),t.arc(l,c,d?6.5:4.5,0,Math.PI*2),t.fill(),t.stroke()}this.drawVehicleArrow(t,n,n,this.vehHeading,1)}renderFullMap(t){const e=this.fullCanvas.clientWidth,n=this.fullCanvas.clientHeight;if(e<10||n<10)return;const i=this.fullCtx,o=this.zoomPxPerMeter;i.clearRect(0,0,e,n),i.fillStyle="#293a32",i.fillRect(0,0,e,n);const r={remaining:t};this.drawReliefTiles(i,e,n,this.viewCenterX,this.viewCenterZ,o,r);const a=e*.5/o,l=n*.5/o,c=this.network.tectonic.getPeaksInBounds(this.viewCenterX-a-120,this.viewCenterX+a+120,this.viewCenterZ-l-120,this.viewCenterZ+l+120);i.save(),i.textAlign="center";for(const v of c){const m=e*.5+(v.x-this.viewCenterX)*o,p=n*.5+(v.z-this.viewCenterZ)*o;m<-40||m>e+40||p<-30||p>n+30||(i.fillStyle="#1f2d26",i.strokeStyle="rgba(240, 248, 242, 0.85)",i.lineWidth=1.4,i.beginPath(),i.moveTo(m,p-6.5),i.lineTo(m-5.5,p+4.5),i.lineTo(m+5.5,p+4.5),i.closePath(),i.fill(),i.stroke(),o>=.13&&(i.font='600 11.5px "Noto Sans TC", sans-serif',i.lineWidth=3,i.strokeStyle="rgba(15, 24, 20, 0.82)",i.strokeText(`${v.name}`,m,p+18),i.fillStyle="#e7f2ea",i.fillText(`${v.name}`,m,p+18),i.font='600 10px "Barlow Semi Condensed", sans-serif',i.strokeText(`${v.altitudeMeters}M`,m,p+30),i.fillStyle="#b9d4c4",i.fillText(`${v.altitudeMeters}M`,m,p+30)))}if(i.restore(),this.drawRoadGraph(i,e,n,this.viewCenterX,this.viewCenterZ,o,!0),this.trail.length>1){i.save(),i.strokeStyle="rgba(255, 255, 255, 0.55)",i.lineWidth=2.2,i.setLineDash([5,5]),i.beginPath();for(let v=0;v<this.trail.length;v++){const m=e*.5+(this.trail[v].x-this.viewCenterX)*o,p=n*.5+(this.trail[v].z-this.viewCenterZ)*o;v===0?i.moveTo(m,p):i.lineTo(m,p)}i.stroke(),i.restore()}i.save();for(const v of this.network.junctions.values()){const m=e*.5+(v.x-this.viewCenterX)*o,p=n*.5+(v.z-this.viewCenterZ)*o;if(m<-60||m>e+60||p<-40||p>n+40)continue;const y=this.selectedJunctionId===v.id,_=this.hoveredJunctionId===v.id,x=this.navPlan?.targetJunctionId===v.id,E=x||y?7.5:_?6.5:v.expanded?5.2:4.2;(x||y)&&(i.fillStyle="rgba(245, 178, 42, 0.28)",i.beginPath(),i.arc(m,p,E+6,0,Math.PI*2),i.fill()),i.fillStyle=x?"#fbbf24":y?"#38bdf8":v.expanded?"#ffffff":"#cbd5e1",i.strokeStyle="#0f172a",i.lineWidth=2.2,i.beginPath(),i.arc(m,p,E,0,Math.PI*2),i.fill(),i.stroke(),(o>=.12||x||y||_)&&(i.font='700 12px "Noto Sans TC", sans-serif',i.textAlign="left",i.textBaseline="middle",i.lineWidth=3.2,i.strokeStyle="rgba(12, 18, 22, 0.9)",i.strokeText(v.name,m+10,p),i.fillStyle=x?"#fde68a":"#ffffff",i.fillText(v.name,m+10,p))}i.restore();const d=this.worldToScreenFull(this.vehX,this.vehZ);d.sx>-20&&d.sx<e+20&&d.sy>-20&&d.sy<n+20&&this.drawVehicleArrow(i,d.sx,d.sy,this.vehHeading,1.15);const h=o>.55?200:o>.25?500:o>.13?1e3:2e3;this.elScaleLabel.textContent=h>=1e3?`${h/1e3} KM`:`${h} M`,this.elScaleBar.style.width=`${Math.round(h*o)}px`;const u=this.network.edges.size,f=this.network.junctions.size,g=this.navPlan?` · 導航中：前往 ${this.navPlan.targetName}`:"";this.elFullMeta.textContent=`已探勘 ${u} 條山道、${f} 處岔路口${g}（點擊節點可導航或傳送）`}drawReliefTiles(t,e,n,i,o,r,a){const l=e*.5/r,c=n*.5/r,d=Math.floor((i-l)/_n),h=Math.floor((i+l)/_n),u=Math.floor((o-c)/_n),f=Math.floor((o+c)/_n),g=_n*r+.8;t.imageSmoothingEnabled=!0;for(let v=u;v<=f;v++)for(let m=d;m<=h;m++){const p=this.getOrBuildReliefTile(m,v,a);if(!p)continue;const y=e*.5+(m*_n-i)*r,_=n*.5+(v*_n-o)*r;t.drawImage(p,y,_,g,g)}}drawRoadGraph(t,e,n,i,o,r,a){const l=e*.5/r+120,c=n*.5/r+120,d=i-l,h=i+l,u=o-c,f=o+c,g=[];for(const p of this.network.edges.values())p.maxX<d||p.minX>h||p.maxZ<u||p.minZ>f||g.push(p);t.save(),t.lineCap="round",t.lineJoin="round";const v=(p,y,_,x=!1)=>{t.strokeStyle=_,t.lineWidth=y,t.setLineDash(x?[6,5]:[]),t.beginPath();for(let w=0;w<p.nodes.length;w+=2){const A=p.nodes[w],C=e*.5+(A.x-i)*r,S=n*.5+(A.z-o)*r;w===0?t.moveTo(C,S):t.lineTo(C,S)}const E=p.nodes[p.nodes.length-1];t.lineTo(e*.5+(E.x-i)*r,n*.5+(E.z-o)*r),t.stroke()},m=a?gt(r*16,3,6.2):4.2;for(const p of g)v(p,m+2.6,"rgba(12, 18, 22, 0.85)");for(const p of g){const y=this.navPlan?.edgeIds.has(p.id)??!1,_=p.id===this.activeEdgeId;v(p,y||_?m+1:m,y?"#fbbf24":p.route.mapColor);for(const x of p.tunnels){t.strokeStyle="#0f172a",t.lineWidth=Math.max(2,m-1.4),t.setLineDash([4,4]),t.beginPath();const E=Math.max(4,Math.ceil(x.length/18));for(let w=0;w<=E;w++){const A=x.sEnter+w/E*x.length,C=p.sample(A).position,S=e*.5+(C.x-i)*r,M=n*.5+(C.z-o)*r;w===0?t.moveTo(S,M):t.lineTo(S,M)}t.stroke()}}if(t.setLineDash([]),a&&r>=.14){t.textAlign="center",t.textBaseline="middle";for(const p of g){const y=p.sample(p.length*.5).position,_=e*.5+(y.x-i)*r,x=n*.5+(y.z-o)*r;if(!(_<24||_>e-24||x<24||x>n-24)&&(t.fillStyle=p.route.shieldColor,t.strokeStyle="#ffffff",t.lineWidth=1.6,t.beginPath(),t.roundRect(_-22,x-9.5,44,19,6),t.fill(),t.stroke(),t.fillStyle="#ffffff",t.font='700 10.5px "Noto Sans TC", sans-serif',t.fillText(p.route.code,_,x+.5),r>=.24))for(const E of p.tunnels){const w=p.sample((E.sEnter+E.sExit)*.5).position,A=e*.5+(w.x-i)*r,C=n*.5+(w.z-o)*r-13;t.font='600 10px "Noto Sans TC", sans-serif',t.lineWidth=2.6,t.strokeStyle="rgba(12, 18, 22, 0.88)",t.strokeText(E.name,A,C),t.fillStyle="#d1fae5",t.fillText(E.name,A,C)}}}t.restore()}drawVehicleArrow(t,e,n,i,o){t.save(),t.translate(e,n),t.rotate(i),t.scale(o,o),t.fillStyle="rgba(245, 178, 42, 0.28)",t.beginPath(),t.arc(0,0,14,0,Math.PI*2),t.fill(),t.fillStyle="#fbbf24",t.strokeStyle="#0b1014",t.lineWidth=2.2,t.beginPath(),t.moveTo(0,-10.5),t.lineTo(7.5,8),t.lineTo(0,4.5),t.lineTo(-7.5,8),t.closePath(),t.fill(),t.stroke(),t.restore()}}const pv={dawn:"晨曦雲海",noon:"晴朗高山",sunset:"金紅夕陽",twilight:"紫暮藍調",night:"暗空星空"},mv={clear:"晴朗通透",cloudsea:"雲海山嵐",fog:"午後濃霧",rain:"高山細雨"},gv={coupe:"雲嶺 GT 雙門跑車",moto:"稜線流線重機",coach:"合歡觀光巴士"},ac={chase:"追尾視角",cockpit:"第一人稱座艙",hood:"車頭視角",orbit:"自由環繞"};function vv(s){return s<2850?{id:"fir",name:"台灣冷杉林帶"}:s<3060?{id:"juniper",name:"玉山圓柏過渡帶"}:{id:"bamboo",name:"玉山箭竹稜線"}}function xv(){const s=document.getElementById("scene-canvas"),t=document.getElementById("hud-root");if(!s||!t)return;const e="ontouchstart"in window||navigator.maxTouchPoints>0,n={seed:"WULING-3275",lightingPreset:"dawn",weatherPreset:"cloudsea",timeOfDay:va.dawn,autoTimeCycle:!1,vehicleType:"coupe",vehiclePaintId:Us[0].id,headlightMode:"auto",cameraMode:"chase",cameraFov:62,autosteer:!0,cruiseTargetKmh:72,quality:"balanced",speedUnit:"kmh",hudHidden:!1,touchControlsVisible:e&&window.innerWidth<900,audioMuted:!1,musicEnabled:!0,masterVolume:.72,ambientVolume:.75,musicVolume:.48};re.enabled=!0;const i=new pg({canvas:s,antialias:!0,powerPreference:"high-performance"});i.outputColorSpace=Be,i.toneMapping=uc,i.toneMappingExposure=1.04,i.shadowMap.enabled=Bi[n.quality].shadowsEnabled,i.shadowMap.type=cc;const o=()=>{const P=Bi[n.quality];i.setPixelRatio(Math.min(window.devicePixelRatio||1,P.maxDpr)),i.setSize(window.innerWidth,window.innerHeight,!1)};o();const r=new Fu,a=new Ze(n.cameraFov,window.innerWidth/window.innerHeight,.12,4200),l=Ag(i.capabilities.getMaxAnisotropy()),c=new cv(n.seed,l,Bi[n.quality]);r.add(c.root);const d=new Tg(r,Bi[n.quality]),h=new gg;h.setVolumes(n.audioMuted,n.musicEnabled,n.masterVolume,n.ambientVolume,n.musicVolume);const u=new Eg(c.network,n.vehicleType);let f=$l(n.vehicleType,n.vehiclePaintId,l);r.add(f.root);const g=new xg;g.baseFov=n.cameraFov,g.setMode(n.cameraMode,f);let v=null;const m=P=>{P!==n.vehicleType&&(n.vehicleType=P,r.remove(f.root),f.dispose(),f=$l(P,n.vehiclePaintId,l),r.add(f.root),u.setVehicleType(P),h.setVehicleType(P),g.setMode(n.cameraMode,f),w.syncSettingsUI(n),w.showToast(`已切換載具：${gv[P]}`))},p=()=>{w.dismissEntryCue(),h.unlock()},y=P=>{n.lightingPreset=P,n.timeOfDay=va[P],n.autoTimeCycle=!1,w.syncSettingsUI(n),w.showToast(`天色：${pv[P]}`)},_=P=>{n.weatherPreset=P,w.syncSettingsUI(n),w.showToast(`氣候：${mv[P]}`)},x=P=>{n.seed=P,v=null,c.resetSeed(P),u.resetToRoad(c.network,!0),A.resetNetwork(c.network),g.snapToTarget(),w.syncSettingsUI(n),w.showToast(`已生成全新中央山脈路網：${P}`)},E=(P,k)=>{u.selectForkBranch(P,k);const V=c.network.getJunction(k);if(V){const J=P==="left"?V.leftEdgeId:V.rightEdgeId,et=J!==null?c.network.edges.get(J):null;if(et){const xt=P==="left"?"↖ 左線":"↗ 右線";w.showToast(`岔路已選向：${xt} ${et.route.code} 往 ${et.destinationName}`)}}},w=new uv(t,n,{onSelectLightingPreset:y,onSelectWeatherPreset:_,onSetTimeOfDay:P=>{n.timeOfDay=P,n.autoTimeCycle=!1,n.lightingPreset=rc(P)},onToggleAutoTimeCycle:()=>{n.autoTimeCycle=!n.autoTimeCycle,w.syncSettingsUI(n),w.showToast(n.autoTimeCycle?"動態時間流逝：開啟":"動態時間流逝：暫停")},onApplySeed:x,onRandomizeSeed:()=>x(mg()),onSelectVehicle:m,onSelectPaint:P=>{const k=Us.find(V=>V.id===P);k&&(n.vehiclePaintId=P,f.setPaint(k),w.syncSettingsUI(n))},onSelectHeadlightMode:P=>{n.headlightMode=P,w.syncSettingsUI(n);const k=P==="auto"?"自動感應":P==="on"?"常亮":"關閉";w.showToast(`車燈：${k}`)},onResetRoad:()=>{u.resetToRoad(c.network,!1),g.snapToTarget(),w.showToast("已回正至右側車道")},onSelectCamera:P=>{n.cameraMode=P,g.setMode(P,f),w.syncSettingsUI(n),w.showToast(`鏡頭：${ac[P]}`)},onSetFov:P=>{n.cameraFov=P,g.baseFov=P},onToggleAutosteer:()=>{n.autosteer=!n.autosteer,w.syncSettingsUI(n),w.showToast(n.autosteer?`自動巡航已啟用（${n.cruiseTargetKmh} KM/H）`:"已切換為手動駕駛")},onAdjustCruise:P=>{n.cruiseTargetKmh=gt(n.cruiseTargetKmh+P,35,125),w.syncSettingsUI(n)},onToggleMap:()=>{w.closeDrawer(),A.toggle()},onSelectForkBranch:E,onToggleHudHidden:()=>{n.hudHidden=!n.hudHidden,n.hudHidden&&w.closeDrawer(),A.setHudHidden(n.hudHidden),w.syncSettingsUI(n)},onToggleMute:()=>{n.audioMuted=!n.audioMuted,h.setVolumes(n.audioMuted,n.musicEnabled,n.masterVolume,n.ambientVolume,n.musicVolume),w.syncSettingsUI(n),w.showToast(n.audioMuted?"聲景已靜音":"聲景已開啟")},onToggleMusic:()=>{n.musicEnabled=!n.musicEnabled,h.setVolumes(n.audioMuted,n.musicEnabled,n.masterVolume,n.ambientVolume,n.musicVolume),w.syncSettingsUI(n)},onSetVolumes:(P,k,V)=>{n.masterVolume=P,n.ambientVolume=k,n.musicVolume=V,h.setVolumes(n.audioMuted,n.musicEnabled,P,k,V)},onSelectQuality:P=>{n.quality=P;const k=Bi[P];i.shadowMap.enabled=k.shadowsEnabled,o(),d.applyQuality(k),c.setQuality(k,u.state.edgeId,u.state.roadS,u.state.position),w.syncSettingsUI(n),w.showToast(`畫質預設：${k.label}`)},onSelectSpeedUnit:P=>{n.speedUnit=P,w.syncSettingsUI(n)},onToggleTouchControls:()=>{n.touchControlsVisible=!n.touchControlsVisible,w.syncSettingsUI(n)},onTouchInput:(P,k,V)=>{S.touchSteer=P,S.touchThrottle=k,S.touchBrake=V},onUserInteraction:p}),A=new fv(t,c.network,{onSelectNavTarget:P=>{const k=c.network.findNavigationPlan(u.state.edgeId,P);k?(v=k,w.showToast(`導航已設定：前往 ${k.targetName}`)):w.showToast("此路口位於已過路段，請直接點擊「傳送至此」")},onClearNavTarget:()=>{v=null,w.showToast("已取消導航路線")},onTeleportToEdge:(P,k,V)=>{v=null,u.teleportTo(c.network,P,k),c.teleportPrime(P,k,u.state.position),g.snapToTarget(),w.showToast(`已傳送至：${V}`)},onUserInteraction:p}),C=["dawn","noon","sunset","twilight","night"],S=new vg(s,{onToggleAutosteer:()=>{n.autosteer=!n.autosteer,w.syncSettingsUI(n),w.showToast(n.autosteer?`自動巡航已啟用（${n.cruiseTargetKmh} KM/H）`:"已切換為手動駕駛")},onCycleCamera:()=>{const P=g.cycleMode(f);n.cameraMode=P,w.syncSettingsUI(n),w.showToast(`鏡頭：${ac[P]}`)},onCycleHeadlights:()=>{const P=["auto","on","off"],k=P[(P.indexOf(n.headlightMode)+1)%P.length];n.headlightMode=k,w.syncSettingsUI(n);const V=k==="auto"?"自動感應":k==="on"?"常亮":"關閉";w.showToast(`車燈：${V}`)},onToggleHud:()=>{n.hudHidden=!n.hudHidden,n.hudHidden&&w.closeDrawer(),A.setHudHidden(n.hudHidden),w.syncSettingsUI(n)},onResetRoad:()=>{u.resetToRoad(c.network,!1),g.snapToTarget(),w.showToast("已回正至右側車道")},onAdjustCruise:P=>{n.cruiseTargetKmh=gt(n.cruiseTargetKmh+P,35,125),w.syncSettingsUI(n)},onToggleMap:()=>{w.closeDrawer(),A.toggle()},onToggleMute:()=>{n.audioMuted=!n.audioMuted,h.setVolumes(n.audioMuted,n.musicEnabled,n.masterVolume,n.ambientVolume,n.musicVolume),w.syncSettingsUI(n),w.showToast(n.audioMuted?"聲景已靜音":"聲景已開啟")},onQuickForkSelect:P=>{if(!n.autosteer||A.isOpen)return;const k=c.network.getUpcomingFork(u.state.edgeId,u.state.roadS,u.state.selectedBranch);k&&E(P,k.junctionId)},onToggleHelp:()=>{A.isOpen&&A.close(),w.toggleDrawer("help")},onCloseDrawer:()=>{A.isOpen&&A.close(),w.closeDrawer()},onQuickLightingPreset:P=>{P>=0&&P<C.length&&y(C[P])},onPointerDrag:(P,k)=>g.onPointerDrag(P,k),onPointerUp:()=>g.onPointerUp(),onWheel:P=>g.onWheel(P),onFirstInteraction:p});window.addEventListener("resize",()=>{a.aspect=window.innerWidth/window.innerHeight,a.updateProjectionMatrix(),o()});let M=performance.now(),T=0,U=60,F=0,I=0,D=-1;const O={speedKmh:66,avg5kmKmh:66,odometerKm:0,altitudeMeters:2960,gradePercent:0,zoneName:"玉山圓柏過渡帶",zoneId:"juniper",autosteer:n.autosteer,cruiseTargetKmh:n.cruiseTargetKmh,headlightsActive:!1,cameraMode:n.cameraMode,steeringAngle:0,throttle:0,brake:0,upcomingCurvePoints:[],roadS:0,routeCode:"台14甲",routeDest:"大禹嶺",upcomingFork:null,navTargetName:null,fps:60},H=P=>{requestAnimationFrame(H);const k=(P-M)*.001;M=P;const V=Math.min(Math.max(k,.001),.05);T+=V,k>.001&&(U=U*.92+1/k*.08),n.autoTimeCycle&&(n.timeOfDay=(n.timeOfDay+V*.22)%24,n.lightingPreset=rc(n.timeOfDay));const J=A.isOpen?{throttle:0,brake:0,steer:0,handbrake:!1}:S.getDrivingInput(),{disengagedAutosteer:et,enteredEdge:xt,arrivedAtTarget:q}=u.update(V,c.network,J,n.autosteer,n.cruiseTargetKmh,v);et&&(n.autosteer=!1,w.syncSettingsUI(n),w.showToast("已接手手動駕駛（按 E 恢復自動巡航）")),q&&v?(w.showToast(`已抵達導航點：${v.targetName}`),v=null):xt&&(w.showToast(`駛入 ${xt.route.code} · 往 ${xt.destinationName}`),v&&!v.edgeIds.has(xt.id)&&(v=c.network.findNavigationPlan(xt.id,v.targetJunctionId)));const W=u.state,dt=c.network.getEdge(W.edgeId),Q=W.roadSample.tunnelFactor>.25?1:0;if(I=Vi.lerp(I,Q,1-Math.exp(-6.5*V)),Q>.5){for(const kt of dt.tunnels)if(W.roadS>=kt.sEnter-2&&W.roadS<=kt.sExit&&kt.id!==D){D=kt.id,w.showToast(`進入 ${kt.name}（${Math.round(kt.length)}M）`);break}}c.updateStreaming(W.edgeId,W.roadS,W.position);const ft=d.update(V,T,n.timeOfDay,n.weatherPreset,W.position,i);c.updateEnvironment(V,T,W.position,ft.sunDir,ft.sunColor,ft.skyColor,ft.cloudTopColor,ft.cloudShadowColor,ft.horizonFogColor,ft.fogDensity,n.weatherPreset,ft.nightFactor,ft.fogFactor,ft.rainFactor,I,W.edgeId,W.roadS),f.root.position.copy(W.position),f.root.quaternion.copy(W.quaternion),f.bodyGroup.rotation.set(W.bodyPitch,0,W.bodyRoll);for(const kt of f.frontWheelPivots)kt.rotation.y=-W.steerAngle*.42;for(const kt of f.spinningWheels)kt.rotation.x=-W.wheelSpin;f.steeringWheel&&(f.steeringWheel.rotation.z=-W.steerAngle*1.45);const Gt=I>.08||W.roadSample.portalDist>-24&&W.roadSample.portalDist<0,Dt=n.headlightMode==="on"||n.headlightMode==="auto"&&(ft.autoHeadlightsNeeded||Gt);f.setLights(Dt,W.brakingApplied,Math.max(ft.nightFactor,I*.92));const Wt=Math.abs(W.speedMs)*3.6;n.cameraMode==="cockpit"&&f.updateDashboard(Wt,W.roadSample.altitudeMeters,n.autosteer,W.throttleApplied,Dt),g.update(V,T,a,f,W);const Ht=c.getWaterAudioIntensity(W.position,W.roadSample.bridgeFactor);if(h.update(V,Wt,W.throttleApplied,W.roadSample.altitudeMeters,ft.rainFactor,Ht,I),i.render(r,a),F++,F%3===0){const kt=vv(W.roadSample.altitudeMeters),z=c.network.getUpcomingFork(W.edgeId,W.roadS,W.selectedBranch);O.speedKmh=Wt,O.avg5kmKmh=W.avg5kmKmh,O.odometerKm=W.odometerMeters/1e3,O.altitudeMeters=W.roadSample.altitudeMeters,O.gradePercent=W.roadSample.grade*100,O.zoneName=kt.name,O.zoneId=kt.id,O.autosteer=n.autosteer,O.cruiseTargetKmh=n.cruiseTargetKmh,O.headlightsActive=Dt,O.cameraMode=n.cameraMode,O.steeringAngle=W.steerAngle,O.throttle=W.throttleApplied,O.brake=W.brakingApplied?1:0,O.upcomingCurvePoints=c.network.getUpcomingCurve(W.edgeId,W.roadS,W.selectedBranch,240,18),O.roadS=W.roadS,O.routeCode=dt.route.code,O.routeDest=dt.destinationName,O.upcomingFork=z,O.navTargetName=v?.targetName??null,O.fps=U,w.updateTelemetry(O,n.timeOfDay),A.update(W.position.x,W.position.z,W.roadSample.heading+W.headingOffset,W.edgeId,v)}};requestAnimationFrame(H)}xv();
