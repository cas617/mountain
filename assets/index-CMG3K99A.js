(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ha="175",jl=0,Pa=1,Ql=2,Qc=1,tl=2,An=3,Vn=0,We=1,Ie=2,kn=0,Oi=1,_r=2,Da=3,La=4,th=5,ii=100,eh=101,nh=102,ih=103,sh=104,rh=200,oh=201,ah=202,ch=203,_o=204,xo=205,lh=206,hh=207,uh=208,dh=209,fh=210,ph=211,mh=212,gh=213,vh=214,Mo=0,yo=1,So=2,ki=3,wo=4,bo=5,To=6,Eo=7,el=0,_h=1,xh=2,Gn=0,Mh=1,yh=2,Sh=3,nl=4,wh=5,bh=6,Th=7,il=300,Gi=301,Hi=302,Ao=303,Co=304,Er=306,xs=1e3,ri=1001,Ro=1002,je=1003,Eh=1004,Ps=1005,gn=1006,Ur=1007,oi=1008,Ln=1009,sl=1010,rl=1011,Ms=1012,ua=1013,ai=1014,vn=1015,Cs=1016,da=1017,fa=1018,ys=1020,ol=35902,al=1021,cl=1022,un=1023,ll=1024,hl=1025,Ss=1026,ws=1027,pa=1028,ma=1029,ul=1030,ga=1031,va=1033,hr=33776,ur=33777,dr=33778,fr=33779,Po=35840,Do=35841,Lo=35842,Io=35843,Uo=36196,Fo=37492,No=37496,Oo=37808,zo=37809,Bo=37810,ko=37811,Go=37812,Ho=37813,Vo=37814,Wo=37815,Xo=37816,qo=37817,Yo=37818,$o=37819,Zo=37820,Ko=37821,pr=36492,Jo=36494,jo=36495,dl=36283,Qo=36284,ta=36285,ea=36286,Ah=3200,Ch=3201,fl=0,Rh=1,Rn="",ze="srgb",Vi="srgb-linear",xr="linear",pe="srgb",mi=7680,Ia=519,Ph=512,Dh=513,Lh=514,pl=515,Ih=516,Uh=517,Fh=518,Nh=519,na=35044,Ua="300 es",Pn=2e3,Mr=2001;class Ki{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Fa=1234567;const ps=Math.PI/180,Wi=180/Math.PI;function _n(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[s&255]+Ne[s>>8&255]+Ne[s>>16&255]+Ne[s>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Qt(s,t,e){return Math.max(t,Math.min(e,s))}function _a(s,t){return(s%t+t)%t}function Oh(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function zh(s,t,e){return s!==t?(e-s)/(t-s):0}function ms(s,t,e){return(1-e)*s+e*t}function Bh(s,t,e,n){return ms(s,t,1-Math.exp(-e*n))}function kh(s,t=1){return t-Math.abs(_a(s,t*2)-t)}function Gh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Hh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Vh(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Wh(s,t){return s+Math.random()*(t-s)}function Xh(s){return s*(.5-Math.random())}function qh(s){s!==void 0&&(Fa=s);let t=Fa+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yh(s){return s*ps}function $h(s){return s*Wi}function Zh(s){return(s&s-1)===0&&s!==0}function Kh(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Jh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function jh(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),f=o((t+n)/2),d=r((t-n)/2),h=o((t-n)/2),u=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*f,c*d,c*h,a*l);break;case"YZY":s.set(c*h,a*f,c*d,a*l);break;case"ZXZ":s.set(c*d,c*h,a*f,a*l);break;case"XZX":s.set(a*f,c*g,c*u,a*l);break;case"YXY":s.set(c*u,a*f,c*g,a*l);break;case"ZYZ":s.set(c*g,c*u,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function hn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ue(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const zi={DEG2RAD:ps,RAD2DEG:Wi,generateUUID:_n,clamp:Qt,euclideanModulo:_a,mapLinear:Oh,inverseLerp:zh,lerp:ms,damp:Bh,pingpong:kh,smoothstep:Gh,smootherstep:Hh,randInt:Vh,randFloat:Wh,randFloatSpread:Xh,seededRandom:qh,degToRad:Yh,radToDeg:$h,isPowerOfTwo:Zh,ceilPowerOfTwo:Kh,floorPowerOfTwo:Jh,setQuaternionFromProperEuler:jh,normalize:ue,denormalize:hn};class wt{constructor(t=0,e=0){wt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jt{constructor(t,e,n,i,r,o,a,c,l){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){const f=this.elements;return f[0]=t,f[1]=i,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],d=n[7],h=n[2],u=n[5],g=n[8],_=i[0],m=i[3],p=i[6],y=i[1],M=i[4],v=i[7],T=i[2],b=i[5],R=i[8];return r[0]=o*_+a*y+c*T,r[3]=o*m+a*M+c*b,r[6]=o*p+a*v+c*R,r[1]=l*_+f*y+d*T,r[4]=l*m+f*M+d*b,r[7]=l*p+f*v+d*R,r[2]=h*_+u*y+g*T,r[5]=h*m+u*M+g*b,r[8]=h*p+u*v+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-n*r*f+n*a*c+i*r*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],d=f*o-a*l,h=a*c-f*r,u=l*r-o*c,g=e*d+n*h+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(i*l-f*n)*_,t[2]=(a*n-i*o)*_,t[3]=h*_,t[4]=(f*e-i*c)*_,t[5]=(i*r-a*e)*_,t[6]=u*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Fr.makeScale(t,e)),this}rotate(t){return this.premultiply(Fr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Fr=new Jt;function ml(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function yr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Qh(){const s=yr("canvas");return s.style.display="block",s}const Na={};function mr(s){s in Na||(Na[s]=!0,console.warn(s))}function tu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function eu(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function nu(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Oa=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),za=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function iu(){const s={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(i.r=Dn(i.r),i.g=Dn(i.g),i.b=Dn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Rn?xr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Vi]:{primaries:t,whitePoint:n,transfer:xr,toXYZ:Oa,fromXYZ:za,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:Oa,fromXYZ:za,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),s}const re=iu();function Dn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Bi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let gi;class su{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gi===void 0&&(gi=yr("canvas")),gi.width=t.width,gi.height=t.height;const i=gi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=gi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=yr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Dn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Dn(e[n]/255)*255):e[n]=Dn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ru=0;class xa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=_n(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Nr(i[o].image)):r.push(Nr(i[o]))}else r=Nr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Nr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?su.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ou=0;class ke extends Ki{constructor(t=ke.DEFAULT_IMAGE,e=ke.DEFAULT_MAPPING,n=ri,i=ri,r=gn,o=oi,a=un,c=Ln,l=ke.DEFAULT_ANISOTROPY,f=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=_n(),this.name="",this.source=new xa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==il)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xs:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case Ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xs:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case Ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=il;ke.DEFAULT_ANISOTROPY=1;class me{constructor(t=0,e=0,n=0,i=1){me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],f=c[4],d=c[8],h=c[1],u=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(f-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,v=(u+1)/2,T=(p+1)/2,b=(f+h)/4,R=(d+_)/4,E=(g+m)/4;return M>v&&M>T?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=b/n,r=R/n):v>T?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=b/i,r=E/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=R/r,i=E/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(h-f)*(h-f));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-_)/y,this.z=(h-f)/y,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class au extends Ki{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new ke(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new xa(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ci extends au{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class gl extends ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=je,this.minFilter=je,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class cu extends ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=je,this.minFilter=je,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],f=n[i+2],d=n[i+3];const h=r[o+0],u=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=d;return}if(a===1){t[e+0]=h,t[e+1]=u,t[e+2]=g,t[e+3]=_;return}if(d!==_||c!==h||l!==u||f!==g){let m=1-a;const p=c*h+l*u+f*g+d*_,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const T=Math.sqrt(M),b=Math.atan2(T,p*y);m=Math.sin(m*b)/T,a=Math.sin(a*b)/T}const v=a*y;if(c=c*m+h*v,l=l*m+u*v,f=f*m+g*v,d=d*m+_*v,m===1-a){const T=1/Math.sqrt(c*c+l*l+f*f+d*d);c*=T,l*=T,f*=T,d*=T}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],f=n[i+3],d=r[o],h=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+f*d+c*u-l*h,t[e+1]=c*g+f*h+l*d-a*u,t[e+2]=l*g+f*u+a*h-c*d,t[e+3]=f*g-a*d-c*h-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(i/2),d=a(r/2),h=c(n/2),u=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=h*f*d+l*u*g,this._y=l*u*d-h*f*g,this._z=l*f*g+h*u*d,this._w=l*f*d-h*u*g;break;case"YXZ":this._x=h*f*d+l*u*g,this._y=l*u*d-h*f*g,this._z=l*f*g-h*u*d,this._w=l*f*d+h*u*g;break;case"ZXY":this._x=h*f*d-l*u*g,this._y=l*u*d+h*f*g,this._z=l*f*g+h*u*d,this._w=l*f*d-h*u*g;break;case"ZYX":this._x=h*f*d-l*u*g,this._y=l*u*d+h*f*g,this._z=l*f*g-h*u*d,this._w=l*f*d+h*u*g;break;case"YZX":this._x=h*f*d+l*u*g,this._y=l*u*d+h*f*g,this._z=l*f*g-h*u*d,this._w=l*f*d-h*u*g;break;case"XZY":this._x=h*f*d-l*u*g,this._y=l*u*d-h*f*g,this._z=l*f*g+h*u*d,this._w=l*f*d+h*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],d=e[10],h=n+a+d;if(h>0){const u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(f-c)*u,this._y=(r-l)*u,this._z=(o-i)*u}else if(n>a&&n>d){const u=2*Math.sqrt(1+n-a-d);this._w=(f-c)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+l)/u}else if(a>d){const u=2*Math.sqrt(1+a-n-d);this._w=(r-l)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(c+f)/u}else{const u=2*Math.sqrt(1+d-n-a);this._w=(o-i)/u,this._x=(r+l)/u,this._y=(c+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=n*f+o*a+i*l-r*c,this._y=i*f+o*c+r*a-n*l,this._z=r*f+o*l+n*c-i*a,this._w=o*f-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,a),d=Math.sin((1-e)*f)/l,h=Math.sin(e*f)/l;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=i*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ba.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ba.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),f=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*f,this.y=n+c*f+a*l-r*d,this.z=i+c*d+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Or.copy(this).projectOnVector(t),this.sub(Or)}reflect(t){return this.sub(Or.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Or=new L,Ba=new xn;class ui{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(on.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(on.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=on.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,on):on.fromBufferAttribute(r,o),on.applyMatrix4(t.matrixWorld),this.expandByPoint(on);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ds.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ds.copy(n.boundingBox)),Ds.applyMatrix4(t.matrixWorld),this.union(Ds)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,on),on.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(es),Ls.subVectors(this.max,es),vi.subVectors(t.a,es),_i.subVectors(t.b,es),xi.subVectors(t.c,es),Un.subVectors(_i,vi),Fn.subVectors(xi,_i),Yn.subVectors(vi,xi);let e=[0,-Un.z,Un.y,0,-Fn.z,Fn.y,0,-Yn.z,Yn.y,Un.z,0,-Un.x,Fn.z,0,-Fn.x,Yn.z,0,-Yn.x,-Un.y,Un.x,0,-Fn.y,Fn.x,0,-Yn.y,Yn.x,0];return!zr(e,vi,_i,xi,Ls)||(e=[1,0,0,0,1,0,0,0,1],!zr(e,vi,_i,xi,Ls))?!1:(Is.crossVectors(Un,Fn),e=[Is.x,Is.y,Is.z],zr(e,vi,_i,xi,Ls))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,on).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(on).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Sn=[new L,new L,new L,new L,new L,new L,new L,new L],on=new L,Ds=new ui,vi=new L,_i=new L,xi=new L,Un=new L,Fn=new L,Yn=new L,es=new L,Ls=new L,Is=new L,$n=new L;function zr(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){$n.fromArray(s,r);const a=i.x*Math.abs($n.x)+i.y*Math.abs($n.y)+i.z*Math.abs($n.z),c=t.dot($n),l=e.dot($n),f=n.dot($n);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const lu=new ui,ns=new L,Br=new L;class Ji{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):lu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ns.subVectors(t,this.center);const e=ns.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ns,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Br.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ns.copy(t.center).add(Br)),this.expandByPoint(ns.copy(t.center).sub(Br))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wn=new L,kr=new L,Us=new L,Nn=new L,Gr=new L,Fs=new L,Hr=new L;class vl{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){kr.copy(t).add(e).multiplyScalar(.5),Us.copy(e).sub(t).normalize(),Nn.copy(this.origin).sub(kr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Us),a=Nn.dot(this.direction),c=-Nn.dot(Us),l=Nn.lengthSq(),f=Math.abs(1-o*o);let d,h,u,g;if(f>0)if(d=o*c-a,h=o*a-c,g=r*f,d>=0)if(h>=-g)if(h<=g){const _=1/f;d*=_,h*=_,u=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=r,d=Math.max(0,-(o*h+a)),u=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(o*h+a)),u=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),u=h*(h+2*c)+l):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+h*(h+2*c)+l);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),u=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(kr).addScaledVector(Us,h),u}intersectSphere(t,e){wn.subVectors(t.center,this.origin);const n=wn.dot(this.direction),i=wn.dot(wn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,i=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,i=(t.min.x-h.x)*l),f>=0?(r=(t.min.y-h.y)*f,o=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,o=(t.min.y-h.y)*f),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-h.z)*d,c=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,c=(t.min.z-h.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,n,i,r){Gr.subVectors(e,t),Fs.subVectors(n,t),Hr.crossVectors(Gr,Fs);let o=this.direction.dot(Hr),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Nn.subVectors(this.origin,t);const c=a*this.direction.dot(Fs.crossVectors(Nn,Fs));if(c<0)return null;const l=a*this.direction.dot(Gr.cross(Nn));if(l<0||c+l>o)return null;const f=-a*Nn.dot(Hr);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class te{constructor(t,e,n,i,r,o,a,c,l,f,d,h,u,g,_,m){te.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,f,d,h,u,g,_,m)}set(t,e,n,i,r,o,a,c,l,f,d,h,u,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=f,p[10]=d,p[14]=h,p[3]=u,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new te().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Mi.setFromMatrixColumn(t,0).length(),r=1/Mi.setFromMatrixColumn(t,1).length(),o=1/Mi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),f=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const h=o*f,u=o*d,g=a*f,_=a*d;e[0]=c*f,e[4]=-c*d,e[8]=l,e[1]=u+g*l,e[5]=h-_*l,e[9]=-a*c,e[2]=_-h*l,e[6]=g+u*l,e[10]=o*c}else if(t.order==="YXZ"){const h=c*f,u=c*d,g=l*f,_=l*d;e[0]=h+_*a,e[4]=g*a-u,e[8]=o*l,e[1]=o*d,e[5]=o*f,e[9]=-a,e[2]=u*a-g,e[6]=_+h*a,e[10]=o*c}else if(t.order==="ZXY"){const h=c*f,u=c*d,g=l*f,_=l*d;e[0]=h-_*a,e[4]=-o*d,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*f,e[9]=_-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const h=o*f,u=o*d,g=a*f,_=a*d;e[0]=c*f,e[4]=g*l-u,e[8]=h*l+_,e[1]=c*d,e[5]=_*l+h,e[9]=u*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const h=o*c,u=o*l,g=a*c,_=a*l;e[0]=c*f,e[4]=_-h*d,e[8]=g*d+u,e[1]=d,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=u*d+g,e[10]=h-_*d}else if(t.order==="XZY"){const h=o*c,u=o*l,g=a*c,_=a*l;e[0]=c*f,e[4]=-d,e[8]=l*f,e[1]=h*d+_,e[5]=o*f,e[9]=u*d-g,e[2]=g*d-u,e[6]=a*f,e[10]=_*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hu,t,uu)}lookAt(t,e,n){const i=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),On.crossVectors(n,Ke),On.lengthSq()===0&&(Math.abs(n.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),On.crossVectors(n,Ke)),On.normalize(),Ns.crossVectors(Ke,On),i[0]=On.x,i[4]=Ns.x,i[8]=Ke.x,i[1]=On.y,i[5]=Ns.y,i[9]=Ke.y,i[2]=On.z,i[6]=Ns.z,i[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],d=n[5],h=n[9],u=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],M=n[7],v=n[11],T=n[15],b=i[0],R=i[4],E=i[8],S=i[12],x=i[1],A=i[5],I=i[9],U=i[13],k=i[2],P=i[6],F=i[10],H=i[14],z=i[3],W=i[7],V=i[11],J=i[15];return r[0]=o*b+a*x+c*k+l*z,r[4]=o*R+a*A+c*P+l*W,r[8]=o*E+a*I+c*F+l*V,r[12]=o*S+a*U+c*H+l*J,r[1]=f*b+d*x+h*k+u*z,r[5]=f*R+d*A+h*P+u*W,r[9]=f*E+d*I+h*F+u*V,r[13]=f*S+d*U+h*H+u*J,r[2]=g*b+_*x+m*k+p*z,r[6]=g*R+_*A+m*P+p*W,r[10]=g*E+_*I+m*F+p*V,r[14]=g*S+_*U+m*H+p*J,r[3]=y*b+M*x+v*k+T*z,r[7]=y*R+M*A+v*P+T*W,r[11]=y*E+M*I+v*F+T*V,r[15]=y*S+M*U+v*H+T*J,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],d=t[6],h=t[10],u=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*d-i*l*d-r*a*h+n*l*h+i*a*u-n*c*u)+_*(+e*c*u-e*l*h+r*o*h-i*o*u+i*l*f-r*c*f)+m*(+e*l*d-e*a*u-r*o*d+n*o*u+r*a*f-n*l*f)+p*(-i*a*f-e*c*d+e*a*h+i*o*d-n*o*h+n*c*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],d=t[9],h=t[10],u=t[11],g=t[12],_=t[13],m=t[14],p=t[15],y=d*m*l-_*h*l+_*c*u-a*m*u-d*c*p+a*h*p,M=g*h*l-f*m*l-g*c*u+o*m*u+f*c*p-o*h*p,v=f*_*l-g*d*l+g*a*u-o*_*u-f*a*p+o*d*p,T=g*d*c-f*_*c-g*a*h+o*_*h+f*a*m-o*d*m,b=e*y+n*M+i*v+r*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/b;return t[0]=y*R,t[1]=(_*h*r-d*m*r-_*i*u+n*m*u+d*i*p-n*h*p)*R,t[2]=(a*m*r-_*c*r+_*i*l-n*m*l-a*i*p+n*c*p)*R,t[3]=(d*c*r-a*h*r-d*i*l+n*h*l+a*i*u-n*c*u)*R,t[4]=M*R,t[5]=(f*m*r-g*h*r+g*i*u-e*m*u-f*i*p+e*h*p)*R,t[6]=(g*c*r-o*m*r-g*i*l+e*m*l+o*i*p-e*c*p)*R,t[7]=(o*h*r-f*c*r+f*i*l-e*h*l-o*i*u+e*c*u)*R,t[8]=v*R,t[9]=(g*d*r-f*_*r-g*n*u+e*_*u+f*n*p-e*d*p)*R,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*p+e*a*p)*R,t[11]=(f*a*r-o*d*r-f*n*l+e*d*l+o*n*u-e*a*u)*R,t[12]=T*R,t[13]=(f*_*i-g*d*i+g*n*h-e*_*h-f*n*m+e*d*m)*R,t[14]=(g*a*i-o*_*i-g*n*c+e*_*c+o*n*m-e*a*m)*R,t[15]=(o*d*i-f*a*i+f*n*c-e*d*c-o*n*h+e*a*h)*R,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,f*a+n,f*c-i*o,0,l*c-i*a,f*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,d=a+a,h=r*l,u=r*f,g=r*d,_=o*f,m=o*d,p=a*d,y=c*l,M=c*f,v=c*d,T=n.x,b=n.y,R=n.z;return i[0]=(1-(_+p))*T,i[1]=(u+v)*T,i[2]=(g-M)*T,i[3]=0,i[4]=(u-v)*b,i[5]=(1-(h+p))*b,i[6]=(m+y)*b,i[7]=0,i[8]=(g+M)*R,i[9]=(m-y)*R,i[10]=(1-(h+_))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Mi.set(i[0],i[1],i[2]).length();const o=Mi.set(i[4],i[5],i[6]).length(),a=Mi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],an.copy(this);const l=1/r,f=1/o,d=1/a;return an.elements[0]*=l,an.elements[1]*=l,an.elements[2]*=l,an.elements[4]*=f,an.elements[5]*=f,an.elements[6]*=f,an.elements[8]*=d,an.elements[9]*=d,an.elements[10]*=d,e.setFromRotationMatrix(an),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Pn){const c=this.elements,l=2*r/(e-t),f=2*r/(n-i),d=(e+t)/(e-t),h=(n+i)/(n-i);let u,g;if(a===Pn)u=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Mr)u=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Pn){const c=this.elements,l=1/(e-t),f=1/(n-i),d=1/(o-r),h=(e+t)*l,u=(n+i)*f;let g,_;if(a===Pn)g=(o+r)*d,_=-2*d;else if(a===Mr)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Mi=new L,an=new te,hu=new L(0,0,0),uu=new L(1,1,1),On=new L,Ns=new L,Ke=new L,ka=new te,Ga=new xn;class dn{constructor(t=0,e=0,n=0,i=dn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],f=i[9],d=i[2],h=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ka.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ka,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ga.setFromEuler(this),this.setFromQuaternion(Ga,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}dn.DEFAULT_ORDER="XYZ";class _l{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let du=0;const Ha=new L,yi=new xn,bn=new te,Os=new L,is=new L,fu=new L,pu=new xn,Va=new L(1,0,0),Wa=new L(0,1,0),Xa=new L(0,0,1),qa={type:"added"},mu={type:"removed"},Si={type:"childadded",child:null},Vr={type:"childremoved",child:null};class ye extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=_n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ye.DEFAULT_UP.clone();const t=new L,e=new dn,n=new xn,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new te},normalMatrix:{value:new Jt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _l,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yi.setFromAxisAngle(t,e),this.quaternion.multiply(yi),this}rotateOnWorldAxis(t,e){return yi.setFromAxisAngle(t,e),this.quaternion.premultiply(yi),this}rotateX(t){return this.rotateOnAxis(Va,t)}rotateY(t){return this.rotateOnAxis(Wa,t)}rotateZ(t){return this.rotateOnAxis(Xa,t)}translateOnAxis(t,e){return Ha.copy(t).applyQuaternion(this.quaternion),this.position.add(Ha.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Va,t)}translateY(t){return this.translateOnAxis(Wa,t)}translateZ(t){return this.translateOnAxis(Xa,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Os.copy(t):Os.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(is,Os,this.up):bn.lookAt(Os,is,this.up),this.quaternion.setFromRotationMatrix(bn),i&&(bn.extractRotation(i.matrixWorld),yi.setFromRotationMatrix(bn),this.quaternion.premultiply(yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qa),Si.child=t,this.dispatchEvent(Si),Si.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mu),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qa),Si.child=t,this.dispatchEvent(Si),Si.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,t,fu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,pu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),d=o(t.shapes),h=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ye.DEFAULT_UP=new L(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const cn=new L,Tn=new L,Wr=new L,En=new L,wi=new L,bi=new L,Ya=new L,Xr=new L,qr=new L,Yr=new L,$r=new me,Zr=new me,Kr=new me;class nn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),cn.subVectors(t,e),i.cross(cn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){cn.subVectors(i,e),Tn.subVectors(n,e),Wr.subVectors(t,e);const o=cn.dot(cn),a=cn.dot(Tn),c=cn.dot(Wr),l=Tn.dot(Tn),f=Tn.dot(Wr),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const h=1/d,u=(l*c-a*f)*h,g=(o*f-a*c)*h;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,En)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,En.x),c.addScaledVector(o,En.y),c.addScaledVector(a,En.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return $r.setScalar(0),Zr.setScalar(0),Kr.setScalar(0),$r.fromBufferAttribute(t,e),Zr.fromBufferAttribute(t,n),Kr.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector($r,r.x),o.addScaledVector(Zr,r.y),o.addScaledVector(Kr,r.z),o}static isFrontFacing(t,e,n,i){return cn.subVectors(n,e),Tn.subVectors(t,e),cn.cross(Tn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return cn.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),cn.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return nn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;wi.subVectors(i,n),bi.subVectors(r,n),Xr.subVectors(t,n);const c=wi.dot(Xr),l=bi.dot(Xr);if(c<=0&&l<=0)return e.copy(n);qr.subVectors(t,i);const f=wi.dot(qr),d=bi.dot(qr);if(f>=0&&d<=f)return e.copy(i);const h=c*d-f*l;if(h<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(wi,o);Yr.subVectors(t,r);const u=wi.dot(Yr),g=bi.dot(Yr);if(g>=0&&u<=g)return e.copy(r);const _=u*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(bi,a);const m=f*g-u*d;if(m<=0&&d-f>=0&&u-g>=0)return Ya.subVectors(r,i),a=(d-f)/(d-f+(u-g)),e.copy(i).addScaledVector(Ya,a);const p=1/(m+_+h);return o=_*p,a=h*p,e.copy(n).addScaledVector(wi,o).addScaledVector(bi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const xl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},zs={h:0,s:0,l:0};function Jr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class B{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=re.workingColorSpace){if(t=_a(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Jr(o,r,t+1/3),this.g=Jr(o,r,t),this.b=Jr(o,r,t-1/3)}return re.toWorkingColorSpace(this,i),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const n=xl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Dn(t.r),this.g=Dn(t.g),this.b=Dn(t.b),this}copyLinearToSRGB(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return re.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Qt(Oe.r*255,0,255))*65536+Math.round(Qt(Oe.g*255,0,255))*256+Math.round(Qt(Oe.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(Oe.copy(this),e);const n=Oe.r,i=Oe.g,r=Oe.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=f<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=ze){re.fromWorkingColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,i=Oe.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(zn),this.setHSL(zn.h+t,zn.s+e,zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zn),t.getHSL(zs);const n=ms(zn.h,zs.h,e),i=ms(zn.s,zs.s,e),r=ms(zn.l,zs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new B;B.NAMES=xl;let gu=0;class di extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=_n(),this.name="",this.type="Material",this.blending=Oi,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_o,this.blendDst=xo,this.blendEquation=ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new B(0,0,0),this.blendAlpha=0,this.depthFunc=ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ia,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mi,this.stencilZFail=mi,this.stencilZPass=mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Oi&&(n.blending=this.blending),this.side!==Vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_o&&(n.blendSrc=this.blendSrc),this.blendDst!==xo&&(n.blendDst=this.blendDst),this.blendEquation!==ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ia&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class fi extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new B(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=el,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const we=new L,Bs=new wt;let vu=0;class de{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=na,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bs.fromBufferAttribute(this,e),Bs.applyMatrix3(t),this.setXY(e,Bs.x,Bs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==na&&(t.usage=this.usage),t}}class Ml extends de{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class yl extends de{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class le extends de{constructor(t,e,n){super(new Float32Array(t),e,n)}}let _u=0;const en=new te,jr=new ye,Ti=new L,Je=new ui,ss=new ui,Ae=new L;class xe extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=_n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ml(t)?yl:Ml)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return jr.lookAt(t),jr.updateMatrix(),this.applyMatrix4(jr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ti).negate(),this.translate(Ti.x,Ti.y,Ti.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new le(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ss.setFromBufferAttribute(a),this.morphTargetsRelative?(Ae.addVectors(Je.min,ss.min),Je.expandByPoint(Ae),Ae.addVectors(Je.max,ss.max),Je.expandByPoint(Ae)):(Je.expandByPoint(ss.min),Je.expandByPoint(ss.max))}Je.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ae.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ae));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Ae.fromBufferAttribute(a,l),c&&(Ti.fromBufferAttribute(t,l),Ae.add(Ti)),i=Math.max(i,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new de(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new L,c[E]=new L;const l=new L,f=new L,d=new L,h=new wt,u=new wt,g=new wt,_=new L,m=new L;function p(E,S,x){l.fromBufferAttribute(n,E),f.fromBufferAttribute(n,S),d.fromBufferAttribute(n,x),h.fromBufferAttribute(r,E),u.fromBufferAttribute(r,S),g.fromBufferAttribute(r,x),f.sub(l),d.sub(l),u.sub(h),g.sub(h);const A=1/(u.x*g.y-g.x*u.y);isFinite(A)&&(_.copy(f).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(A),m.copy(d).multiplyScalar(u.x).addScaledVector(f,-g.x).multiplyScalar(A),a[E].add(_),a[S].add(_),a[x].add(_),c[E].add(m),c[S].add(m),c[x].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,S=y.length;E<S;++E){const x=y[E],A=x.start,I=x.count;for(let U=A,k=A+I;U<k;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const M=new L,v=new L,T=new L,b=new L;function R(E){T.fromBufferAttribute(i,E),b.copy(T);const S=a[E];M.copy(S),M.sub(T.multiplyScalar(T.dot(S))).normalize(),v.crossVectors(b,S);const A=v.dot(c[E])<0?-1:1;o.setXYZW(E,M.x,M.y,M.z,A)}for(let E=0,S=y.length;E<S;++E){const x=y[E],A=x.start,I=x.count;for(let U=A,k=A+I;U<k;U+=3)R(t.getX(U+0)),R(t.getX(U+1)),R(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);const i=new L,r=new L,o=new L,a=new L,c=new L,l=new L,f=new L,d=new L;if(t)for(let h=0,u=t.count;h<u;h+=3){const g=t.getX(h+0),_=t.getX(h+1),m=t.getX(h+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),f.subVectors(o,r),d.subVectors(i,r),f.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(f),c.add(f),l.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,u=e.count;h<u;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),f.subVectors(o,r),d.subVectors(i,r),f.cross(d),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(a,c){const l=a.array,f=a.itemSize,d=a.normalized,h=new l.constructor(c.length*f);let u=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?u=c[_]*a.data.stride+a.offset:u=c[_]*f;for(let p=0;p<f;p++)h[g++]=l[u++]}return new de(h,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new xe,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let f=0,d=l.length;f<d;f++){const h=l[f],u=t(h,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let d=0,h=l.length;d<h;d++){const u=l[d];f.push(u.toJSON(t.data))}f.length>0&&(i[c]=f,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const f=i[l];this.setAttribute(l,f.clone(e))}const r=t.morphAttributes;for(const l in r){const f=[],d=r[l];for(let h=0,u=d.length;h<u;h++)f.push(d[h].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,f=o.length;l<f;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $a=new te,Zn=new vl,ks=new Ji,Za=new L,Gs=new L,Hs=new L,Vs=new L,Qr=new L,Ws=new L,Ka=new L,Xs=new L;class xt extends ye{constructor(t=new xe,e=new fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Ws.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const f=a[c],d=r[c];f!==0&&(Qr.fromBufferAttribute(d,t),o?Ws.addScaledVector(Qr,f):Ws.addScaledVector(Qr.sub(e),f))}e.add(Ws)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ks.copy(n.boundingSphere),ks.applyMatrix4(r),Zn.copy(t.ray).recast(t.near),!(ks.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(ks,Za)===null||Zn.origin.distanceToSquared(Za)>(t.far-t.near)**2))&&($a.copy(r).invert(),Zn.copy(t.ray).applyMatrix4($a),!(n.boundingBox!==null&&Zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zn)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,h=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const m=h[g],p=o[m.materialIndex],y=Math.max(m.start,u.start),M=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let v=y,T=M;v<T;v+=3){const b=a.getX(v),R=a.getX(v+1),E=a.getX(v+2);i=qs(this,p,t,n,l,f,d,b,R,E),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let m=g,p=_;m<p;m+=3){const y=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);i=qs(this,o,t,n,l,f,d,y,M,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const m=h[g],p=o[m.materialIndex],y=Math.max(m.start,u.start),M=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let v=y,T=M;v<T;v+=3){const b=v,R=v+1,E=v+2;i=qs(this,p,t,n,l,f,d,b,R,E),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,u.start),_=Math.min(c.count,u.start+u.count);for(let m=g,p=_;m<p;m+=3){const y=m,M=m+1,v=m+2;i=qs(this,o,t,n,l,f,d,y,M,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function xu(s,t,e,n,i,r,o,a){let c;if(t.side===We?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Vn,a),c===null)return null;Xs.copy(a),Xs.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Xs);return l<e.near||l>e.far?null:{distance:l,point:Xs.clone(),object:s}}function qs(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Gs),s.getVertexPosition(c,Hs),s.getVertexPosition(l,Vs);const f=xu(s,t,e,n,Gs,Hs,Vs,Ka);if(f){const d=new L;nn.getBarycoord(Ka,Gs,Hs,Vs,d),i&&(f.uv=nn.getInterpolatedAttribute(i,a,c,l,d,new wt)),r&&(f.uv1=nn.getInterpolatedAttribute(r,a,c,l,d,new wt)),o&&(f.normal=nn.getInterpolatedAttribute(o,a,c,l,d,new L),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new L,materialIndex:0};nn.getNormal(Gs,Hs,Vs,h.normal),f.face=h,f.barycoord=d}return f}class Wt extends xe{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],f=[],d=[];let h=0,u=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(f,3)),this.setAttribute("uv",new le(d,2));function g(_,m,p,y,M,v,T,b,R,E,S){const x=v/R,A=T/E,I=v/2,U=T/2,k=b/2,P=R+1,F=E+1;let H=0,z=0;const W=new L;for(let V=0;V<F;V++){const J=V*A-U;for(let st=0;st<P;st++){const Ct=st*x-I;W[_]=Ct*y,W[m]=J*M,W[p]=k,l.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[p]=b>0?1:-1,f.push(W.x,W.y,W.z),d.push(st/R),d.push(1-V/E),H+=1}}for(let V=0;V<E;V++)for(let J=0;J<R;J++){const st=h+J+P*V,Ct=h+J+P*(V+1),$=h+(J+1)+P*(V+1),ct=h+(J+1)+P*V;c.push(st,Ct,ct),c.push(Ct,$,ct),z+=6}a.addGroup(u,z,S),u+=z,h+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Xi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ve(s){const t={};for(let e=0;e<s.length;e++){const n=Xi(s[e]);for(const i in n)t[i]=n[i]}return t}function Mu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Sl(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const yu={clone:Xi,merge:Ve};var Su=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fn extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Su,this.fragmentShader=wu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xi(t.uniforms),this.uniformsGroups=Mu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class wl extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=Pn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Bn=new L,Ja=new wt,ja=new wt;class $e extends wl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Wi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ps*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wi*2*Math.atan(Math.tan(ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z)}getViewSize(t,e){return this.getViewBounds(t,Ja,ja),e.subVectors(ja,Ja)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ps*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ei=-90,Ai=1;class bu extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new $e(Ei,Ai,t,e);i.layers=this.layers,this.add(i);const r=new $e(Ei,Ai,t,e);r.layers=this.layers,this.add(r);const o=new $e(Ei,Ai,t,e);o.layers=this.layers,this.add(o);const a=new $e(Ei,Ai,t,e);a.layers=this.layers,this.add(a);const c=new $e(Ei,Ai,t,e);c.layers=this.layers,this.add(c);const l=new $e(Ei,Ai,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,f]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,f),t.setRenderTarget(d,h,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class bl extends ke{constructor(t=[],e=Gi,n,i,r,o,a,c,l,f){super(t,e,n,i,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Tu extends ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new bl(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Wt(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:Xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:kn});r.uniforms.tEquirect.value=e;const o=new xt(i,r),a=e.minFilter;return e.minFilter===oi&&(e.minFilter=gn),new bu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class ee extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Eu={type:"move"};class to{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const f=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=f.position.distanceTo(d.position),u=.02,g=.005;l.inputState.pinching&&h>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Eu)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ma{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new B(t),this.density=e}clone(){return new Ma(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Au extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Cu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=na,this.updateRanges=[],this.version=0,this.uuid=_n()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const He=new L;class Sr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=hn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=hn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=hn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=hn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new de(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Sr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Tl extends di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new B(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ci;const rs=new L,Ri=new L,Pi=new L,Di=new wt,os=new wt,El=new te,Ys=new L,as=new L,$s=new L,Qa=new wt,eo=new wt,tc=new wt;class Ru extends ye{constructor(t=new Tl){if(super(),this.isSprite=!0,this.type="Sprite",Ci===void 0){Ci=new xe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Cu(e,5);Ci.setIndex([0,1,2,0,2,3]),Ci.setAttribute("position",new Sr(n,3,0,!1)),Ci.setAttribute("uv",new Sr(n,2,3,!1))}this.geometry=Ci,this.material=t,this.center=new wt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ri.setFromMatrixScale(this.matrixWorld),El.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Pi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ri.multiplyScalar(-Pi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Zs(Ys.set(-.5,-.5,0),Pi,o,Ri,i,r),Zs(as.set(.5,-.5,0),Pi,o,Ri,i,r),Zs($s.set(.5,.5,0),Pi,o,Ri,i,r),Qa.set(0,0),eo.set(1,0),tc.set(1,1);let a=t.ray.intersectTriangle(Ys,as,$s,!1,rs);if(a===null&&(Zs(as.set(-.5,.5,0),Pi,o,Ri,i,r),eo.set(0,1),a=t.ray.intersectTriangle(Ys,$s,as,!1,rs),a===null))return;const c=t.ray.origin.distanceTo(rs);c<t.near||c>t.far||e.push({distance:c,point:rs.clone(),uv:nn.getInterpolation(rs,Ys,as,$s,Qa,eo,tc,new wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Zs(s,t,e,n,i,r){Di.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(os.x=r*Di.x-i*Di.y,os.y=i*Di.x+r*Di.y):os.copy(Di),s.copy(t),s.x+=os.x,s.y+=os.y,s.applyMatrix4(El)}class Pu extends ke{constructor(t=null,e=1,n=1,i,r,o,a,c,l=je,f=je,d,h){super(null,o,a,c,l,f,i,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ec extends de{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Li=new te,nc=new te,Ks=[],ic=new ui,Du=new te,cs=new xt,ls=new Ji;class Cn extends xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ec(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Du)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Li),ic.copy(t.boundingBox).applyMatrix4(Li),this.boundingBox.union(ic)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Li),ls.copy(t.boundingSphere).applyMatrix4(Li),this.boundingSphere.union(ls)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(cs.geometry=this.geometry,cs.material=this.material,cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ls.copy(this.boundingSphere),ls.applyMatrix4(n),t.ray.intersectsSphere(ls)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Li),nc.multiplyMatrices(n,Li),cs.matrixWorld=nc,cs.raycast(t,Ks);for(let o=0,a=Ks.length;o<a;o++){const c=Ks[o];c.instanceId=r,c.object=this,e.push(c)}Ks.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ec(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pu(new Float32Array(i*this.count),i,this.count,pa,vn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const no=new L,Lu=new L,Iu=new Jt;class ei{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=no.subVectors(n,e).cross(Lu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(no),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Iu.getNormalMatrix(t),i=this.coplanarPoint(no).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Kn=new Ji,Js=new L;class ya{constructor(t=new ei,e=new ei,n=new ei,i=new ei,r=new ei,o=new ei){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],f=i[5],d=i[6],h=i[7],u=i[8],g=i[9],_=i[10],m=i[11],p=i[12],y=i[13],M=i[14],v=i[15];if(n[0].setComponents(c-r,h-l,m-u,v-p).normalize(),n[1].setComponents(c+r,h+l,m+u,v+p).normalize(),n[2].setComponents(c+o,h+f,m+g,v+y).normalize(),n[3].setComponents(c-o,h-f,m-g,v-y).normalize(),n[4].setComponents(c-a,h-d,m-_,v-M).normalize(),e===Pn)n[5].setComponents(c+a,h+d,m+_,v+M).normalize();else if(e===Mr)n[5].setComponents(a,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Kn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Kn)}intersectsSprite(t){return Kn.center.set(0,0,0),Kn.radius=.7071067811865476,Kn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Kn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Js.x=i.normal.x>0?t.max.x:t.min.x,Js.y=i.normal.y>0?t.max.y:t.min.y,Js.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Js)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Al extends di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new B(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const wr=new L,br=new L,sc=new te,hs=new vl,js=new Ji,io=new L,rc=new L;class Uu extends ye{constructor(t=new xe,e=new Al){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)wr.fromBufferAttribute(e,i-1),br.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=wr.distanceTo(br);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(i),js.radius+=r,t.ray.intersectsSphere(js)===!1)return;sc.copy(i).invert(),hs.copy(t.ray).applyMatrix4(sc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){const u=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=u,m=g-1;_<m;_+=l){const p=f.getX(_),y=f.getX(_+1),M=Qs(this,t,hs,c,p,y,_);M&&e.push(M)}if(this.isLineLoop){const _=f.getX(g-1),m=f.getX(u),p=Qs(this,t,hs,c,_,m,g-1);p&&e.push(p)}}else{const u=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=u,m=g-1;_<m;_+=l){const p=Qs(this,t,hs,c,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=Qs(this,t,hs,c,g-1,u,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Qs(s,t,e,n,i,r,o){const a=s.geometry.attributes.position;if(wr.fromBufferAttribute(a,i),br.fromBufferAttribute(a,r),e.distanceSqToSegment(wr,br,io,rc)>n)return;io.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(io);if(!(l<t.near||l>t.far))return{distance:l,point:rc.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const oc=new L,ac=new L;class Fu extends Uu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)oc.fromBufferAttribute(e,i),ac.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+oc.distanceTo(ac);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Re extends ke{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cl extends ke{constructor(t,e,n=ai,i,r,o,a=je,c=je,l,f=Ss){if(f!==Ss&&f!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,i,r,o,a,c,f,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Mn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const f=n[i],h=n[i+1]-f,u=(o-f)/h;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new wt:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,i=[],r=[],o=[],a=new L,c=new te;for(let u=0;u<=t;u++){const g=u/t;i[u]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const f=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);f<=l&&(l=f,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Qt(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(Qt(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],u*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Sa extends Mn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new wt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,u=l-this.aY;c=h*f-u*d+this.aX,l=h*d+u*f+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Nu extends Sa{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function wa(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,d){let h=(o-r)/l-(a-r)/(l+f)+(a-o)/f,u=(a-o)/f-(c-o)/(f+d)+(c-a)/d;h*=f,u*=f,i(o,a,h,u)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const tr=new L,so=new wa,ro=new wa,oo=new wa;class Ou extends Mn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=i[(a-1)%r]:(tr.subVectors(i[0],i[1]).add(i[0]),l=tr);const d=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?f=i[(a+2)%r]:(tr.subVectors(i[r-1],i[r-2]).add(i[r-1]),f=tr),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(h),u),m=Math.pow(h.distanceToSquared(f),u);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),so.initNonuniformCatmullRom(l.x,d.x,h.x,f.x,g,_,m),ro.initNonuniformCatmullRom(l.y,d.y,h.y,f.y,g,_,m),oo.initNonuniformCatmullRom(l.z,d.z,h.z,f.z,g,_,m)}else this.curveType==="catmullrom"&&(so.initCatmullRom(l.x,d.x,h.x,f.x,this.tension),ro.initCatmullRom(l.y,d.y,h.y,f.y,this.tension),oo.initCatmullRom(l.z,d.z,h.z,f.z,this.tension));return n.set(so.calc(c),ro.calc(c),oo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function cc(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function zu(s,t){const e=1-s;return e*e*t}function Bu(s,t){return 2*(1-s)*s*t}function ku(s,t){return s*s*t}function gs(s,t,e,n){return zu(s,t)+Bu(s,e)+ku(s,n)}function Gu(s,t){const e=1-s;return e*e*e*t}function Hu(s,t){const e=1-s;return 3*e*e*s*t}function Vu(s,t){return 3*(1-s)*s*s*t}function Wu(s,t){return s*s*s*t}function vs(s,t,e,n,i){return Gu(s,t)+Hu(s,e)+Vu(s,n)+Wu(s,i)}class Rl extends Mn{constructor(t=new wt,e=new wt,n=new wt,i=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new wt){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vs(t,i.x,r.x,o.x,a.x),vs(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xu extends Mn{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vs(t,i.x,r.x,o.x,a.x),vs(t,i.y,r.y,o.y,a.y),vs(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Pl extends Mn{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qu extends Mn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dl extends Mn{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(gs(t,i.x,r.x,o.x),gs(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yu extends Mn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(gs(t,i.x,r.x,o.x),gs(t,i.y,r.y,o.y),gs(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ll extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],f=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(cc(a,c.x,l.x,f.x,d.x),cc(a,c.y,l.y,f.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new wt().fromArray(i))}return this}}var ia=Object.freeze({__proto__:null,ArcCurve:Nu,CatmullRomCurve3:Ou,CubicBezierCurve:Rl,CubicBezierCurve3:Xu,EllipseCurve:Sa,LineCurve:Pl,LineCurve3:qu,QuadraticBezierCurve:Dl,QuadraticBezierCurve3:Yu,SplineCurve:Ll});class $u extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ia[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const f=c[l];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ia[i.type]().fromJSON(i))}return this}}class sa extends $u{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Pl(this.currentPoint.clone(),new wt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Dl(this.currentPoint.clone(),new wt(t,e),new wt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Rl(this.currentPoint.clone(),new wt(t,e),new wt(n,i),new wt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ll(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){const l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+l,e+f,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){const l=new Sa(t,e,n,i,r,o,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ue extends xe{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const f=[],d=[],h=[],u=[];let g=0;const _=[],m=n/2;let p=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new le(d,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function y(){const v=new L,T=new L;let b=0;const R=(e-t)/n;for(let E=0;E<=r;E++){const S=[],x=E/r,A=x*(e-t)+t;for(let I=0;I<=i;I++){const U=I/i,k=U*c+a,P=Math.sin(k),F=Math.cos(k);T.x=A*P,T.y=-x*n+m,T.z=A*F,d.push(T.x,T.y,T.z),v.set(P,R,F).normalize(),h.push(v.x,v.y,v.z),u.push(U,1-x),S.push(g++)}_.push(S)}for(let E=0;E<i;E++)for(let S=0;S<r;S++){const x=_[S][E],A=_[S+1][E],I=_[S+1][E+1],U=_[S][E+1];(t>0||S!==0)&&(f.push(x,A,U),b+=3),(e>0||S!==r-1)&&(f.push(A,I,U),b+=3)}l.addGroup(p,b,0),p+=b}function M(v){const T=g,b=new wt,R=new L;let E=0;const S=v===!0?t:e,x=v===!0?1:-1;for(let I=1;I<=i;I++)d.push(0,m*x,0),h.push(0,x,0),u.push(.5,.5),g++;const A=g;for(let I=0;I<=i;I++){const k=I/i*c+a,P=Math.cos(k),F=Math.sin(k);R.x=S*F,R.y=m*x,R.z=S*P,d.push(R.x,R.y,R.z),h.push(0,x,0),b.x=P*.5+.5,b.y=F*.5*x+.5,u.push(b.x,b.y),g++}for(let I=0;I<i;I++){const U=T+I,k=A+I;v===!0?f.push(k,k+1,U):f.push(k+1,k,U),E+=3}l.addGroup(p,E,v===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ar extends xe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),l(n),f(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const M=new L,v=new L,T=new L;for(let b=0;b<e.length;b+=3)u(e[b+0],M),u(e[b+1],v),u(e[b+2],T),c(M,v,T,y)}function c(y,M,v,T){const b=T+1,R=[];for(let E=0;E<=b;E++){R[E]=[];const S=y.clone().lerp(v,E/b),x=M.clone().lerp(v,E/b),A=b-E;for(let I=0;I<=A;I++)I===0&&E===b?R[E][I]=S:R[E][I]=S.clone().lerp(x,I/A)}for(let E=0;E<b;E++)for(let S=0;S<2*(b-E)-1;S++){const x=Math.floor(S/2);S%2===0?(h(R[E][x+1]),h(R[E+1][x]),h(R[E][x])):(h(R[E][x+1]),h(R[E+1][x+1]),h(R[E+1][x]))}}function l(y){const M=new L;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function f(){const y=new L;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];const v=m(y)/2/Math.PI+.5,T=p(y)/Math.PI+.5;o.push(v,1-T)}g(),d()}function d(){for(let y=0;y<o.length;y+=6){const M=o[y+0],v=o[y+2],T=o[y+4],b=Math.max(M,v,T),R=Math.min(M,v,T);b>.9&&R<.1&&(M<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function u(y,M){const v=y*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){const y=new L,M=new L,v=new L,T=new L,b=new wt,R=new wt,E=new wt;for(let S=0,x=0;S<r.length;S+=9,x+=6){y.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),b.set(o[x+0],o[x+1]),R.set(o[x+2],o[x+3]),E.set(o[x+4],o[x+5]),T.copy(y).add(M).add(v).divideScalar(3);const A=m(T);_(b,x+0,y,A),_(R,x+2,M,A),_(E,x+4,v,A)}}function _(y,M,v,T){T<0&&y.x===1&&(o[M]=y.x-1),v.x===0&&v.z===0&&(o[M]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ar(t.vertices,t.indices,t.radius,t.details)}}class Hn extends Ar{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Hn(t.radius,t.detail)}}class qi extends sa{constructor(t){super(t),this.uuid=_n(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new sa().fromJSON(i))}return this}}function Zu(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Il(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=td(s,t,r,e)),s.length>80*e){a=1/0,c=1/0;let f=-1/0,d=-1/0;for(let h=e;h<i;h+=e){const u=s[h],g=s[h+1];u<a&&(a=u),g<c&&(c=g),u>f&&(f=u),g>d&&(d=g)}l=Math.max(f-a,d-c),l=l!==0?32767/l:0}return bs(r,o,e,a,c,l,0),o}function Il(s,t,e,n,i){let r;if(i===ud(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=lc(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=lc(o/n|0,s[o],s[o+1],r);return r&&Yi(r,r.next)&&(Es(r),r=r.next),r}function li(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Yi(e,e.next)||_e(e.prev,e,e.next)===0)){if(Es(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function bs(s,t,e,n,i,r,o){if(!s)return;!o&&r&&rd(s,n,i,r);let a=s;for(;s.prev!==s.next;){const c=s.prev,l=s.next;if(r?Ju(s,n,i,r):Ku(s)){t.push(c.i,s.i,l.i),Es(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=ju(li(s),t),bs(s,t,e,n,i,r,2)):o===2&&Qu(s,t,e,n,i,r):bs(li(s),t,e,n,i,r,1);break}}}function Ku(s){const t=s.prev,e=s,n=s.next;if(_e(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,f=Math.min(i,r,o),d=Math.min(a,c,l),h=Math.max(i,r,o),u=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=f&&g.x<=h&&g.y>=d&&g.y<=u&&ds(i,a,r,c,o,l,g.x,g.y)&&_e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ju(s,t,e,n){const i=s.prev,r=s,o=s.next;if(_e(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,f=i.y,d=r.y,h=o.y,u=Math.min(a,c,l),g=Math.min(f,d,h),_=Math.max(a,c,l),m=Math.max(f,d,h),p=ra(u,g,t,e,n),y=ra(_,m,t,e,n);let M=s.prevZ,v=s.nextZ;for(;M&&M.z>=p&&v&&v.z<=y;){if(M.x>=u&&M.x<=_&&M.y>=g&&M.y<=m&&M!==i&&M!==o&&ds(a,f,c,d,l,h,M.x,M.y)&&_e(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=u&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&ds(a,f,c,d,l,h,v.x,v.y)&&_e(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=u&&M.x<=_&&M.y>=g&&M.y<=m&&M!==i&&M!==o&&ds(a,f,c,d,l,h,M.x,M.y)&&_e(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=u&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&ds(a,f,c,d,l,h,v.x,v.y)&&_e(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ju(s,t){let e=s;do{const n=e.prev,i=e.next.next;!Yi(n,i)&&Fl(n,e,e.next,i)&&Ts(n,i)&&Ts(i,n)&&(t.push(n.i,e.i,i.i),Es(e),Es(e.next),e=s=i),e=e.next}while(e!==s);return li(e)}function Qu(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&cd(o,a)){let c=Nl(o,a);o=li(o,o.next),c=li(c,c.next),bs(o,t,e,n,i,r,0),bs(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function td(s,t,e,n){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=Il(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(ad(l))}i.sort(ed);for(let r=0;r<i.length;r++)e=nd(i[r],e);return e}function ed(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function nd(s,t){const e=id(s,t);if(!e)return t;const n=Nl(e,s);return li(n,n.next),li(e,e.next)}function id(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,o;if(Yi(s,e))return e;do{if(Yi(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let f=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Ul(i<l?n:r,i,c,l,i<l?r:n,i,e.x,e.y)){const d=Math.abs(i-e.y)/(n-e.x);Ts(e,s)&&(d<f||d===f&&(e.x>o.x||e.x===o.x&&sd(o,e)))&&(o=e,f=d)}e=e.next}while(e!==a);return o}function sd(s,t){return _e(s.prev,s,t.prev)<0&&_e(t.next,s,s.next)<0}function rd(s,t,e,n){let i=s;do i.z===0&&(i.z=ra(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,od(i)}function od(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function ra(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function ad(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ul(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function ds(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Ul(s,t,e,n,i,r,o,a)}function cd(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!ld(s,t)&&(Ts(s,t)&&Ts(t,s)&&hd(s,t)&&(_e(s.prev,s,t.prev)||_e(s,t.prev,t))||Yi(s,t)&&_e(s.prev,s,s.next)>0&&_e(t.prev,t,t.next)>0)}function _e(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Yi(s,t){return s.x===t.x&&s.y===t.y}function Fl(s,t,e,n){const i=nr(_e(s,t,e)),r=nr(_e(s,t,n)),o=nr(_e(e,n,s)),a=nr(_e(e,n,t));return!!(i!==r&&o!==a||i===0&&er(s,e,t)||r===0&&er(s,n,t)||o===0&&er(e,s,n)||a===0&&er(e,t,n))}function er(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function nr(s){return s>0?1:s<0?-1:0}function ld(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Fl(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ts(s,t){return _e(s.prev,s,s.next)<0?_e(s,t,s.next)>=0&&_e(s,s.prev,t)>=0:_e(s,t,s.prev)<0||_e(s,s.next,t)<0}function hd(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Nl(s,t){const e=oa(s.i,s.x,s.y),n=oa(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function lc(s,t,e,n){const i=oa(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Es(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function oa(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ud(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class dd{static triangulate(t,e,n=2){return Zu(t,e,n)}}class _s{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return _s.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];hc(t),uc(n,t);let o=t.length;e.forEach(hc);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,uc(n,e[c]);const a=dd.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function hc(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function uc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class hi extends xe{constructor(t=new qi([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new le(i,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:fd;let M,v=!1,T,b,R,E;p&&(M=p.getSpacedPoints(f),v=!0,h=!1,T=p.computeFrenetFrames(f,!1),b=new L,R=new L,E=new L),h||(m=0,u=0,g=0,_=0);const S=a.extractPoints(l);let x=S.shape;const A=S.holes;if(!_s.isClockWise(x)){x=x.reverse();for(let lt=0,ut=A.length;lt<ut;lt++){const rt=A[lt];_s.isClockWise(rt)&&(A[lt]=rt.reverse())}}function U(lt){const rt=10000000000000001e-36;let Tt=lt[0];for(let ot=1;ot<=lt.length;ot++){const D=ot%lt.length,w=lt[D],O=w.x-Tt.x,Z=w.y-Tt.y,K=O*O+Z*Z,Y=Math.max(Math.abs(w.x),Math.abs(w.y),Math.abs(Tt.x),Math.abs(Tt.y)),dt=rt*Y*Y;if(K<=dt){lt.splice(D,1),ot--;continue}Tt=w}}U(x),A.forEach(U);const k=A.length,P=x;for(let lt=0;lt<k;lt++){const ut=A[lt];x=x.concat(ut)}function F(lt,ut,rt){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(ut,rt)}const H=x.length;function z(lt,ut,rt){let Tt,ot,D;const w=lt.x-ut.x,O=lt.y-ut.y,Z=rt.x-lt.x,K=rt.y-lt.y,Y=w*w+O*O,dt=w*K-O*Z;if(Math.abs(dt)>Number.EPSILON){const it=Math.sqrt(Y),ht=Math.sqrt(Z*Z+K*K),St=ut.x-O/it,nt=ut.y+w/it,vt=rt.x-K/ht,Rt=rt.y+Z/ht,bt=((vt-St)*K-(Rt-nt)*Z)/(w*K-O*Z);Tt=St+w*bt-lt.x,ot=nt+O*bt-lt.y;const pt=Tt*Tt+ot*ot;if(pt<=2)return new wt(Tt,ot);D=Math.sqrt(pt/2)}else{let it=!1;w>Number.EPSILON?Z>Number.EPSILON&&(it=!0):w<-Number.EPSILON?Z<-Number.EPSILON&&(it=!0):Math.sign(O)===Math.sign(K)&&(it=!0),it?(Tt=-O,ot=w,D=Math.sqrt(Y)):(Tt=w,ot=O,D=Math.sqrt(Y/2))}return new wt(Tt/D,ot/D)}const W=[];for(let lt=0,ut=P.length,rt=ut-1,Tt=lt+1;lt<ut;lt++,rt++,Tt++)rt===ut&&(rt=0),Tt===ut&&(Tt=0),W[lt]=z(P[lt],P[rt],P[Tt]);const V=[];let J,st=W.concat();for(let lt=0,ut=k;lt<ut;lt++){const rt=A[lt];J=[];for(let Tt=0,ot=rt.length,D=ot-1,w=Tt+1;Tt<ot;Tt++,D++,w++)D===ot&&(D=0),w===ot&&(w=0),J[Tt]=z(rt[Tt],rt[D],rt[w]);V.push(J),st=st.concat(J)}const Ct=[],$=[];for(let lt=0;lt<m;lt++){const ut=lt/m,rt=u*Math.cos(ut*Math.PI/2),Tt=g*Math.sin(ut*Math.PI/2)+_;for(let ot=0,D=P.length;ot<D;ot++){const w=F(P[ot],W[ot],Tt);Xt(w.x,w.y,-rt),ut==0&&Ct.push(w)}for(let ot=0,D=k;ot<D;ot++){const w=A[ot];J=V[ot];const O=[];for(let Z=0,K=w.length;Z<K;Z++){const Y=F(w[Z],J[Z],Tt);Xt(Y.x,Y.y,-rt),ut==0&&O.push(Y)}ut==0&&$.push(O)}}const ct=_s.triangulateShape(Ct,$),mt=ct.length,tt=g+_;for(let lt=0;lt<H;lt++){const ut=h?F(x[lt],st[lt],tt):x[lt];v?(R.copy(T.normals[0]).multiplyScalar(ut.x),b.copy(T.binormals[0]).multiplyScalar(ut.y),E.copy(M[0]).add(R).add(b),Xt(E.x,E.y,E.z)):Xt(ut.x,ut.y,0)}for(let lt=1;lt<=f;lt++)for(let ut=0;ut<H;ut++){const rt=h?F(x[ut],st[ut],tt):x[ut];v?(R.copy(T.normals[lt]).multiplyScalar(rt.x),b.copy(T.binormals[lt]).multiplyScalar(rt.y),E.copy(M[lt]).add(R).add(b),Xt(E.x,E.y,E.z)):Xt(rt.x,rt.y,d/f*lt)}for(let lt=m-1;lt>=0;lt--){const ut=lt/m,rt=u*Math.cos(ut*Math.PI/2),Tt=g*Math.sin(ut*Math.PI/2)+_;for(let ot=0,D=P.length;ot<D;ot++){const w=F(P[ot],W[ot],Tt);Xt(w.x,w.y,d+rt)}for(let ot=0,D=A.length;ot<D;ot++){const w=A[ot];J=V[ot];for(let O=0,Z=w.length;O<Z;O++){const K=F(w[O],J[O],Tt);v?Xt(K.x,K.y+M[f-1].y,M[f-1].x+rt):Xt(K.x,K.y,d+rt)}}}gt(),zt();function gt(){const lt=i.length/3;if(h){let ut=0,rt=H*ut;for(let Tt=0;Tt<mt;Tt++){const ot=ct[Tt];qt(ot[2]+rt,ot[1]+rt,ot[0]+rt)}ut=f+m*2,rt=H*ut;for(let Tt=0;Tt<mt;Tt++){const ot=ct[Tt];qt(ot[0]+rt,ot[1]+rt,ot[2]+rt)}}else{for(let ut=0;ut<mt;ut++){const rt=ct[ut];qt(rt[2],rt[1],rt[0])}for(let ut=0;ut<mt;ut++){const rt=ct[ut];qt(rt[0]+H*f,rt[1]+H*f,rt[2]+H*f)}}n.addGroup(lt,i.length/3-lt,0)}function zt(){const lt=i.length/3;let ut=0;Ft(P,ut),ut+=P.length;for(let rt=0,Tt=A.length;rt<Tt;rt++){const ot=A[rt];Ft(ot,ut),ut+=ot.length}n.addGroup(lt,i.length/3-lt,1)}function Ft(lt,ut){let rt=lt.length;for(;--rt>=0;){const Tt=rt;let ot=rt-1;ot<0&&(ot=lt.length-1);for(let D=0,w=f+m*2;D<w;D++){const O=H*D,Z=H*(D+1),K=ut+Tt+O,Y=ut+ot+O,dt=ut+ot+Z,it=ut+Tt+Z;Yt(K,Y,dt,it)}}}function Xt(lt,ut,rt){c.push(lt),c.push(ut),c.push(rt)}function qt(lt,ut,rt){N(lt),N(ut),N(rt);const Tt=i.length/3,ot=y.generateTopUV(n,i,Tt-3,Tt-2,Tt-1);fe(ot[0]),fe(ot[1]),fe(ot[2])}function Yt(lt,ut,rt,Tt){N(lt),N(ut),N(Tt),N(ut),N(rt),N(Tt);const ot=i.length/3,D=y.generateSideWallUV(n,i,ot-6,ot-3,ot-2,ot-1);fe(D[0]),fe(D[1]),fe(D[3]),fe(D[1]),fe(D[2]),fe(D[3])}function N(lt){i.push(c[lt*3+0]),i.push(c[lt*3+1]),i.push(c[lt*3+2])}function fe(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return pd(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ia[i.type]().fromJSON(i)),new hi(n,t.options)}}const fd={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],f=t[i*3+1];return[new wt(r,o),new wt(a,c),new wt(l,f)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],f=t[n*3+1],d=t[n*3+2],h=t[i*3],u=t[i*3+1],g=t[i*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new wt(o,1-c),new wt(l,1-d),new wt(h,1-g),new wt(_,1-p)]:[new wt(a,1-c),new wt(f,1-d),new wt(u,1-g),new wt(m,1-p)]}};function pd(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Cr extends Ar{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Cr(t.radius,t.detail)}}class Be extends xe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,f=c+1,d=t/a,h=e/c,u=[],g=[],_=[],m=[];for(let p=0;p<f;p++){const y=p*h-o;for(let M=0;M<l;M++){const v=M*d-r;g.push(v,-y,0),_.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const M=y+l*p,v=y+l*(p+1),T=y+1+l*(p+1),b=y+1+l*p;u.push(M,v,b),u.push(v,T,b)}this.setIndex(u),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(_,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.width,t.height,t.widthSegments,t.heightSegments)}}class $i extends xe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const f=[],d=new L,h=new L,u=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const y=[],M=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){const b=T/e;d.x=-t*Math.cos(i+b*r)*Math.sin(o+M*a),d.y=t*Math.cos(o+M*a),d.z=t*Math.sin(i+b*r)*Math.sin(o+M*a),g.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),m.push(b+v,1-M),y.push(l++)}f.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const M=f[p][y+1],v=f[p][y],T=f[p+1][y],b=f[p+1][y+1];(p!==0||o>0)&&u.push(M,v,b),(p!==n-1||c<Math.PI)&&u.push(v,T,b)}this.setIndex(u),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(_,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Rr extends xe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],f=new L,d=new L,h=new L;for(let u=0;u<=n;u++)for(let g=0;g<=i;g++){const _=g/i*r,m=u/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),h.subVectors(d,f).normalize(),c.push(h.x,h.y,h.z),l.push(g/i),l.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=i;g++){const _=(i+1)*u+g-1,m=(i+1)*(u-1)+g-1,p=(i+1)*(u-1)+g,y=(i+1)*u+g;o.push(_,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Nt extends di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new B(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new B(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class md extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ah,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class gd extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Pr extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new B(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class vd extends Pr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new B(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ao=new te,dc=new L,fc=new L;class ba{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ya,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;dc.setFromMatrixPosition(t.matrixWorld),e.position.copy(dc),fc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fc),e.updateMatrixWorld(),ao.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ao),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ao)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class _d extends ba{constructor(){super(new $e(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Wi*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class xd extends Pr{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new _d}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const pc=new te,us=new L,co=new L;class Md extends ba{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new wt(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),us.setFromMatrixPosition(t.matrixWorld),n.position.copy(us),co.copy(n.position),co.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(co),n.updateMatrixWorld(),i.makeTranslation(-us.x,-us.y,-us.z),pc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pc)}}class mc extends Pr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Md}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ol extends wl{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class yd extends ba{constructor(){super(new Ol(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sd extends Pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new yd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class wd extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function gc(s,t,e,n){const i=bd(n);switch(e){case al:return s*t;case ll:return s*t;case hl:return s*t*2;case pa:return s*t/i.components*i.byteLength;case ma:return s*t/i.components*i.byteLength;case ul:return s*t*2/i.components*i.byteLength;case ga:return s*t*2/i.components*i.byteLength;case cl:return s*t*3/i.components*i.byteLength;case un:return s*t*4/i.components*i.byteLength;case va:return s*t*4/i.components*i.byteLength;case hr:case ur:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case dr:case fr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Do:case Io:return Math.max(s,16)*Math.max(t,8)/4;case Po:case Lo:return Math.max(s,8)*Math.max(t,8)/2;case Uo:case Fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case No:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case zo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ko:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Go:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case qo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case $o:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Zo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ko:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case pr:case Jo:case jo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case dl:case Qo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ta:case ea:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bd(s){switch(s){case Ln:case sl:return{byteLength:1,components:1};case Ms:case rl:case Cs:return{byteLength:2,components:1};case da:case fa:return{byteLength:2,components:4};case ai:case ua:case vn:return{byteLength:4,components:1};case ol:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ha}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ha);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zl(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Td(s){const t=new WeakMap;function e(a,c){const l=a.array,f=a.usage,d=l.byteLength,h=s.createBuffer();s.bindBuffer(c,h),s.bufferData(c,l,f),a.onUploadCallback();let u;if(l instanceof Float32Array)u=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=s.SHORT;else if(l instanceof Uint32Array)u=s.UNSIGNED_INT;else if(l instanceof Int32Array)u=s.INT;else if(l instanceof Int8Array)u=s.BYTE;else if(l instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const f=c.array,d=c.updateRanges;if(s.bindBuffer(l,a),d.length===0)s.bufferSubData(l,0,f);else{d.sort((u,g)=>u.start-g.start);let h=0;for(let u=1;u<d.length;u++){const g=d[h],_=d[u];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,d[h]=_)}d.length=h+1;for(let u=0,g=d.length;u<g;u++){const _=d[u];s.bufferSubData(l,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Ed=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ad=`#ifdef USE_ALPHAHASH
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
#endif`,Cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ld=`#ifdef USE_AOMAP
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
#endif`,Id=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ud=`#ifdef USE_BATCHING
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
#endif`,Fd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Od=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bd=`#ifdef USE_IRIDESCENCE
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
#endif`,kd=`#ifdef USE_BUMPMAP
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
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zd=`#define PI 3.141592653589793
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
} // validated`,Kd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jd=`vec3 transformedNormal = objectNormal;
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
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ef=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nf="gl_FragColor = linearToOutputTexel( gl_FragColor );",sf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rf=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,af=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,hf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ff=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pf=`#ifdef USE_GRADIENTMAP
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
}`,mf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_f=`uniform bool receiveShadow;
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
#endif`,xf=`#ifdef USE_ENVMAP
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
#endif`,Mf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bf=`PhysicalMaterial material;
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
#endif`,Tf=`struct PhysicalMaterial {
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
}`,Ef=`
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
#endif`,Af=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Df=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,If=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ff=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nf=`#if defined( USE_POINTS_UV )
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
#endif`,Of=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hf=`#ifdef USE_MORPHTARGETS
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
#endif`,Vf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$f=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zf=`#ifdef USE_NORMALMAP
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
#endif`,Kf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ep=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,np=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ip=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ap=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,up=`float getShadowMask() {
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
}`,dp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fp=`#ifdef USE_SKINNING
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
#endif`,pp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mp=`#ifdef USE_SKINNING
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
#endif`,gp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mp=`#ifdef USE_TRANSMISSION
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
#endif`,yp=`#ifdef USE_TRANSMISSION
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ep=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ap=`uniform sampler2D t2D;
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
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lp=`#include <common>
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
}`,Ip=`#if DEPTH_PACKING == 3200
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
}`,Up=`#define DISTANCE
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
}`,Fp=`#define DISTANCE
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Op=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`uniform float scale;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,kp=`#include <common>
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Hp=`#define LAMBERT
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
}`,Vp=`#define LAMBERT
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
}`,Wp=`#define MATCAP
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
}`,Xp=`#define MATCAP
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
}`,qp=`#define NORMAL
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
}`,Yp=`#define NORMAL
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
}`,$p=`#define PHONG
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
}`,Zp=`#define PHONG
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
}`,Kp=`#define STANDARD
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
}`,Jp=`#define STANDARD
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
}`,jp=`#define TOON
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
}`,Qp=`#define TOON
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
}`,tm=`uniform float size;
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
}`,em=`uniform vec3 diffuse;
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
}`,nm=`#include <common>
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
}`,im=`uniform vec3 color;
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
}`,sm=`uniform float rotation;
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
}`,rm=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Ed,alphahash_pars_fragment:Ad,alphamap_fragment:Cd,alphamap_pars_fragment:Rd,alphatest_fragment:Pd,alphatest_pars_fragment:Dd,aomap_fragment:Ld,aomap_pars_fragment:Id,batching_pars_vertex:Ud,batching_vertex:Fd,begin_vertex:Nd,beginnormal_vertex:Od,bsdfs:zd,iridescence_fragment:Bd,bumpmap_pars_fragment:kd,clipping_planes_fragment:Gd,clipping_planes_pars_fragment:Hd,clipping_planes_pars_vertex:Vd,clipping_planes_vertex:Wd,color_fragment:Xd,color_pars_fragment:qd,color_pars_vertex:Yd,color_vertex:$d,common:Zd,cube_uv_reflection_fragment:Kd,defaultnormal_vertex:Jd,displacementmap_pars_vertex:jd,displacementmap_vertex:Qd,emissivemap_fragment:tf,emissivemap_pars_fragment:ef,colorspace_fragment:nf,colorspace_pars_fragment:sf,envmap_fragment:rf,envmap_common_pars_fragment:of,envmap_pars_fragment:af,envmap_pars_vertex:cf,envmap_physical_pars_fragment:xf,envmap_vertex:lf,fog_vertex:hf,fog_pars_vertex:uf,fog_fragment:df,fog_pars_fragment:ff,gradientmap_pars_fragment:pf,lightmap_pars_fragment:mf,lights_lambert_fragment:gf,lights_lambert_pars_fragment:vf,lights_pars_begin:_f,lights_toon_fragment:Mf,lights_toon_pars_fragment:yf,lights_phong_fragment:Sf,lights_phong_pars_fragment:wf,lights_physical_fragment:bf,lights_physical_pars_fragment:Tf,lights_fragment_begin:Ef,lights_fragment_maps:Af,lights_fragment_end:Cf,logdepthbuf_fragment:Rf,logdepthbuf_pars_fragment:Pf,logdepthbuf_pars_vertex:Df,logdepthbuf_vertex:Lf,map_fragment:If,map_pars_fragment:Uf,map_particle_fragment:Ff,map_particle_pars_fragment:Nf,metalnessmap_fragment:Of,metalnessmap_pars_fragment:zf,morphinstance_vertex:Bf,morphcolor_vertex:kf,morphnormal_vertex:Gf,morphtarget_pars_vertex:Hf,morphtarget_vertex:Vf,normal_fragment_begin:Wf,normal_fragment_maps:Xf,normal_pars_fragment:qf,normal_pars_vertex:Yf,normal_vertex:$f,normalmap_pars_fragment:Zf,clearcoat_normal_fragment_begin:Kf,clearcoat_normal_fragment_maps:Jf,clearcoat_pars_fragment:jf,iridescence_pars_fragment:Qf,opaque_fragment:tp,packing:ep,premultiplied_alpha_fragment:np,project_vertex:ip,dithering_fragment:sp,dithering_pars_fragment:rp,roughnessmap_fragment:op,roughnessmap_pars_fragment:ap,shadowmap_pars_fragment:cp,shadowmap_pars_vertex:lp,shadowmap_vertex:hp,shadowmask_pars_fragment:up,skinbase_vertex:dp,skinning_pars_vertex:fp,skinning_vertex:pp,skinnormal_vertex:mp,specularmap_fragment:gp,specularmap_pars_fragment:vp,tonemapping_fragment:_p,tonemapping_pars_fragment:xp,transmission_fragment:Mp,transmission_pars_fragment:yp,uv_pars_fragment:Sp,uv_pars_vertex:wp,uv_vertex:bp,worldpos_vertex:Tp,background_vert:Ep,background_frag:Ap,backgroundCube_vert:Cp,backgroundCube_frag:Rp,cube_vert:Pp,cube_frag:Dp,depth_vert:Lp,depth_frag:Ip,distanceRGBA_vert:Up,distanceRGBA_frag:Fp,equirect_vert:Np,equirect_frag:Op,linedashed_vert:zp,linedashed_frag:Bp,meshbasic_vert:kp,meshbasic_frag:Gp,meshlambert_vert:Hp,meshlambert_frag:Vp,meshmatcap_vert:Wp,meshmatcap_frag:Xp,meshnormal_vert:qp,meshnormal_frag:Yp,meshphong_vert:$p,meshphong_frag:Zp,meshphysical_vert:Kp,meshphysical_frag:Jp,meshtoon_vert:jp,meshtoon_frag:Qp,points_vert:tm,points_frag:em,shadow_vert:nm,shadow_frag:im,sprite_vert:sm,sprite_frag:rm},Pt={common:{diffuse:{value:new B(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new B(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new B(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new B(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},mn={basic:{uniforms:Ve([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Ve([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new B(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Ve([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new B(0)},specular:{value:new B(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Ve([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new B(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Ve([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new B(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Ve([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Ve([Pt.points,Pt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Ve([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Ve([Pt.common,Pt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Ve([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Ve([Pt.sprite,Pt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Ve([Pt.common,Pt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Ve([Pt.lights,Pt.fog,{color:{value:new B(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};mn.physical={uniforms:Ve([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new B(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new B(0)},specularColor:{value:new B(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const ir={r:0,b:0,g:0},Jn=new dn,om=new te;function am(s,t,e,n,i,r,o){const a=new B(0);let c=r===!0?0:1,l,f,d=null,h=0,u=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function _(M){let v=!1;const T=g(M);T===null?p(a,c):T&&T.isColor&&(p(T,1),v=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(M,v){const T=g(v);T&&(T.isCubeTexture||T.mapping===Er)?(f===void 0&&(f=new xt(new Wt(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:Xi(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(b,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),Jn.copy(v.backgroundRotation),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),f.material.uniforms.envMap.value=T,f.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(om.makeRotationFromEuler(Jn)),f.material.toneMapped=re.getTransfer(T.colorSpace)!==pe,(d!==T||h!==T.version||u!==s.toneMapping)&&(f.material.needsUpdate=!0,d=T,h=T.version,u=s.toneMapping),f.layers.enableAll(),M.unshift(f,f.geometry,f.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new xt(new Be(2,2),new fn({name:"BackgroundMaterial",uniforms:Xi(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=re.getTransfer(T.colorSpace)!==pe,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||h!==T.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,d=T,h=T.version,u=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,v){M.getRGB(ir,Sl(s)),n.buffers.color.setClear(ir.r,ir.g,ir.b,v,o)}function y(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:_,addToRenderList:m,dispose:y}}function cm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null);let r=i,o=!1;function a(x,A,I,U,k){let P=!1;const F=d(U,I,A);r!==F&&(r=F,l(r.object)),P=u(x,U,I,k),P&&g(x,U,I,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,v(x,A,I,U),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return s.createVertexArray()}function l(x){return s.bindVertexArray(x)}function f(x){return s.deleteVertexArray(x)}function d(x,A,I){const U=I.wireframe===!0;let k=n[x.id];k===void 0&&(k={},n[x.id]=k);let P=k[A.id];P===void 0&&(P={},k[A.id]=P);let F=P[U];return F===void 0&&(F=h(c()),P[U]=F),F}function h(x){const A=[],I=[],U=[];for(let k=0;k<e;k++)A[k]=0,I[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:U,object:x,attributes:{},index:null}}function u(x,A,I,U){const k=r.attributes,P=A.attributes;let F=0;const H=I.getAttributes();for(const z in H)if(H[z].location>=0){const V=k[z];let J=P[z];if(J===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(J=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(J=x.instanceColor)),V===void 0||V.attribute!==J||J&&V.data!==J.data)return!0;F++}return r.attributesNum!==F||r.index!==U}function g(x,A,I,U){const k={},P=A.attributes;let F=0;const H=I.getAttributes();for(const z in H)if(H[z].location>=0){let V=P[z];V===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(V=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(V=x.instanceColor));const J={};J.attribute=V,V&&V.data&&(J.data=V.data),k[z]=J,F++}r.attributes=k,r.attributesNum=F,r.index=U}function _(){const x=r.newAttributes;for(let A=0,I=x.length;A<I;A++)x[A]=0}function m(x){p(x,0)}function p(x,A){const I=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;I[x]=1,U[x]===0&&(s.enableVertexAttribArray(x),U[x]=1),k[x]!==A&&(s.vertexAttribDivisor(x,A),k[x]=A)}function y(){const x=r.newAttributes,A=r.enabledAttributes;for(let I=0,U=A.length;I<U;I++)A[I]!==x[I]&&(s.disableVertexAttribArray(I),A[I]=0)}function M(x,A,I,U,k,P,F){F===!0?s.vertexAttribIPointer(x,A,I,k,P):s.vertexAttribPointer(x,A,I,U,k,P)}function v(x,A,I,U){_();const k=U.attributes,P=I.getAttributes(),F=A.defaultAttributeValues;for(const H in P){const z=P[H];if(z.location>=0){let W=k[H];if(W===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(W=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(W=x.instanceColor)),W!==void 0){const V=W.normalized,J=W.itemSize,st=t.get(W);if(st===void 0)continue;const Ct=st.buffer,$=st.type,ct=st.bytesPerElement,mt=$===s.INT||$===s.UNSIGNED_INT||W.gpuType===ua;if(W.isInterleavedBufferAttribute){const tt=W.data,gt=tt.stride,zt=W.offset;if(tt.isInstancedInterleavedBuffer){for(let Ft=0;Ft<z.locationSize;Ft++)p(z.location+Ft,tt.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Ft=0;Ft<z.locationSize;Ft++)m(z.location+Ft);s.bindBuffer(s.ARRAY_BUFFER,Ct);for(let Ft=0;Ft<z.locationSize;Ft++)M(z.location+Ft,J/z.locationSize,$,V,gt*ct,(zt+J/z.locationSize*Ft)*ct,mt)}else{if(W.isInstancedBufferAttribute){for(let tt=0;tt<z.locationSize;tt++)p(z.location+tt,W.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let tt=0;tt<z.locationSize;tt++)m(z.location+tt);s.bindBuffer(s.ARRAY_BUFFER,Ct);for(let tt=0;tt<z.locationSize;tt++)M(z.location+tt,J/z.locationSize,$,V,J*ct,J/z.locationSize*tt*ct,mt)}}else if(F!==void 0){const V=F[H];if(V!==void 0)switch(V.length){case 2:s.vertexAttrib2fv(z.location,V);break;case 3:s.vertexAttrib3fv(z.location,V);break;case 4:s.vertexAttrib4fv(z.location,V);break;default:s.vertexAttrib1fv(z.location,V)}}}}y()}function T(){E();for(const x in n){const A=n[x];for(const I in A){const U=A[I];for(const k in U)f(U[k].object),delete U[k];delete A[I]}delete n[x]}}function b(x){if(n[x.id]===void 0)return;const A=n[x.id];for(const I in A){const U=A[I];for(const k in U)f(U[k].object),delete U[k];delete A[I]}delete n[x.id]}function R(x){for(const A in n){const I=n[A];if(I[x.id]===void 0)continue;const U=I[x.id];for(const k in U)f(U[k].object),delete U[k];delete I[x.id]}}function E(){S(),o=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function lm(s,t,e){let n;function i(l){n=l}function r(l,f){s.drawArrays(n,l,f),e.update(f,n,1)}function o(l,f,d){d!==0&&(s.drawArraysInstanced(n,l,f,d),e.update(f,n,d))}function a(l,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,d);let u=0;for(let g=0;g<d;g++)u+=f[g];e.update(u,n,1)}function c(l,f,d,h){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)o(l[g],f[g],h[g]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,f,0,h,0,d);let g=0;for(let _=0;_<d;_++)g+=f[_]*h[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function hm(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==un&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const E=R===Cs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Ln&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==vn&&!E)}function c(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const d=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:T,maxSamples:b}}function um(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new ei,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const u=d.length!==0||h||n!==0||i;return i=h,n=d.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=f(d,h,0)},this.setState=function(d,h,u){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?f(null):l();else{const y=r?0:n,M=y*4;let v=p.clippingState||null;c.value=v,v=f(g,h,M,u);for(let T=0;T!==M;++T)v[T]=e[T];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,h,u,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=u+_*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=u;M!==_;++M,v+=4)o.copy(d[M]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function dm(s){let t=new WeakMap;function e(o,a){return a===Ao?o.mapping=Gi:a===Co&&(o.mapping=Hi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ao||a===Co)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Tu(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Fi=4,vc=[.125,.215,.35,.446,.526,.582],si=20,lo=new Ol,_c=new B;let ho=null,uo=0,fo=0,po=!1;const ni=(1+Math.sqrt(5))/2,Ii=1/ni,xc=[new L(-ni,Ii,0),new L(ni,Ii,0),new L(-Ii,0,ni),new L(Ii,0,ni),new L(0,ni,-Ii),new L(0,ni,Ii),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],fm=new L;class Mc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=fm}=r;ho=this._renderer.getRenderTarget(),uo=this._renderer.getActiveCubeFace(),fo=this._renderer.getActiveMipmapLevel(),po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ho,uo,fo),this._renderer.xr.enabled=po,t.scissorTest=!1,sr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gi||t.mapping===Hi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ho=this._renderer.getRenderTarget(),uo=this._renderer.getActiveCubeFace(),fo=this._renderer.getActiveMipmapLevel(),po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:Cs,format:un,colorSpace:Vi,depthBuffer:!1},i=yc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pm(r)),this._blurMaterial=mm(r,t,e)}return i}_compileMaterial(t){const e=new xt(this._lodPlanes[0],t);this._renderer.compile(e,lo)}_sceneToCubeUV(t,e,n,i,r){const c=new $e(90,1,e,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(_c),d.toneMapping=Gn,d.autoClear=!1;const g=new fi({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),_=new xt(new Wt,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(_c),m=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[y],r.y,r.z)):M===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[y]));const v=this._cubeSize;sr(i,M*v,y>2?v:0,v,v),d.setRenderTarget(i),m&&d.render(_,c),d.render(t,c)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Gi||t.mapping===Hi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=wc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sc());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new xt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;sr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,lo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xc[(i-r-1)%xc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,d=new xt(this._lodPlanes[i],l),h=l.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*si-1),_=r/g,m=isFinite(r)?1+Math.floor(f*_):si;m>si&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${si}`);const p=[];let y=0;for(let R=0;R<si;++R){const E=R/_,S=Math.exp(-E*E/2);p.push(S),R===0?y+=S:R<m&&(y+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:M}=this;h.dTheta.value=g,h.mipInt.value=M-n;const v=this._sizeLods[i],T=3*v*(i>M-Fi?i-M+Fi:0),b=4*(this._cubeSize-v);sr(e,T,b,3*v,2*v),c.setRenderTarget(e),c.render(d,lo)}}function pm(s){const t=[],e=[],n=[];let i=s;const r=s-Fi+1+vc.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Fi?c=vc[o-s+Fi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),f=-l,d=1+l,h=[f,f,d,f,d,d,f,f,d,d,f,d],u=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*u),M=new Float32Array(m*g*u),v=new Float32Array(p*g*u);for(let b=0;b<u;b++){const R=b%3*2/3-1,E=b>2?0:-1,S=[R,E,0,R+2/3,E,0,R+2/3,E+1,0,R,E,0,R+2/3,E+1,0,R,E+1,0];y.set(S,_*g*b),M.set(h,m*g*b);const x=[b,b,b,b,b,b];v.set(x,p*g*b)}const T=new xe;T.setAttribute("position",new de(y,_)),T.setAttribute("uv",new de(M,m)),T.setAttribute("faceIndex",new de(v,p)),t.push(T),i>Fi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function yc(s,t,e){const n=new ci(s,t,e);return n.texture.mapping=Er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function mm(s,t,e){const n=new Float32Array(si),i=new L(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:si,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ta(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Sc(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ta(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function wc(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ta(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Ta(){return`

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
	`}function gm(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ao||c===Co,f=c===Gi||c===Hi;if(l||f){let d=t.get(a);const h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Mc(s)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const u=a.image;return l&&u&&u.height>0||f&&u&&i(u)?(e===null&&(e=new Mc(s)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let c=0;const l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function vm(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&mr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function _m(s,t,e,n){const i={},r=new WeakMap;function o(d){const h=d.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete i[h.id];const u=r.get(h);u&&(t.remove(u),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(d,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,e.memory.geometries++),h}function c(d){const h=d.attributes;for(const u in h)t.update(h[u],s.ARRAY_BUFFER)}function l(d){const h=[],u=d.index,g=d.attributes.position;let _=0;if(u!==null){const y=u.array;_=u.version;for(let M=0,v=y.length;M<v;M+=3){const T=y[M+0],b=y[M+1],R=y[M+2];h.push(T,b,b,R,R,T)}}else if(g!==void 0){const y=g.array;_=g.version;for(let M=0,v=y.length/3-1;M<v;M+=3){const T=M+0,b=M+1,R=M+2;h.push(T,b,b,R,R,T)}}else return;const m=new(ml(h)?yl:Ml)(h,1);m.version=_;const p=r.get(d);p&&t.remove(p),r.set(d,m)}function f(d){const h=r.get(d);if(h){const u=d.index;u!==null&&h.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:f}}function xm(s,t,e){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,u){s.drawElements(n,u,r,h*o),e.update(u,n,1)}function l(h,u,g){g!==0&&(s.drawElementsInstanced(n,u,r,h*o,g),e.update(u,n,g))}function f(h,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];e.update(m,n,1)}function d(h,u,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)l(h[p]/o,u[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,h,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=u[y]*_[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function Mm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function ym(s,t,e){const n=new WeakMap,i=new me;function r(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0;let h=n.get(a);if(h===void 0||h.count!==d){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();const u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;u===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const b=new Float32Array(v*T*4*d),R=new gl(b,v,T,d);R.type=vn,R.needsUpdate=!0;const E=M*4;for(let x=0;x<d;x++){const A=m[x],I=p[x],U=y[x],k=v*T*4*x;for(let P=0;P<A.count;P++){const F=P*E;u===!0&&(i.fromBufferAttribute(A,P),b[k+F+0]=i.x,b[k+F+1]=i.y,b[k+F+2]=i.z,b[k+F+3]=0),g===!0&&(i.fromBufferAttribute(I,P),b[k+F+4]=i.x,b[k+F+5]=i.y,b[k+F+6]=i.z,b[k+F+7]=0),_===!0&&(i.fromBufferAttribute(U,P),b[k+F+8]=i.x,b[k+F+9]=i.y,b[k+F+10]=i.z,b[k+F+11]=U.itemSize===4?i.w:1)}}h={count:d,texture:R,size:new wt(v,T)},n.set(a,h),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<l.length;_++)u+=l[_];const g=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function Sm(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,f=c.geometry,d=t.get(c,f);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return d}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Bl=new ke,bc=new Cl(1,1),kl=new gl,Gl=new cu,Hl=new bl,Tc=[],Ec=[],Ac=new Float32Array(16),Cc=new Float32Array(9),Rc=new Float32Array(4);function ji(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Tc[i];if(r===void 0&&(r=new Float32Array(i),Tc[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Te(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ee(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Dr(s,t){let e=Ec[t];e===void 0&&(e=new Int32Array(t),Ec[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function wm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function bm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;s.uniform2fv(this.addr,t),Ee(e,t)}}function Tm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;s.uniform3fv(this.addr,t),Ee(e,t)}}function Em(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;s.uniform4fv(this.addr,t),Ee(e,t)}}function Am(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,n))return;Rc.set(n),s.uniformMatrix2fv(this.addr,!1,Rc),Ee(e,n)}}function Cm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,n))return;Cc.set(n),s.uniformMatrix3fv(this.addr,!1,Cc),Ee(e,n)}}function Rm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,n))return;Ac.set(n),s.uniformMatrix4fv(this.addr,!1,Ac),Ee(e,n)}}function Pm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Dm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;s.uniform2iv(this.addr,t),Ee(e,t)}}function Lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;s.uniform3iv(this.addr,t),Ee(e,t)}}function Im(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;s.uniform4iv(this.addr,t),Ee(e,t)}}function Um(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Fm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;s.uniform2uiv(this.addr,t),Ee(e,t)}}function Nm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;s.uniform3uiv(this.addr,t),Ee(e,t)}}function Om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;s.uniform4uiv(this.addr,t),Ee(e,t)}}function zm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(bc.compareFunction=pl,r=bc):r=Bl,e.setTexture2D(t||r,i)}function Bm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Gl,i)}function km(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Hl,i)}function Gm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||kl,i)}function Hm(s){switch(s){case 5126:return wm;case 35664:return bm;case 35665:return Tm;case 35666:return Em;case 35674:return Am;case 35675:return Cm;case 35676:return Rm;case 5124:case 35670:return Pm;case 35667:case 35671:return Dm;case 35668:case 35672:return Lm;case 35669:case 35673:return Im;case 5125:return Um;case 36294:return Fm;case 36295:return Nm;case 36296:return Om;case 35678:case 36198:case 36298:case 36306:case 35682:return zm;case 35679:case 36299:case 36307:return Bm;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return Gm}}function Vm(s,t){s.uniform1fv(this.addr,t)}function Wm(s,t){const e=ji(t,this.size,2);s.uniform2fv(this.addr,e)}function Xm(s,t){const e=ji(t,this.size,3);s.uniform3fv(this.addr,e)}function qm(s,t){const e=ji(t,this.size,4);s.uniform4fv(this.addr,e)}function Ym(s,t){const e=ji(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function $m(s,t){const e=ji(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Zm(s,t){const e=ji(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Km(s,t){s.uniform1iv(this.addr,t)}function Jm(s,t){s.uniform2iv(this.addr,t)}function jm(s,t){s.uniform3iv(this.addr,t)}function Qm(s,t){s.uniform4iv(this.addr,t)}function t0(s,t){s.uniform1uiv(this.addr,t)}function e0(s,t){s.uniform2uiv(this.addr,t)}function n0(s,t){s.uniform3uiv(this.addr,t)}function i0(s,t){s.uniform4uiv(this.addr,t)}function s0(s,t,e){const n=this.cache,i=t.length,r=Dr(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Bl,r[o])}function r0(s,t,e){const n=this.cache,i=t.length,r=Dr(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Gl,r[o])}function o0(s,t,e){const n=this.cache,i=t.length,r=Dr(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Hl,r[o])}function a0(s,t,e){const n=this.cache,i=t.length,r=Dr(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||kl,r[o])}function c0(s){switch(s){case 5126:return Vm;case 35664:return Wm;case 35665:return Xm;case 35666:return qm;case 35674:return Ym;case 35675:return $m;case 35676:return Zm;case 5124:case 35670:return Km;case 35667:case 35671:return Jm;case 35668:case 35672:return jm;case 35669:case 35673:return Qm;case 5125:return t0;case 36294:return e0;case 36295:return n0;case 36296:return i0;case 35678:case 36198:case 36298:case 36306:case 35682:return s0;case 35679:case 36299:case 36307:return r0;case 35680:case 36300:case 36308:case 36293:return o0;case 36289:case 36303:case 36311:case 36292:return a0}}class l0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Hm(e.type)}}class h0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=c0(e.type)}}class u0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const mo=/(\w+)(\])?(\[|\.)?/g;function Pc(s,t){s.seq.push(t),s.map[t.id]=t}function d0(s,t,e){const n=s.name,i=n.length;for(mo.lastIndex=0;;){const r=mo.exec(n),o=mo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Pc(e,l===void 0?new l0(a,s,t):new h0(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new u0(a),Pc(e,d)),e=d}}}class gr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);d0(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Dc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const f0=37297;let p0=0;function m0(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Lc=new Jt;function g0(s){re._getMatrix(Lc,re.workingColorSpace,s);const t=`mat3( ${Lc.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(s)){case xr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ic(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+m0(s.getShaderSource(t),o)}else return i}function v0(s,t){const e=g0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function _0(s,t){let e;switch(t){case Mh:e="Linear";break;case yh:e="Reinhard";break;case Sh:e="Cineon";break;case nl:e="ACESFilmic";break;case bh:e="AgX";break;case Th:e="Neutral";break;case wh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const rr=new L;function x0(){re.getLuminanceCoefficients(rr);const s=rr.x.toFixed(4),t=rr.y.toFixed(4),e=rr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fs).join(`
`)}function y0(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function S0(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function fs(s){return s!==""}function Uc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const w0=/^[ \t]*#include +<([\w\d./]+)>/gm;function aa(s){return s.replace(w0,T0)}const b0=new Map;function T0(s,t){let e=jt[t];if(e===void 0){const n=b0.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return aa(e)}const E0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nc(s){return s.replace(E0,A0)}function A0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Oc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function C0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Qc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===tl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===An&&(t="SHADOWMAP_TYPE_VSM"),t}function R0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Gi:case Hi:t="ENVMAP_TYPE_CUBE";break;case Er:t="ENVMAP_TYPE_CUBE_UV";break}return t}function P0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Hi:t="ENVMAP_MODE_REFRACTION";break}return t}function D0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case el:t="ENVMAP_BLENDING_MULTIPLY";break;case _h:t="ENVMAP_BLENDING_MIX";break;case xh:t="ENVMAP_BLENDING_ADD";break}return t}function L0(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function I0(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=C0(e),l=R0(e),f=P0(e),d=D0(e),h=L0(e),u=M0(e),g=y0(r),_=i.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fs).join(`
`),p.length>0&&(p+=`
`)):(m=[Oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),p=[Oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gn?"#define TONE_MAPPING":"",e.toneMapping!==Gn?jt.tonemapping_pars_fragment:"",e.toneMapping!==Gn?_0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,v0("linearToOutputTexel",e.outputColorSpace),x0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fs).join(`
`)),o=aa(o),o=Uc(o,e),o=Fc(o,e),a=aa(a),a=Uc(a,e),a=Fc(a,e),o=Nc(o),a=Nc(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ua?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ua?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=y+m+o,v=y+p+a,T=Dc(i,i.VERTEX_SHADER,M),b=Dc(i,i.FRAGMENT_SHADER,v);i.attachShader(_,T),i.attachShader(_,b),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function R(A){if(s.debug.checkShaderErrors){const I=i.getProgramInfoLog(_).trim(),U=i.getShaderInfoLog(T).trim(),k=i.getShaderInfoLog(b).trim();let P=!0,F=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(P=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,T,b);else{const H=Ic(i,T,"vertex"),z=Ic(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+H+`
`+z)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(U===""||k==="")&&(F=!1);F&&(A.diagnostics={runnable:P,programLog:I,vertexShader:{log:U,prefix:m},fragmentShader:{log:k,prefix:p}})}i.deleteShader(T),i.deleteShader(b),E=new gr(i,_),S=S0(i,_)}let E;this.getUniforms=function(){return E===void 0&&R(this),E};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(_,f0)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=p0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=b,this}let U0=0;class F0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new N0(t),e.set(t,n)),n}}class N0{constructor(t){this.id=U0++,this.code=t,this.usedTimes=0}}function O0(s,t,e,n,i,r,o){const a=new _l,c=new F0,l=new Set,f=[],d=i.logarithmicDepthBuffer,h=i.vertexTextures;let u=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,x,A,I,U){const k=I.fog,P=U.geometry,F=S.isMeshStandardMaterial?I.environment:null,H=(S.isMeshStandardMaterial?e:t).get(S.envMap||F),z=H&&H.mapping===Er?H.image.height:null,W=g[S.type];S.precision!==null&&(u=i.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));const V=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,J=V!==void 0?V.length:0;let st=0;P.morphAttributes.position!==void 0&&(st=1),P.morphAttributes.normal!==void 0&&(st=2),P.morphAttributes.color!==void 0&&(st=3);let Ct,$,ct,mt;if(W){const Kt=mn[W];Ct=Kt.vertexShader,$=Kt.fragmentShader}else Ct=S.vertexShader,$=S.fragmentShader,c.update(S),ct=c.getVertexShaderID(S),mt=c.getFragmentShaderID(S);const tt=s.getRenderTarget(),gt=s.state.buffers.depth.getReversed(),zt=U.isInstancedMesh===!0,Ft=U.isBatchedMesh===!0,Xt=!!S.map,qt=!!S.matcap,Yt=!!H,N=!!S.aoMap,fe=!!S.lightMap,lt=!!S.bumpMap,ut=!!S.normalMap,rt=!!S.displacementMap,Tt=!!S.emissiveMap,ot=!!S.metalnessMap,D=!!S.roughnessMap,w=S.anisotropy>0,O=S.clearcoat>0,Z=S.dispersion>0,K=S.iridescence>0,Y=S.sheen>0,dt=S.transmission>0,it=w&&!!S.anisotropyMap,ht=O&&!!S.clearcoatMap,St=O&&!!S.clearcoatNormalMap,nt=O&&!!S.clearcoatRoughnessMap,vt=K&&!!S.iridescenceMap,Rt=K&&!!S.iridescenceThicknessMap,bt=Y&&!!S.sheenColorMap,pt=Y&&!!S.sheenRoughnessMap,Lt=!!S.specularMap,yt=!!S.specularColorMap,kt=!!S.specularIntensityMap,G=dt&&!!S.transmissionMap,_t=dt&&!!S.thicknessMap,j=!!S.gradientMap,at=!!S.alphaMap,Et=S.alphaTest>0,At=!!S.alphaHash,Bt=!!S.extensions;let ne=Gn;S.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(ne=s.toneMapping);const ge={shaderID:W,shaderType:S.type,shaderName:S.name,vertexShader:Ct,fragmentShader:$,defines:S.defines,customVertexShaderID:ct,customFragmentShaderID:mt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:Ft,batchingColor:Ft&&U._colorsTexture!==null,instancing:zt,instancingColor:zt&&U.instanceColor!==null,instancingMorph:zt&&U.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:tt===null?s.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Vi,alphaToCoverage:!!S.alphaToCoverage,map:Xt,matcap:qt,envMap:Yt,envMapMode:Yt&&H.mapping,envMapCubeUVHeight:z,aoMap:N,lightMap:fe,bumpMap:lt,normalMap:ut,displacementMap:h&&rt,emissiveMap:Tt,normalMapObjectSpace:ut&&S.normalMapType===Rh,normalMapTangentSpace:ut&&S.normalMapType===fl,metalnessMap:ot,roughnessMap:D,anisotropy:w,anisotropyMap:it,clearcoat:O,clearcoatMap:ht,clearcoatNormalMap:St,clearcoatRoughnessMap:nt,dispersion:Z,iridescence:K,iridescenceMap:vt,iridescenceThicknessMap:Rt,sheen:Y,sheenColorMap:bt,sheenRoughnessMap:pt,specularMap:Lt,specularColorMap:yt,specularIntensityMap:kt,transmission:dt,transmissionMap:G,thicknessMap:_t,gradientMap:j,opaque:S.transparent===!1&&S.blending===Oi&&S.alphaToCoverage===!1,alphaMap:at,alphaTest:Et,alphaHash:At,combine:S.combine,mapUv:Xt&&_(S.map.channel),aoMapUv:N&&_(S.aoMap.channel),lightMapUv:fe&&_(S.lightMap.channel),bumpMapUv:lt&&_(S.bumpMap.channel),normalMapUv:ut&&_(S.normalMap.channel),displacementMapUv:rt&&_(S.displacementMap.channel),emissiveMapUv:Tt&&_(S.emissiveMap.channel),metalnessMapUv:ot&&_(S.metalnessMap.channel),roughnessMapUv:D&&_(S.roughnessMap.channel),anisotropyMapUv:it&&_(S.anisotropyMap.channel),clearcoatMapUv:ht&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:St&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:pt&&_(S.sheenRoughnessMap.channel),specularMapUv:Lt&&_(S.specularMap.channel),specularColorMapUv:yt&&_(S.specularColorMap.channel),specularIntensityMapUv:kt&&_(S.specularIntensityMap.channel),transmissionMapUv:G&&_(S.transmissionMap.channel),thicknessMapUv:_t&&_(S.thicknessMap.channel),alphaMapUv:at&&_(S.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ut||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(Xt||at),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:gt,skinning:U.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:st,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:ne,decodeVideoTexture:Xt&&S.map.isVideoTexture===!0&&re.getTransfer(S.map.colorSpace)===pe,decodeVideoTextureEmissive:Tt&&S.emissiveMap.isVideoTexture===!0&&re.getTransfer(S.emissiveMap.colorSpace)===pe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ie,flipSided:S.side===We,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Bt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&S.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ge.vertexUv1s=l.has(1),ge.vertexUv2s=l.has(2),ge.vertexUv3s=l.has(3),l.clear(),ge}function p(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const A in S.defines)x.push(A),x.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(y(x,S),M(x,S),x.push(s.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function y(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function M(S,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const x=g[S.type];let A;if(x){const I=mn[x];A=yu.clone(I.uniforms)}else A=S.uniforms;return A}function T(S,x){let A;for(let I=0,U=f.length;I<U;I++){const k=f[I];if(k.cacheKey===x){A=k,++A.usedTimes;break}}return A===void 0&&(A=new I0(s,x,S,r),f.push(A)),A}function b(S){if(--S.usedTimes===0){const x=f.indexOf(S);f[x]=f[f.length-1],f.pop(),S.destroy()}}function R(S){c.remove(S)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:b,releaseShaderCache:R,programs:f,dispose:E}}function z0(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function B0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function zc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Bc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d,h,u,g,_,m){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:h,material:u,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},s[t]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=u,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function a(d,h,u,g,_,m){const p=o(d,h,u,g,_,m);u.transmission>0?n.push(p):u.transparent===!0?i.push(p):e.push(p)}function c(d,h,u,g,_,m){const p=o(d,h,u,g,_,m);u.transmission>0?n.unshift(p):u.transparent===!0?i.unshift(p):e.unshift(p)}function l(d,h){e.length>1&&e.sort(d||B0),n.length>1&&n.sort(h||zc),i.length>1&&i.sort(h||zc)}function f(){for(let d=t,h=s.length;d<h;d++){const u=s[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:f,sort:l}}function k0(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Bc,s.set(n,[o])):i>=r.length?(o=new Bc,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function G0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new B};break;case"SpotLight":e={position:new L,direction:new L,color:new B,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new B,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new B,groundColor:new B};break;case"RectAreaLight":e={color:new B,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function H0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let V0=0;function W0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function X0(s){const t=new G0,e=H0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const i=new L,r=new te,o=new te;function a(l){let f=0,d=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let u=0,g=0,_=0,m=0,p=0,y=0,M=0,v=0,T=0,b=0,R=0;l.sort(W0);for(let S=0,x=l.length;S<x;S++){const A=l[S],I=A.color,U=A.intensity,k=A.distance,P=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)f+=I.r*U,d+=I.g*U,h+=I.b*U;else if(A.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(A.sh.coefficients[F],U);R++}else if(A.isDirectionalLight){const F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const H=A.shadow,z=e.get(A);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,n.directionalShadow[u]=z,n.directionalShadowMap[u]=P,n.directionalShadowMatrix[u]=A.shadow.matrix,y++}n.directional[u]=F,u++}else if(A.isSpotLight){const F=t.get(A);F.position.setFromMatrixPosition(A.matrixWorld),F.color.copy(I).multiplyScalar(U),F.distance=k,F.coneCos=Math.cos(A.angle),F.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),F.decay=A.decay,n.spot[_]=F;const H=A.shadow;if(A.map&&(n.spotLightMap[T]=A.map,T++,H.updateMatrices(A),A.castShadow&&b++),n.spotLightMatrix[_]=H.matrix,A.castShadow){const z=e.get(A);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=P,v++}_++}else if(A.isRectAreaLight){const F=t.get(A);F.color.copy(I).multiplyScalar(U),F.halfWidth.set(A.width*.5,0,0),F.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=F,m++}else if(A.isPointLight){const F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),F.distance=A.distance,F.decay=A.decay,A.castShadow){const H=A.shadow,z=e.get(A);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,z.shadowCameraNear=H.camera.near,z.shadowCameraFar=H.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=A.shadow.matrix,M++}n.point[g]=F,g++}else if(A.isHemisphereLight){const F=t.get(A);F.skyColor.copy(A.color).multiplyScalar(U),F.groundColor.copy(A.groundColor).multiplyScalar(U),n.hemi[p]=F,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=h;const E=n.hash;(E.directionalLength!==u||E.pointLength!==g||E.spotLength!==_||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==y||E.numPointShadows!==M||E.numSpotShadows!==v||E.numSpotMaps!==T||E.numLightProbes!==R)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=R,E.directionalLength=u,E.pointLength=g,E.spotLength=_,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=y,E.numPointShadows=M,E.numSpotShadows=v,E.numSpotMaps=T,E.numLightProbes=R,n.version=V0++)}function c(l,f){let d=0,h=0,u=0,g=0,_=0;const m=f.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const M=l[p];if(M.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(M.isSpotLight){const v=n.spot[u];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(M.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const v=n.point[h];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),h++}else if(M.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function kc(s){const t=new X0(s),e=[],n=[];function i(f){l.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function o(f){n.push(f)}function a(){t.setup(e)}function c(f){t.setupView(e,f)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function q0(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new kc(s),t.set(i,[a])):r>=o.length?(a=new kc(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Y0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$0=`uniform sampler2D shadow_pass;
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
}`;function Z0(s,t,e){let n=new ya;const i=new wt,r=new wt,o=new me,a=new md({depthPacking:Ch}),c=new gd,l={},f=e.maxTextureSize,d={[Vn]:We,[We]:Vn,[Ie]:Ie},h=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Y0,fragmentShader:$0}),u=h.clone();u.defines.HORIZONTAL_PASS=1;const g=new xe;g.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new xt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qc;let p=this.type;this.render=function(b,R,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const S=s.getRenderTarget(),x=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),I=s.state;I.setBlending(kn),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=p!==An&&this.type===An,k=p===An&&this.type!==An;for(let P=0,F=b.length;P<F;P++){const H=b[P],z=H.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const W=z.getFrameExtents();if(i.multiply(W),r.copy(z.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(r.x=Math.floor(f/W.x),i.x=r.x*W.x,z.mapSize.x=r.x),i.y>f&&(r.y=Math.floor(f/W.y),i.y=r.y*W.y,z.mapSize.y=r.y)),z.map===null||U===!0||k===!0){const J=this.type!==An?{minFilter:je,magFilter:je}:{};z.map!==null&&z.map.dispose(),z.map=new ci(i.x,i.y,J),z.map.texture.name=H.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();const V=z.getViewportCount();for(let J=0;J<V;J++){const st=z.getViewport(J);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),I.viewport(o),z.updateMatrices(H,J),n=z.getFrustum(),v(R,E,z.camera,H,this.type)}z.isPointLightShadow!==!0&&this.type===An&&y(z,E),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,x,A)};function y(b,R){const E=t.update(_);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ci(i.x,i.y)),h.uniforms.shadow_pass.value=b.map.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(R,null,E,h,_,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(R,null,E,u,_,null)}function M(b,R,E,S){let x=null;const A=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)x=A;else if(x=E.isPointLight===!0?c:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const I=x.uuid,U=R.uuid;let k=l[I];k===void 0&&(k={},l[I]=k);let P=k[U];P===void 0&&(P=x.clone(),k[U]=P,R.addEventListener("dispose",T)),x=P}if(x.visible=R.visible,x.wireframe=R.wireframe,S===An?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:d[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,E.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const I=s.properties.get(x);I.light=E}return x}function v(b,R,E,S,x){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&x===An)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);const U=t.update(b),k=b.material;if(Array.isArray(k)){const P=U.groups;for(let F=0,H=P.length;F<H;F++){const z=P[F],W=k[z.materialIndex];if(W&&W.visible){const V=M(b,W,S,x);b.onBeforeShadow(s,b,R,E,U,V,z),s.renderBufferDirect(E,null,U,V,b,z),b.onAfterShadow(s,b,R,E,U,V,z)}}}else if(k.visible){const P=M(b,k,S,x);b.onBeforeShadow(s,b,R,E,U,P,null),s.renderBufferDirect(E,null,U,P,b,null),b.onAfterShadow(s,b,R,E,U,P,null)}}const I=b.children;for(let U=0,k=I.length;U<k;U++)v(I[U],R,E,S,x)}function T(b){b.target.removeEventListener("dispose",T);for(const E in l){const S=l[E],x=b.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const K0={[Mo]:yo,[So]:To,[wo]:Eo,[ki]:bo,[yo]:Mo,[To]:So,[Eo]:wo,[bo]:ki};function J0(s,t){function e(){let G=!1;const _t=new me;let j=null;const at=new me(0,0,0,0);return{setMask:function(Et){j!==Et&&!G&&(s.colorMask(Et,Et,Et,Et),j=Et)},setLocked:function(Et){G=Et},setClear:function(Et,At,Bt,ne,ge){ge===!0&&(Et*=ne,At*=ne,Bt*=ne),_t.set(Et,At,Bt,ne),at.equals(_t)===!1&&(s.clearColor(Et,At,Bt,ne),at.copy(_t))},reset:function(){G=!1,j=null,at.set(-1,0,0,0)}}}function n(){let G=!1,_t=!1,j=null,at=null,Et=null;return{setReversed:function(At){if(_t!==At){const Bt=t.get("EXT_clip_control");At?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),_t=At;const ne=Et;Et=null,this.setClear(ne)}},getReversed:function(){return _t},setTest:function(At){At?tt(s.DEPTH_TEST):gt(s.DEPTH_TEST)},setMask:function(At){j!==At&&!G&&(s.depthMask(At),j=At)},setFunc:function(At){if(_t&&(At=K0[At]),at!==At){switch(At){case Mo:s.depthFunc(s.NEVER);break;case yo:s.depthFunc(s.ALWAYS);break;case So:s.depthFunc(s.LESS);break;case ki:s.depthFunc(s.LEQUAL);break;case wo:s.depthFunc(s.EQUAL);break;case bo:s.depthFunc(s.GEQUAL);break;case To:s.depthFunc(s.GREATER);break;case Eo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}at=At}},setLocked:function(At){G=At},setClear:function(At){Et!==At&&(_t&&(At=1-At),s.clearDepth(At),Et=At)},reset:function(){G=!1,j=null,at=null,Et=null,_t=!1}}}function i(){let G=!1,_t=null,j=null,at=null,Et=null,At=null,Bt=null,ne=null,ge=null;return{setTest:function(Kt){G||(Kt?tt(s.STENCIL_TEST):gt(s.STENCIL_TEST))},setMask:function(Kt){_t!==Kt&&!G&&(s.stencilMask(Kt),_t=Kt)},setFunc:function(Kt,Fe,Xe){(j!==Kt||at!==Fe||Et!==Xe)&&(s.stencilFunc(Kt,Fe,Xe),j=Kt,at=Fe,Et=Xe)},setOp:function(Kt,Fe,Xe){(At!==Kt||Bt!==Fe||ne!==Xe)&&(s.stencilOp(Kt,Fe,Xe),At=Kt,Bt=Fe,ne=Xe)},setLocked:function(Kt){G=Kt},setClear:function(Kt){ge!==Kt&&(s.clearStencil(Kt),ge=Kt)},reset:function(){G=!1,_t=null,j=null,at=null,Et=null,At=null,Bt=null,ne=null,ge=null}}}const r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let f={},d={},h=new WeakMap,u=[],g=null,_=!1,m=null,p=null,y=null,M=null,v=null,T=null,b=null,R=new B(0,0,0),E=0,S=!1,x=null,A=null,I=null,U=null,k=null;const P=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,H=0;const z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=H>=1):z.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=H>=2);let W=null,V={};const J=s.getParameter(s.SCISSOR_BOX),st=s.getParameter(s.VIEWPORT),Ct=new me().fromArray(J),$=new me().fromArray(st);function ct(G,_t,j,at){const Et=new Uint8Array(4),At=s.createTexture();s.bindTexture(G,At),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Bt=0;Bt<j;Bt++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(_t,0,s.RGBA,1,1,at,0,s.RGBA,s.UNSIGNED_BYTE,Et):s.texImage2D(_t+Bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Et);return At}const mt={};mt[s.TEXTURE_2D]=ct(s.TEXTURE_2D,s.TEXTURE_2D,1),mt[s.TEXTURE_CUBE_MAP]=ct(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[s.TEXTURE_2D_ARRAY]=ct(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),mt[s.TEXTURE_3D]=ct(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(s.DEPTH_TEST),o.setFunc(ki),lt(!1),ut(Pa),tt(s.CULL_FACE),N(kn);function tt(G){f[G]!==!0&&(s.enable(G),f[G]=!0)}function gt(G){f[G]!==!1&&(s.disable(G),f[G]=!1)}function zt(G,_t){return d[G]!==_t?(s.bindFramebuffer(G,_t),d[G]=_t,G===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=_t),G===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=_t),!0):!1}function Ft(G,_t){let j=u,at=!1;if(G){j=h.get(_t),j===void 0&&(j=[],h.set(_t,j));const Et=G.textures;if(j.length!==Et.length||j[0]!==s.COLOR_ATTACHMENT0){for(let At=0,Bt=Et.length;At<Bt;At++)j[At]=s.COLOR_ATTACHMENT0+At;j.length=Et.length,at=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,at=!0);at&&s.drawBuffers(j)}function Xt(G){return g!==G?(s.useProgram(G),g=G,!0):!1}const qt={[ii]:s.FUNC_ADD,[eh]:s.FUNC_SUBTRACT,[nh]:s.FUNC_REVERSE_SUBTRACT};qt[ih]=s.MIN,qt[sh]=s.MAX;const Yt={[rh]:s.ZERO,[oh]:s.ONE,[ah]:s.SRC_COLOR,[_o]:s.SRC_ALPHA,[fh]:s.SRC_ALPHA_SATURATE,[uh]:s.DST_COLOR,[lh]:s.DST_ALPHA,[ch]:s.ONE_MINUS_SRC_COLOR,[xo]:s.ONE_MINUS_SRC_ALPHA,[dh]:s.ONE_MINUS_DST_COLOR,[hh]:s.ONE_MINUS_DST_ALPHA,[ph]:s.CONSTANT_COLOR,[mh]:s.ONE_MINUS_CONSTANT_COLOR,[gh]:s.CONSTANT_ALPHA,[vh]:s.ONE_MINUS_CONSTANT_ALPHA};function N(G,_t,j,at,Et,At,Bt,ne,ge,Kt){if(G===kn){_===!0&&(gt(s.BLEND),_=!1);return}if(_===!1&&(tt(s.BLEND),_=!0),G!==th){if(G!==m||Kt!==S){if((p!==ii||v!==ii)&&(s.blendEquation(s.FUNC_ADD),p=ii,v=ii),Kt)switch(G){case Oi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _r:s.blendFunc(s.ONE,s.ONE);break;case Da:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case La:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Oi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _r:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Da:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case La:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}y=null,M=null,T=null,b=null,R.set(0,0,0),E=0,m=G,S=Kt}return}Et=Et||_t,At=At||j,Bt=Bt||at,(_t!==p||Et!==v)&&(s.blendEquationSeparate(qt[_t],qt[Et]),p=_t,v=Et),(j!==y||at!==M||At!==T||Bt!==b)&&(s.blendFuncSeparate(Yt[j],Yt[at],Yt[At],Yt[Bt]),y=j,M=at,T=At,b=Bt),(ne.equals(R)===!1||ge!==E)&&(s.blendColor(ne.r,ne.g,ne.b,ge),R.copy(ne),E=ge),m=G,S=!1}function fe(G,_t){G.side===Ie?gt(s.CULL_FACE):tt(s.CULL_FACE);let j=G.side===We;_t&&(j=!j),lt(j),G.blending===Oi&&G.transparent===!1?N(kn):N(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);const at=G.stencilWrite;a.setTest(at),at&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Tt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?tt(s.SAMPLE_ALPHA_TO_COVERAGE):gt(s.SAMPLE_ALPHA_TO_COVERAGE)}function lt(G){x!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),x=G)}function ut(G){G!==jl?(tt(s.CULL_FACE),G!==A&&(G===Pa?s.cullFace(s.BACK):G===Ql?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):gt(s.CULL_FACE),A=G}function rt(G){G!==I&&(F&&s.lineWidth(G),I=G)}function Tt(G,_t,j){G?(tt(s.POLYGON_OFFSET_FILL),(U!==_t||k!==j)&&(s.polygonOffset(_t,j),U=_t,k=j)):gt(s.POLYGON_OFFSET_FILL)}function ot(G){G?tt(s.SCISSOR_TEST):gt(s.SCISSOR_TEST)}function D(G){G===void 0&&(G=s.TEXTURE0+P-1),W!==G&&(s.activeTexture(G),W=G)}function w(G,_t,j){j===void 0&&(W===null?j=s.TEXTURE0+P-1:j=W);let at=V[j];at===void 0&&(at={type:void 0,texture:void 0},V[j]=at),(at.type!==G||at.texture!==_t)&&(W!==j&&(s.activeTexture(j),W=j),s.bindTexture(G,_t||mt[G]),at.type=G,at.texture=_t)}function O(){const G=V[W];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Z(){try{s.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function K(){try{s.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Y(){try{s.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function dt(){try{s.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function it(){try{s.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ht(){try{s.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function St(){try{s.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{s.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function vt(){try{s.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Rt(){try{s.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function bt(G){Ct.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),Ct.copy(G))}function pt(G){$.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),$.copy(G))}function Lt(G,_t){let j=l.get(_t);j===void 0&&(j=new WeakMap,l.set(_t,j));let at=j.get(G);at===void 0&&(at=s.getUniformBlockIndex(_t,G.name),j.set(G,at))}function yt(G,_t){const at=l.get(_t).get(G);c.get(_t)!==at&&(s.uniformBlockBinding(_t,at,G.__bindingPointIndex),c.set(_t,at))}function kt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},W=null,V={},d={},h=new WeakMap,u=[],g=null,_=!1,m=null,p=null,y=null,M=null,v=null,T=null,b=null,R=new B(0,0,0),E=0,S=!1,x=null,A=null,I=null,U=null,k=null,Ct.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:gt,bindFramebuffer:zt,drawBuffers:Ft,useProgram:Xt,setBlending:N,setMaterial:fe,setFlipSided:lt,setCullFace:ut,setLineWidth:rt,setPolygonOffset:Tt,setScissorTest:ot,activeTexture:D,bindTexture:w,unbindTexture:O,compressedTexImage2D:Z,compressedTexImage3D:K,texImage2D:vt,texImage3D:Rt,updateUBOMapping:Lt,uniformBlockBinding:yt,texStorage2D:St,texStorage3D:nt,texSubImage2D:Y,texSubImage3D:dt,compressedTexSubImage2D:it,compressedTexSubImage3D:ht,scissor:bt,viewport:pt,reset:kt}}function j0(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new wt,f=new WeakMap;let d;const h=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,w){return u?new OffscreenCanvas(D,w):yr("canvas")}function _(D,w,O){let Z=1;const K=ot(D);if((K.width>O||K.height>O)&&(Z=O/Math.max(K.width,K.height)),Z<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Y=Math.floor(Z*K.width),dt=Math.floor(Z*K.height);d===void 0&&(d=g(Y,dt));const it=w?g(Y,dt):d;return it.width=Y,it.height=dt,it.getContext("2d").drawImage(D,0,0,Y,dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Y+"x"+dt+")."),it}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){s.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(D,w,O,Z,K=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Y=w;if(w===s.RED&&(O===s.FLOAT&&(Y=s.R32F),O===s.HALF_FLOAT&&(Y=s.R16F),O===s.UNSIGNED_BYTE&&(Y=s.R8)),w===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(Y=s.R8UI),O===s.UNSIGNED_SHORT&&(Y=s.R16UI),O===s.UNSIGNED_INT&&(Y=s.R32UI),O===s.BYTE&&(Y=s.R8I),O===s.SHORT&&(Y=s.R16I),O===s.INT&&(Y=s.R32I)),w===s.RG&&(O===s.FLOAT&&(Y=s.RG32F),O===s.HALF_FLOAT&&(Y=s.RG16F),O===s.UNSIGNED_BYTE&&(Y=s.RG8)),w===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(Y=s.RG8UI),O===s.UNSIGNED_SHORT&&(Y=s.RG16UI),O===s.UNSIGNED_INT&&(Y=s.RG32UI),O===s.BYTE&&(Y=s.RG8I),O===s.SHORT&&(Y=s.RG16I),O===s.INT&&(Y=s.RG32I)),w===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),O===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),O===s.UNSIGNED_INT&&(Y=s.RGB32UI),O===s.BYTE&&(Y=s.RGB8I),O===s.SHORT&&(Y=s.RGB16I),O===s.INT&&(Y=s.RGB32I)),w===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),O===s.UNSIGNED_INT&&(Y=s.RGBA32UI),O===s.BYTE&&(Y=s.RGBA8I),O===s.SHORT&&(Y=s.RGBA16I),O===s.INT&&(Y=s.RGBA32I)),w===s.RGB&&O===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),w===s.RGBA){const dt=K?xr:re.getTransfer(Z);O===s.FLOAT&&(Y=s.RGBA32F),O===s.HALF_FLOAT&&(Y=s.RGBA16F),O===s.UNSIGNED_BYTE&&(Y=dt===pe?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(D,w){let O;return D?w===null||w===ai||w===ys?O=s.DEPTH24_STENCIL8:w===vn?O=s.DEPTH32F_STENCIL8:w===Ms&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ai||w===ys?O=s.DEPTH_COMPONENT24:w===vn?O=s.DEPTH_COMPONENT32F:w===Ms&&(O=s.DEPTH_COMPONENT16),O}function T(D,w){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==je&&D.minFilter!==gn?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function b(D){const w=D.target;w.removeEventListener("dispose",b),E(w),w.isVideoTexture&&f.delete(w)}function R(D){const w=D.target;w.removeEventListener("dispose",R),x(w)}function E(D){const w=n.get(D);if(w.__webglInit===void 0)return;const O=D.source,Z=h.get(O);if(Z){const K=Z[w.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(D),Object.keys(Z).length===0&&h.delete(O)}n.remove(D)}function S(D){const w=n.get(D);s.deleteTexture(w.__webglTexture);const O=D.source,Z=h.get(O);delete Z[w.__cacheKey],o.memory.textures--}function x(D){const w=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(w.__webglFramebuffer[Z]))for(let K=0;K<w.__webglFramebuffer[Z].length;K++)s.deleteFramebuffer(w.__webglFramebuffer[Z][K]);else s.deleteFramebuffer(w.__webglFramebuffer[Z]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[Z])}else{if(Array.isArray(w.__webglFramebuffer))for(let Z=0;Z<w.__webglFramebuffer.length;Z++)s.deleteFramebuffer(w.__webglFramebuffer[Z]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Z=0;Z<w.__webglColorRenderbuffer.length;Z++)w.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[Z]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const O=D.textures;for(let Z=0,K=O.length;Z<K;Z++){const Y=n.get(O[Z]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(O[Z])}n.remove(D)}let A=0;function I(){A=0}function U(){const D=A;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),A+=1,D}function k(D){const w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function P(D,w){const O=n.get(D);if(D.isVideoTexture&&rt(D),D.isRenderTargetTexture===!1&&D.version>0&&O.__version!==D.version){const Z=D.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(O,D,w);return}}e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+w)}function F(D,w){const O=n.get(D);if(D.version>0&&O.__version!==D.version){$(O,D,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+w)}function H(D,w){const O=n.get(D);if(D.version>0&&O.__version!==D.version){$(O,D,w);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+w)}function z(D,w){const O=n.get(D);if(D.version>0&&O.__version!==D.version){ct(O,D,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+w)}const W={[xs]:s.REPEAT,[ri]:s.CLAMP_TO_EDGE,[Ro]:s.MIRRORED_REPEAT},V={[je]:s.NEAREST,[Eh]:s.NEAREST_MIPMAP_NEAREST,[Ps]:s.NEAREST_MIPMAP_LINEAR,[gn]:s.LINEAR,[Ur]:s.LINEAR_MIPMAP_NEAREST,[oi]:s.LINEAR_MIPMAP_LINEAR},J={[Ph]:s.NEVER,[Nh]:s.ALWAYS,[Dh]:s.LESS,[pl]:s.LEQUAL,[Lh]:s.EQUAL,[Fh]:s.GEQUAL,[Ih]:s.GREATER,[Uh]:s.NOTEQUAL};function st(D,w){if(w.type===vn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===gn||w.magFilter===Ur||w.magFilter===Ps||w.magFilter===oi||w.minFilter===gn||w.minFilter===Ur||w.minFilter===Ps||w.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,W[w.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,W[w.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,W[w.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,V[w.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,V[w.minFilter]),w.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,J[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===je||w.minFilter!==Ps&&w.minFilter!==oi||w.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");s.texParameterf(D,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ct(D,w){let O=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",b));const Z=w.source;let K=h.get(Z);K===void 0&&(K={},h.set(Z,K));const Y=k(w);if(Y!==D.__cacheKey){K[Y]===void 0&&(K[Y]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,O=!0),K[Y].usedTimes++;const dt=K[D.__cacheKey];dt!==void 0&&(K[D.__cacheKey].usedTimes--,dt.usedTimes===0&&S(w)),D.__cacheKey=Y,D.__webglTexture=K[Y].texture}return O}function $(D,w,O){let Z=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Z=s.TEXTURE_3D);const K=Ct(D,w),Y=w.source;e.bindTexture(Z,D.__webglTexture,s.TEXTURE0+O);const dt=n.get(Y);if(Y.version!==dt.__version||K===!0){e.activeTexture(s.TEXTURE0+O);const it=re.getPrimaries(re.workingColorSpace),ht=w.colorSpace===Rn?null:re.getPrimaries(w.colorSpace),St=w.colorSpace===Rn||it===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let nt=_(w.image,!1,i.maxTextureSize);nt=Tt(w,nt);const vt=r.convert(w.format,w.colorSpace),Rt=r.convert(w.type);let bt=M(w.internalFormat,vt,Rt,w.colorSpace,w.isVideoTexture);st(Z,w);let pt;const Lt=w.mipmaps,yt=w.isVideoTexture!==!0,kt=dt.__version===void 0||K===!0,G=Y.dataReady,_t=T(w,nt);if(w.isDepthTexture)bt=v(w.format===ws,w.type),kt&&(yt?e.texStorage2D(s.TEXTURE_2D,1,bt,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,bt,nt.width,nt.height,0,vt,Rt,null));else if(w.isDataTexture)if(Lt.length>0){yt&&kt&&e.texStorage2D(s.TEXTURE_2D,_t,bt,Lt[0].width,Lt[0].height);for(let j=0,at=Lt.length;j<at;j++)pt=Lt[j],yt?G&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,pt.width,pt.height,vt,Rt,pt.data):e.texImage2D(s.TEXTURE_2D,j,bt,pt.width,pt.height,0,vt,Rt,pt.data);w.generateMipmaps=!1}else yt?(kt&&e.texStorage2D(s.TEXTURE_2D,_t,bt,nt.width,nt.height),G&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,nt.width,nt.height,vt,Rt,nt.data)):e.texImage2D(s.TEXTURE_2D,0,bt,nt.width,nt.height,0,vt,Rt,nt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){yt&&kt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,_t,bt,Lt[0].width,Lt[0].height,nt.depth);for(let j=0,at=Lt.length;j<at;j++)if(pt=Lt[j],w.format!==un)if(vt!==null)if(yt){if(G)if(w.layerUpdates.size>0){const Et=gc(pt.width,pt.height,w.format,w.type);for(const At of w.layerUpdates){const Bt=pt.data.subarray(At*Et/pt.data.BYTES_PER_ELEMENT,(At+1)*Et/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,At,pt.width,pt.height,1,vt,Bt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,pt.width,pt.height,nt.depth,vt,pt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,bt,pt.width,pt.height,nt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?G&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,pt.width,pt.height,nt.depth,vt,Rt,pt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,j,bt,pt.width,pt.height,nt.depth,0,vt,Rt,pt.data)}else{yt&&kt&&e.texStorage2D(s.TEXTURE_2D,_t,bt,Lt[0].width,Lt[0].height);for(let j=0,at=Lt.length;j<at;j++)pt=Lt[j],w.format!==un?vt!==null?yt?G&&e.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,pt.width,pt.height,vt,pt.data):e.compressedTexImage2D(s.TEXTURE_2D,j,bt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?G&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,pt.width,pt.height,vt,Rt,pt.data):e.texImage2D(s.TEXTURE_2D,j,bt,pt.width,pt.height,0,vt,Rt,pt.data)}else if(w.isDataArrayTexture)if(yt){if(kt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,_t,bt,nt.width,nt.height,nt.depth),G)if(w.layerUpdates.size>0){const j=gc(nt.width,nt.height,w.format,w.type);for(const at of w.layerUpdates){const Et=nt.data.subarray(at*j/nt.data.BYTES_PER_ELEMENT,(at+1)*j/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,at,nt.width,nt.height,1,vt,Rt,Et)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,vt,Rt,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,bt,nt.width,nt.height,nt.depth,0,vt,Rt,nt.data);else if(w.isData3DTexture)yt?(kt&&e.texStorage3D(s.TEXTURE_3D,_t,bt,nt.width,nt.height,nt.depth),G&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,vt,Rt,nt.data)):e.texImage3D(s.TEXTURE_3D,0,bt,nt.width,nt.height,nt.depth,0,vt,Rt,nt.data);else if(w.isFramebufferTexture){if(kt)if(yt)e.texStorage2D(s.TEXTURE_2D,_t,bt,nt.width,nt.height);else{let j=nt.width,at=nt.height;for(let Et=0;Et<_t;Et++)e.texImage2D(s.TEXTURE_2D,Et,bt,j,at,0,vt,Rt,null),j>>=1,at>>=1}}else if(Lt.length>0){if(yt&&kt){const j=ot(Lt[0]);e.texStorage2D(s.TEXTURE_2D,_t,bt,j.width,j.height)}for(let j=0,at=Lt.length;j<at;j++)pt=Lt[j],yt?G&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,vt,Rt,pt):e.texImage2D(s.TEXTURE_2D,j,bt,vt,Rt,pt);w.generateMipmaps=!1}else if(yt){if(kt){const j=ot(nt);e.texStorage2D(s.TEXTURE_2D,_t,bt,j.width,j.height)}G&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt,Rt,nt)}else e.texImage2D(s.TEXTURE_2D,0,bt,vt,Rt,nt);m(w)&&p(Z),dt.__version=Y.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function ct(D,w,O){if(w.image.length!==6)return;const Z=Ct(D,w),K=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+O);const Y=n.get(K);if(K.version!==Y.__version||Z===!0){e.activeTexture(s.TEXTURE0+O);const dt=re.getPrimaries(re.workingColorSpace),it=w.colorSpace===Rn?null:re.getPrimaries(w.colorSpace),ht=w.colorSpace===Rn||dt===it?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);const St=w.isCompressedTexture||w.image[0].isCompressedTexture,nt=w.image[0]&&w.image[0].isDataTexture,vt=[];for(let at=0;at<6;at++)!St&&!nt?vt[at]=_(w.image[at],!0,i.maxCubemapSize):vt[at]=nt?w.image[at].image:w.image[at],vt[at]=Tt(w,vt[at]);const Rt=vt[0],bt=r.convert(w.format,w.colorSpace),pt=r.convert(w.type),Lt=M(w.internalFormat,bt,pt,w.colorSpace),yt=w.isVideoTexture!==!0,kt=Y.__version===void 0||Z===!0,G=K.dataReady;let _t=T(w,Rt);st(s.TEXTURE_CUBE_MAP,w);let j;if(St){yt&&kt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,_t,Lt,Rt.width,Rt.height);for(let at=0;at<6;at++){j=vt[at].mipmaps;for(let Et=0;Et<j.length;Et++){const At=j[Et];w.format!==un?bt!==null?yt?G&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et,0,0,At.width,At.height,bt,At.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et,Lt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et,0,0,At.width,At.height,bt,pt,At.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et,Lt,At.width,At.height,0,bt,pt,At.data)}}}else{if(j=w.mipmaps,yt&&kt){j.length>0&&_t++;const at=ot(vt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,_t,Lt,at.width,at.height)}for(let at=0;at<6;at++)if(nt){yt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,vt[at].width,vt[at].height,bt,pt,vt[at].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Lt,vt[at].width,vt[at].height,0,bt,pt,vt[at].data);for(let Et=0;Et<j.length;Et++){const Bt=j[Et].image[at].image;yt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et+1,0,0,Bt.width,Bt.height,bt,pt,Bt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et+1,Lt,Bt.width,Bt.height,0,bt,pt,Bt.data)}}else{yt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,bt,pt,vt[at]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Lt,bt,pt,vt[at]);for(let Et=0;Et<j.length;Et++){const At=j[Et];yt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et+1,0,0,bt,pt,At.image[at]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et+1,Lt,bt,pt,At.image[at])}}}m(w)&&p(s.TEXTURE_CUBE_MAP),Y.__version=K.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function mt(D,w,O,Z,K,Y){const dt=r.convert(O.format,O.colorSpace),it=r.convert(O.type),ht=M(O.internalFormat,dt,it,O.colorSpace),St=n.get(w),nt=n.get(O);if(nt.__renderTarget=w,!St.__hasExternalTextures){const vt=Math.max(1,w.width>>Y),Rt=Math.max(1,w.height>>Y);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?e.texImage3D(K,Y,ht,vt,Rt,w.depth,0,dt,it,null):e.texImage2D(K,Y,ht,vt,Rt,0,dt,it,null)}e.bindFramebuffer(s.FRAMEBUFFER,D),ut(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,K,nt.__webglTexture,0,lt(w)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,K,nt.__webglTexture,Y),e.bindFramebuffer(s.FRAMEBUFFER,null)}function tt(D,w,O){if(s.bindRenderbuffer(s.RENDERBUFFER,D),w.depthBuffer){const Z=w.depthTexture,K=Z&&Z.isDepthTexture?Z.type:null,Y=v(w.stencilBuffer,K),dt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=lt(w);ut(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,it,Y,w.width,w.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,it,Y,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Y,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,D)}else{const Z=w.textures;for(let K=0;K<Z.length;K++){const Y=Z[K],dt=r.convert(Y.format,Y.colorSpace),it=r.convert(Y.type),ht=M(Y.internalFormat,dt,it,Y.colorSpace),St=lt(w);O&&ut(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,St,ht,w.width,w.height):ut(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,St,ht,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,ht,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function gt(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(w.depthTexture);Z.__renderTarget=w,(!Z.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),P(w.depthTexture,0);const K=Z.__webglTexture,Y=lt(w);if(w.depthTexture.format===Ss)ut(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0);else if(w.depthTexture.format===ws)ut(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function zt(D){const w=n.get(D),O=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){const Z=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Z){const K=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Z.removeEventListener("dispose",K)};Z.addEventListener("dispose",K),w.__depthDisposeCallback=K}w.__boundDepthTexture=Z}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");gt(w.__webglFramebuffer,D)}else if(O){w.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[Z]),w.__webglDepthbuffer[Z]===void 0)w.__webglDepthbuffer[Z]=s.createRenderbuffer(),tt(w.__webglDepthbuffer[Z],D,!1);else{const K=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=w.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),tt(w.__webglDepthbuffer,D,!1);else{const Z=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,K)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ft(D,w,O){const Z=n.get(D);w!==void 0&&mt(Z.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&zt(D)}function Xt(D){const w=D.texture,O=n.get(D),Z=n.get(w);D.addEventListener("dispose",R);const K=D.textures,Y=D.isWebGLCubeRenderTarget===!0,dt=K.length>1;if(dt||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=w.version,o.memory.textures++),Y){O.__webglFramebuffer=[];for(let it=0;it<6;it++)if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer[it]=[];for(let ht=0;ht<w.mipmaps.length;ht++)O.__webglFramebuffer[it][ht]=s.createFramebuffer()}else O.__webglFramebuffer[it]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer=[];for(let it=0;it<w.mipmaps.length;it++)O.__webglFramebuffer[it]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(dt)for(let it=0,ht=K.length;it<ht;it++){const St=n.get(K[it]);St.__webglTexture===void 0&&(St.__webglTexture=s.createTexture(),o.memory.textures++)}if(D.samples>0&&ut(D)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let it=0;it<K.length;it++){const ht=K[it];O.__webglColorRenderbuffer[it]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[it]);const St=r.convert(ht.format,ht.colorSpace),nt=r.convert(ht.type),vt=M(ht.internalFormat,St,nt,ht.colorSpace,D.isXRRenderTarget===!0),Rt=lt(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Rt,vt,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+it,s.RENDERBUFFER,O.__webglColorRenderbuffer[it])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),tt(O.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),st(s.TEXTURE_CUBE_MAP,w);for(let it=0;it<6;it++)if(w.mipmaps&&w.mipmaps.length>0)for(let ht=0;ht<w.mipmaps.length;ht++)mt(O.__webglFramebuffer[it][ht],D,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,ht);else mt(O.__webglFramebuffer[it],D,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);m(w)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(dt){for(let it=0,ht=K.length;it<ht;it++){const St=K[it],nt=n.get(St);e.bindTexture(s.TEXTURE_2D,nt.__webglTexture),st(s.TEXTURE_2D,St),mt(O.__webglFramebuffer,D,St,s.COLOR_ATTACHMENT0+it,s.TEXTURE_2D,0),m(St)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let it=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(it=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(it,Z.__webglTexture),st(it,w),w.mipmaps&&w.mipmaps.length>0)for(let ht=0;ht<w.mipmaps.length;ht++)mt(O.__webglFramebuffer[ht],D,w,s.COLOR_ATTACHMENT0,it,ht);else mt(O.__webglFramebuffer,D,w,s.COLOR_ATTACHMENT0,it,0);m(w)&&p(it),e.unbindTexture()}D.depthBuffer&&zt(D)}function qt(D){const w=D.textures;for(let O=0,Z=w.length;O<Z;O++){const K=w[O];if(m(K)){const Y=y(D),dt=n.get(K).__webglTexture;e.bindTexture(Y,dt),p(Y),e.unbindTexture()}}}const Yt=[],N=[];function fe(D){if(D.samples>0){if(ut(D)===!1){const w=D.textures,O=D.width,Z=D.height;let K=s.COLOR_BUFFER_BIT;const Y=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=n.get(D),it=w.length>1;if(it)for(let ht=0;ht<w.length;ht++)e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ht=0;ht<w.length;ht++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),it){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);const St=n.get(w[ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,St,0)}s.blitFramebuffer(0,0,O,Z,0,0,O,Z,K,s.NEAREST),c===!0&&(Yt.length=0,N.length=0,Yt.push(s.COLOR_ATTACHMENT0+ht),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Yt.push(Y),N.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Yt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),it)for(let ht=0;ht<w.length;ht++){e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);const St=n.get(w[ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,St,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const w=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function lt(D){return Math.min(i.maxSamples,D.samples)}function ut(D){const w=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function rt(D){const w=o.render.frame;f.get(D)!==w&&(f.set(D,w),D.update())}function Tt(D,w){const O=D.colorSpace,Z=D.format,K=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||O!==Vi&&O!==Rn&&(re.getTransfer(O)===pe?(Z!==un||K!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),w}function ot(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=P,this.setTexture2DArray=F,this.setTexture3D=H,this.setTextureCube=z,this.rebindTextures=Ft,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=ut}function Q0(s,t){function e(n,i=Rn){let r;const o=re.getTransfer(i);if(n===Ln)return s.UNSIGNED_BYTE;if(n===da)return s.UNSIGNED_SHORT_4_4_4_4;if(n===fa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ol)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===sl)return s.BYTE;if(n===rl)return s.SHORT;if(n===Ms)return s.UNSIGNED_SHORT;if(n===ua)return s.INT;if(n===ai)return s.UNSIGNED_INT;if(n===vn)return s.FLOAT;if(n===Cs)return s.HALF_FLOAT;if(n===al)return s.ALPHA;if(n===cl)return s.RGB;if(n===un)return s.RGBA;if(n===ll)return s.LUMINANCE;if(n===hl)return s.LUMINANCE_ALPHA;if(n===Ss)return s.DEPTH_COMPONENT;if(n===ws)return s.DEPTH_STENCIL;if(n===pa)return s.RED;if(n===ma)return s.RED_INTEGER;if(n===ul)return s.RG;if(n===ga)return s.RG_INTEGER;if(n===va)return s.RGBA_INTEGER;if(n===hr||n===ur||n===dr||n===fr)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Po||n===Do||n===Lo||n===Io)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uo||n===Fo||n===No)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Uo||n===Fo)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===No)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Oo||n===zo||n===Bo||n===ko||n===Go||n===Ho||n===Vo||n===Wo||n===Xo||n===qo||n===Yo||n===$o||n===Zo||n===Ko)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oo)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zo)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bo)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ko)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Go)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ho)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vo)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wo)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xo)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qo)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yo)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$o)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zo)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ko)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pr||n===Jo||n===jo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===pr)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dl||n===Qo||n===ta||n===ea)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ea)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eg=`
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

}`;class ng{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new ke,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new fn({vertexShader:tg,fragmentShader:eg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xt(new Be(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ig extends Ki{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,d=null,h=null,u=null,g=null;const _=new ng,m=e.getContextAttributes();let p=null,y=null;const M=[],v=[],T=new wt;let b=null;const R=new $e;R.viewport=new me;const E=new $e;E.viewport=new me;const S=[R,E],x=new wd;let A=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ct=M[$];return ct===void 0&&(ct=new to,M[$]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function($){let ct=M[$];return ct===void 0&&(ct=new to,M[$]=ct),ct.getGripSpace()},this.getHand=function($){let ct=M[$];return ct===void 0&&(ct=new to,M[$]=ct),ct.getHandSpace()};function U($){const ct=v.indexOf($.inputSource);if(ct===-1)return;const mt=M[ct];mt!==void 0&&(mt.update($.inputSource,$.frame,l||o),mt.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",P);for(let $=0;$<M.length;$++){const ct=v[$];ct!==null&&(v[$]=null,M[$].disconnect(ct))}A=null,I=null,_.reset(),t.setRenderTarget(p),u=null,h=null,d=null,i=null,y=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",k),i.addEventListener("inputsourceschange",P),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,tt=null,gt=null;m.depth&&(gt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=m.stencil?ws:Ss,tt=m.stencil?ys:ai);const zt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};d=new XRWebGLBinding(i,e),h=d.createProjectionLayer(zt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new ci(h.textureWidth,h.textureHeight,{format:un,type:Ln,depthTexture:new Cl(h.textureWidth,h.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const mt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,mt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new ci(u.framebufferWidth,u.framebufferHeight,{format:un,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Ct.setContext(i),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function P($){for(let ct=0;ct<$.removed.length;ct++){const mt=$.removed[ct],tt=v.indexOf(mt);tt>=0&&(v[tt]=null,M[tt].disconnect(mt))}for(let ct=0;ct<$.added.length;ct++){const mt=$.added[ct];let tt=v.indexOf(mt);if(tt===-1){for(let zt=0;zt<M.length;zt++)if(zt>=v.length){v.push(mt),tt=zt;break}else if(v[zt]===null){v[zt]=mt,tt=zt;break}if(tt===-1)break}const gt=M[tt];gt&&gt.connect(mt)}}const F=new L,H=new L;function z($,ct,mt){F.setFromMatrixPosition(ct.matrixWorld),H.setFromMatrixPosition(mt.matrixWorld);const tt=F.distanceTo(H),gt=ct.projectionMatrix.elements,zt=mt.projectionMatrix.elements,Ft=gt[14]/(gt[10]-1),Xt=gt[14]/(gt[10]+1),qt=(gt[9]+1)/gt[5],Yt=(gt[9]-1)/gt[5],N=(gt[8]-1)/gt[0],fe=(zt[8]+1)/zt[0],lt=Ft*N,ut=Ft*fe,rt=tt/(-N+fe),Tt=rt*-N;if(ct.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Tt),$.translateZ(rt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),gt[10]===-1)$.projectionMatrix.copy(ct.projectionMatrix),$.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{const ot=Ft+rt,D=Xt+rt,w=lt-Tt,O=ut+(tt-Tt),Z=qt*Xt/D*ot,K=Yt*Xt/D*ot;$.projectionMatrix.makePerspective(w,O,Z,K,ot,D),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function W($,ct){ct===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ct.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let ct=$.near,mt=$.far;_.texture!==null&&(_.depthNear>0&&(ct=_.depthNear),_.depthFar>0&&(mt=_.depthFar)),x.near=E.near=R.near=ct,x.far=E.far=R.far=mt,(A!==x.near||I!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),A=x.near,I=x.far),R.layers.mask=$.layers.mask|2,E.layers.mask=$.layers.mask|4,x.layers.mask=R.layers.mask|E.layers.mask;const tt=$.parent,gt=x.cameras;W(x,tt);for(let zt=0;zt<gt.length;zt++)W(gt[zt],tt);gt.length===2?z(x,R,E):x.projectionMatrix.copy(R.projectionMatrix),V($,x,tt)};function V($,ct,mt){mt===null?$.matrix.copy(ct.matrixWorld):($.matrix.copy(mt.matrixWorld),$.matrix.invert(),$.matrix.multiply(ct.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ct.projectionMatrix),$.projectionMatrixInverse.copy(ct.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Wi*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(h===null&&u===null))return c},this.setFoveation=function($){c=$,h!==null&&(h.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let J=null;function st($,ct){if(f=ct.getViewerPose(l||o),g=ct,f!==null){const mt=f.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let tt=!1;mt.length!==x.cameras.length&&(x.cameras.length=0,tt=!0);for(let Ft=0;Ft<mt.length;Ft++){const Xt=mt[Ft];let qt=null;if(u!==null)qt=u.getViewport(Xt);else{const N=d.getViewSubImage(h,Xt);qt=N.viewport,Ft===0&&(t.setRenderTargetTextures(y,N.colorTexture,N.depthStencilTexture),t.setRenderTarget(y))}let Yt=S[Ft];Yt===void 0&&(Yt=new $e,Yt.layers.enable(Ft),Yt.viewport=new me,S[Ft]=Yt),Yt.matrix.fromArray(Xt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Xt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(qt.x,qt.y,qt.width,qt.height),Ft===0&&(x.matrix.copy(Yt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),tt===!0&&x.cameras.push(Yt)}const gt=i.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&d){const Ft=d.getDepthInformation(mt[0]);Ft&&Ft.isValid&&Ft.texture&&_.init(t,Ft,i.renderState)}}for(let mt=0;mt<M.length;mt++){const tt=v[mt],gt=M[mt];tt!==null&&gt!==void 0&&gt.update(tt,ct,l||o)}J&&J($,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),g=null}const Ct=new zl;Ct.setAnimationLoop(st),this.setAnimationLoop=function($){J=$},this.dispose=function(){}}}const jn=new dn,sg=new te;function rg(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Sl(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),f(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&u(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===We&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===We&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),M=y.envMap,v=y.envMapRotation;M&&(m.envMap.value=M,jn.copy(v),jn.x*=-1,jn.y*=-1,jn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(jn.y*=-1,jn.z*=-1),m.envMapRotation.value.setFromMatrix4(sg.makeRotationFromEuler(jn)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function og(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){const v=M.program;n.uniformBlockBinding(y,v)}function l(y,M){let v=i[y.id];v===void 0&&(g(y),v=f(y),i[y.id]=v,y.addEventListener("dispose",m));const T=M.program;n.updateUBOMapping(y,T);const b=t.render.frame;r[y.id]!==b&&(h(y),r[y.id]=b)}function f(y){const M=d();y.__bindingPointIndex=M;const v=s.createBuffer(),T=y.__size,b=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,T,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,v),v}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const M=i[y.id],v=y.uniforms,T=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,R=v.length;b<R;b++){const E=Array.isArray(v[b])?v[b]:[v[b]];for(let S=0,x=E.length;S<x;S++){const A=E[S];if(u(A,b,S,T)===!0){const I=A.__offset,U=Array.isArray(A.value)?A.value:[A.value];let k=0;for(let P=0;P<U.length;P++){const F=U[P],H=_(F);typeof F=="number"||typeof F=="boolean"?(A.__data[0]=F,s.bufferSubData(s.UNIFORM_BUFFER,I+k,A.__data)):F.isMatrix3?(A.__data[0]=F.elements[0],A.__data[1]=F.elements[1],A.__data[2]=F.elements[2],A.__data[3]=0,A.__data[4]=F.elements[3],A.__data[5]=F.elements[4],A.__data[6]=F.elements[5],A.__data[7]=0,A.__data[8]=F.elements[6],A.__data[9]=F.elements[7],A.__data[10]=F.elements[8],A.__data[11]=0):(F.toArray(A.__data,k),k+=H.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(y,M,v,T){const b=y.value,R=M+"_"+v;if(T[R]===void 0)return typeof b=="number"||typeof b=="boolean"?T[R]=b:T[R]=b.clone(),!0;{const E=T[R];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return T[R]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function g(y){const M=y.uniforms;let v=0;const T=16;for(let R=0,E=M.length;R<E;R++){const S=Array.isArray(M[R])?M[R]:[M[R]];for(let x=0,A=S.length;x<A;x++){const I=S[x],U=Array.isArray(I.value)?I.value:[I.value];for(let k=0,P=U.length;k<P;k++){const F=U[k],H=_(F),z=v%T,W=z%H.boundary,V=z+W;v+=W,V!==0&&T-V<H.storage&&(v+=T-V),I.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=H.storage}}}const b=v%T;return b>0&&(v+=T-b),y.__size=v,y.__cache={},this}function _(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){const M=y.target;M.removeEventListener("dispose",m);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function p(){for(const y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}class ag{constructor(t={}){const{canvas:e=Qh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let T=!1;this._outputColorSpace=ze;let b=0,R=0,E=null,S=-1,x=null;const A=new me,I=new me;let U=null;const k=new B(0);let P=0,F=e.width,H=e.height,z=1,W=null,V=null;const J=new me(0,0,F,H),st=new me(0,0,F,H);let Ct=!1;const $=new ya;let ct=!1,mt=!1;const tt=new te,gt=new te,zt=new L,Ft=new me,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qt=!1;function Yt(){return E===null?z:1}let N=n;function fe(C,X){return e.getContext(C,X)}try{const C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ha}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",At,!1),N===null){const X="webgl2";if(N=fe(X,C),N===null)throw fe(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let lt,ut,rt,Tt,ot,D,w,O,Z,K,Y,dt,it,ht,St,nt,vt,Rt,bt,pt,Lt,yt,kt,G;function _t(){lt=new vm(N),lt.init(),yt=new Q0(N,lt),ut=new hm(N,lt,t,yt),rt=new J0(N,lt),ut.reverseDepthBuffer&&h&&rt.buffers.depth.setReversed(!0),Tt=new Mm(N),ot=new z0,D=new j0(N,lt,rt,ot,ut,yt,Tt),w=new dm(v),O=new gm(v),Z=new Td(N),kt=new cm(N,Z),K=new _m(N,Z,Tt,kt),Y=new Sm(N,K,Z,Tt),bt=new ym(N,ut,D),nt=new um(ot),dt=new O0(v,w,O,lt,ut,kt,nt),it=new rg(v,ot),ht=new k0,St=new q0(lt),Rt=new am(v,w,O,rt,Y,u,c),vt=new Z0(v,Y,ut),G=new og(N,Tt,ut,rt),pt=new lm(N,lt,Tt),Lt=new xm(N,lt,Tt),Tt.programs=dt.programs,v.capabilities=ut,v.extensions=lt,v.properties=ot,v.renderLists=ht,v.shadowMap=vt,v.state=rt,v.info=Tt}_t();const j=new ig(v,N);this.xr=j,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const C=lt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=lt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(C){C!==void 0&&(z=C,this.setSize(F,H,!1))},this.getSize=function(C){return C.set(F,H)},this.setSize=function(C,X,Q=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,H=X,e.width=Math.floor(C*z),e.height=Math.floor(X*z),Q===!0&&(e.style.width=C+"px",e.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(F*z,H*z).floor()},this.setDrawingBufferSize=function(C,X,Q){F=C,H=X,z=Q,e.width=Math.floor(C*Q),e.height=Math.floor(X*Q),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(J)},this.setViewport=function(C,X,Q,et){C.isVector4?J.set(C.x,C.y,C.z,C.w):J.set(C,X,Q,et),rt.viewport(A.copy(J).multiplyScalar(z).round())},this.getScissor=function(C){return C.copy(st)},this.setScissor=function(C,X,Q,et){C.isVector4?st.set(C.x,C.y,C.z,C.w):st.set(C,X,Q,et),rt.scissor(I.copy(st).multiplyScalar(z).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(C){rt.setScissorTest(Ct=C)},this.setOpaqueSort=function(C){W=C},this.setTransparentSort=function(C){V=C},this.getClearColor=function(C){return C.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,Q=!0){let et=0;if(C){let q=!1;if(E!==null){const Mt=E.texture.format;q=Mt===va||Mt===ga||Mt===ma}if(q){const Mt=E.texture.type,Dt=Mt===Ln||Mt===ai||Mt===Ms||Mt===ys||Mt===da||Mt===fa,It=Rt.getClearColor(),Ut=Rt.getClearAlpha(),Zt=It.r,$t=It.g,Gt=It.b;Dt?(g[0]=Zt,g[1]=$t,g[2]=Gt,g[3]=Ut,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=Zt,_[1]=$t,_[2]=Gt,_[3]=Ut,N.clearBufferiv(N.COLOR,0,_))}else et|=N.COLOR_BUFFER_BIT}X&&(et|=N.DEPTH_BUFFER_BIT),Q&&(et|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Rt.dispose(),ht.dispose(),St.dispose(),ot.dispose(),w.dispose(),O.dispose(),Y.dispose(),kt.dispose(),G.dispose(),dt.dispose(),j.dispose(),j.removeEventListener("sessionstart",Wn),j.removeEventListener("sessionend",Lr),qe.stop()};function at(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const C=Tt.autoReset,X=vt.enabled,Q=vt.autoUpdate,et=vt.needsUpdate,q=vt.type;_t(),Tt.autoReset=C,vt.enabled=X,vt.autoUpdate=Q,vt.needsUpdate=et,vt.type=q}function At(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Bt(C){const X=C.target;X.removeEventListener("dispose",Bt),ne(X)}function ne(C){ge(C),ot.remove(C)}function ge(C){const X=ot.get(C).programs;X!==void 0&&(X.forEach(function(Q){dt.releaseProgram(Q)}),C.isShaderMaterial&&dt.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,Q,et,q,Mt){X===null&&(X=Xt);const Dt=q.isMesh&&q.matrixWorld.determinant()<0,It=ql(C,X,Q,et,q);rt.setMaterial(et,Dt);let Ut=Q.index,Zt=1;if(et.wireframe===!0){if(Ut=K.getWireframeAttribute(Q),Ut===void 0)return;Zt=2}const $t=Q.drawRange,Gt=Q.attributes.position;let ie=$t.start*Zt,ae=($t.start+$t.count)*Zt;Mt!==null&&(ie=Math.max(ie,Mt.start*Zt),ae=Math.min(ae,(Mt.start+Mt.count)*Zt)),Ut!==null?(ie=Math.max(ie,0),ae=Math.min(ae,Ut.count)):Gt!=null&&(ie=Math.max(ie,0),ae=Math.min(ae,Gt.count));const Se=ae-ie;if(Se<0||Se===1/0)return;kt.setup(q,et,It,Q,Ut);let Me,oe=pt;if(Ut!==null&&(Me=Z.get(Ut),oe=Lt,oe.setIndex(Me)),q.isMesh)et.wireframe===!0?(rt.setLineWidth(et.wireframeLinewidth*Yt()),oe.setMode(N.LINES)):oe.setMode(N.TRIANGLES);else if(q.isLine){let Ht=et.linewidth;Ht===void 0&&(Ht=1),rt.setLineWidth(Ht*Yt()),q.isLineSegments?oe.setMode(N.LINES):q.isLineLoop?oe.setMode(N.LINE_LOOP):oe.setMode(N.LINE_STRIP)}else q.isPoints?oe.setMode(N.POINTS):q.isSprite&&oe.setMode(N.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)mr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),oe.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))oe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Ht=q._multiDrawStarts,De=q._multiDrawCounts,ce=q._multiDrawCount,rn=Ut?Z.get(Ut).bytesPerElement:1,pi=ot.get(et).currentProgram.getUniforms();for(let Ze=0;Ze<ce;Ze++)pi.setValue(N,"_gl_DrawID",Ze),oe.render(Ht[Ze]/rn,De[Ze])}else if(q.isInstancedMesh)oe.renderInstances(ie,Se,q.count);else if(Q.isInstancedBufferGeometry){const Ht=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,De=Math.min(Q.instanceCount,Ht);oe.renderInstances(ie,Se,De)}else oe.render(ie,Se)};function Kt(C,X,Q){C.transparent===!0&&C.side===Ie&&C.forceSinglePass===!1?(C.side=We,C.needsUpdate=!0,pn(C,X,Q),C.side=Vn,C.needsUpdate=!0,pn(C,X,Q),C.side=Ie):pn(C,X,Q)}this.compile=function(C,X,Q=null){Q===null&&(Q=C),p=St.get(Q),p.init(X),M.push(p),Q.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),C!==Q&&C.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();const et=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Mt=q.material;if(Mt)if(Array.isArray(Mt))for(let Dt=0;Dt<Mt.length;Dt++){const It=Mt[Dt];Kt(It,Q,q),et.add(It)}else Kt(Mt,Q,q),et.add(Mt)}),p=M.pop(),et},this.compileAsync=function(C,X,Q=null){const et=this.compile(C,X,Q);return new Promise(q=>{function Mt(){if(et.forEach(function(Dt){ot.get(Dt).currentProgram.isReady()&&et.delete(Dt)}),et.size===0){q(C);return}setTimeout(Mt,10)}lt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Fe=null;function Xe(C){Fe&&Fe(C)}function Wn(){qe.stop()}function Lr(){qe.start()}const qe=new zl;qe.setAnimationLoop(Xe),typeof self<"u"&&qe.setContext(self),this.setAnimationLoop=function(C){Fe=C,j.setAnimationLoop(C),C===null?qe.stop():qe.start()},j.addEventListener("sessionstart",Wn),j.addEventListener("sessionend",Lr),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(X),X=j.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,X,E),p=St.get(C,M.length),p.init(X),M.push(p),gt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),$.setFromProjectionMatrix(gt),mt=this.localClippingEnabled,ct=nt.init(this.clippingPlanes,mt),m=ht.get(C,y.length),m.init(),y.push(m),j.enabled===!0&&j.isPresenting===!0){const Mt=v.xr.getDepthSensingMesh();Mt!==null&&Xn(Mt,X,-1/0,v.sortObjects)}Xn(C,X,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(W,V),qt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,qt&&Rt.addToRenderList(m,C),this.info.render.frame++,ct===!0&&nt.beginShadows();const Q=p.state.shadowsArray;vt.render(Q,C,X),ct===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const et=m.opaque,q=m.transmissive;if(p.setupLights(),X.isArrayCamera){const Mt=X.cameras;if(q.length>0)for(let Dt=0,It=Mt.length;Dt<It;Dt++){const Ut=Mt[Dt];In(et,q,C,Ut)}qt&&Rt.render(C);for(let Dt=0,It=Mt.length;Dt<It;Dt++){const Ut=Mt[Dt];Pe(m,C,Ut,Ut.viewport)}}else q.length>0&&In(et,q,C,X),qt&&Rt.render(C),Pe(m,C,X);E!==null&&R===0&&(D.updateMultisampleRenderTarget(E),D.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(v,C,X),kt.resetDefaultState(),S=-1,x=null,M.pop(),M.length>0?(p=M[M.length-1],ct===!0&&nt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Xn(C,X,Q,et){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)Q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||$.intersectsSprite(C)){et&&Ft.setFromMatrixPosition(C.matrixWorld).applyMatrix4(gt);const Dt=Y.update(C),It=C.material;It.visible&&m.push(C,Dt,It,Q,Ft.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||$.intersectsObject(C))){const Dt=Y.update(C),It=C.material;if(et&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ft.copy(C.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Ft.copy(Dt.boundingSphere.center)),Ft.applyMatrix4(C.matrixWorld).applyMatrix4(gt)),Array.isArray(It)){const Ut=Dt.groups;for(let Zt=0,$t=Ut.length;Zt<$t;Zt++){const Gt=Ut[Zt],ie=It[Gt.materialIndex];ie&&ie.visible&&m.push(C,Dt,ie,Q,Ft.z,Gt)}}else It.visible&&m.push(C,Dt,It,Q,Ft.z,null)}}const Mt=C.children;for(let Dt=0,It=Mt.length;Dt<It;Dt++)Xn(Mt[Dt],X,Q,et)}function Pe(C,X,Q,et){const q=C.opaque,Mt=C.transmissive,Dt=C.transparent;p.setupLightsView(Q),ct===!0&&nt.setGlobalState(v.clippingPlanes,Q),et&&rt.viewport(A.copy(et)),q.length>0&&sn(q,X,Q),Mt.length>0&&sn(Mt,X,Q),Dt.length>0&&sn(Dt,X,Q),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function In(C,X,Q,et){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[et.id]===void 0&&(p.state.transmissionRenderTarget[et.id]=new ci(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Cs:Ln,minFilter:oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));const Mt=p.state.transmissionRenderTarget[et.id],Dt=et.viewport||A;Mt.setSize(Dt.z*v.transmissionResolutionScale,Dt.w*v.transmissionResolutionScale);const It=v.getRenderTarget();v.setRenderTarget(Mt),v.getClearColor(k),P=v.getClearAlpha(),P<1&&v.setClearColor(16777215,.5),v.clear(),qt&&Rt.render(Q);const Ut=v.toneMapping;v.toneMapping=Gn;const Zt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),p.setupLightsView(et),ct===!0&&nt.setGlobalState(v.clippingPlanes,et),sn(C,Q,et),D.updateMultisampleRenderTarget(Mt),D.updateRenderTargetMipmap(Mt),lt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Gt=0,ie=X.length;Gt<ie;Gt++){const ae=X[Gt],Se=ae.object,Me=ae.geometry,oe=ae.material,Ht=ae.group;if(oe.side===Ie&&Se.layers.test(et.layers)){const De=oe.side;oe.side=We,oe.needsUpdate=!0,yn(Se,Q,et,Me,oe,Ht),oe.side=De,oe.needsUpdate=!0,$t=!0}}$t===!0&&(D.updateMultisampleRenderTarget(Mt),D.updateRenderTargetMipmap(Mt))}v.setRenderTarget(It),v.setClearColor(k,P),Zt!==void 0&&(et.viewport=Zt),v.toneMapping=Ut}function sn(C,X,Q){const et=X.isScene===!0?X.overrideMaterial:null;for(let q=0,Mt=C.length;q<Mt;q++){const Dt=C[q],It=Dt.object,Ut=Dt.geometry,Zt=Dt.group;let $t=Dt.material;$t.allowOverride===!0&&et!==null&&($t=et),It.layers.test(Q.layers)&&yn(It,X,Q,Ut,$t,Zt)}}function yn(C,X,Q,et,q,Mt){C.onBeforeRender(v,X,Q,et,q,Mt),C.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(v,X,Q,et,C,Mt),q.transparent===!0&&q.side===Ie&&q.forceSinglePass===!1?(q.side=We,q.needsUpdate=!0,v.renderBufferDirect(Q,X,et,q,C,Mt),q.side=Vn,q.needsUpdate=!0,v.renderBufferDirect(Q,X,et,q,C,Mt),q.side=Ie):v.renderBufferDirect(Q,X,et,q,C,Mt),C.onAfterRender(v,X,Q,et,q,Mt)}function pn(C,X,Q){X.isScene!==!0&&(X=Xt);const et=ot.get(C),q=p.state.lights,Mt=p.state.shadowsArray,Dt=q.state.version,It=dt.getParameters(C,q.state,Mt,X,Q),Ut=dt.getProgramCacheKey(It);let Zt=et.programs;et.environment=C.isMeshStandardMaterial?X.environment:null,et.fog=X.fog,et.envMap=(C.isMeshStandardMaterial?O:w).get(C.envMap||et.environment),et.envMapRotation=et.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,Zt===void 0&&(C.addEventListener("dispose",Bt),Zt=new Map,et.programs=Zt);let $t=Zt.get(Ut);if($t!==void 0){if(et.currentProgram===$t&&et.lightsStateVersion===Dt)return Ra(C,It),$t}else It.uniforms=dt.getUniforms(C),C.onBeforeCompile(It,v),$t=dt.acquireProgram(It,Ut),Zt.set(Ut,$t),et.uniforms=It.uniforms;const Gt=et.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Gt.clippingPlanes=nt.uniform),Ra(C,It),et.needsLights=$l(C),et.lightsStateVersion=Dt,et.needsLights&&(Gt.ambientLightColor.value=q.state.ambient,Gt.lightProbe.value=q.state.probe,Gt.directionalLights.value=q.state.directional,Gt.directionalLightShadows.value=q.state.directionalShadow,Gt.spotLights.value=q.state.spot,Gt.spotLightShadows.value=q.state.spotShadow,Gt.rectAreaLights.value=q.state.rectArea,Gt.ltc_1.value=q.state.rectAreaLTC1,Gt.ltc_2.value=q.state.rectAreaLTC2,Gt.pointLights.value=q.state.point,Gt.pointLightShadows.value=q.state.pointShadow,Gt.hemisphereLights.value=q.state.hemi,Gt.directionalShadowMap.value=q.state.directionalShadowMap,Gt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Gt.spotShadowMap.value=q.state.spotShadowMap,Gt.spotLightMatrix.value=q.state.spotLightMatrix,Gt.spotLightMap.value=q.state.spotLightMap,Gt.pointShadowMap.value=q.state.pointShadowMap,Gt.pointShadowMatrix.value=q.state.pointShadowMatrix),et.currentProgram=$t,et.uniformsList=null,$t}function Qi(C){if(C.uniformsList===null){const X=C.currentProgram.getUniforms();C.uniformsList=gr.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function Ra(C,X){const Q=ot.get(C);Q.outputColorSpace=X.outputColorSpace,Q.batching=X.batching,Q.batchingColor=X.batchingColor,Q.instancing=X.instancing,Q.instancingColor=X.instancingColor,Q.instancingMorph=X.instancingMorph,Q.skinning=X.skinning,Q.morphTargets=X.morphTargets,Q.morphNormals=X.morphNormals,Q.morphColors=X.morphColors,Q.morphTargetsCount=X.morphTargetsCount,Q.numClippingPlanes=X.numClippingPlanes,Q.numIntersection=X.numClipIntersection,Q.vertexAlphas=X.vertexAlphas,Q.vertexTangents=X.vertexTangents,Q.toneMapping=X.toneMapping}function ql(C,X,Q,et,q){X.isScene!==!0&&(X=Xt),D.resetTextureUnits();const Mt=X.fog,Dt=et.isMeshStandardMaterial?X.environment:null,It=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Vi,Ut=(et.isMeshStandardMaterial?O:w).get(et.envMap||Dt),Zt=et.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,$t=!!Q.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Gt=!!Q.morphAttributes.position,ie=!!Q.morphAttributes.normal,ae=!!Q.morphAttributes.color;let Se=Gn;et.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Se=v.toneMapping);const Me=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,oe=Me!==void 0?Me.length:0,Ht=ot.get(et),De=p.state.lights;if(ct===!0&&(mt===!0||C!==x)){const Ge=C===x&&et.id===S;nt.setState(et,C,Ge)}let ce=!1;et.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==De.state.version||Ht.outputColorSpace!==It||q.isBatchedMesh&&Ht.batching===!1||!q.isBatchedMesh&&Ht.batching===!0||q.isBatchedMesh&&Ht.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ht.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ht.instancing===!1||!q.isInstancedMesh&&Ht.instancing===!0||q.isSkinnedMesh&&Ht.skinning===!1||!q.isSkinnedMesh&&Ht.skinning===!0||q.isInstancedMesh&&Ht.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ht.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ht.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ht.instancingMorph===!1&&q.morphTexture!==null||Ht.envMap!==Ut||et.fog===!0&&Ht.fog!==Mt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==nt.numPlanes||Ht.numIntersection!==nt.numIntersection)||Ht.vertexAlphas!==Zt||Ht.vertexTangents!==$t||Ht.morphTargets!==Gt||Ht.morphNormals!==ie||Ht.morphColors!==ae||Ht.toneMapping!==Se||Ht.morphTargetsCount!==oe)&&(ce=!0):(ce=!0,Ht.__version=et.version);let rn=Ht.currentProgram;ce===!0&&(rn=pn(et,X,q));let pi=!1,Ze=!1,ts=!1;const ve=rn.getUniforms(),Qe=Ht.uniforms;if(rt.useProgram(rn.program)&&(pi=!0,Ze=!0,ts=!0),et.id!==S&&(S=et.id,Ze=!0),pi||x!==C){rt.buffers.depth.getReversed()?(tt.copy(C.projectionMatrix),eu(tt),nu(tt),ve.setValue(N,"projectionMatrix",tt)):ve.setValue(N,"projectionMatrix",C.projectionMatrix),ve.setValue(N,"viewMatrix",C.matrixWorldInverse);const Ye=ve.map.cameraPosition;Ye!==void 0&&Ye.setValue(N,zt.setFromMatrixPosition(C.matrixWorld)),ut.logarithmicDepthBuffer&&ve.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&ve.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),x!==C&&(x=C,Ze=!0,ts=!0)}if(q.isSkinnedMesh){ve.setOptional(N,q,"bindMatrix"),ve.setOptional(N,q,"bindMatrixInverse");const Ge=q.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),ve.setValue(N,"boneTexture",Ge.boneTexture,D))}q.isBatchedMesh&&(ve.setOptional(N,q,"batchingTexture"),ve.setValue(N,"batchingTexture",q._matricesTexture,D),ve.setOptional(N,q,"batchingIdTexture"),ve.setValue(N,"batchingIdTexture",q._indirectTexture,D),ve.setOptional(N,q,"batchingColorTexture"),q._colorsTexture!==null&&ve.setValue(N,"batchingColorTexture",q._colorsTexture,D));const tn=Q.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&bt.update(q,Q,rn),(Ze||Ht.receiveShadow!==q.receiveShadow)&&(Ht.receiveShadow=q.receiveShadow,ve.setValue(N,"receiveShadow",q.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Qe.envMap.value=Ut,Qe.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&X.environment!==null&&(Qe.envMapIntensity.value=X.environmentIntensity),Ze&&(ve.setValue(N,"toneMappingExposure",v.toneMappingExposure),Ht.needsLights&&Yl(Qe,ts),Mt&&et.fog===!0&&it.refreshFogUniforms(Qe,Mt),it.refreshMaterialUniforms(Qe,et,z,H,p.state.transmissionRenderTarget[C.id]),gr.upload(N,Qi(Ht),Qe,D)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(gr.upload(N,Qi(Ht),Qe,D),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&ve.setValue(N,"center",q.center),ve.setValue(N,"modelViewMatrix",q.modelViewMatrix),ve.setValue(N,"normalMatrix",q.normalMatrix),ve.setValue(N,"modelMatrix",q.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){const Ge=et.uniformsGroups;for(let Ye=0,Ir=Ge.length;Ye<Ir;Ye++){const qn=Ge[Ye];G.update(qn,rn),G.bind(qn,rn)}}return rn}function Yl(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function $l(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,X,Q){const et=ot.get(C);et.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),ot.get(C.texture).__webglTexture=X,ot.get(C.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:Q,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){const Q=ot.get(C);Q.__webglFramebuffer=X,Q.__useDefaultFramebuffer=X===void 0};const Zl=N.createFramebuffer();this.setRenderTarget=function(C,X=0,Q=0){E=C,b=X,R=Q;let et=!0,q=null,Mt=!1,Dt=!1;if(C){const Ut=ot.get(C);if(Ut.__useDefaultFramebuffer!==void 0)rt.bindFramebuffer(N.FRAMEBUFFER,null),et=!1;else if(Ut.__webglFramebuffer===void 0)D.setupRenderTarget(C);else if(Ut.__hasExternalTextures)D.rebindTextures(C,ot.get(C.texture).__webglTexture,ot.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Gt=C.depthTexture;if(Ut.__boundDepthTexture!==Gt){if(Gt!==null&&ot.has(Gt)&&(C.width!==Gt.image.width||C.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(C)}}const Zt=C.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Dt=!0);const $t=ot.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($t[X])?q=$t[X][Q]:q=$t[X],Mt=!0):C.samples>0&&D.useMultisampledRTT(C)===!1?q=ot.get(C).__webglMultisampledFramebuffer:Array.isArray($t)?q=$t[Q]:q=$t,A.copy(C.viewport),I.copy(C.scissor),U=C.scissorTest}else A.copy(J).multiplyScalar(z).floor(),I.copy(st).multiplyScalar(z).floor(),U=Ct;if(Q!==0&&(q=Zl),rt.bindFramebuffer(N.FRAMEBUFFER,q)&&et&&rt.drawBuffers(C,q),rt.viewport(A),rt.scissor(I),rt.setScissorTest(U),Mt){const Ut=ot.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ut.__webglTexture,Q)}else if(Dt){const Ut=ot.get(C.texture),Zt=X;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ut.__webglTexture,Q,Zt)}else if(C!==null&&Q!==0){const Ut=ot.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ut.__webglTexture,Q)}S=-1},this.readRenderTargetPixels=function(C,X,Q,et,q,Mt,Dt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=ot.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(It=It[Dt]),It){rt.bindFramebuffer(N.FRAMEBUFFER,It);try{const Ut=C.texture,Zt=Ut.format,$t=Ut.type;if(!ut.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-et&&Q>=0&&Q<=C.height-q&&N.readPixels(X,Q,et,q,yt.convert(Zt),yt.convert($t),Mt)}finally{const Ut=E!==null?ot.get(E).__webglFramebuffer:null;rt.bindFramebuffer(N.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(C,X,Q,et,q,Mt,Dt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=ot.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(It=It[Dt]),It)if(X>=0&&X<=C.width-et&&Q>=0&&Q<=C.height-q){rt.bindFramebuffer(N.FRAMEBUFFER,It);const Ut=C.texture,Zt=Ut.format,$t=Ut.type;if(!ut.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Gt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Gt),N.bufferData(N.PIXEL_PACK_BUFFER,Mt.byteLength,N.STREAM_READ),N.readPixels(X,Q,et,q,yt.convert(Zt),yt.convert($t),0);const ie=E!==null?ot.get(E).__webglFramebuffer:null;rt.bindFramebuffer(N.FRAMEBUFFER,ie);const ae=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await tu(N,ae,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Gt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Mt),N.deleteBuffer(Gt),N.deleteSync(ae),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,Q=0){const et=Math.pow(2,-Q),q=Math.floor(C.image.width*et),Mt=Math.floor(C.image.height*et),Dt=X!==null?X.x:0,It=X!==null?X.y:0;D.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,Q,0,0,Dt,It,q,Mt),rt.unbindTexture()};const Kl=N.createFramebuffer(),Jl=N.createFramebuffer();this.copyTextureToTexture=function(C,X,Q=null,et=null,q=0,Mt=null){Mt===null&&(q!==0?(mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=q,q=0):Mt=0);let Dt,It,Ut,Zt,$t,Gt,ie,ae,Se;const Me=C.isCompressedTexture?C.mipmaps[Mt]:C.image;if(Q!==null)Dt=Q.max.x-Q.min.x,It=Q.max.y-Q.min.y,Ut=Q.isBox3?Q.max.z-Q.min.z:1,Zt=Q.min.x,$t=Q.min.y,Gt=Q.isBox3?Q.min.z:0;else{const tn=Math.pow(2,-q);Dt=Math.floor(Me.width*tn),It=Math.floor(Me.height*tn),C.isDataArrayTexture?Ut=Me.depth:C.isData3DTexture?Ut=Math.floor(Me.depth*tn):Ut=1,Zt=0,$t=0,Gt=0}et!==null?(ie=et.x,ae=et.y,Se=et.z):(ie=0,ae=0,Se=0);const oe=yt.convert(X.format),Ht=yt.convert(X.type);let De;X.isData3DTexture?(D.setTexture3D(X,0),De=N.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(D.setTexture2DArray(X,0),De=N.TEXTURE_2D_ARRAY):(D.setTexture2D(X,0),De=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,X.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,X.unpackAlignment);const ce=N.getParameter(N.UNPACK_ROW_LENGTH),rn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),pi=N.getParameter(N.UNPACK_SKIP_PIXELS),Ze=N.getParameter(N.UNPACK_SKIP_ROWS),ts=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Me.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Me.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Zt),N.pixelStorei(N.UNPACK_SKIP_ROWS,$t),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Gt);const ve=C.isDataArrayTexture||C.isData3DTexture,Qe=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){const tn=ot.get(C),Ge=ot.get(X),Ye=ot.get(tn.__renderTarget),Ir=ot.get(Ge.__renderTarget);rt.bindFramebuffer(N.READ_FRAMEBUFFER,Ye.__webglFramebuffer),rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ir.__webglFramebuffer);for(let qn=0;qn<Ut;qn++)ve&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ot.get(C).__webglTexture,q,Gt+qn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ot.get(X).__webglTexture,Mt,Se+qn)),N.blitFramebuffer(Zt,$t,Dt,It,ie,ae,Dt,It,N.DEPTH_BUFFER_BIT,N.NEAREST);rt.bindFramebuffer(N.READ_FRAMEBUFFER,null),rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(q!==0||C.isRenderTargetTexture||ot.has(C)){const tn=ot.get(C),Ge=ot.get(X);rt.bindFramebuffer(N.READ_FRAMEBUFFER,Kl),rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Jl);for(let Ye=0;Ye<Ut;Ye++)ve?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,tn.__webglTexture,q,Gt+Ye):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,tn.__webglTexture,q),Qe?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ge.__webglTexture,Mt,Se+Ye):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ge.__webglTexture,Mt),q!==0?N.blitFramebuffer(Zt,$t,Dt,It,ie,ae,Dt,It,N.COLOR_BUFFER_BIT,N.NEAREST):Qe?N.copyTexSubImage3D(De,Mt,ie,ae,Se+Ye,Zt,$t,Dt,It):N.copyTexSubImage2D(De,Mt,ie,ae,Zt,$t,Dt,It);rt.bindFramebuffer(N.READ_FRAMEBUFFER,null),rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Qe?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(De,Mt,ie,ae,Se,Dt,It,Ut,oe,Ht,Me.data):X.isCompressedArrayTexture?N.compressedTexSubImage3D(De,Mt,ie,ae,Se,Dt,It,Ut,oe,Me.data):N.texSubImage3D(De,Mt,ie,ae,Se,Dt,It,Ut,oe,Ht,Me):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Mt,ie,ae,Dt,It,oe,Ht,Me.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Mt,ie,ae,Me.width,Me.height,oe,Me.data):N.texSubImage2D(N.TEXTURE_2D,Mt,ie,ae,Dt,It,oe,Ht,Me);N.pixelStorei(N.UNPACK_ROW_LENGTH,ce),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,rn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,pi),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ze),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ts),Mt===0&&X.generateMipmaps&&N.generateMipmap(De),rt.unbindTexture()},this.copyTextureToTexture3D=function(C,X,Q=null,et=null,q=0){return mr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,X,Q,et,q)},this.initRenderTarget=function(C){ot.get(C).__webglFramebuffer===void 0&&D.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?D.setTextureCube(C,0):C.isData3DTexture?D.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?D.setTexture2DArray(C,0):D.setTexture2D(C,0),rt.unbindTexture()},this.resetState=function(){b=0,R=0,E=null,rt.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}function Zi(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function Rs(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function cg(){const s=["WULING","HEHUAN","KUNYANG","YUANFENG","TATAKA","YUSHAN","TAROKO","CHILAI"],t=s[Math.floor(Math.random()*s.length)],e=2600+Math.floor(Math.random()*680);return`${t}-${e}`}class ca{perm=new Uint8Array(512);constructor(t){const e=Rs(t),n=new Uint8Array(256);for(let i=0;i<256;i++)n[i]=i;for(let i=255;i>0;i--){const r=Math.floor(e()*(i+1)),o=n[i];n[i]=n[r],n[r]=o}for(let i=0;i<512;i++)this.perm[i]=n[i&255]}fade(t){return t*t*t*(t*(t*6-15)+10)}lerp(t,e,n){return t+n*(e-t)}grad(t,e,n){const i=t&7,r=i<4?e:n,o=i<4?n:e;return((i&1)!==0?-r:r)+((i&2)!==0?-2*o:2*o)}sample(t,e){const n=Math.floor(t),i=Math.floor(e),r=t-n,o=e-i,a=n&255,c=i&255,l=this.fade(r),f=this.fade(o),d=this.perm,h=d[d[a]+c],u=d[d[a]+c+1],g=d[d[a+1]+c],_=d[d[a+1]+c+1],m=this.lerp(this.grad(h,r,o),this.grad(g,r-1,o),l),p=this.lerp(this.grad(u,r,o-1),this.grad(_,r-1,o-1),l);return this.lerp(m,p,f)*.48}fbm(t,e,n=4,i=2.03,r=.5){let o=0,a=.5,c=1,l=0;for(let f=0;f<n;f++)o+=a*this.sample(t*c,e*c),l+=a,c*=i,a*=r;return o/l}ridged(t,e,n=4){let i=0,r=.5,o=1,a=1,c=0;for(let l=0;l<n;l++){let f=1-Math.abs(this.sample(t*o,e*o));f=f*f*a,a=Math.min(1,Math.max(0,f*1.85)),i+=f*r,c+=r,o*=2.06,r*=.48}return i/c}erodedMountain(t,e){const n=this.fbm(t*.0021+11.4,e*.0021-7.8,3)*115,i=this.fbm(t*.0021-19.2,e*.0021+23.1,3)*115,r=t+n,o=e+i,a=this.ridged(r*.0024,o*.0024,4),c=this.ridged(r*.0068+4.3,o*.0068-2.9,3),l=Math.abs(this.sample(r*.0135+1.7,o*.0135-3.4)),f=Math.abs(this.sample(r*.027-6.1,o*.027+8.2)),d=Vt(.28,0,l)*.72+Vt(.22,0,f)*.28,h=this.fbm(r*.032,o*.032,3),u=this.fbm(t*.0095-31.2,e*.0095+14.6,3),g=Vt(.36,.62,u);return{height:a*.68+c*.36-d*.24+h*.08,gully:d,screeScar:g,strata:h}}}function ft(s,t,e){return s<t?t:s>e?e:s}function Vt(s,t,e){const n=ft((e-s)/(t-s),0,1);return n*n*(3-2*n)}function Ot(s,t,e){return s+(t-s)*e}class lg{ctx=null;isStarted=!1;masterGain=null;ambientGain=null;musicGain=null;engOscA=null;engOscB=null;engFilter=null;engGain=null;tireFilter=null;tireGain=null;windFilter=null;windGain=null;rainFilter=null;rainGain=null;creekFilter=null;creekGain=null;padOscs=[];padFilter=null;padGain=null;delayNode=null;chordTimer=0;chordIndex=0;noteTimer=2.4;muted=!1;musicEnabled=!0;masterVol=.72;ambientVol=.75;musicVol=.48;vehicleType="coupe";chords=[[146.83,220,277.18,369.99],[123.47,185,277.18,329.63],[98,196,246.94,369.99],[110,164.81,246.94,329.63]];bellScale=[587.33,659.25,739.99,880,987.77,1108.73];unlock(){if(this.isStarted){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,this.isStarted=!0;const n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=3,n.connect(e.destination),this.masterGain=e.createGain(),this.masterGain.gain.value=1e-4,this.masterGain.connect(n),this.ambientGain=e.createGain(),this.ambientGain.gain.value=this.ambientVol,this.ambientGain.connect(this.masterGain),this.musicGain=e.createGain(),this.musicGain.gain.value=this.musicEnabled?this.musicVol:0,this.musicGain.connect(this.masterGain),this.engOscA=e.createOscillator(),this.engOscB=e.createOscillator(),this.engFilter=e.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.frequency.value=240,this.engFilter.Q.value=1.6,this.engGain=e.createGain(),this.engGain.gain.value=.08,this.engOscA.connect(this.engFilter),this.engOscB.connect(this.engFilter),this.engFilter.connect(this.engGain),this.engGain.connect(this.ambientGain),this.engOscA.start(),this.engOscB.start(),this.applyVehicleVoice(this.vehicleType);const i=e.sampleRate*4,r=e.createBuffer(1,i,e.sampleRate),o=r.getChannelData(0);let a=0,c=0,l=0,f=0,d=0,h=0,u=0;for(let E=0;E<i;E++){const S=Math.random()*2-1;a=.99886*a+S*.0555179,c=.99332*c+S*.0750759,l=.969*l+S*.153852,f=.8665*f+S*.3104856,d=.55*d+S*.5329522,h=-.7616*h-S*.016898,o[E]=(a+c+l+f+d+h+u+S*.5362)*.045,u=S*.115926}const g=()=>{const E=e.createBufferSource();return E.buffer=r,E.loop=!0,E.start(),E},_=g();this.tireFilter=e.createBiquadFilter(),this.tireFilter.type="bandpass",this.tireFilter.frequency.value=180,this.tireFilter.Q.value=.85,this.tireGain=e.createGain(),this.tireGain.gain.value=.02,_.connect(this.tireFilter),this.tireFilter.connect(this.tireGain),this.tireGain.connect(this.ambientGain);const m=g();this.windFilter=e.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=520,this.windFilter.Q.value=1.8,this.windGain=e.createGain(),this.windGain.gain.value=.03,m.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.ambientGain);const p=g();this.rainFilter=e.createBiquadFilter(),this.rainFilter.type="highpass",this.rainFilter.frequency.value=1850,this.rainGain=e.createGain(),this.rainGain.gain.value=0,p.connect(this.rainFilter),this.rainFilter.connect(this.rainGain),this.rainGain.connect(this.ambientGain);const y=g();this.creekFilter=e.createBiquadFilter(),this.creekFilter.type="bandpass",this.creekFilter.frequency.value=920,this.creekFilter.Q.value=.75,this.creekGain=e.createGain(),this.creekGain.gain.value=.05,y.connect(this.creekFilter),this.creekFilter.connect(this.creekGain),this.creekGain.connect(this.ambientGain),this.padFilter=e.createBiquadFilter(),this.padFilter.type="lowpass",this.padFilter.frequency.value=620,this.padFilter.Q.value=.7,this.padGain=e.createGain(),this.padGain.gain.value=.095,this.delayNode=e.createDelay(1.2),this.delayNode.delayTime.value=.54;const M=e.createGain();M.gain.value=.36;const v=e.createBiquadFilter();v.type="lowpass",v.frequency.value=1400,this.padFilter.connect(this.padGain),this.padGain.connect(this.musicGain),this.padGain.connect(this.delayNode),this.delayNode.connect(v),v.connect(M),M.connect(this.delayNode),v.connect(this.musicGain);const T=this.chords[0];this.padOscs=T.map((E,S)=>{const x=e.createOscillator();x.type=S%2===0?"sine":"triangle",x.frequency.value=E,x.detune.value=(S-1.5)*4.5;const A=e.createGain();return A.gain.value=S===0?.35:.22,x.connect(A),A.connect(this.padFilter),x.start(),x});const b=e.currentTime,R=this.muted?1e-4:this.masterVol;this.masterGain.gain.exponentialRampToValueAtTime(Math.max(1e-4,R),b+1.4)}isActive(){return this.isStarted&&this.ctx!==null&&this.ctx.state==="running"}setVehicleType(t){this.vehicleType=t,this.isStarted&&this.applyVehicleVoice(t)}applyVehicleVoice(t){!this.engOscA||!this.engOscB||(t==="moto"?(this.engOscA.type="sine",this.engOscB.type="triangle"):t==="coach"?(this.engOscA.type="sawtooth",this.engOscB.type="sine"):(this.engOscA.type="triangle",this.engOscB.type="sawtooth"))}setVolumes(t,e,n,i,r){if(this.muted=t,this.musicEnabled=e,this.masterVol=ft(n,0,1),this.ambientVol=ft(i,0,1),this.musicVol=ft(r,0,1),!this.ctx||!this.masterGain||!this.ambientGain||!this.musicGain)return;const o=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:this.masterVol,o,.08),this.ambientGain.gain.setTargetAtTime(this.ambientVol,o,.08),this.musicGain.gain.setTargetAtTime(this.musicEnabled?this.musicVol:0,o,.25)}update(t,e,n,i,r,o=0,a=0){if(!this.ctx||!this.isStarted||this.ctx.state!=="running")return;const c=this.ctx.currentTime,l=ft(e/120,0,1.2),f=ft((i-2550)/700,0,1),d=1-ft(a,0,1)*.88;if(this.engOscA&&this.engOscB&&this.engFilter&&this.engGain){let h=62+l*92+n*16,u=1.5,g=180+l*420+n*180,_=.065+l*.055+n*.04;this.vehicleType==="moto"?(h=115+l*195+n*24,u=1.498,g=340+l*680,_=.055+l*.05+n*.03):this.vehicleType==="coach"&&(h=44+l*58+n*12,u=2,g=135+l*220+n*95,_=.075+l*.05+n*.035),this.engOscA.frequency.setTargetAtTime(h,c,.08),this.engOscB.frequency.setTargetAtTime(h*u,c,.08),this.engFilter.frequency.setTargetAtTime(g*(1+a*.35),c,.1),this.engFilter.Q.setTargetAtTime(1.6+a*2.4,c,.14),this.engGain.gain.setTargetAtTime(_*(1+a*.32),c,.1)}if(this.tireFilter&&this.tireGain&&(this.tireFilter.frequency.setTargetAtTime(140+l*320+a*160,c,.12),this.tireFilter.Q.setTargetAtTime(.85+a*1.4,c,.14),this.tireGain.gain.setTargetAtTime(ft(l*(.34+a*.2),0,.52),c,.12)),this.windFilter&&this.windGain){const h=340+l*520+f*260,u=(.04+f*.085+l*l*.2)*d;this.windFilter.frequency.setTargetAtTime(h,c,.2),this.windGain.gain.setTargetAtTime(u,c,.2)}if(this.rainGain&&this.rainGain.gain.setTargetAtTime(r*.38*d,c,.24),this.creekFilter&&this.creekGain){const h=780+o*640+Math.sin(c*1.4)*65,u=(.065+o*.28)*d;this.creekFilter.frequency.setTargetAtTime(h,c,.16),this.creekGain.gain.setTargetAtTime(u,c,.18)}if(this.musicEnabled&&!this.muted&&this.padOscs.length>0&&this.padFilter){if(this.chordTimer+=t,this.chordTimer>9.5){this.chordTimer=0,this.chordIndex=(this.chordIndex+1)%this.chords.length;const u=this.chords[this.chordIndex];for(let g=0;g<this.padOscs.length;g++)this.padOscs[g].frequency.setTargetAtTime(u[g],c,1.6)}const h=480+Math.sin(c*.22)*180+f*220;this.padFilter.frequency.setTargetAtTime(h,c,.4),this.noteTimer-=t,this.noteTimer<=0&&(this.noteTimer=3.2+Math.random()*4.5,this.triggerAlpineNote())}}triggerAlpineNote(){if(!this.ctx||!this.delayNode||!this.musicGain)return;const t=this.ctx.currentTime,e=this.bellScale[Math.floor(Math.random()*this.bellScale.length)],n=this.ctx.createOscillator();n.type="sine",n.frequency.value=e;const i=this.ctx.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.065,t+.04),i.gain.exponentialRampToValueAtTime(1e-4,t+3.4),n.connect(i),i.connect(this.delayNode),i.connect(this.musicGain),n.start(t),n.stop(t+3.6)}dispose(){this.ctx&&(this.ctx.close(),this.ctx=null)}}class hg{keys=new Set;callbacks;canvas;isDragging=!1;lastPointerX=0;lastPointerY=0;prevGamepadButtons=[];touchSteer=0;touchThrottle=0;touchBrake=0;constructor(t,e){this.canvas=t,this.callbacks=e,this.bindEvents()}bindEvents(){window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("blur",this.handleBlur),this.canvas.addEventListener("pointerdown",this.handlePointerDown),window.addEventListener("pointermove",this.handlePointerMove),window.addEventListener("pointerup",this.handlePointerUp),this.canvas.addEventListener("wheel",this.handleWheel,{passive:!0})}isTypingInInput(t){if(!(t instanceof HTMLElement))return!1;const e=t.tagName;return e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||t.isContentEditable}handleKeyDown=t=>{if(this.isTypingInInput(t.target)){t.key==="Escape"&&(t.target.blur(),this.callbacks.onCloseDrawer());return}this.callbacks.onFirstInteraction();const e=t.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&t.preventDefault(),!t.repeat)switch(e){case"KeyE":this.callbacks.onToggleAutosteer();break;case"KeyC":this.callbacks.onCycleCamera();break;case"KeyL":this.callbacks.onCycleHeadlights();break;case"KeyH":this.callbacks.onToggleHud();break;case"KeyR":this.callbacks.onResetRoad();break;case"KeyM":this.callbacks.onToggleMute();break;case"KeyQ":case"Equal":this.callbacks.onAdjustCruise(5);break;case"KeyZ":case"Minus":this.callbacks.onAdjustCruise(-5);break;case"Slash":t.shiftKey&&this.callbacks.onToggleHelp();break;case"Escape":this.callbacks.onCloseDrawer();break;case"Digit1":case"Digit2":case"Digit3":case"Digit4":case"Digit5":this.callbacks.onQuickLightingPreset(Number(e.slice(5))-1);break}this.keys.add(e)};handleKeyUp=t=>{this.keys.delete(t.code)};handleBlur=()=>{this.keys.clear(),this.isDragging=!1,this.callbacks.onPointerUp()};handlePointerDown=t=>{this.callbacks.onFirstInteraction(),t.button===0&&(this.isDragging=!0,this.lastPointerX=t.clientX,this.lastPointerY=t.clientY)};handlePointerMove=t=>{if(!this.isDragging)return;const e=t.clientX-this.lastPointerX,n=t.clientY-this.lastPointerY;this.lastPointerX=t.clientX,this.lastPointerY=t.clientY,this.callbacks.onPointerDrag(e,n)};handlePointerUp=()=>{this.isDragging&&(this.isDragging=!1,this.callbacks.onPointerUp())};handleWheel=t=>{this.callbacks.onWheel(t.deltaY)};getDrivingInput(){let t=this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0,e=this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0,n=0;(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(n-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(n+=1);let i=this.keys.has("Space");Math.abs(this.touchSteer)>.01&&(n=this.touchSteer),this.touchThrottle>t&&(t=this.touchThrottle),this.touchBrake>e&&(e=this.touchBrake);const o=(navigator.getGamepads?navigator.getGamepads():[]).find(a=>a&&a.connected);if(o){const c=Math.abs(o.axes[0]??0)>.14?o.axes[0]:0;Math.abs(c)>Math.abs(n)&&(n=c);const l=o.buttons[7]?.value??0,f=o.buttons[6]?.value??0;l>t&&(t=l),f>e&&(e=f),o.buttons[0]?.pressed&&(i=!0);const d=(h,u)=>{const g=!!o.buttons[h]?.pressed;g&&!this.prevGamepadButtons[h]&&(this.callbacks.onFirstInteraction(),u()),this.prevGamepadButtons[h]=g};d(3,()=>this.callbacks.onCycleCamera()),d(2,()=>this.callbacks.onToggleAutosteer()),d(1,()=>this.callbacks.onCycleHeadlights())}return{throttle:t,brake:e,steer:n,handbrake:i}}dispose(){window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("blur",this.handleBlur),this.canvas.removeEventListener("pointerdown",this.handlePointerDown),window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerup",this.handlePointerUp),this.canvas.removeEventListener("wheel",this.handleWheel)}}const As=[{id:"snow-pearl",name:"雪白珍珠",hex:"#EDEFF2",metalness:.25,roughness:.24},{id:"wuling-slate",name:"武嶺岩灰",hex:"#4B555E",metalness:.55,roughness:.28},{id:"fir-emerald",name:"冷杉墨綠",hex:"#234234",metalness:.45,roughness:.26},{id:"dawn-copper",name:"晨曦銅金",hex:"#B4693E",metalness:.58,roughness:.25},{id:"darksky-navy",name:"暗空深藍",hex:"#1F314D",metalness:.52,roughness:.25}],Ui={low:{id:"low",label:"流暢",maxDpr:1.25,shadowMapSize:1024,shadowsEnabled:!1,chunksAhead:9,chunksBehind:2,treeMultiplier:.55,grassMultiplier:.45,cloudPuffs:40,terrainCols:30,terrainRows:12},balanced:{id:"balanced",label:"平衡",maxDpr:1.75,shadowMapSize:2048,shadowsEnabled:!0,chunksAhead:12,chunksBehind:2,treeMultiplier:1,grassMultiplier:1,cloudPuffs:72,terrainCols:40,terrainRows:16},ultra:{id:"ultra",label:"極致",maxDpr:2,shadowMapSize:2048,shadowsEnabled:!0,chunksAhead:15,chunksBehind:3,treeMultiplier:1.35,grassMultiplier:1.5,cloudPuffs:108,terrainCols:48,terrainRows:20}};class ug{mode="chase";baseFov=62;currentPos=new L;currentLook=new L;initialized=!1;orbitYaw=.42;orbitPitch=.24;orbitDistance=7.4;chaseGlanceYaw=0;chaseGlancePitch=0;isPointerDragging=!1;smoothedTunnelBlend=0;tmpPos=new L;tmpLook=new L;tmpUp=new L(0,1,0);setMode(t,e){this.mode=t,e.setCockpitViewMode(t==="cockpit"),t==="orbit"&&(this.orbitDistance=e.type==="coach"?13.5:e.type==="moto"?5.6:7.4),this.initialized=!1}cycleMode(t){const e=["chase","cockpit","hood","orbit"],n=e[(e.indexOf(this.mode)+1)%e.length];return this.setMode(n,t),n}onPointerDrag(t,e){this.isPointerDragging=!0;const n=.0052;this.mode==="orbit"?(this.orbitYaw-=t*n,this.orbitPitch=ft(this.orbitPitch+e*n,.06,1.15)):this.mode==="chase"&&(this.chaseGlanceYaw=ft(this.chaseGlanceYaw-t*n,-1.6,1.6),this.chaseGlancePitch=ft(this.chaseGlancePitch+e*n,-.18,.65))}onPointerUp(){this.isPointerDragging=!1}onWheel(t){this.mode==="orbit"&&(this.orbitDistance=ft(this.orbitDistance+t*.006,3.6,22))}snapToTarget(){this.initialized=!1}update(t,e,n,i,r){const o=Math.min(t,.05),a=Math.abs(r.speedMs)*3.6,c=this.mode==="orbit"?0:ft((a-45)*.09,0,8.5),l=this.baseFov+c;if(Math.abs(n.fov-l)>.02&&(n.fov=Ot(n.fov,l,1-Math.exp(-5*o)),n.updateProjectionMatrix()),!this.isPointerDragging&&this.mode==="chase"){const g=Math.exp(-3.2*o);this.chaseGlanceYaw*=g,this.chaseGlancePitch*=g}if(i.root.updateMatrixWorld(!0),this.mode==="cockpit"){this.tmpPos.copy(i.cockpitAnchor);const g=Math.sin(e*26)*.0022*ft(a/80,0,1);this.tmpPos.y+=g,i.bodyGroup.localToWorld(this.tmpPos);const _=ft(r.roadSample.curvature*140,-2.8,2.8);this.tmpLook.set(i.cockpitAnchor.x+_,i.cockpitAnchor.y-.18,i.cockpitAnchor.z-22),i.bodyGroup.localToWorld(this.tmpLook),n.position.copy(this.tmpPos);const m=i.type==="moto"?.42:.25;this.tmpUp.set(0,1,0).applyAxisAngle(new L(0,0,1),r.bodyRoll*m),this.tmpUp.applyQuaternion(r.quaternion).normalize(),n.up.copy(this.tmpUp),n.lookAt(this.tmpLook);return}if(n.up.set(0,1,0),this.mode==="hood"){this.tmpPos.copy(i.hoodAnchor),i.bodyGroup.localToWorld(this.tmpPos);const g=ft(r.roadSample.curvature*160,-3.5,3.5);this.tmpLook.set(g,i.hoodAnchor.y-.2,i.hoodAnchor.z-26),i.bodyGroup.localToWorld(this.tmpLook),n.position.copy(this.tmpPos),n.lookAt(this.tmpLook);return}const d=r.roadSample.tunnelFactor>.05||r.roadSample.portalDist>-16?1:0;if(this.smoothedTunnelBlend=Ot(this.smoothedTunnelBlend,d,1-Math.exp(-5.5*o)),this.mode==="orbit"){const g=r.position.clone().add(new L(0,i.type==="coach"?1.85:.95,0)),_=-r.roadSample.heading+this.orbitYaw,m=Ot(this.orbitDistance,Math.min(this.orbitDistance,6.4),this.smoothedTunnelBlend),p=Ot(this.orbitPitch,Math.min(this.orbitPitch,.24),this.smoothedTunnelBlend),y=Math.cos(p)*m,M=Math.sin(p)*m;if(this.tmpPos.set(g.x+Math.sin(_)*y,g.y+M,g.z+Math.cos(_)*y),this.smoothedTunnelBlend>.15){const v=r.roadSample.position.y+4.85;this.tmpPos.y>v&&(this.tmpPos.y=Ot(this.tmpPos.y,v,this.smoothedTunnelBlend))}if(this.tmpLook.copy(g),!this.initialized)this.currentPos.copy(this.tmpPos),this.currentLook.copy(this.tmpLook),this.initialized=!0;else{const v=1-Math.exp(-10*o);this.currentPos.lerp(this.tmpPos,v),this.currentLook.lerp(this.tmpLook,v)}n.position.copy(this.currentPos),n.lookAt(this.currentLook);return}const h=i.chaseOffset.clone();if(this.smoothedTunnelBlend>.01){const g=i.type==="coach"?4.2:2.35,_=i.type==="coach"?9.6:6.2;h.y=Ot(h.y,Math.min(h.y,g),this.smoothedTunnelBlend),h.z=Ot(h.z,Math.min(h.z,_),this.smoothedTunnelBlend)}if(Math.abs(this.chaseGlanceYaw)>.001||Math.abs(this.chaseGlancePitch)>.001){const g=h.length(),_=Math.asin(ft(h.y/g,-.9,.9)),m=ft(_+this.chaseGlancePitch,.08,Ot(.95,.25,this.smoothedTunnelBlend));h.set(Math.sin(this.chaseGlanceYaw)*Math.cos(m)*g,Math.sin(m)*g,Math.cos(this.chaseGlanceYaw)*Math.cos(m)*g)}const u=ft(-r.roadSample.curvature*58,-1.35,1.35)*(1-this.smoothedTunnelBlend*.78);if(h.x+=u,this.tmpPos.copy(h),i.root.localToWorld(this.tmpPos),this.smoothedTunnelBlend>.2){const g=r.roadSample.position.y+4.9;this.tmpPos.y>g&&(this.tmpPos.y=Ot(this.tmpPos.y,g,this.smoothedTunnelBlend))}if(this.tmpLook.copy(i.chaseLookOffset),this.tmpLook.x+=ft(r.roadSample.curvature*140,-3,3),i.root.localToWorld(this.tmpLook),!this.initialized)this.currentPos.copy(this.tmpPos),this.currentLook.copy(this.tmpLook),this.initialized=!0;else{const g=1-Math.exp(-6.5*o),_=1-Math.exp(-9.5*o);this.currentPos.lerp(this.tmpPos,g),this.currentLook.lerp(this.tmpLook,_)}n.position.copy(this.currentPos),n.lookAt(this.currentLook)}}function Gc(s,t,e){const n=As.find(i=>i.id===t)??As[0];return s==="moto"?fg(n,e):s==="coach"?pg(n,e):dg(n,e)}function Ea(s){const t=document.createElement("canvas");t.width=512,t.height=192;const e=t.getContext("2d"),n=new Re(t);n.colorSpace=ze;let i="";const r=(o,a,c,l,f)=>{const d=Math.round(o),h=Math.round(a),u=Math.round(l*12),g=`${d}|${h}|${c?1:0}|${u}|${f?1:0}`;if(g===i)return;i=g,e.fillStyle="#090d10",e.fillRect(0,0,512,192),e.strokeStyle="rgba(220, 232, 236, 0.14)",e.lineWidth=3,e.beginPath(),e.roundRect(8,8,496,176,36),e.stroke();const _=(m,p,y,M,v)=>{e.strokeStyle="rgba(255,255,255,0.12)",e.lineWidth=10,e.lineCap="round",e.beginPath(),e.arc(m,p,y,Math.PI*.78,Math.PI*2.22),e.stroke(),e.strokeStyle=v,e.beginPath(),e.arc(m,p,y,Math.PI*.78,Math.PI*(.78+1.44*Math.min(1,Math.max(0,M)))),e.stroke()};_(118,102,54,o/145,s),_(394,102,54,.18+l*.82,"#69b87a"),e.fillStyle="#f2f4f2",e.textAlign="center",e.textBaseline="middle",e.font='600 44px "Barlow Semi Condensed", sans-serif',e.fillText(String(d),118,96),e.fillStyle="#9aa8ae",e.font='500 15px "Barlow", sans-serif',e.fillText("KM/H",118,130),e.fillStyle="#f2f4f2",e.font='600 32px "Barlow Semi Condensed", sans-serif',e.fillText(String(h),394,96),e.fillStyle="#9aa8ae",e.font='500 15px "Barlow", sans-serif',e.fillText("ALT M",394,128),e.fillStyle="#8fa0a8",e.font='600 16px "Barlow", sans-serif',e.fillText("台14甲 · WULING",256,56),c?(e.fillStyle="rgba(232, 168, 37, 0.18)",e.strokeStyle="#e8a825",e.lineWidth=2,e.beginPath(),e.roundRect(190,82,132,34,17),e.fill(),e.stroke(),e.fillStyle="#f5c242",e.font='600 15px "Barlow", sans-serif',e.fillText("AUTOSTEER",256,100)):(e.fillStyle="rgba(240, 244, 242, 0.08)",e.beginPath(),e.roundRect(198,82,116,34,17),e.fill(),e.fillStyle="#a9b4b8",e.font='500 15px "Barlow", sans-serif',e.fillText("MANUAL",256,100)),e.fillStyle=f?"#64b8ff":"rgba(255,255,255,0.22)",e.font='600 14px "Barlow", sans-serif',e.fillText(f?"HEADLIGHTS ON":"LIGHTS AUTO",256,146),n.needsUpdate=!0};return r(0,3e3,!0,.3,!1),{texture:n,update:r}}function Vl(s,t="#f4f5f2",e="#161a1e"){const n=document.createElement("canvas");n.width=256,n.height=96;const i=n.getContext("2d");i.fillStyle=t,i.fillRect(0,0,256,96),i.strokeStyle="#20262b",i.lineWidth=5,i.strokeRect(4,4,248,88),i.fillStyle=e,i.font='700 48px "Barlow Semi Condensed", sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(s,128,52);const r=new Re(n);return r.colorSpace=ze,r}function Tr(s,t,e,n){const i=new ee,r=new Ue(s,s,t,24);r.rotateZ(Math.PI*.5);const o=new xt(r,e);o.castShadow=!0;const a=new Ue(s*.64,s*.64,t+.015,16);a.rotateZ(Math.PI*.5);const c=new xt(a,n),l=new Wt(t+.024,s*1.12,s*.14);for(let f=0;f<3;f++){const d=new xt(l,e);d.rotation.x=f/3*Math.PI,i.add(d)}return i.add(o,c),i}function Aa(s,t,e,n,i){const r=new xd(16773590,0,110,Math.PI*.27,.58,1.35);r.position.set(0,1.05,-1.8);const o=new ye;o.position.set(0,-1.4,-28),s.add(r,o),r.target=o;const a=new Be(n,i);a.rotateX(-Math.PI*.5);const c=new fi({map:t.headlightBeam,color:new B("#fff4dc"),transparent:!0,opacity:0,blending:_r,depthWrite:!1}),l=new xt(a,c);l.position.set(0,.14,-i*.5-1.45),l.renderOrder=4,s.add(l);const f=new Tl({map:t.lightGlow,color:new B("#fff2d4"),transparent:!0,opacity:0,blending:_r,depthWrite:!1});for(const d of e){const h=new Ru(f);h.position.copy(d),h.scale.set(.85,.85,.85),s.add(h)}return{spot:r,beamMat:c,spriteMat:f,dispose:()=>{a.dispose(),c.dispose(),f.dispose()}}}function dg(s,t){const e=new ee,n=new ee,i=new ee,r=new ee;e.add(n),n.add(i,r);const o=new Nt({color:new B(s.hex),metalness:s.metalness,roughness:s.roughness}),a=new Nt({color:"#171b1f",roughness:.55,metalness:.25}),c=new Nt({color:"#1b242c",roughness:.1,metalness:.82,transparent:!0,opacity:.88}),l=new Nt({color:"#1d2023",roughness:.86,metalness:.05}),f=new Nt({color:"#cfd5dc",roughness:.26,metalness:.84}),d=new Nt({color:"#ffffff",emissive:"#fff3d6",emissiveIntensity:.6,roughness:.15}),h=new Nt({color:"#9c1616",emissive:"#ff2424",emissiveIntensity:.45,roughness:.2}),u=new qi;u.moveTo(-2.06,.34),u.lineTo(-2.12,.88),u.quadraticCurveTo(-1.85,.96,-1.1,.95),u.lineTo(.88,.92),u.quadraticCurveTo(1.6,.84,2.08,.64),u.quadraticCurveTo(2.18,.52,2.12,.32),u.lineTo(-2.06,.34);const g=new hi(u,{depth:1.72,bevelEnabled:!0,bevelThickness:.09,bevelSize:.07,bevelSegments:4});g.translate(0,0,-.86),g.rotateY(Math.PI*.5);const _=new xt(g,o);_.castShadow=!0,_.receiveShadow=!0,i.add(_);const m=new qi;m.moveTo(-1.62,.92),m.quadraticCurveTo(-.88,1.35,-.15,1.36),m.quadraticCurveTo(.38,1.34,.86,.92),m.lineTo(-1.62,.92);const p=new hi(m,{depth:1.24,bevelEnabled:!0,bevelThickness:.1,bevelSize:.06,bevelSegments:4});p.translate(0,0,-.62),p.rotateY(Math.PI*.5);const y=new xt(p,o);y.castShadow=!0,i.add(y);const M=new xt(new Wt(1.44,.28,.24),a);M.position.set(0,.38,2.14);const v=new xt(new Wt(1.82,.18,3.85),a);v.position.set(0,.32,.02),i.add(M,v);const T=new xt(new Be(1.12,.62),c);T.position.set(0,1.15,1.26),T.rotation.x=-.96,i.add(T);const b=new xt(new Be(1.16,.68),c);b.position.set(0,1.14,-.62),b.rotation.x=-.88,b.rotation.y=Math.PI,i.add(b);for(const tt of[-1,1]){const gt=new xt(new Be(1.52,.29),c);gt.position.set(tt*.725,1.12,.18),gt.rotation.y=tt*Math.PI*.5,i.add(gt)}for(const tt of[-1,1]){const gt=new xt(new Wt(.22,.055,.12),a);gt.position.set(tt*.94,.96,-.52);const zt=new xt(new Wt(.18,.11,.15),o);zt.position.set(tt*1.03,.98,-.5),i.add(gt,zt)}for(const tt of[-1,1]){const gt=new xt(new Wt(.42,.085,.12),d);gt.position.set(tt*.64,.68,-2.14),gt.rotation.y=tt*-.18,i.add(gt)}const R=new xt(new Wt(1.66,.14,.08),a);R.position.set(0,.82,2.2),i.add(R);for(const tt of[-1,1]){const gt=new xt(new Wt(.52,.085,.05),h);gt.position.set(tt*.54,.82,2.23),i.add(gt)}const E=new xt(new Ue(.055,.055,.03,16),f);E.rotation.x=Math.PI*.5,E.position.set(0,.82,2.24),i.add(E);const S=Vl("TW-3275","#f5d238","#15181c"),x=new Nt({map:S,roughness:.42}),A=new xt(new Be(.54,.19),x);A.position.set(0,.57,2.245),i.add(A);const I=[],U=[],k=[{x:-.89,z:-1.34,front:!0},{x:.89,z:-1.34,front:!0},{x:-.9,z:1.32,front:!1},{x:.9,z:1.32,front:!1}];for(const tt of k){const gt=new ee;gt.position.set(tt.x,.35,tt.z);const zt=Tr(.35,.24,l,f);gt.add(zt),n.add(gt),tt.front&&I.push(gt),U.push(zt)}const P=Ea("#5bc4f5"),F=new Nt({color:"#15191d",roughness:.78}),H=new xt(new Wt(1.56,.34,.52),F);H.position.set(0,.82,-.78),r.add(H);const z=new xt(new Wt(1.52,.06,1.05),o);z.position.set(0,.85,-1.55),z.rotation.x=.08,r.add(z);const W=new fi({map:P.texture}),V=new xt(new Be(.42,.155),W);V.position.set(-.34,.95,-.62),V.rotation.x=-.18,r.add(V);const J=new ee;J.position.set(-.34,.92,-.36),J.rotation.x=-.34;const st=new xt(new Rr(.165,.02,10,28),a),Ct=new xt(new Ue(.05,.05,.035,14),a);Ct.rotation.x=Math.PI*.5;const $=new xt(new Wt(.3,.028,.02),f),ct=new xt(new Wt(.032,.14,.02),f);ct.position.y=-.08,J.add(st,Ct,$,ct),r.add(J);for(const tt of[-1,1]){const gt=new xt(new Wt(.065,.58,.075),a);gt.position.set(tt*.74,1.15,-.58),gt.rotation.x=.62,gt.rotation.z=tt*.14,r.add(gt)}r.visible=!1;const mt=Aa(n,t,[new L(-.64,.66,-2.2),new L(.64,.66,-2.2)],7.8,38);return{type:"coupe",root:e,bodyGroup:n,cockpitGroup:r,exteriorGroup:i,steeringWheel:J,frontWheelPivots:I,spinningWheels:U,cockpitAnchor:new L(-.34,1.13,.04),hoodAnchor:new L(0,1.14,-.92),chaseOffset:new L(0,2.25,5.75),chaseLookOffset:new L(0,1.05,-8),halfWidth:1.02,setPaint:tt=>{o.color.set(tt.hex),o.metalness=tt.metalness,o.roughness=tt.roughness},setLights:(tt,gt,zt)=>{const Ft=tt?1:0,Xt=.55+zt*1.15;d.emissiveIntensity=tt?2.4:.25,mt.spot.intensity=Ft*(24+zt*78),mt.beamMat.opacity=Ft*(.28+zt*.52),mt.spriteMat.opacity=Ft*(.42+zt*.45),h.emissiveIntensity=gt?3.2:tt?1.25*Xt:.25},updateDashboard:P.update,setCockpitViewMode:tt=>{r.visible=tt,i.visible=!tt},dispose:()=>{mt.dispose(),P.texture.dispose(),S.dispose()}}}function fg(s,t){const e=new ee,n=new ee,i=new ee,r=new ee;e.add(n),n.add(i,r);const o=new Nt({color:new B(s.hex),metalness:s.metalness,roughness:s.roughness}),a=new Nt({color:"#14181c",roughness:.48,metalness:.35}),c=new Nt({color:"#121820",roughness:.08,metalness:.85,transparent:!0,opacity:.9}),l=new Nt({color:"#1b1e21",roughness:.86}),f=new Nt({color:"#d7dce2",roughness:.28,metalness:.82}),d=new Nt({color:"#ffffff",emissive:"#fff4da",emissiveIntensity:.8}),h=new Nt({color:"#9e1616",emissive:"#ff2626",emissiveIntensity:.5}),u=new qi;u.moveTo(-.96,.46),u.lineTo(-1.08,.96),u.quadraticCurveTo(-.68,1.06,-.12,1.38),u.quadraticCurveTo(.48,1.44,.92,.96),u.quadraticCurveTo(1.22,.72,1.15,.44),u.lineTo(-.96,.46);const g=new hi(u,{depth:.44,bevelEnabled:!0,bevelThickness:.15,bevelSize:.09,bevelSegments:4});g.translate(0,0,-.22),g.rotateY(Math.PI*.5);const _=g.attributes.position;for(let W=0;W<_.count;W++){const V=_.getZ(W);if(V>.2){const J=1-Math.min(.42,(V-.2)*.36);_.setX(W,_.getX(W)*J)}}g.computeVertexNormals();const m=new xt(g,o);m.castShadow=!0,i.add(m);const p=new $i(.42,18,14);p.scale(.88,1.04,1.52);const y=new xt(p,c);y.position.set(0,1.18,-.16),i.add(y);const M=new xt(new Wt(.3,.1,.08),d);M.position.set(0,.76,-1.24);const v=new xt(new Wt(.24,.46,.08),a);v.position.set(0,.76,1.15);const T=new xt(new Wt(.22,.1,.05),h);T.position.set(0,.94,1.19),i.add(M,v,T);const b=new ee;b.position.set(0,.34,-.84);const R=Tr(.34,.19,l,f);b.add(R);const E=Tr(.35,.24,l,f);E.position.set(0,.35,.82),n.add(b,E);const S=Ea("#38c7f4"),x=new Nt({color:"#252c34",roughness:.45,metalness:.38}),A=new xt(new Wt(.76,.24,.22),x);A.position.set(0,.995,-.88),A.rotation.x=-.24,r.add(A);const I=new xt(new Wt(.72,.032,.18),x);I.position.set(0,1.115,-.84),I.rotation.x=-.14,r.add(I);const U=new fi({map:S.texture}),k=new xt(new Be(.56,.21),U);k.position.set(0,1.03,-.755),k.rotation.x=-.2,r.add(k);const P=new Nt({color:"#88a8be",emissive:"#3b5266",emissiveIntensity:.32,roughness:.08,metalness:.88});for(const W of[-1,1]){const V=new xt(new Wt(.32,.032,.045),x);V.position.set(W*.46,.99,-.82),V.rotation.z=W*.34;const J=new xt(new Wt(.19,.105,.038),x);J.position.set(W*.62,1.075,-.8),J.rotation.y=W*-.18;const st=new xt(new Be(.16,.08),P);st.position.set(W*.62,1.075,-.778),st.rotation.y=W*-.18,r.add(V,J,st)}const F=new ee;F.position.set(0,.84,-.64);const H=new xt(new Ue(.018,.018,.56,10),x);H.rotation.z=Math.PI*.5,F.add(H),r.add(F),r.visible=!1;const z=Aa(n,t,[new L(0,.76,-1.3)],6.6,40);return{type:"moto",root:e,bodyGroup:n,cockpitGroup:r,exteriorGroup:i,steeringWheel:F,frontWheelPivots:[b],spinningWheels:[R,E],cockpitAnchor:new L(0,1.21,-.1),hoodAnchor:new L(0,1.12,-.85),chaseOffset:new L(0,1.85,4.35),chaseLookOffset:new L(0,.92,-8),halfWidth:.62,setPaint:W=>{o.color.set(W.hex),o.metalness=W.metalness,o.roughness=W.roughness},setLights:(W,V,J)=>{const st=W?1:0;d.emissiveIntensity=W?2.6:.25,z.spot.intensity=st*(26+J*82),z.beamMat.opacity=st*(.34+J*.54),z.spriteMat.opacity=st*(.45+J*.45),h.emissiveIntensity=V?3.2:W?1.35:.25},updateDashboard:S.update,setCockpitViewMode:W=>{r.visible=W,i.visible=!W},dispose:()=>{z.dispose(),S.texture.dispose()}}}function pg(s,t){const e=new ee,n=new ee,i=new ee,r=new ee;e.add(n),n.add(i,r);const o=new Nt({color:new B(s.hex),metalness:s.metalness*.7,roughness:s.roughness+.06}),a=new Nt({color:"#1a1f24",roughness:.55}),c=new Nt({color:"#1b2024",emissive:"#f5b868",emissiveIntensity:0,roughness:.1,metalness:.75}),l=new Nt({color:"#1d2023",roughness:.88}),f=new Nt({color:"#cfd6dc",roughness:.3,metalness:.8}),d=new Nt({color:"#ffffff",emissive:"#fff2d0",emissiveIntensity:.6}),h=new Nt({color:"#9c1616",emissive:"#ff2222",emissiveIntensity:.4}),u=new qi;u.moveTo(-4.7,.5),u.lineTo(-4.75,3.15),u.quadraticCurveTo(-4.65,3.35,-4.35,3.35),u.lineTo(3.95,3.35),u.quadraticCurveTo(4.65,3.32,4.78,2.55),u.lineTo(4.85,.85),u.quadraticCurveTo(4.82,.5,4.5,.5),u.lineTo(-4.7,.5);const g=new hi(u,{depth:2.26,bevelEnabled:!0,bevelThickness:.12,bevelSize:.1,bevelSegments:3});g.translate(0,0,-1.13),g.rotateY(Math.PI*.5);const _=new xt(g,o);_.castShadow=!0,_.receiveShadow=!0,i.add(_);const m=new xt(new Wt(1.5,.24,3.2),o);m.position.set(0,3.52,-.4),i.add(m);const p=new xt(new Wt(2.34,1.85,.18),c);p.position.set(0,2.22,-4.84),p.rotation.x=.08;const y=new xt(new Wt(2.54,1.28,7.6),c);y.position.set(0,2.38,-.2);const M=new xt(new Wt(2.42,.26,9.2),a);M.position.set(0,.52,0),i.add(p,y,M);for(const V of[-1,1]){const J=new xt(new Wt(.16,.42,.18),a);J.position.set(V*1.42,2.35,-4.75);const st=new xt(new Wt(.28,.06,.08),a);st.position.set(V*1.32,2.52,-4.7),i.add(J,st)}for(const V of[-1,1]){const J=new xt(new Wt(.45,.14,.1),d);J.position.set(V*.84,.92,-4.92);const st=new xt(new Wt(.42,.22,.08),h);st.position.set(V*.92,1.15,4.84),i.add(J,st)}const v=Vl("KKB-3275","#f3f4f2","#171c22"),T=new Nt({map:v,roughness:.45}),b=new xt(new Be(.62,.22),T);b.position.set(0,.88,4.86),i.add(b);const R=[],E=[],S=[{x:-1.16,z:-2.85,front:!0},{x:1.16,z:-2.85,front:!0},{x:-1.16,z:2.55,front:!1},{x:1.16,z:2.55,front:!1}];for(const V of S){const J=new ee;J.position.set(V.x,.5,V.z);const st=Tr(.5,.34,l,f);J.add(st),n.add(J),V.front&&R.push(J),E.push(st)}const x=Ea("#e8a825"),A=new Nt({color:"#1b2024",roughness:.78}),I=new xt(new Wt(2.32,.38,.72),A);I.position.set(0,1.72,-4.42),r.add(I);const U=new fi({map:x.texture}),k=new xt(new Be(.48,.18),U);k.position.set(-.62,1.92,-4.34),k.rotation.x=-.35,r.add(k);const P=new ee;P.position.set(-.62,1.88,-3.96),P.rotation.x=-.78;const F=new xt(new Rr(.22,.022,10,28),a),H=new xt(new Wt(.42,.032,.02),a);P.add(F,H),r.add(P);const z=new xt(new Wt(2.38,.18,.36),a);z.position.set(0,2.86,-4.45),r.add(z);for(const V of[-1,1]){const J=new xt(new Wt(.09,1.25,.09),a);J.position.set(V*1.14,2.34,-4.46),r.add(J)}r.visible=!1;const W=Aa(n,t,[new L(-.84,.92,-5),new L(.84,.92,-5)],9.2,44);return W.spot.position.set(0,1.25,-4.6),W.spot.target.position.set(0,-1.6,-34),{type:"coach",root:e,bodyGroup:n,cockpitGroup:r,exteriorGroup:i,steeringWheel:P,frontWheelPivots:R,spinningWheels:E,cockpitAnchor:new L(-.62,2.32,-3.55),hoodAnchor:new L(0,2.1,-4.85),chaseOffset:new L(0,4.1,10.6),chaseLookOffset:new L(0,1.9,-10),halfWidth:1.28,setPaint:V=>{o.color.set(V.hex),o.metalness=V.metalness*.7,o.roughness=V.roughness+.06},setLights:(V,J,st)=>{const Ct=V?1:0;d.emissiveIntensity=V?2.4:.25,W.spot.intensity=Ct*(30+st*88),W.beamMat.opacity=Ct*(.3+st*.52),W.spriteMat.opacity=Ct*(.45+st*.45),h.emissiveIntensity=J?3.2:V?1.3:.25,c.emissiveIntensity=V?.14+st*.34:0},updateDashboard:x.update,setCockpitViewMode:V=>{r.visible=V,i.visible=!V},dispose:()=>{W.dispose(),x.texture.dispose(),v.dispose()}}}const Ni=2500;class Wl{noise;seedInt;p0;p1;p2;p3;constructor(t){this.seedInt=Zi(t),this.noise=new ca(this.seedInt);const e=Rs(this.seedInt^1013904242);this.p0=e()*Math.PI*2,this.p1=e()*Math.PI*2,this.p2=e()*Math.PI*2,this.p3=e()*Math.PI*2}hash2(t,e){let n=Math.imul(t,374761393)^Math.imul(e,668265263)^this.seedInt;n=Math.imul(n^n>>>13,1274126177);const i=((n^n>>>16)>>>0)/4294967296;let r=Math.imul(t,1274126177)^Math.imul(e,374761393)^this.seedInt+2654435769;r=Math.imul(r^r>>>13,668265263);const o=((r^r>>>16)>>>0)/4294967296;return[i,o]}worleyEdge(t,e){const n=Math.floor(t),i=Math.floor(e);let r=1e9,o=1e9;for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const l=n+c,f=i+a,[d,h]=this.hash2(l,f),u=l+.16+d*.68,g=f+.16+h*.68,_=u-t,m=g-e,p=Math.sqrt(_*_+m*m);p<r?(o=r,r=p):p<o&&(o=p)}return ft(o-r,0,1.2)}getMainRiverInfo(t){const e=Math.sin(t*.00115+this.p0)*185+Math.cos(t*.00245+this.p1)*72+Math.sin(t*.0048+this.p2)*24,n=Math.cos(t*.00115+this.p0)*(185*.00115)-Math.sin(t*.00245+this.p1)*(72*.00245)+Math.cos(t*.0048+this.p2)*(24*.0048),i=Math.cos(t*.0019+.16),r=Math.sin(t*9e-4+this.p3)*.12,o=ft(.5+.5*i+r,0,1),a=Vt(.22,.8,1-o),c=Ot(340,288,a)+Math.sin(t*6e-4+this.p1)*10,l=Math.sin(t*.0155+this.p2)*(14*a),f=e+l;return{valleyCenterX:e,valleySlopeX:n,streamCenterX:f,uFactor:a,riverBedY:c}}sampleMacroBase(t,e){const n=this.getMainRiverInfo(e),i=1/Math.sqrt(1+n.valleySlopeX*n.valleySlopeX),r=(t-n.valleyCenterX)*i,o=Math.abs(r),a=Math.abs((t-n.streamCenterX)*i),c=this.noise.fbm(t*.002+9.4,e*.002-14.1,3)*28,l=Math.max(0,o+c*Vt(16,80,o)),d=ft(l/275,0,1.35),h=Math.min(1.22,Math.pow(d,1.05)),u=28,g=250,_=Math.max(0,l-u),m=ft(_/g,0,1),p=Vt(0,u,l)*.014,y=1-Math.pow(1-Math.pow(m,1.8),1.6),M=Math.min(1.18,p+y*1.04),v=Ot(h,M,n.uFactor),T=this.noise.fbm(t*7e-4+13.7,e*7e-4-9.2,3)*130,b=this.noise.fbm(t*7e-4-21.4,e*7e-4+17.8,3)*130,R=t+T,E=e+b,S=this.noise.ridged(R*.001,E*.001,4),x=this.noise.ridged(R*.0024-3.2,E*.0024+6.7,3),A=this.noise.fbm(R*.0048,E*.0048,3),I=(S*42+x*18+A*11)*Vt(.08,.55,v),U=Vt(260,880,o)*(48+S*68),k=this.worleyEdge(R*.0019+5.7,E*.0019-3.9),P=Vt(u*n.uFactor+20,u*n.uFactor+90,o),H=Math.pow(ft(1-k/.22,0,1),1.3)*P*(15+S*13),z=Ot(2.4,5.5,n.uFactor),W=Vt(z*1.45,z*.35,a),V=Vt(.02,.003,k)*P*.88,J=ft(Math.max(W,V),0,1),st=W*Ot(2,2.5,n.uFactor)+V*1.4,Ct=n.uFactor*Vt(u+14,u-4,o)*(1-W*.7),$=Ot(104,118,n.uFactor),ct=n.riverBedY+v*$+I+U-H-st,mt=ft(S*.62+x*.38,0,1);return{y:ct,streamMask:J,uFactor:n.uFactor,alluvialFloorMask:Ct,ridgeMask:mt,signedMainRiverDist:r,mainRiverBedY:n.riverBedY,absValleyDist:o}}sample(t,e){const n=this.sampleMacroBase(t,e),i=16,r=this.sampleMacroBase(t+i,e).y,o=this.sampleMacroBase(t,e+i).y,a=(r-n.y)/i,c=(o-n.y)/i,l=Math.hypot(a,c),f=Vt(.14,.42,l)*(1-n.alluvialFloorMask*.92)*(1-n.streamMask);let d=0,h=0;if(f>.01&&l>.02){const g=-a/l,_=-c/l,m=-_,p=g,y=t*m+e*p,M=t*g+e*_,v=this.noise.fbm(t*.0085+3.1,e*.0085-5.7,2)*26,T=(y+v)*.075+Math.sin(M*.018)*.9,b=1-Math.abs(Math.sin(T)),R=Math.pow(1-b,1.65),E=this.noise.fbm(t*.019-11.2,e*.019+8.4,2)*11,S=(y*2.05+M*.42+E)*.088,x=1-Math.abs(Math.sin(S)),A=Math.pow(1-x,1.8)*(.35+.65*R);h=ft((R*.68+A*.32)*f,0,1),d=(R*3.8+A*1.5)*f}const u=this.noise.fbm(t*.019,e*.019,2)*(1.1+.9*(1-n.alluvialFloorMask));return{y:n.y-d+u,streamMask:n.streamMask,uFactor:n.uFactor,alluvialFloorMask:n.alluvialFloorMask,gullyMask:h,ridgeMask:n.ridgeMask,signedMainRiverDist:n.signedMainRiverDist,mainRiverBedY:n.mainRiverBedY}}sampleHeight(t,e){return this.sample(t,e).y}}const mg=7.4,Ce=mg*.5,vr=Ce*.5,or=["合歡隧道","碧綠隧道","大禹嶺隧道","松雪隧道","雲嶺隧道","關原隧道","翠峰隧道","鳶峰隧道"],Le=6,gg=new L(0,1,0);class Hc{tectonic;tunnels=[];nodes=[];rng;originOffsetIndex=40;finalizedNodeCount=0;nextTunnelSearchS=320;tunnelCounter=0;constructor(t){this.tectonic=new Wl(t),this.rng=Rs(Zi(t)^1367130551),this.initNodes()}desiredFlankTarget(t){const e=this.tectonic.getMainRiverInfo(t),n=Ot(72,102,e.uFactor),i=e.valleyCenterX-n,r=e.riverBedY+Ot(29,25,e.uFactor);return{targetX:i,targetY:r,uFactor:e.uFactor}}initNodes(){const t=this.tectonic.getMainRiverInfo(0);let e=t.valleyCenterX-72,n=ft(Math.atan(-t.valleySlopeX),-.6,.6),i=1/0;for(let _=48;_<=125;_+=5){const m=t.valleyCenterX-_,p=this.tectonic.sample(m,0),y=this.tectonic.sampleHeight(m-20,0),M=this.tectonic.sampleHeight(m+20,0),v=this.tectonic.sampleHeight(m,-24),T=this.tectonic.sampleHeight(m,24),b=(M-y)/40,R=(T-v)/48,E=-b,S=Math.abs(E-.38)*180,x=p.y-t.riverBedY,A=Math.abs(x-29)*1.4,I=p.alluvialFloorMask*240+p.streamMask*500;let U=Math.atan2(-R,-b);Math.cos(U)<0&&(U+=Math.PI),U=ft(Math.atan2(Math.sin(U),Math.cos(U)),-.62,.62);const k=Math.abs((this.tectonic.sampleHeight(m+Math.sin(U)*40,-Math.cos(U)*40)-p.y)/40),P=S+A+k*160+I;P<i&&(i=P,e=m,n=U)}const r=this.tectonic.sample(e,0),o=Math.cos(n),a=Math.sin(n),c=this.tectonic.sampleHeight(e-o*20,-a*20),l=this.tectonic.sampleHeight(e+o*20,a*20),f=ft((c-l)/9,-1,1),d={s:0,x:e,y:r.y+.35,z:0,terrainY:r.y,heading:n,curvature:0,grade:0,cliffSide:f,bridgeFactor:0,tunnelFactor:0,portalDist:-999,uFactor:r.uFactor},h=[];let u=d,g=0;for(let _=1;_<=this.originOffsetIndex;_++){const m=u.z+Math.cos(u.heading)*Le,p=u.x-Math.sin(u.heading)*Le,y=this.tectonic.sample(p,m),M=ft((y.y+.35-u.y)/36,-.065,.065);g=Ot(g,M,.25);const v=u.y+g*Le,T={s:-_*Le,x:p,y:v,z:m,terrainY:y.y,heading:u.heading,curvature:0,grade:-g,cliffSide:u.cliffSide,bridgeFactor:Vt(6.8,12,v-y.y),tunnelFactor:0,portalDist:-999,uFactor:y.uFactor};h.push(T),u=T}h.reverse(),this.nodes.push(...h,d),this.finalizedNodeCount=1,this.ensureGeneratedTo(2400)}tryCommitMountainTunnel(){const t=this.nodes[this.nodes.length-1],e=1.14,n=[-.42,-.54,-.32,-.66],i=44;for(const r of n){const o=[];let a=t.x,c=t.y,l=t.z,f=t.heading,d=t.curvature,h=ft(t.grade,-.045,.045);const u=this.tectonic.getMainRiverInfo(l-160),g=ft(Math.atan(-u.valleySlopeX)+.14,-.78,.78),_=ft(t.heading+r,-e,e);for(let T=1;T<=i;T++){const b=T/i;let R;b<.28?R=Ot(t.heading,_,Vt(0,.28,b)):b<.58?R=_:R=Ot(_,ft(g+.28,-e,e),Vt(.58,1,b));const E=ft((R-f)/36,-.0135,.0135);d+=ft(E-d,-.0014,.0014);const S=ft(f+d*Le,-e,e),x=(f+S)*.5,A=a+Math.sin(x)*Le,I=l-Math.cos(x)*Le,U=this.tectonic.sample(A,I),k=this.desiredFlankTarget(I).targetY,P=ft((k-c)/280,-.04,.04);h+=ft(P-h,-.0035,.0035);const F=ft(c+h*Le,185,810);o.push({s:t.s+T*Le,x:A,y:F,z:I,terrainY:U.y,heading:S,curvature:d,grade:h,uFactor:U.uFactor}),a=A,c=F,l=I,f=S}let m=-1,p=-1,y=0,M=!1;for(let T=3;T<o.length-4;T++){const b=o[T].terrainY-o[T].y;if(b>=7.6)m<0&&(m=T),p=T,b>y&&(y=b);else if(m>=0){M=!0;break}}const v=p-m;if(M&&m>=3&&p>m&&v>=11&&v<=28&&y>=11.2&&p+3<o.length&&o[p+3].terrainY-o[p+3].y<5.5){const T=o[m].s,b=o[p].s,R=b-T,E=++this.tunnelCounter,S=or[(E-1)%or.length];this.tunnels.push({id:E,name:S,sEnter:T,sExit:b,length:R});const x=Math.min(o.length-1,p+3);for(let A=0;A<=x;A++){const I=o[A],U=A>=m&&A<=p,k=I.s-T,P=b-I.s,F=U?Math.min(k,P):-Math.min(Math.abs(k),Math.abs(P)),H=Math.cos(I.heading),z=Math.sin(I.heading),W=this.tectonic.sampleHeight(I.x-H*20,I.z-z*20),V=this.tectonic.sampleHeight(I.x+H*20,I.z+z*20),J=this.nodes[this.nodes.length-1],st=Ot(J.cliffSide,ft((W-V)/9,-1,1),.16),Ct=I.y-I.terrainY,$=U?0:Ot(J.bridgeFactor,Vt(6.8,12,Ct),.25);this.nodes.push({s:I.s,x:I.x,y:I.y,z:I.z,terrainY:I.terrainY,heading:I.heading,curvature:I.curvature,grade:I.grade,cliffSide:st,bridgeFactor:$,tunnelFactor:U?1:0,portalDist:F,uFactor:I.uFactor})}return this.nextTunnelSearchS=b+600+this.rng()*240,!0}}return!1}smoothUnfinalizedTail(){const e=Math.max(this.finalizedNodeCount,2),n=this.nodes.length-2;if(n-e<4)return;const i=6,r=new Float64Array(this.nodes.length),o=new Float64Array(this.nodes.length),a=new Float64Array(this.nodes.length);for(let d=0;d<i;d++){for(let h=e;h<=n;h++){if(h===this.originOffsetIndex){r[h]=this.nodes[h].x,o[h]=this.nodes[h].y,a[h]=this.nodes[h].z;continue}const u=this.nodes[h-1],g=this.nodes[h],_=this.nodes[h+1];r[h]=u.x*.24+g.x*.52+_.x*.24,o[h]=u.y*.26+g.y*.48+_.y*.26,a[h]=u.z*.24+g.z*.52+_.z*.24}for(let h=e;h<=n;h++)this.nodes[h].x=r[h],this.nodes[h].y=o[h],this.nodes[h].z=a[h]}for(let d=Math.max(1,e-1);d<=n;d++){const h=this.nodes[d-1],u=this.nodes[d],g=this.nodes[d+1],_=g.x-h.x,m=g.y-h.y,p=g.z-h.z,y=Math.hypot(_,p)||1;u.heading=Math.atan2(_,-p),u.grade=ft(m/y,-.072,.072),u.terrainY=this.tectonic.sampleHeight(u.x,u.z),u.bridgeFactor=u.tunnelFactor>.5?0:Vt(6.2,11.2,u.y-u.terrainY)}for(let d=Math.max(2,e-1);d<=n-1;d++){const h=this.nodes[d-1],u=this.nodes[d],g=this.nodes[d+1];let _=g.heading-h.heading;for(;_>Math.PI;)_-=Math.PI*2;for(;_<-Math.PI;)_+=Math.PI*2;const m=Math.hypot(g.x-h.x,g.z-h.z)||Le*2;u.curvature=ft(_/m,-.018,.018)}for(let d=0;d<2;d++)for(let h=e;h<=n;h++)this.nodes[h].tunnelFactor>.5||(this.nodes[h].bridgeFactor=this.nodes[h-1].bridgeFactor*.25+this.nodes[h].bridgeFactor*.5+this.nodes[h+1].bridgeFactor*.25);const c=Math.max(this.finalizedNodeCount,this.nodes.length-26);let l=-1,f=0;for(let d=Math.max(e,this.originOffsetIndex+10);d<=c;d++){const h=this.nodes[d],u=h.terrainY-h.y;if(h.tunnelFactor<.5&&u>=8.2)l<0?(l=d,f=u):u>f&&(f=u);else if(l>=0){const g=d-1;if(g-l>=8&&f>=10.5){const m=this.nodes[l].s,p=this.nodes[g].s;if(!this.tunnels.some(M=>!(p+24<M.sEnter||m-24>M.sExit))){const M=++this.tunnelCounter,v=or[(M-1)%or.length];this.tunnels.push({id:M,name:v,sEnter:m,sExit:p,length:p-m});for(let T=Math.max(1,l-5);T<=Math.min(this.nodes.length-1,g+5);T++){const b=this.nodes[T];if(T>=l&&T<=g)b.tunnelFactor=1,b.bridgeFactor=0,b.portalDist=Math.min(b.s-m,p-b.s);else if(b.tunnelFactor<.5){const E=-Math.min(Math.abs(b.s-m),Math.abs(p-b.s));E>b.portalDist&&(b.portalDist=E)}}}}l=-1,f=0}}this.finalizedNodeCount=l>=0?Math.max(this.finalizedNodeCount,l-6):c}ensureGeneratedTo(t){const a=t+520;let c=!1;for(;this.nodes[this.nodes.length-1].s<a;){c=!0;const l=this.nodes[this.nodes.length-1],f=l.s+Le;if(f>=this.nextTunnelSearchS&&l.bridgeFactor<.15){if(this.tryCommitMountainTunnel())continue;this.nextTunnelSearchS=f+36}let d=l.heading,h=1/0;for(let J=-10;J<=10;J++){const st=J*.09,Ct=ft(l.heading+st,-1.18,1.18),$=Math.sin(Ct),ct=Math.cos(Ct),mt=l.x+$*36,tt=l.z-ct*36,gt=l.x+$*78,zt=l.z-ct*78,Ft=l.x+$*135,Xt=l.z-ct*135,qt=this.tectonic.sample(mt,tt),Yt=this.tectonic.sample(gt,zt),N=this.tectonic.sample(Ft,Xt),fe=this.desiredFlankTarget(zt),lt=this.desiredFlankTarget(Xt),ut=Math.max(0,qt.y-(l.y+3))*4.2,rt=Math.max(0,Yt.y-(l.y+5.8))*2.6,Tt=Math.max(0,l.y-4.5-qt.y)*2.2,ot=Math.max(0,l.y-8-Yt.y)*1.4,D=Math.abs(qt.y-l.y)*1.45,w=Math.abs(Yt.y-Ot(l.y,fe.targetY,.3))*.95,O=Math.abs(N.y-lt.targetY)*.45,Z=Math.abs(gt-fe.targetX)*.28,K=Math.abs(Ft-lt.targetX)*.22,Y=qt.alluvialFloorMask*240+Yt.alluvialFloorMask*180+(qt.streamMask*280+Yt.streamMask*160)+(qt.signedMainRiverDist>-48?(qt.signedMainRiverDist+48)*2.8:0),dt=Math.cos(Ct),it=Math.sin(Ct),ht=this.tectonic.sampleHeight(gt-dt*18,zt-it*18)-this.tectonic.sampleHeight(gt+dt*18,zt+it*18),St=ht>5.5?-30:ht<1.5?26:0,nt=st*st*48,vt=ut+rt+Tt+ot+D+w+O+Z+K+Y+St+nt;vt<h&&(h=vt,d=Ct)}const u=ft((d-l.heading)/46,-.0145,.0145),g=ft(l.curvature+ft(u-l.curvature,-.00125,.00125),-.0145,.0145),_=ft(l.heading+(l.curvature+g)*.5*Le,-1.18,1.18),m=(l.heading+_)*.5,p=l.x+Math.sin(m)*Le,y=l.z-Math.cos(m)*Le,M=this.tectonic.sample(p,y),v=M.y,T=Math.cos(_),b=Math.sin(_),R=this.tectonic.sampleHeight(p-T*20,y-b*20),E=this.tectonic.sampleHeight(p+T*20,y+b*20),S=ft((R-E)/9,-1,1),x=Ot(l.cliffSide,S,.14),A=this.tectonic.sampleHeight(p+Math.sin(_)*32,y-Math.cos(_)*32),I=this.tectonic.sampleHeight(p+Math.sin(_)*68,y-Math.cos(_)*68),U=this.desiredFlankTarget(y),k=v*.36+A*.34+I*.2+U.targetY*.1+.35,P=ft((k-l.y)/54,-.068,.068),F=ft(l.grade+ft(P-l.grade,-.0038,.0038),-.068,.068),H=ft(l.y+F*Le,185,825),z=H-v,W=Vt(6.2,11.2,z),V=Ot(l.bridgeFactor,W,.28);this.nodes.push({s:f,x:p,y:H,z:y,terrainY:v,heading:_,curvature:g,grade:F,cliffSide:x,bridgeFactor:V,tunnelFactor:0,portalDist:-999,uFactor:M.uFactor})}c&&this.smoothUnfinalizedTail()}getSegmentsForTileBounds(t,e,n,i,r=52){let o=0;for(;this.nodes[this.nodes.length-1].z>n-360&&o<28;)this.ensureGeneratedTo(this.nodes[this.nodes.length-1].s+600),o++;const a=[],c=t-r,l=e+r,f=n-r,d=i+r,h=Math.min(this.nodes.length-1,this.finalizedNodeCount);for(let u=0;u<h;u++){const g=this.nodes[u],_=this.nodes[u+1],m=Math.min(g.x,_.x);if(Math.max(g.x,_.x)<c||m>l)continue;const y=Math.min(g.z,_.z);Math.max(g.z,_.z)<f||y>d||a.push({x0:g.x,y0:g.y,z0:g.z,x1:_.x,y1:_.y,z1:_.z,isBridge0:g.bridgeFactor,isBridge1:_.bridgeFactor,isTunnel0:g.tunnelFactor,isTunnel1:_.tunnelFactor,portalDist0:g.portalDist,portalDist1:_.portalDist,halfWidth:Ce})}return a}sample(t,e){const n=Math.max(-this.originOffsetIndex*Le,t);this.ensureGeneratedTo(n+20);const i=n/Le+this.originOffsetIndex,r=ft(Math.floor(i),0,this.nodes.length-2),o=r+1,a=ft(i-r,0,1),c=this.nodes[r],l=this.nodes[o],f=this.nodes[Math.max(0,r-1)],d=this.nodes[Math.min(this.nodes.length-1,o+1)],h=a*a,u=h*a,g=ar(f.x,c.x,l.x,d.x,a,h,u),_=ar(f.y,c.y,l.y,d.y,a,h,u),m=ar(f.z,c.z,l.z,d.z,a,h,u),p=go(f.x,c.x,l.x,d.x,a,h),y=go(f.y,c.y,l.y,d.y,a,h),M=go(f.z,c.z,l.z,d.z,a,h),v=Math.hypot(p,M)||1,T=Math.hypot(p,y,M)||1,b=Math.atan2(p,-M),R=ft(y/v,-.08,.08),E=ar(f.curvature,c.curvature,l.curvature,d.curvature,a,h,u),S=Ot(c.cliffSide,l.cliffSide,a),x=Ot(c.terrainY,l.terrainY,a),A=Ot(c.bridgeFactor,l.bridgeFactor,a),I=Ot(c.tunnelFactor,l.tunnelFactor,a),U=Ot(c.portalDist,l.portalDist,a),k=Ot(c.uFactor,l.uFactor,a),P=e??{s:n,position:new L,tangent:new L,right:new L,up:new L,heading:0,curvature:0,grade:0,altitudeMeters:Ni,cliffSide:1,bankAngle:0,terrainY:0,bridgeFactor:0,bridgeClearance:0,tunnelFactor:0,portalDist:-999,uFactor:0};P.s=n,P.position.set(g,_,m),P.tangent.set(p/T,y/T,M/T),P.right.crossVectors(P.tangent,gg).normalize(),P.up.crossVectors(P.right,P.tangent).normalize();const F=ft(-E*4.2,-.042,.042);if(Math.abs(F)>1e-4){const H=Math.cos(F),z=Math.sin(F),W=P.right.x,V=P.right.y,J=P.right.z,st=P.up.x,Ct=P.up.y,$=P.up.z;P.right.set(W*H+st*z,V*H+Ct*z,J*H+$*z).normalize(),P.up.set(st*H-W*z,Ct*H-V*z,$*H-J*z).normalize()}return P.heading=b,P.curvature=E,P.grade=R,P.altitudeMeters=Ni+_,P.cliffSide=S,P.bankAngle=F,P.terrainY=x,P.bridgeFactor=A,P.bridgeClearance=Math.max(0,_-x),P.tunnelFactor=I,P.portalDist=U,P.uFactor=k,P}getUpcomingCurve(t,e=240,n=20){const i=this.sample(t),r=Math.cos(i.heading),o=Math.sin(i.heading),a=[],c=this.sample(t);for(let l=0;l<n;l++){const f=l/(n-1)*e;this.sample(t+f,c);const d=c.position.x-i.position.x,h=c.position.z-i.position.z,u=d*r+h*o,g=d*o-h*r;a.push({x:ft(u/130,-1,1),y:ft(g/e,0,1)})}return a}}function ar(s,t,e,n,i,r,o){return .5*(2*t+(-s+e)*i+(2*s-5*t+4*e-n)*r+(-s+3*t-3*e+n)*o)}function go(s,t,e,n,i,r){return .5*(-s+e+2*(2*s-5*t+4*e-n)*i+3*(-s+3*t-3*e+n)*r)}const Vc={coupe:{maxSpeedMs:138/3.6,accel:10.2,brakeDecel:20,drag:.0042,steerRate:1.95,maxBodyRoll:.068,isLeaningMoto:!1,wheelRadius:.35,halfWidth:1.02},moto:{maxSpeedMs:146/3.6,accel:12,brakeDecel:21,drag:.0038,steerRate:2.35,maxBodyRoll:.45,isLeaningMoto:!0,wheelRadius:.34,halfWidth:.62},coach:{maxSpeedMs:104/3.6,accel:6.2,brakeDecel:14.5,drag:.0052,steerRate:1.48,maxBodyRoll:.088,isLeaningMoto:!1,wheelRadius:.5,halfWidth:1.28}};class vg{state;spec;speedHistory=[];manualSteerHold=0;constructor(t,e){this.spec=Vc[e];const n=t.sample(0);this.state={roadS:0,lateralOffset:vr,headingOffset:0,speedMs:66/3.6,steerAngle:0,wheelSpin:0,bodyRoll:0,bodyPitch:0,position:new L,quaternion:new xn,forward:new L(0,0,-1),roadSample:n,odometerMeters:0,avg5kmKmh:66,throttleApplied:.35,brakingApplied:!1},this.syncWorldPose(t)}setVehicleType(t){this.spec=Vc[t],this.state.speedMs=Math.min(this.state.speedMs,this.spec.maxSpeedMs)}resetToRoad(t,e=!1){this.state.lateralOffset=vr,this.state.headingOffset=0,this.state.steerAngle=0,this.state.bodyRoll=0,this.state.bodyPitch=0,e?(this.state.roadS=0,this.state.odometerMeters=0,this.state.speedMs=66/3.6,this.speedHistory=[]):this.state.speedMs=Math.max(this.state.speedMs,36/3.6),this.syncWorldPose(t)}update(t,e,n,i,r){const o=Math.min(t,.05),a=this.state,c=this.spec;let l=!1;i&&Math.abs(n.steer)>.15?(this.manualSteerHold+=o,this.manualSteerHold>.12&&(l=!0,i=!1,this.manualSteerHold=0)):this.manualSteerHold=0;const f=e.sample(a.roadS);let d=0,h=n.throttle,u=n.brake;if(i){const H=e.sample(a.roadS+14),z=e.sample(a.roadS+32),W=e.sample(a.roadS+64),V=Math.max(Math.abs(f.curvature),Math.abs(H.curvature),Math.abs(z.curvature),Math.abs(W.curvature)*.85),st=vr+ft(z.curvature*14,-.28,.28)-a.lateralOffset,$=ft(st*.095,-.26,.26)-a.headingOffset,ct=(f.curvature*.65+H.curvature*.35)*24;d=ft($*2.1+ct,-1,1);const mt=ft(122/(1+V*62),42,c.maxSpeedMs*3.6),tt=Math.min(r,mt,c.maxSpeedMs*3.6)/3.6;if(n.throttle>.05)h=n.throttle,u=0;else if(n.brake>.05)h=0,u=n.brake;else{const gt=tt-a.speedMs;gt>.35?(h=ft(gt*.24,0,.82),u=0):gt<-.6?(h=0,u=ft(-gt*.14,0,.58)):(h=.08,u=0)}}else d=n.steer;const g=1-Math.exp(-8.5*o);a.steerAngle=Ot(a.steerAngle,d,g);const _=a.speedMs,m=ft(a.speedMs/c.maxSpeedMs,0,1),p=h*c.accel*(1-.55*m*m),y=-9.81*f.grade*.45,M=-c.drag*a.speedMs*Math.abs(a.speedMs)-.14*Math.sign(a.speedMs),v=u*c.brakeDecel+(n.handbrake?14:0);let T=p+y+M;a.speedMs>.05?(T-=v,a.speedMs=Math.max(0,a.speedMs+T*o)):u>.2&&!i?a.speedMs=ft(a.speedMs-u*4.5*o,-7,c.maxSpeedMs):a.speedMs=Math.max(0,a.speedMs+Math.max(0,p)*o),a.speedMs=ft(a.speedMs,-7,c.maxSpeedMs);const b=Math.abs(a.speedMs),R=ft(b/7.5,0,1)*(1-.48*m),E=a.steerAngle*c.steerRate*R*Math.sign(a.speedMs||1),S=a.speedMs*Math.cos(a.headingOffset)*o,x=a.speedMs*Math.sin(a.headingOffset)*o;a.roadS=Math.max(-120,a.roadS+S),a.lateralOffset+=x,a.headingOffset+=(E-f.curvature*a.speedMs)*o,a.headingOffset=ft(a.headingOffset,-.78,.78),!i&&Math.abs(n.steer)<.05&&b>4&&(a.headingOffset*=Math.exp(-.65*o));const A=Ce-c.halfWidth+.28;a.lateralOffset>A?(a.lateralOffset=A,a.headingOffset>0&&(a.headingOffset*=.25),a.speedMs*=Math.max(.86,1-.55*o)):a.lateralOffset<-A&&(a.lateralOffset=-A,a.headingOffset<0&&(a.headingOffset*=.25),a.speedMs*=Math.max(.86,1-.55*o));const I=(a.speedMs-_)/o,U=a.speedMs*E,k=ft(I*.0048,-.045,.045),P=c.isLeaningMoto?ft(-U*.046,-c.maxBodyRoll,c.maxBodyRoll):ft(U*.011,-c.maxBodyRoll,c.maxBodyRoll),F=1-Math.exp(-7.2*o);for(a.bodyPitch=Ot(a.bodyPitch,k,F),a.bodyRoll=Ot(a.bodyRoll,P,F),a.wheelSpin+=a.speedMs/c.wheelRadius*o,a.odometerMeters+=Math.abs(S),a.throttleApplied=h,a.brakingApplied=u>.12||n.handbrake,this.speedHistory.push({s:a.odometerMeters,speedMs:a.speedMs});this.speedHistory.length>2&&a.odometerMeters-this.speedHistory[0].s>5e3;)this.speedHistory.shift();if(this.speedHistory.length>0){let H=0;const z=Math.max(1,Math.floor(this.speedHistory.length/40));let W=0;for(let V=0;V<this.speedHistory.length;V+=z)H+=this.speedHistory[V].speedMs,W++;a.avg5kmKmh=H/Math.max(1,W)*3.6}return this.syncWorldPose(e),{disengagedAutosteer:l}}syncWorldPose(t){const e=this.state,n=t.sample(e.roadS);e.roadSample=n,e.position.copy(n.position).addScaledVector(n.right,e.lateralOffset).addScaledVector(n.up,.05);const i=n.heading+e.headingOffset,r=Math.atan(n.grade),o=new dn(r,-i,n.bankAngle,"YXZ");e.quaternion.setFromEuler(o),e.forward.set(0,0,-1).applyQuaternion(e.quaternion).normalize()}}const la={dawn:6.15,noon:12.6,sunset:17.85,twilight:18.65,night:22.5},Qn=[{hour:0,zenith:new B("#04070f"),midSky:new B("#0b1322"),horizon:new B("#182334"),sunColor:new B("#8eb0d8"),fogColor:new B("#101926"),cloudTop:new B("#303d52"),cloudShadow:new B("#131b28"),hemiSky:new B("#2a3e5e"),hemiGround:new B("#141b1e"),sunIntensity:.42,hemiIntensity:.48,exposure:1.05,sunElevationDeg:-26,sunAzimuthDeg:205,starOpacity:1,skyCloudTint:new B("#263245")},{hour:5.1,zenith:new B("#111d36"),midSky:new B("#2c3c5c"),horizon:new B("#9c6b64"),sunColor:new B("#ffaa70"),fogColor:new B("#4a4c62"),cloudTop:new B("#b58d82"),cloudShadow:new B("#363e54"),hemiSky:new B("#5a6a8c"),hemiGround:new B("#232a28"),sunIntensity:.72,hemiIntensity:.62,exposure:1.04,sunElevationDeg:-2,sunAzimuthDeg:78,starOpacity:.42,skyCloudTint:new B("#d89c7f")},{hour:6.15,zenith:new B("#2b5284"),midSky:new B("#7090b2"),horizon:new B("#f4ae70"),sunColor:new B("#ffc47d"),fogColor:new B("#d9a982"),cloudTop:new B("#ffdfc0"),cloudShadow:new B("#7b88a6"),hemiSky:new B("#b4c8e2"),hemiGround:new B("#5f6344"),sunIntensity:2.65,hemiIntensity:1.08,exposure:1.08,sunElevationDeg:11.5,sunAzimuthDeg:68,starOpacity:0,skyCloudTint:new B("#ffd0a2")},{hour:9.2,zenith:new B("#2663b8"),midSky:new B("#6fa6de"),horizon:new B("#c2ddf0"),sunColor:new B("#fff4df"),fogColor:new B("#adcce3"),cloudTop:new B("#fafaf7"),cloudShadow:new B("#8ba3bc"),hemiSky:new B("#99c2ea"),hemiGround:new B("#4d5939"),sunIntensity:2.75,hemiIntensity:1,exposure:1.02,sunElevationDeg:39,sunAzimuthDeg:52,starOpacity:0,skyCloudTint:new B("#ffffff")},{hour:12.6,zenith:new B("#1f5fc2"),midSky:new B("#64a2e3"),horizon:new B("#bedaf0"),sunColor:new B("#fff9ee"),fogColor:new B("#a9cae3"),cloudTop:new B("#fcfcfa"),cloudShadow:new B("#8ea5bc"),hemiSky:new B("#9bc5ee"),hemiGround:new B("#54623c"),sunIntensity:3.05,hemiIntensity:1.08,exposure:1,sunElevationDeg:59,sunAzimuthDeg:18,starOpacity:0,skyCloudTint:new B("#ffffff")},{hour:17.85,zenith:new B("#303c62"),midSky:new B("#8c616a"),horizon:new B("#f29263"),sunColor:new B("#ff9d5c"),fogColor:new B("#cf8a6e"),cloudTop:new B("#ffc49a"),cloudShadow:new B("#5a546d"),hemiSky:new B("#d89c88"),hemiGround:new B("#6b5842"),sunIntensity:2.55,hemiIntensity:1.18,exposure:1.08,sunElevationDeg:9.8,sunAzimuthDeg:-68,starOpacity:.05,skyCloudTint:new B("#ffad84")},{hour:18.65,zenith:new B("#232542"),midSky:new B("#4c476b"),horizon:new B("#8c718c"),sunColor:new B("#b69cc8"),fogColor:new B("#5a5272"),cloudTop:new B("#887c9b"),cloudShadow:new B("#322f4a"),hemiSky:new B("#6a628a"),hemiGround:new B("#24262c"),sunIntensity:.68,hemiIntensity:.64,exposure:1.04,sunElevationDeg:-3.5,sunAzimuthDeg:-82,starOpacity:.36,skyCloudTint:new B("#997f9c")},{hour:22.5,zenith:new B("#050812"),midSky:new B("#0c1424"),horizon:new B("#192536"),sunColor:new B("#90b2da"),fogColor:new B("#111a28"),cloudTop:new B("#324056"),cloudShadow:new B("#141c29"),hemiSky:new B("#2d4264"),hemiGround:new B("#151c1f"),sunIntensity:.44,hemiIntensity:.5,exposure:1.06,sunElevationDeg:-24,sunAzimuthDeg:-135,starOpacity:1,skyCloudTint:new B("#283549")},{hour:24,zenith:new B("#04070f"),midSky:new B("#0b1322"),horizon:new B("#182334"),sunColor:new B("#8eb0d8"),fogColor:new B("#101926"),cloudTop:new B("#303d52"),cloudShadow:new B("#131b28"),hemiSky:new B("#2a3e5e"),hemiGround:new B("#141b1e"),sunIntensity:.42,hemiIntensity:.48,exposure:1.05,sunElevationDeg:-26,sunAzimuthDeg:-155,starOpacity:1,skyCloudTint:new B("#263245")}];class _g{skyMesh;sunLight;hemiLight;fog;skyMaterial;out={sunDir:new L(.4,.6,-.6),sunColor:new B("#fff4df"),skyColor:new B("#9bc5ee"),cloudTopColor:new B,cloudShadowColor:new B,horizonFogColor:new B,fogDensity:8e-4,nightFactor:0,fogFactor:0,rainFactor:0,autoHeadlightsNeeded:!1};curFogWeight=0;curRainWeight=0;curCloudSeaWeight=1;cZenith=new B;cMid=new B;cHorizon=new B;cSun=new B;cFog=new B;cSkyCloud=new B;cHemiSky=new B;cHemiGround=new B;cOvercast=new B("#6e7b86");cNightFog=new B("#151e2c");constructor(t,e){const n=new $i(3600,40,24);this.skyMaterial=new fn({side:We,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uZenith:{value:new B("#1f5fc2")},uMidSky:{value:new B("#64a2e3")},uHorizon:{value:new B("#bedaf0")},uSunDir:{value:new L(.3,.5,-.8)},uSunColor:{value:new B("#fff5df")},uCloudTint:{value:new B("#ffffff")},uCloudCover:{value:.45},uStarOpacity:{value:0}},vertexShader:`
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
      `}),this.skyMesh=new xt(n,this.skyMaterial),this.skyMesh.frustumCulled=!1,t.add(this.skyMesh),this.sunLight=new Sd(16774623,2.8),this.sunLight.castShadow=e.shadowsEnabled,this.sunLight.shadow.mapSize.set(e.shadowMapSize,e.shadowMapSize),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=260;const i=62;this.sunLight.shadow.camera.left=-i,this.sunLight.shadow.camera.right=i,this.sunLight.shadow.camera.top=i,this.sunLight.shadow.camera.bottom=-i,this.sunLight.shadow.bias=-5e-4,t.add(this.sunLight),t.add(this.sunLight.target),this.hemiLight=new vd(10208750,5069371,.95),t.add(this.hemiLight),this.fog=new Ma(11127523,88e-5),t.fog=this.fog}applyQuality(t){this.sunLight.castShadow=t.shadowsEnabled,this.sunLight.shadow.mapSize.width!==t.shadowMapSize&&(this.sunLight.shadow.mapSize.set(t.shadowMapSize,t.shadowMapSize),this.sunLight.shadow.map&&(this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null))}update(t,e,n,i,r,o){const a=(n%24+24)%24;let c=Qn[0],l=Qn[1];for(let R=0;R<Qn.length-1;R++)if(a>=Qn[R].hour&&a<=Qn[R+1].hour){c=Qn[R],l=Qn[R+1];break}const f=Math.max(.001,l.hour-c.hour),d=Vt(0,1,(a-c.hour)/f),h=1-Math.exp(-2.2*Math.min(t,.1));this.curFogWeight=Ot(this.curFogWeight,i==="fog"?1:0,h),this.curRainWeight=Ot(this.curRainWeight,i==="rain"?1:0,h),this.curCloudSeaWeight=Ot(this.curCloudSeaWeight,i==="cloudsea"?1:0,h),this.cZenith.copy(c.zenith).lerp(l.zenith,d),this.cMid.copy(c.midSky).lerp(l.midSky,d),this.cHorizon.copy(c.horizon).lerp(l.horizon,d),this.cSun.copy(c.sunColor).lerp(l.sunColor,d),this.cFog.copy(c.fogColor).lerp(l.fogColor,d),this.cSkyCloud.copy(c.skyCloudTint).lerp(l.skyCloudTint,d),this.cHemiSky.copy(c.hemiSky).lerp(l.hemiSky,d),this.cHemiGround.copy(c.hemiGround).lerp(l.hemiGround,d),this.out.cloudTopColor.copy(c.cloudTop).lerp(l.cloudTop,d),this.out.cloudShadowColor.copy(c.cloudShadow).lerp(l.cloudShadow,d);const u=zi.degToRad(Ot(c.sunElevationDeg,l.sunElevationDeg,d)),g=zi.degToRad(Ot(c.sunAzimuthDeg,l.sunAzimuthDeg,d)),_=Ot(c.starOpacity,l.starOpacity,d),m=ft(Vt(8,-8,zi.radToDeg(u)),0,1),p=ft(this.curFogWeight*.72+this.curRainWeight*.78,0,.85),y=this.cOvercast.clone().lerp(this.cNightFog,m*.88);this.cZenith.lerp(y,p*.75),this.cMid.lerp(y,p*.75),this.cHorizon.lerp(y,p*.65),this.cFog.lerp(y,p*.7),this.out.cloudTopColor.lerp(y,p*.45);const M=u>-.05?Math.max(.08,u):.62;this.out.sunDir.set(Math.sin(g)*Math.cos(M),Math.sin(M),-Math.cos(g)*Math.cos(M)).normalize(),this.skyMesh.position.copy(r);const v=this.skyMaterial.uniforms;v.uTime.value=e,v.uZenith.value.copy(this.cZenith),v.uMidSky.value.copy(this.cMid),v.uHorizon.value.copy(this.cHorizon),v.uSunDir.value.set(Math.sin(g)*Math.cos(u),Math.sin(u),-Math.cos(g)*Math.cos(u)),v.uSunColor.value.copy(this.cSun),v.uCloudTint.value.copy(this.cSkyCloud),v.uCloudCover.value=ft(.32+this.curCloudSeaWeight*.24+this.curFogWeight*.45+this.curRainWeight*.55,.2,.95),v.uStarOpacity.value=_*(1-p*.85);const T=1-p*.55;this.sunLight.color.copy(this.cSun),this.sunLight.intensity=Ot(c.sunIntensity,l.sunIntensity,d)*T,this.sunLight.position.copy(r).addScaledVector(this.out.sunDir,110),this.sunLight.target.position.copy(r),this.sunLight.target.updateMatrixWorld(),this.hemiLight.color.copy(this.cHemiSky),this.hemiLight.groundColor.copy(this.cHemiGround),this.hemiLight.intensity=Ot(c.hemiIntensity,l.hemiIntensity,d)*(1-this.curRainWeight*.22);const b=68e-5+this.curCloudSeaWeight*62e-5+this.curRainWeight*.002+this.curFogWeight*.0074+m*55e-5;return this.fog.color.copy(this.cFog),this.fog.density=b,o.toneMappingExposure=Ot(c.exposure,l.exposure,d),this.out.sunColor.copy(this.cSun),this.out.skyColor.copy(this.cMid),this.out.horizonFogColor.copy(this.cFog),this.out.fogDensity=b,this.out.nightFactor=m,this.out.fogFactor=this.curFogWeight,this.out.rainFactor=this.curRainWeight,this.out.autoHeadlightsNeeded=m>.34||this.curFogWeight>.45||this.curRainWeight>.5,this.out}dispose(){this.skyMesh.geometry.dispose(),this.skyMaterial.dispose()}}function xg(s){const t=[],e=new Map,n=new Map,i=new Map,r=new Map,o=(E,S=!0,x=!1)=>(E.colorSpace=S?ze:Rn,E.anisotropy=Math.min(16,s),x&&(E.wrapS=xs,E.wrapT=xs),E.needsUpdate=!0,t.push(E),E),{roadColor:a,roadRoughness:c,roadBump:l}=Mg(o),f=yg(o),d=Eg(o),h=Ag(o),u=wg(o),g=Tg(o),_=Wc(o,1),m=Wc(o,-1),p=Pg(o),y=Dg(o),M=Lg(o);return{roadColor:a,roadRoughness:c,roadBump:l,roadStencil14A:f,terrainDetail:d,retainingWall:h,tunnelLiner:u,tunnelClearanceSign:g,chevronRight:_,chevronLeft:m,cloudPuff:p,lightGlow:y,headlightBeam:M,getKmSignTexture:E=>{const S=e.get(E);if(S)return S;const x=Cg(o,E);return e.set(E,x),x},getAltitudeSignTexture:E=>{const S=n.get(E);if(S)return S;const x=Rg(o,E);return n.set(E,x),x},getBridgePlaqueTexture:E=>{const S=i.get(E);if(S)return S;const x=Sg(o,E);return i.set(E,x),x},getTunnelPlaqueTexture:(E,S)=>{const x=`${E}:${Math.round(S)}`,A=r.get(x);if(A)return A;const I=bg(o,E,Math.round(S));return r.set(x,I),I},dispose:()=>{for(const E of t)E.dispose()}}}function Mg(s){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d"),r=document.createElement("canvas");r.width=512,r.height=512;const o=r.getContext("2d"),a=document.createElement("canvas");a.width=512,a.height=512;const c=a.getContext("2d");i.fillStyle="#5c6167",i.fillRect(0,0,512,512),o.fillStyle="#c8c8c8",o.fillRect(0,0,512,512),c.fillStyle="#808080",c.fillRect(0,0,512,512);const l=i.createLinearGradient(0,0,26,0);l.addColorStop(0,"rgba(98, 92, 82, 0.55)"),l.addColorStop(1,"rgba(98, 92, 82, 0)"),i.fillStyle=l,i.fillRect(0,0,26,512);const f=i.createLinearGradient(512,0,486,0);f.addColorStop(0,"rgba(98, 92, 82, 0.55)"),f.addColorStop(1,"rgba(98, 92, 82, 0)"),i.fillStyle=f,i.fillRect(486,0,26,512);const d=p=>{const y=i.createLinearGradient(p-42,0,p+42,0);y.addColorStop(0,"rgba(20, 22, 26, 0)"),y.addColorStop(.5,"rgba(22, 24, 28, 0.22)"),y.addColorStop(1,"rgba(20, 22, 26, 0)"),i.fillStyle=y,i.fillRect(p-42,0,84,512);const M=o.createLinearGradient(p-38,0,p+38,0);M.addColorStop(0,"rgba(155, 155, 155, 0)"),M.addColorStop(.5,"rgba(140, 140, 140, 0.45)"),M.addColorStop(1,"rgba(155, 155, 155, 0)"),o.fillStyle=M,o.fillRect(p-38,0,76,512)};d(512*.22),d(512*.36),d(512*.64),d(512*.78);let h=1337;const u=()=>(h=h*1664525+1013904223>>>0,h/4294967296),g=i.getImageData(0,0,512,512),_=c.getImageData(0,0,512,512),m=o.getImageData(0,0,512,512);for(let p=0;p<g.data.length;p+=4){const y=(u()-.5)*28,M=(u()-.5)*14;g.data[p]=Math.min(255,Math.max(0,g.data[p]+y)),g.data[p+1]=Math.min(255,Math.max(0,g.data[p+1]+y)),g.data[p+2]=Math.min(255,Math.max(0,g.data[p+2]+y));const v=Math.min(255,Math.max(0,128+y*2.1+M));_.data[p]=v,_.data[p+1]=v,_.data[p+2]=v;const T=Math.min(255,Math.max(95,m.data[p]+y*.9));m.data[p]=T,m.data[p+1]=T,m.data[p+2]=T}i.putImageData(g,0,0),c.putImageData(_,0,0),o.putImageData(m,0,0),i.fillStyle="rgba(218, 92, 68, 0.88)",i.fillRect(24,0,8,512),i.fillRect(480,0,8,512),i.fillStyle="rgba(232, 174, 36, 0.92)",i.fillRect(512*.5-11,0,7,512),i.fillRect(512*.5+4,0,7,512),i.strokeStyle="rgba(34, 37, 40, 0.36)",i.lineWidth=2;for(let p=0;p<6;p++){i.beginPath();let y=u()*512,M=u()*512;i.moveTo(y,M);for(let v=0;v<5;v++)y+=(u()-.5)*48,M+=u()*32,i.lineTo(y,M);i.stroke()}i.fillStyle="rgba(84, 88, 92, 0.32)";for(let p=0;p<240;p++){const y=u()<.5?245+u()*22:u()<.5?24+u()*8:480+u()*8,M=u()*512;i.fillRect(y,M,1+u()*2,1+u()*3)}return o.fillStyle="rgba(130, 130, 130, 0.6)",o.fillRect(24,0,8,512),o.fillRect(480,0,8,512),o.fillRect(512*.5-11,0,7,512),o.fillRect(512*.5+4,0,7,512),{roadColor:s(new Re(n),!0,!0),roadRoughness:s(new Re(r),!1,!0),roadBump:s(new Re(a),!1,!0)}}function yg(s){const t=document.createElement("canvas");t.width=256,t.height=768;const e=t.getContext("2d");e.clearRect(0,0,256,768),e.save(),e.fillStyle="rgba(232, 234, 232, 0.78)",e.strokeStyle="rgba(28, 32, 36, 0.42)",e.lineWidth=5,e.textAlign="center",e.textBaseline="middle";const n=["線","甲","14","台"],i=[110,290,480,660];for(let r=0;r<n.length;r++)e.save(),e.translate(128,i[r]),e.scale(1,1.48),e.font=n[r]==="14"?'700 94px "Barlow Semi Condensed", sans-serif':'700 98px "Noto Sans TC", sans-serif',e.strokeText(n[r],0,0),e.fillText(n[r],0,0),e.restore();return e.restore(),s(new Re(t),!0,!1)}function Sg(s,t){const e=document.createElement("canvas");e.width=384,e.height=128;const n=e.getContext("2d");return n.fillStyle="#e7e9e6",n.fillRect(0,0,384,128),n.strokeStyle="#1f5a96",n.lineWidth=10,n.strokeRect(8,8,368,112),n.fillStyle="#1a232b",n.textAlign="center",n.textBaseline="middle",n.font='700 54px "Noto Sans TC", sans-serif',n.fillText(t,192,66),s(new Re(e),!0,!1)}function wg(s){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");i.fillStyle="#3a3f42",i.fillRect(0,0,512,512);const r=i.createLinearGradient(0,0,0,512);r.addColorStop(0,"rgba(20, 22, 24, 0)"),r.addColorStop(.5,"rgba(16, 18, 20, 0.44)"),r.addColorStop(1,"rgba(20, 22, 24, 0)"),i.fillStyle=r,i.fillRect(0,0,512,512);let o=9187;const a=()=>(o=o*1664525+1013904223>>>0,o/4294967296);for(let l=0;l<160;l++){const f=a()*512,d=a()*512,h=8+a()*26;i.fillStyle=l%2===0?"rgba(24, 28, 30, 0.14)":"rgba(92, 98, 102, 0.1)",i.beginPath(),i.arc(f,d,h,0,Math.PI*2),i.fill()}i.strokeStyle="rgba(20, 23, 25, 0.55)",i.lineWidth=4;for(let l=0;l<512;l+=128)i.beginPath(),i.moveTo(l,0),i.lineTo(l,512),i.stroke();const c=104;i.fillStyle="#c8cec9",i.fillRect(0,0,512,c),i.fillRect(0,512-c,512,c),i.strokeStyle="rgba(96, 104, 102, 0.35)",i.lineWidth=1.5;for(let l=0;l<512;l+=32)i.beginPath(),i.moveTo(l,0),i.lineTo(l,c),i.moveTo(l,512-c),i.lineTo(l,512),i.stroke();for(let l=26;l<c;l+=26)i.beginPath(),i.moveTo(0,l),i.lineTo(512,l),i.moveTo(0,512-l),i.lineTo(512,512-l),i.stroke();return i.fillStyle="#d29c30",i.fillRect(0,c-7,512,7),i.fillRect(0,512-c,512,7),s(new Re(n),!0,!0)}function bg(s,t,e){const n=document.createElement("canvas");n.width=512,n.height=144;const i=n.getContext("2d");return i.fillStyle="#176643",i.fillRect(0,0,512,144),i.strokeStyle="#eef4f0",i.lineWidth=8,i.strokeRect(8,8,496,128),i.fillStyle="#ffffff",i.textAlign="center",i.textBaseline="middle",i.font='700 54px "Noto Sans TC", sans-serif',i.fillText(t,206,74),i.fillStyle="rgba(255, 255, 255, 0.35)",i.fillRect(358,26,3,92),i.fillStyle="#f6d66b",i.font='700 36px "Barlow Semi Condensed", sans-serif',i.fillText(`${e}M`,432,58),i.fillStyle="#dff2e8",i.font='600 20px "Noto Sans TC", sans-serif',i.fillText("請開頭燈",432,98),s(new Re(n),!0,!1)}function Tg(s){const t=document.createElement("canvas");t.width=256,t.height=144;const e=t.getContext("2d");return e.fillStyle="#f2be22",e.fillRect(0,0,256,144),e.strokeStyle="#1a1d20",e.lineWidth=10,e.strokeRect(8,8,240,128),e.fillStyle="#15181a",e.textAlign="center",e.textBaseline="middle",e.font='700 34px "Noto Sans TC", sans-serif',e.fillText("限高",128,46),e.font='700 52px "Barlow Semi Condensed", sans-serif',e.fillText("4.2 M",128,98),s(new Re(t),!0,!1)}function Eg(s){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),i=n.createImageData(256,256);let r=4201;const o=()=>(r=r*1664525+1013904223>>>0,r/4294967296);for(let c=0;c<256;c++)for(let l=0;l<256;l++){const f=(c*256+l)*4,d=Math.sin(c/256*Math.PI*16+Math.sin(l/256*Math.PI*4)*1.4)*20,h=(o()-.5)*44,u=Math.min(255,Math.max(0,128+d+h));i.data[f]=u,i.data[f+1]=u,i.data[f+2]=u,i.data[f+3]=255}n.putImageData(i,0,0);const a=s(new Re(e),!1,!0);return a.repeat.set(8,8),a}function Ag(s){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.fillStyle="#7e837f",n.fillRect(0,0,256,256);for(let r=0;r<42;r++){const o=r*59%256,a=r*83%256,c=18+r%24;n.fillStyle=r%3===0?"rgba(66, 76, 58, 0.22)":"rgba(92, 95, 90, 0.2)",n.beginPath(),n.arc(o,a,c,0,Math.PI*2),n.fill()}n.strokeStyle="rgba(46, 50, 48, 0.36)",n.lineWidth=3,n.beginPath(),n.moveTo(0,128),n.lineTo(256,128),n.moveTo(128,0),n.lineTo(128,256),n.stroke(),n.fillStyle="rgba(28, 32, 30, 0.65)";for(const[r,o]of[[64,188],[192,188],[64,68],[192,68]])n.beginPath(),n.arc(r,o,5.5,0,Math.PI*2),n.fill();const i=s(new Re(e),!0,!0);return i.repeat.set(2,1),i}function Wc(s,t){const e=document.createElement("canvas");e.width=192,e.height=256;const n=e.getContext("2d");return n.fillStyle="#f2b818",n.fillRect(0,0,192,256),n.strokeStyle="#181a1c",n.lineWidth=8,n.strokeRect(8,8,176,240),n.fillStyle="#151719",n.save(),n.translate(96,128),n.scale(t,1),n.beginPath(),n.moveTo(-42,-88),n.lineTo(10,-88),n.lineTo(60,0),n.lineTo(10,88),n.lineTo(-42,88),n.lineTo(8,0),n.closePath(),n.fill(),n.restore(),s(new Re(e),!0,!1)}function Cg(s,t){const e=document.createElement("canvas");e.width=256,e.height=384;const n=e.getContext("2d");return n.fillStyle="#eef1ee",n.fillRect(0,0,256,384),n.strokeStyle="#1d6b45",n.lineWidth=14,n.strokeRect(10,10,236,364),n.fillStyle="#1b5da3",n.beginPath(),n.moveTo(56,44),n.lineTo(200,44),n.lineTo(212,74),n.quadraticCurveTo(212,165,128,196),n.quadraticCurveTo(44,165,44,74),n.closePath(),n.fill(),n.strokeStyle="#ffffff",n.lineWidth=5,n.stroke(),n.fillStyle="#ffffff",n.textAlign="center",n.textBaseline="middle",n.font='700 32px "Noto Sans TC", sans-serif',n.fillText("台",128,86),n.font='700 54px "Barlow Semi Condensed", sans-serif',n.fillText("14甲",128,142),n.fillStyle="#1a2024",n.font='700 78px "Barlow Semi Condensed", sans-serif',n.fillText(`${t}K`,128,286),n.fillStyle="#4e5b61",n.font='600 24px "Noto Sans TC", sans-serif',n.fillText("合歡山公路",128,342),s(new Re(e),!0,!1)}function Rg(s,t){const e=document.createElement("canvas");e.width=512,e.height=256;const n=e.getContext("2d");n.fillStyle="#252b29",n.fillRect(0,0,512,256),n.strokeStyle="#d4b472",n.lineWidth=8,n.strokeRect(14,14,484,228),n.strokeStyle="#e8a825",n.lineWidth=4,n.beginPath(),n.moveTo(192,68),n.lineTo(232,36),n.lineTo(256,56),n.lineTo(286,32),n.lineTo(320,68),n.stroke(),n.fillStyle="#f2f4f2",n.textAlign="center",n.textBaseline="middle";const i=t>=3250?"武嶺稜線 · 海拔":"台14甲 · 海拔";return n.font='600 32px "Noto Sans TC", sans-serif',n.fillText(i,256,108),n.fillStyle="#f5c242",n.font='700 76px "Barlow Semi Condensed", sans-serif',n.fillText(`${t} M`,256,178),s(new Re(e),!0,!1)}function Pg(s){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),i=[{x:128,y:132,r:92,a:.42},{x:92,y:126,r:70,a:.36},{x:168,y:128,r:72,a:.36},{x:126,y:102,r:66,a:.34}];for(const r of i){const o=n.createRadialGradient(r.x,r.y,r.r*.1,r.x,r.y,r.r);o.addColorStop(0,`rgba(255, 255, 255, ${r.a})`),o.addColorStop(.55,`rgba(250, 252, 255, ${r.a*.55})`),o.addColorStop(1,"rgba(255, 255, 255, 0)"),n.fillStyle=o,n.fillRect(0,0,256,256)}return s(new Re(e),!0,!1)}function Dg(s){const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d"),i=n.createRadialGradient(64,64,2,64,64,64);return i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.25,"rgba(255, 248, 232, 0.65)"),i.addColorStop(.6,"rgba(255, 238, 200, 0.18)"),i.addColorStop(1,"rgba(255, 238, 200, 0)"),n.fillStyle=i,n.fillRect(0,0,128,128),s(new Re(e),!0,!1)}function Lg(s){const n=document.createElement("canvas");n.width=256,n.height=512;const i=n.getContext("2d"),r=i.createRadialGradient(256*.5,512*.92,12,256*.5,512*.55,512*.56);return r.addColorStop(0,"rgba(255, 248, 228, 0.95)"),r.addColorStop(.32,"rgba(255, 245, 220, 0.58)"),r.addColorStop(.68,"rgba(240, 236, 224, 0.18)"),r.addColorStop(1,"rgba(240, 236, 224, 0)"),i.save(),i.beginPath(),i.moveTo(256*.42,512),i.lineTo(256*.04,512*.06),i.quadraticCurveTo(256*.5,-512*.04,256*.96,512*.06),i.lineTo(256*.58,512),i.closePath(),i.clip(),i.fillStyle=r,i.fillRect(0,0,256,512),i.restore(),s(new Re(n),!0,!1)}const ln=80,Xc=["合歡溪橋","昆陽溪橋","碧綠溪橋","塔次基里橋","鳶峰溪橋","白楊溪橋","慈恩溪橋"];class Ig{index;sStart;sEnd;group=new ee;ownedGeometries=[];ownedMaterials=[];constructor(t,e,n,i){this.index=t,this.sStart=t*ln,this.sEnd=this.sStart+ln,this.buildRoadRibbon(e,n),this.buildTunnels(e,n,i),this.buildBarriersAndBridges(e,n,i),this.buildTaiwanRoadProps(e,n,i)}getOpenAirIntervals(t,e=.8){let n=[[this.sStart,this.sEnd]];for(const i of t.tunnels){const r=i.sEnter-e,o=i.sExit+e;if(o<=this.sStart||r>=this.sEnd)continue;const a=[];for(const[c,l]of n)o<=c||r>=l?a.push([c,l]):(c<r&&a.push([c,r]),o<l&&a.push([o,l]));n=a}return n.filter(([i,r])=>r-i>=1.5)}buildRoadRibbon(t,e){const i=Ce,r=Ce+.55,o=4,a=41*o,c=new Float32Array(a*3),l=new Float32Array(a*2),f=[],d=t.sample(this.sStart);for(let g=0;g<=40;g++){const _=this.sStart+g/40*ln;t.sample(_,d);const m=_/16,p=[-r,-i,i,r],y=[-.22,.05,.05,-.22],M=[0,.03,.97,1];for(let v=0;v<o;v++){const T=g*o+v,b=p[v],R=y[v];c[T*3]=d.position.x+d.right.x*b+d.up.x*R,c[T*3+1]=d.position.y+d.right.y*b+d.up.y*R,c[T*3+2]=d.position.z+d.right.z*b+d.up.z*R,l[T*2]=M[v],l[T*2+1]=m}if(g<40){const v=g*o,T=(g+1)*o;for(let b=0;b<o-1;b++){const R=v+b,E=v+b+1,S=T+b,x=T+b+1;f.push(R,E,S,E,x,S)}}}const h=new xe;h.setAttribute("position",new de(c,3)),h.setAttribute("uv",new de(l,2)),h.setIndex(f),h.computeVertexNormals(),this.ownedGeometries.push(h);const u=new xt(h,e.roadMaterial);if(u.receiveShadow=!0,this.group.add(u),this.index>=0&&this.index%2===0){const g=this.sStart+26;t.sample(g).tunnelFactor<.1&&this.placeRoadStencil14A(t,g,e)}}buildTunnels(t,e,n){const i=t.sample(this.sStart),r=[{u:-4.35,y:-.35},{u:-4.35,y:1.25},{u:-4.35,y:2.55}],o=12;for(let c=1;c<o;c++){const l=Math.PI-c/o*Math.PI;r.push({u:Math.cos(l)*4.35,y:2.55+Math.sin(l)*3.45})}r.push({u:4.35,y:2.55},{u:4.35,y:1.25},{u:4.35,y:-.35});const a=r.map(c=>{const l=Math.max(0,c.y-2.55),f=Math.hypot(c.u,l)||1;return{u:c.u+c.u/f*.62,y:c.y<=0?-.55:c.y+l/f*.62}});for(const c of t.tunnels){if(c.sExit<this.sStart-2||c.sEnter>this.sEnd+2)continue;const l=Math.max(this.sStart,c.sEnter-.6),f=Math.min(this.sEnd,c.sExit+.6);if(f-l>=1){const d=Math.max(4,Math.ceil((f-l)/3.2));this.buildRangeExtrudedRibbon(t,l,f,d,0,r,e.tunnelLinerMaterial,.085),this.buildRangeExtrudedRibbon(t,l,f,d,0,a,e.tunnelLightFixtureMaterial,.06);for(const _ of[-1,1])this.buildRangeExtrudedRibbon(t,l,f,d,0,[{u:_*(Ce+.02),y:-.15},{u:_*(Ce+.05),y:.34},{u:_*4.38,y:.34},{u:_*4.38,y:-.15}],e.concreteCurbMaterial);const h=Math.ceil((l+4)/14)*14,u=[],g=[];for(let _=h;_<=f-3;_+=14){t.sample(_,i);const m=i.tangent.clone().negate(),p=new te().makeBasis(i.right,i.up,m),y=i.position.clone().addScaledVector(i.up,5.82);u.push({pos:y,basis:p});for(const M of[-1,1]){const v=i.position.clone().addScaledVector(i.right,M*4.24).addScaledVector(i.up,1.18),T=p.clone().setPosition(v);g.push(T)}}if(u.length>0){const _=new Wt(.42,.14,2.35),m=new Wt(.32,.06,2.15);this.ownedGeometries.push(_,m);const p=new Cn(_,e.tunnelLightFixtureMaterial,u.length),y=new Cn(m,e.tunnelLightEmissiveMaterial,u.length);for(let M=0;M<u.length;M++){const v=u[M],T=v.basis.clone().setPosition(v.pos);p.setMatrixAt(M,T);const b=v.pos.clone().addScaledVector(new L(0,-.075,0),1),R=v.basis.clone().setPosition(b);y.setMatrixAt(M,R)}p.instanceMatrix.needsUpdate=!0,y.instanceMatrix.needsUpdate=!0,this.group.add(p,y)}if(g.length>0){const _=new Wt(.06,.28,.72);this.ownedGeometries.push(_);const m=new Cn(_,e.tunnelMarkerMaterial,g.length);for(let p=0;p<g.length;p++)m.setMatrixAt(p,g[p]);m.instanceMatrix.needsUpdate=!0,this.group.add(m)}}c.sEnter>=this.sStart&&c.sEnter<this.sEnd&&this.placeTunnelPortal(t,c,c.sEnter,!0,e,n),c.sExit>=this.sStart&&c.sExit<this.sEnd&&this.placeTunnelPortal(t,c,c.sExit,!1,e,n)}}placeTunnelPortal(t,e,n,i,r,o){const a=t.sample(n),c=new ee;c.position.copy(a.position);const l=i?a.right.clone():a.right.clone().negate(),f=a.up.clone(),d=i?a.tangent.clone().negate():a.tangent.clone(),h=new te().makeBasis(l,f,d);c.quaternion.setFromRotationMatrix(h);const u=new qi;u.moveTo(-8.6,-1.6),u.lineTo(8.6,-1.6),u.lineTo(8.6,5.8),u.lineTo(6.6,7.6),u.lineTo(-6.6,7.6),u.lineTo(-8.6,5.8),u.closePath();const g=new sa;g.moveTo(-4.32,-1.6),g.lineTo(-4.32,2.55);const _=16;for(let A=1;A<=_;A++){const I=Math.PI-A/_*Math.PI;g.lineTo(Math.cos(I)*4.32,2.55+Math.sin(I)*3.44)}g.lineTo(4.32,-1.6),g.closePath(),u.holes.push(g);const m=new hi(u,{depth:6.4,bevelEnabled:!1,curveSegments:12});m.translate(0,0,-6.25),this.ownedGeometries.push(m);const p=new xt(m,r.tunnelPortalMaterial);p.receiveShadow=!0,p.castShadow=!0,c.add(p);const y=new Wt(14.2,.52,6.8);this.ownedGeometries.push(y);const M=new xt(y,r.bridgeConcreteMaterial);M.position.set(0,7.55,-2.95),c.add(M);const v=new Wt(.9,6.4,3.6);this.ownedGeometries.push(v);for(const A of[-1,1]){const I=new xt(v,r.tunnelPortalMaterial);I.position.set(A*5.65,2.2,1.35),I.rotation.y=A*-.28,c.add(I)}const T=o.getTunnelPlaqueTexture(e.name,e.length),b=new Nt({map:T,emissiveMap:T,emissive:new B("#d8f8e4"),emissiveIntensity:.24,roughness:.42});this.ownedMaterials.push(b);const R=new Wt(3.55,.96,.12);this.ownedGeometries.push(R);const E=new xt(R,b);E.position.set(-.75,6.68,.24),c.add(E);const S=new Wt(1.48,.84,.12);this.ownedGeometries.push(S);const x=new xt(S,r.tunnelClearanceMaterial);x.position.set(2.55,6.68,.24),c.add(x),this.group.add(c)}placeRoadStencil14A(t,e,n){const c=new Float32Array(42),l=new Float32Array(28),f=[],d=t.sample(e);for(let g=0;g<=6;g++){const _=g/6,m=e-8.4*.5+_*8.4;t.sample(m,d);for(let p=0;p<2;p++){const y=vr+(p===0?-1.12:1.12),M=g*2+p;c[M*3]=d.position.x+d.right.x*y+d.up.x*.075,c[M*3+1]=d.position.y+d.right.y*y+d.up.y*.075,c[M*3+2]=d.position.z+d.right.z*y+d.up.z*.075,l[M*2]=p,l[M*2+1]=_}if(g<6){const p=g*2,y=(g+1)*2;f.push(p,p+1,y,p+1,y+1,y)}}const h=new xe;h.setAttribute("position",new de(c,3)),h.setAttribute("uv",new de(l,2)),h.setIndex(f),h.computeVertexNormals(),this.ownedGeometries.push(h);const u=new xt(h,n.roadStencilMaterial);u.receiveShadow=!0,this.group.add(u)}buildBarriersAndBridges(t,e,n){const r=t.sample(this.sStart+ln*.5).cliffSide>=0?1:-1,o=-r,a=this.getOpenAirIntervals(t,.4),c=t.sample(this.sStart);let l=-1,f=-1;for(let _=0;_<=ln;_+=4)t.sample(this.sStart+_,c),c.bridgeFactor>.35&&c.tunnelFactor<.1&&(l<0&&(l=this.sStart+_),f=this.sStart+_);if(l>=0&&f-l>=8){const _=Math.max(4,Math.ceil((f-l)/4));this.buildRangeExtrudedRibbon(t,l,f,_,0,[{u:-4.25,y:-.02},{u:-4.12,y:-1.25},{u:Ce+.42,y:-1.25},{u:Ce+.55,y:-.02}],e.bridgeConcreteMaterial);for(const m of[-1,1])this.buildRangeExtrudedRibbon(t,l,f,_,m*(Ce+.38),[{u:-.16*m,y:-.2},{u:-.14*m,y:.94},{u:.16*m,y:.94},{u:.18*m,y:-.2}],e.bridgeConcreteMaterial);for(let m=l+8;m<f-4;m+=18){t.sample(m,c);const p=Math.max(10,c.bridgeClearance+12),y=new Ue(.62,.78,p,10);this.ownedGeometries.push(y);for(const M of[-1,1]){const v=new xt(y,e.bridgeConcreteMaterial);v.position.copy(c.position).addScaledVector(c.right,M*2.45).addScaledVector(c.up,-p*.5-.6),this.group.add(v)}}if(l>this.sStart+2){const m=Math.abs(Math.floor(l/120)),p=Xc[m%Xc.length],y=n.getBridgePlaqueTexture(p),M=new Nt({map:y,roughness:.45});this.ownedMaterials.push(M),t.sample(l+1.5,c);const v=new ee;v.position.copy(c.position).addScaledVector(c.right,Ce+.65).addScaledVector(c.up,1.32),v.rotation.y=-c.heading-.12;const T=new Wt(1.18,.42,.06),b=new Ue(.04,.04,.6,6);this.ownedGeometries.push(T,b);const R=new xt(T,M),E=new xt(b,e.signPostMaterial);E.position.set(0,-.35,-.04),v.add(R,E),this.group.add(v)}}const h=(Ce+.42)*r,u=(Ce+.44)*o;for(const[_,m]of a){const p=Math.max(2,Math.ceil((m-_)/4.2));this.buildRangeExtrudedRibbon(t,_,m,p,h,[{u:-.22*r,y:-.24},{u:-.2*r,y:.14},{u:.24*r,y:.14},{u:.34*r,y:-.45}],e.concreteCurbMaterial),this.buildRangeExtrudedRibbon(t,_,m,p,h,[{u:-.05*r,y:.46},{u:-.05*r,y:.78},{u:.05*r,y:.78},{u:.05*r,y:.46}],e.guardrailSteelMaterial),this.buildRangeExtrudedRibbon(t,_,m,p,u,[{u:-.22*o,y:-.26},{u:-.18*o,y:.24},{u:.26*o,y:.24},{u:.65*o,y:.1},{u:.95*o,y:.36},{u:1.05*o,y:-.32}],e.concreteCurbMaterial)}const g=[];for(let _=2;_<ln;_+=4)t.sample(this.sStart+_,c),!(c.bridgeFactor>.35||c.tunnelFactor>.15)&&g.push({pos:c.position.clone().addScaledVector(c.right,h+.06*r),heading:c.heading});if(g.length>0){const _=new Wt(.1,.92,.1),m=new Ue(.062,.062,.032,10);m.rotateX(Math.PI*.5),this.ownedGeometries.push(_,m);const p=new Cn(_,e.guardrailPostMaterial,g.length),y=new Cn(m,e.guardrailDiscMaterial,g.length),M=new te,v=new xn,T=new L(1,1,1),b=new L(0,1,0),R=new L;for(let E=0;E<g.length;E++){const S=g[E];v.setFromAxisAngle(b,-S.heading),R.copy(S.pos).setY(S.pos.y+.38),M.compose(R,v,T),p.setMatrixAt(E,M),R.copy(S.pos).setY(S.pos.y+.91),T.setScalar(E%2===0?1:.001),M.compose(R,v,T),y.setMatrixAt(E,M),T.setScalar(1)}p.instanceMatrix.needsUpdate=!0,y.instanceMatrix.needsUpdate=!0,this.group.add(p,y)}}buildRangeExtrudedRibbon(t,e,n,i,r,o,a,c=.14){const l=o.length,f=(i+1)*l,d=new Float32Array(f*3),h=new Float32Array(f*2),u=[],g=t.sample(e);for(let p=0;p<=i;p++){const y=Ot(e,n,p/i);t.sample(y,g);for(let M=0;M<l;M++){const v=p*l+M,T=r+o[M].u,b=o[M].y;d[v*3]=g.position.x+g.right.x*T+g.up.x*b,d[v*3+1]=g.position.y+g.right.y*T+g.up.y*b,d[v*3+2]=g.position.z+g.right.z*T+g.up.z*b,h[v*2]=y*c,h[v*2+1]=M/(l-1)}if(p<i){const M=p*l,v=(p+1)*l;for(let T=0;T<l-1;T++){const b=M+T,R=M+T+1,E=v+T,S=v+T+1;u.push(b,R,E,R,S,E)}}}const _=new xe;_.setAttribute("position",new de(d,3)),_.setAttribute("uv",new de(h,2)),_.setIndex(u),_.computeVertexNormals(),this.ownedGeometries.push(_);const m=new xt(_,a);m.receiveShadow=!0,this.group.add(m)}buildTaiwanRoadProps(t,e,n){const i=t.sample(this.sStart),r=new te,o=new xn,a=new L,c=new L(1,1,1),l=new L(0,1,0),f=10,d=Math.floor(ln/f),h=new Cn(e.catEyeGeometry,e.catEyeAmberMaterial,d),u=new Cn(e.catEyeGeometry,e.catEyeWhiteMaterial,d*2);for(let y=0;y<d;y++){const M=this.sStart+y*f+5;t.sample(M,i),o.setFromAxisAngle(l,-i.heading),a.copy(i.position).addScaledVector(i.up,.065),r.compose(a,o,c),h.setMatrixAt(y,r),a.copy(i.position).addScaledVector(i.right,-3.45).addScaledVector(i.up,.065),r.compose(a,o,c),u.setMatrixAt(y*2,r),a.copy(i.position).addScaledVector(i.right,Ce-.25).addScaledVector(i.up,.065),r.compose(a,o,c),u.setMatrixAt(y*2+1,r)}h.instanceMatrix.needsUpdate=!0,u.instanceMatrix.needsUpdate=!0,this.group.add(h,u);let g=!1;for(let y=10;y<ln;y+=18){const M=this.sStart+y;if(t.sample(M,i),i.tunnelFactor>.1||Math.abs(i.portalDist)<6)continue;const v=Math.abs(i.curvature);if(v>.0062){const T=i.curvature>0?-1:1,b=i.position.clone().addScaledVector(i.right,T*(Ce+.78)),R=new ee;R.position.copy(b),R.rotation.y=-i.heading+T*.14;const E=new Ue(.036,.036,1.85,6),S=new Wt(.62,.82,.045);this.ownedGeometries.push(E,S);const x=new xt(E,e.signPostMaterial);x.position.set(0,.92,-.045);const A=new xt(S,i.curvature>0?e.chevronRightMaterial:e.chevronLeftMaterial);A.position.set(0,1.62,0),R.add(x,A),this.group.add(R),!g&&v>.0095&&(g=!0,this.placeConvexMirror(i,T,e))}}if(this.index>=0&&this.index%5===0){const y=26+Math.floor(this.index/5);t.sample(this.sStart+36,i),i.bridgeFactor<.3&&i.tunnelFactor<.1&&Math.abs(i.portalDist)>8&&this.placeKmSign(i,y,e,n)}const _=t.sample(this.sStart),m=t.sample(this.sEnd),p=[2600,2700,2800,2900,3e3,3100,3200,3275];for(const y of p)if(_.altitudeMeters<y&&m.altitudeMeters>=y||_.altitudeMeters>y&&m.altitudeMeters<=y){const M=ft((y-_.altitudeMeters)/(m.altitudeMeters-_.altitudeMeters||1),.15,.85);t.sample(this.sStart+M*ln,i),i.bridgeFactor<.3&&i.tunnelFactor<.1&&Math.abs(i.portalDist)>10&&this.placeAltitudeMilestoneSign(i,y,e,n);break}}placeConvexMirror(t,e,n){const i=new ee;i.position.copy(t.position).addScaledVector(t.right,e*(Ce+.92)),i.rotation.y=-t.heading+e*.42;const r=new Ue(.05,.055,3.1,8),o=new $i(.46,14,10,0,Math.PI*2,0,Math.PI*.56),a=new $i(.42,14,10,0,Math.PI*2,0,Math.PI*.45);this.ownedGeometries.push(r,o,a);const c=new xt(r,n.signPostMaterial);c.position.y=1.55;const l=new xt(o,n.mirrorHoodMaterial);l.rotation.x=Math.PI*.5,l.position.set(0,2.75,.02);const f=new xt(a,n.mirrorGlassMaterial);f.rotation.x=Math.PI*.5,f.position.set(0,2.75,.06),i.add(c,l,f),this.group.add(i)}placeKmSign(t,e,n,i){const r=new ee;r.position.copy(t.position).addScaledVector(t.right,Ce+.85),r.rotation.y=-t.heading-.12;const o=new Ue(.04,.04,1.9,6),a=new Wt(.68,1.02,.05);this.ownedGeometries.push(o,a);const c=new Nt({map:i.getKmSignTexture(e),roughness:.48,metalness:.08});this.ownedMaterials.push(c);const l=new xt(o,n.signPostMaterial);l.position.set(0,.95,-.055);const f=new xt(a,c);f.position.set(0,1.72,0),r.add(l,f),this.group.add(r)}placeAltitudeMilestoneSign(t,e,n,i){const r=t.cliffSide>=0?-1:1,o=new ee;o.position.copy(t.position).addScaledVector(t.right,r*(Ce+1.05)),o.rotation.y=-t.heading+r*.18;const a=new Ue(.06,.065,2.5,6),c=new Wt(2.15,1.08,.09);this.ownedGeometries.push(a,c);const l=new Nt({map:i.getAltitudeSignTexture(e),roughness:.55,metalness:.08});this.ownedMaterials.push(l);const f=new xt(a,n.signPostMaterial);f.position.set(-.78,1.25,-.06);const d=new xt(a,n.signPostMaterial);d.position.set(.78,1.25,-.06);const h=new xt(c,l);h.position.set(0,2.25,0),o.add(f,d,h),this.group.add(o)}dispose(){for(const t of this.ownedGeometries)t.dispose();for(const t of this.ownedMaterials)t.dispose()}}let qc="",cr=null;function Ug(s){return cr&&qc===s||(qc=s,cr=new Wl(s)),cr}function Fg(s){const t=[];let e=0;for(let n=-s;n<=s;n++)for(let i=-s;i<=s;i++){const r=Math.sqrt(i*i+n*n);if(r<=s){const o=Math.max(.01,1-r/(s+.15));t.push({dx:i,dz:n,w:o}),e+=o}}for(const n of t)n.w/=e;return t}const Yc=Fg(2);function Xl(s){const{tx:t,tz:e,tileSize:n,gridVerts:i,padCells:r,droplets:o,thermalIterations:a,seed:c,roadSegments:l}=s,f=Ug(c),d=n/(i-1),h=i+r*2,u=h*h,g=t*n-r*d,_=e*n-r*d,m=new Float32Array(u),p=new Float32Array(u),y=new Float32Array(u),M=new Float32Array(u),v=new Float32Array(u),T=new Float32Array(u);for(let O=0;O<h;O++){const Z=_+O*d,K=O*h;for(let Y=0;Y<h;Y++){const dt=g+Y*d,it=f.sample(dt,Z);m[K+Y]=it.y,p[K+Y]=it.y,y[K+Y]=it.streamMask,M[K+Y]=it.alluvialFloorMask,v[K+Y]=it.gullyMask*.9}}const b=Zi(`${c}:${t}:${e}:erosion2`),R=Rs(b),E=42,S=.12,x=3.2,A=.03,I=.19,U=.26,k=.025,P=4,F=2.4;for(let O=0;O<o;O++){let Z=3+R()*(h-7),K=3+R()*(h-7),Y=0,dt=0,it=1,ht=1,St=0;for(let nt=0;nt<E;nt++){const vt=Math.floor(Z),Rt=Math.floor(K);if(vt<2||vt>=h-3||Rt<2||Rt>=h-3)break;const bt=Z-vt,pt=K-Rt,Lt=Rt*h+vt,yt=m[Lt],kt=m[Lt+1],G=m[Lt+h],_t=m[Lt+h+1],j=(kt-yt)*(1-pt)+(_t-G)*pt,at=(G-yt)*(1-bt)+(_t-kt)*bt,Et=yt*(1-bt)*(1-pt)+kt*bt*(1-pt)+G*(1-bt)*pt+_t*bt*pt;Y=Y*S-j*(1-S),dt=dt*S-at*(1-S);const At=Math.sqrt(Y*Y+dt*dt);if(At<1e-5){const Pe=R()*Math.PI*2;Y=Math.cos(Pe),dt=Math.sin(Pe)}else Y/=At,dt/=At;const Bt=Z+Y,ne=K+dt,ge=Math.floor(Bt),Kt=Math.floor(ne);if(ge<2||ge>=h-3||Kt<2||Kt>=h-3)break;const Fe=Bt-ge,Xe=ne-Kt,Wn=Kt*h+ge,qe=m[Wn]*(1-Fe)*(1-Xe)+m[Wn+1]*Fe*(1-Xe)+m[Wn+h]*(1-Fe)*Xe+m[Wn+h+1]*Fe*Xe-Et,Xn=Math.max(-qe*it*ht*x,A);if(St>Xn||qe>0){const Pe=qe>0?Math.min(qe,St):(St-Xn)*U;St-=Pe;const In=(1-bt)*(1-pt),sn=bt*(1-pt),yn=(1-bt)*pt,pn=bt*pt;m[Lt]+=Pe*In,m[Lt+1]+=Pe*sn,m[Lt+h]+=Pe*yn,m[Lt+h+1]+=Pe*pn,T[Lt]+=Pe*In,T[Lt+1]+=Pe*sn,T[Lt+h]+=Pe*yn,T[Lt+h+1]+=Pe*pn}else{const Pe=1-M[Lt]*.72,In=Math.min((Xn-St)*I,-qe*.8,F)*Pe;for(let sn=0;sn<Yc.length;sn++){const yn=Yc[sn],pn=(Rt+yn.dz)*h+(vt+yn.dx),Qi=In*yn.w;m[pn]-=Qi,v[pn]+=Qi}St+=In}it=Math.sqrt(Math.max(.05,it*it+Math.max(-2,-qe)*P)),ht*=1-k,Z=Bt,K=ne}}const H=d*.94,z=.3,W=new Float32Array(u);for(let O=0;O<a;O++){W.set(m);for(let Z=2;Z<h-2;Z++){const K=Z*h;for(let Y=2;Y<h-2;Y++){const dt=K+Y,it=m[dt];let ht=0,St=0;const nt=dt-1,vt=dt+1,Rt=dt-h,bt=dt+h,pt=it-m[nt],Lt=it-m[vt],yt=it-m[Rt],kt=it-m[bt];if(pt>H&&(St+=pt-H,pt>ht&&(ht=pt)),Lt>H&&(St+=Lt-H,Lt>ht&&(ht=Lt)),yt>H&&(St+=yt-H,yt>ht&&(ht=yt)),kt>H&&(St+=kt-H,kt>ht&&(ht=kt)),St>.001){const G=z*(ht-H);if(W[dt]-=G,v[dt]+=G*.42,pt>H){const _t=G*((pt-H)/St);W[nt]+=_t,T[nt]+=_t*.48}if(Lt>H){const _t=G*((Lt-H)/St);W[vt]+=_t,T[vt]+=_t*.48}if(yt>H){const _t=G*((yt-H)/St);W[Rt]+=_t,T[Rt]+=_t*.48}if(kt>H){const _t=G*((kt-H)/St);W[bt]+=_t,T[bt]+=_t*.48}}}}m.set(W)}const V=8;for(let O=0;O<i;O++){const Z=Math.min(O,i-1-O),K=Vt(0,V,Z),dt=(O+r)*h;for(let it=0;it<i;it++){const ht=Math.min(it,i-1-it),St=K*Vt(0,V,ht);if(St<.999){const nt=dt+(it+r);m[nt]=Ot(p[nt],m[nt],St)}}}const J=new Float32Array(u),st=new Float32Array(u),Ct=new Float32Array(u);J.fill(1);const $=new Int32Array(u);for(let O=0;O<u;O++)$[O]=O;$.sort((O,Z)=>m[Z]-m[O]);const ct=[-1,0,1,-1,1,-1,0,1],mt=[-1,-1,-1,0,0,1,1,1],tt=[1.4142,1,1.4142,1,1,1.4142,1,1.4142],gt=new Float32Array(8);for(let O=0;O<u;O++){const Z=$[O],K=Math.floor(Z/h),Y=Z-K*h;if(Y===0||Y===h-1||K===0||K===h-1)continue;const dt=m[Z];let it=0,ht=0,St=0;for(let nt=0;nt<8;nt++){const vt=(K+mt[nt])*h+(Y+ct[nt]),Rt=dt-m[vt];if(Rt>0){const bt=(Rt/tt[nt])**1.45;gt[nt]=bt,it+=bt,ht+=ct[nt]/tt[nt]*bt,St+=mt[nt]/tt[nt]*bt}else gt[nt]=0}if(it>1e-6){const nt=J[Z],vt=1/it;for(let bt=0;bt<8;bt++)if(gt[bt]>0){const pt=(K+mt[bt])*h+(Y+ct[bt]);J[pt]+=nt*gt[bt]*vt}const Rt=Math.hypot(ht,St)||1;st[Z]=ht/Rt,Ct[Z]=St/Rt}else st[Z]=0,Ct[Z]=-1}for(let O=1;O<h-1;O++){const Z=O*h;for(let K=1;K<h-1;K++){const Y=Z+K,dt=y[Y],it=J[Y],ht=Vt(.28,.92,dt)*260,St=Vt(260,620,it)*Vt(.08,.45,dt)*140;J[Y]=ht+St}}for(let O=1;O<i-1;O++){const Z=Math.min(O,i-1-O),K=Vt(0,6,Z),dt=(O+r)*h;for(let it=1;it<i-1;it++){const ht=Math.min(it,i-1-it),St=K*Vt(0,6,ht),nt=dt+(it+r),vt=J[nt];if(vt>85){const Rt=Math.min(1.65,(vt-85)/160*1.25)*St;m[nt]-=Rt,v[nt]+=Rt*.45}}}const zt=new Float32Array(u),Ft=new Uint8Array(u);if(l.length>0)for(let K=1;K<h-1;K++){const Y=_+K*d,dt=K*h;for(let it=1;it<h-1;it++){const ht=g+it*d;let St=900,nt=0,vt=0,Rt=0,bt=-999,pt=3.7;for(let Lt=0;Lt<l.length;Lt++){const yt=l[Lt],kt=Math.min(yt.x0,yt.x1)-30,G=Math.max(yt.x0,yt.x1)+30;if(ht<kt||ht>G)continue;const _t=Math.min(yt.z0,yt.z1)-30,j=Math.max(yt.z0,yt.z1)+30;if(Y<_t||Y>j)continue;const at=yt.x1-yt.x0,Et=yt.z1-yt.z0,At=at*at+Et*Et||1,Bt=ft(((ht-yt.x0)*at+(Y-yt.z0)*Et)/At,0,1),ne=yt.x0+at*Bt,ge=yt.z0+Et*Bt,Kt=(ht-ne)*(ht-ne)+(Y-ge)*(Y-ge);Kt<St&&(St=Kt,nt=Ot(yt.y0,yt.y1,Bt),vt=Ot(yt.isBridge0,yt.isBridge1,Bt),Rt=Ot(yt.isTunnel0,yt.isTunnel1,Bt),bt=Ot(yt.portalDist0,yt.portalDist1,Bt),pt=yt.halfWidth)}if(St<900){const Lt=Math.sqrt(St),yt=dt+it,kt=m[yt];if(Rt>.5){if(bt>=-.6&&bt<=4.6&&Lt<=pt+.95){Ft[yt]=1,m[yt]=Math.max(kt,nt+6.9);continue}if(bt>4.6&&bt<16&&Lt<pt+6.8){const j=Vt(4.6,15.5,bt),at=Vt(pt+1.5,pt+6.8,Lt),Et=Math.max(nt+6.9,Ot(nt+7.1,kt,Math.max(j,at)));m[yt]=Math.max(Et,nt+6.85);continue}if(Lt<pt+3.2&&kt<nt+6.85){const j=Vt(pt+.8,pt+3.2,Lt);m[yt]=Ot(nt+6.85,kt,j)}continue}if(vt>.35&&kt<nt-1.5)continue;const G=kt>nt-.15,_t=G?pt+2.15:pt+1.45;if(Lt<=_t){const j=nt-.32,at=Math.max(0,kt-j);m[yt]=vt>.35?Math.min(kt,j):j,zt[yt]=ft(at*.35,0,1),vt<.35&&(J[yt]=0)}else{const j=Lt-_t,at=nt-.32,Et=Math.max(0,kt-at),At=30-_t-.5,Bt=G?ft(12.5+Math.max(0,Et-5.5)*1.15,12.5,At):13.5,ne=Vt(0,Bt,j),ge=G?Math.pow(ne,1.32):Math.pow(ne,.86),Kt=Ot(at,kt,ge);m[yt]=vt>.35?Math.min(kt,Kt):Kt,j<6&&vt<.35&&(J[yt]*=Vt(1.2,6,j)),G&&kt-Kt>.25&&(zt[yt]=ft((1-ne*.85)*Vt(.25,3,Et),0,1))}}}}const Xt=i*i,qt=new Float32Array(Xt),Yt=new Float32Array(Xt*3),N=new Float32Array(Xt),fe=new Float32Array(Xt),lt=new Float32Array(Xt),ut=new Float32Array(Xt),rt=new Float32Array(Xt),Tt=new Float32Array(Xt),ot=new Float32Array(Xt),D=new Uint8Array(Xt),w=d*2;for(let O=0;O<i;O++){const K=(O+r)*h,Y=O*i;for(let dt=0;dt<i;dt++){const it=dt+r,ht=K+it,St=Y+dt;qt[St]=m[ht],N[St]=v[ht],fe[St]=T[ht],lt[St]=J[ht],ut[St]=st[ht],rt[St]=Ct[ht],Tt[St]=zt[ht],ot[St]=M[ht],D[St]=Ft[ht];const nt=(m[ht+1]-m[ht-1])/w,vt=(m[ht+h]-m[ht-h])/w,Rt=1/Math.sqrt(nt*nt+1+vt*vt);Yt[St*3]=-nt*Rt,Yt[St*3+1]=Rt,Yt[St*3+2]=-vt*Rt}}return{jobId:s.jobId,tx:t,tz:e,gridVerts:i,heights:qt,normals:Yt,erosion:N,sediment:fe,flow:lt,flowDirX:ut,flowDirZ:rt,roadCut:Tt,alluvialFloor:ot,tunnelHole:D}}typeof self<"u"&&typeof self.postMessage=="function"&&(self.onmessage=s=>{const t=Xl(s.data);self.postMessage(t,[t.heights.buffer,t.normals.buffer,t.erosion.buffer,t.sediment.buffer,t.flow.buffer,t.flowDirX.buffer,t.flowDirZ.buffer,t.roadCut.buffer,t.alluvialFloor.buffer,t.tunnelHole.buffer])});const be=256,ti=129,Ng=18,lr=115,Og=new B("#343a3c"),zg=new B("#5a5b55"),Bg=new B("#8e8368"),$c=new B("#233f24"),kg=new B("#244026"),Zc=new B("#35562c"),Kc=new B("#546f34"),Gg=new B("#8a834e"),Hg=new B("#475c35"),Vg=new B("#6f726c"),Wg=new B("#31383c");class Xg{root=new ee;assets;spline;seed;quality;tiles=new Map;inflightKeys=new Set;pendingQueue=[];workers=[];workerBusy=[];jobCounter=1;generationEpoch=1;lastCenterTx=Number.NaN;lastCenterTz=Number.NaN;constructor(t,e,n,i){this.seed=t,this.spline=e,this.assets=n,this.quality=i,this.initWorkers()}initWorkers(){for(let e=0;e<2;e++){const n=new Worker(new URL(""+new URL("ErosionWorker-WbYUH5LK.js",import.meta.url).href,import.meta.url),{type:"module"});n.onmessage=i=>{this.workerBusy[e]=!1,this.handleWorkerResponse(i.data),this.pumpWorkerQueue()},this.workers.push(n),this.workerBusy.push(!1)}}getDropletCount(){return this.quality.id==="ultra"?12500:this.quality.id==="low"?6e3:9e3}getTileRadius(){return this.quality.id==="ultra"?3:2}resetWorld(t,e){this.generationEpoch++,this.seed=t,this.spline=e,this.clearAllTiles(),this.pendingQueue=[],this.inflightKeys.clear(),this.lastCenterTx=Number.NaN,this.lastCenterTz=Number.NaN}setQuality(t,e){const n=t.id!==this.quality.id&&(t.treeMultiplier!==this.quality.treeMultiplier||t.grassMultiplier!==this.quality.grassMultiplier||t.shadowsEnabled!==this.quality.shadowsEnabled);this.quality=t,n&&(this.generationEpoch++,this.clearAllTiles(),this.pendingQueue=[],this.inflightKeys.clear(),this.lastCenterTx=Number.NaN,this.lastCenterTz=Number.NaN),this.updateStreaming(e,!1)}primeAround(t){const e=Math.floor(t.x/be),n=Math.floor(t.z/be);for(let i=-1;i<=1;i++)for(let r=-1;r<=1;r++){const o=e+r,a=n+i,c=`${o},${a}`;if(this.tiles.has(c))continue;const l=this.createTileRequest(o,a,Math.min(this.getDropletCount(),6500)),f=Xl(l);this.mountTileFromResponse(f)}this.lastCenterTx=Number.NaN,this.updateStreaming(t,!1)}updateStreaming(t,e=!1){const n=Math.floor(t.x/be),i=Math.floor(t.z/be);if(!e&&n===this.lastCenterTx&&i===this.lastCenterTz)return;this.lastCenterTx=n,this.lastCenterTz=i;const r=this.getTileRadius(),o=r+1;for(const[a,c]of this.tiles.entries())(Math.abs(c.tx-n)>o||Math.abs(c.tz-i)>o)&&(this.disposeTile(c),this.tiles.delete(a));this.pendingQueue=this.pendingQueue.filter(a=>{const c=Math.abs(a.request.tx-n)<=r&&Math.abs(a.request.tz-i)<=r;return c||this.inflightKeys.delete(a.key),c});for(let a=-r-1;a<=r;a++)for(let c=-r;c<=r;c++){if(Math.abs(a)>r&&a>0)continue;const l=n+c,f=i+a,d=`${l},${f}`;if(this.tiles.has(d)||this.inflightKeys.has(d))continue;this.inflightKeys.add(d);const h=this.createTileRequest(l,f,this.getDropletCount()),u=c*c+(a+.65)*(a+.65);this.pendingQueue.push({key:d,request:h,distSq:u})}this.pendingQueue.sort((a,c)=>a.distSq-c.distSq),this.pumpWorkerQueue()}createTileRequest(t,e,n){const i=t*be,r=i+be,o=e*be,a=o+be,c=this.spline.getSegmentsForTileBounds(i,r,o,a,72);return{jobId:this.generationEpoch<<20|this.jobCounter++&1048575,tx:t,tz:e,tileSize:be,gridVerts:ti,padCells:Ng,droplets:n,thermalIterations:4,seed:this.seed,roadSegments:c}}pumpWorkerQueue(){for(let t=0;t<this.workers.length;t++){if(this.workerBusy[t])continue;const e=this.pendingQueue.shift();if(!e)return;this.workerBusy[t]=!0,this.workers[t].postMessage(e.request)}}handleWorkerResponse(t){const e=t.jobId>>>20,n=`${t.tx},${t.tz}`;this.inflightKeys.delete(n),e===this.generationEpoch&&(this.tiles.has(n)||this.mountTileFromResponse(t))}sampleNearbyWaterIntensity(t,e){const n=Math.floor(t/be),i=Math.floor(e/be),r=this.tiles.get(`${n},${i}`);if(!r)return 0;const o=be/(ti-1),a=ft(Math.round((t-n*be)/o),0,ti-1),c=ft(Math.round((e-i*be)/o),0,ti-1);let l=0;for(let f=-20;f<=20;f+=5){const d=ft(c+f,0,ti-1);for(let h=-20;h<=20;h+=5){const u=ft(a+h,0,ti-1),g=r.flow[d*ti+u];g>l&&(l=g)}}return Vt(lr,250,l)}mountTileFromResponse(t){const{tx:e,tz:n,gridVerts:i,heights:r,normals:o,erosion:a,sediment:c,flow:l,flowDirX:f,flowDirZ:d,roadCut:h,alluvialFloor:u,tunnelHole:g}=t,_=`${e},${n}`,m=new ee,p=[],y=be/(i-1),M=e*be,v=n*be,T=Rs(Zi(`${this.seed}:${e}:${n}:deco2`)),b=i*i,R=new Float32Array(b*3),E=new Float32Array(b*2),S=[];for(let z=0;z<i;z++){const W=v+z*y,V=z*i;for(let J=0;J<i;J++){const st=V+J,Ct=M+J*y;R[st*3]=Ct,R[st*3+1]=r[st],R[st*3+2]=W,E[st*2]=J/(i-1),E[st*2+1]=z/(i-1)}}for(let z=0;z<i-1;z++){const W=z*i,V=(z+1)*i;for(let J=0;J<i-1;J++){const st=W+J,Ct=W+J+1,$=V+J,ct=V+J+1;g[st]||g[Ct]||g[$]||g[ct]||S.push(st,$,Ct,Ct,$,ct)}}const x=new xe;x.setAttribute("position",new de(R,3)),x.setAttribute("normal",new de(o,3)),x.setAttribute("uv",new de(E,2)),x.setIndex(S);const A=x.attributes.normal,I=new Float32Array(b*3),U=new B,k=new B;for(let z=0;z<b;z++){const W=r[z],V=A.getY(z),J=1-ft(V,0,1),st=Ni+W,Ct=a[z],$=c[z],ct=l[z],mt=h[z],tt=u[z];if(st<2840){const qt=Vt(2550,2840,st);U.copy(kg).lerp(Zc,qt*.72)}else if(st<3050){const qt=Vt(2840,3050,st);U.copy(Zc).lerp(Kc,qt)}else{const qt=Vt(3050,3290,st);U.copy(Kc).lerp(Gg,.22+qt*.56)}if(tt>.05){U.lerp(Hg,tt*.72);const qt=tt*Vt(28,95,ct+$*35);U.lerp(Vg,qt*.58)}const gt=ft(Vt(.18,1.2,$)*.4+Vt(.35,.9,Ct)*.35,0,.65);U.lerp($c,gt);const zt=ft(Vt(.28,.56,J)+Vt(1.25,3,Ct)*.35+mt*.85,0,1);k.copy(Og).lerp(zg,ft(.24+(1-mt)*.48,0,.85));const Ft=Vt(1.3,3.6,Ct)*Vt(.18,.45,J);k.lerp(Bg,Ft*.68),mt>.12&&k.lerp($c,ft((V-.14)*.75,0,.44)),U.lerp(k,zt);const Xt=Vt(55,130,ct);U.lerp(Wg,Xt*.85),I[z*3]=U.r,I[z*3+1]=U.g,I[z*3+2]=U.b}x.setAttribute("color",new de(I,3)),p.push(x);const P=new xt(x,this.assets.terrainMaterial);P.receiveShadow=!0,m.add(P);const F=this.buildFlowWaterGeometry(i,M,v,y,r,l,f,d,A);if(F){p.push(F);const z=new xt(F,this.assets.streamMaterial);z.renderOrder=1,m.add(z)}const H=this.spline.getSegmentsForTileBounds(M,M+be,v,v+be,14);this.scatterExactSurfaceEcology(m,M,v,y,i,r,a,l,h,u,A,H,T),this.root.add(m),this.tiles.set(_,{key:_,tx:e,tz:n,group:m,heights:r,flow:l,geometries:p})}buildFlowWaterGeometry(t,e,n,i,r,o,a,c,l){const f=[],d=[],h=[],u=[],g=[],_=new Int32Array(t*t).fill(-1);let m=0;const p=M=>{let v=_[M];if(v!==-1)return v;v=m++,_[M]=v;const T=Math.floor(M/t),b=M-T*t,R=e+b*i,E=n+T*i,S=o[M],x=ft((S-lr*.62)/145,0,1),A=Ot(-.45,.44,Vt(0,.36,x));return f.push(R,r[M]+A,E),d.push(l.getX(M),l.getY(M),l.getZ(M)),h.push(a[M],c[M]),u.push(x),v};for(let M=0;M<t-1;M++){const v=M*t,T=(M+1)*t;for(let b=0;b<t-1;b++){const R=v+b,E=v+b+1,S=T+b,x=T+b+1;if(Math.max(o[R],o[E],o[S],o[x])<lr)continue;const I=p(R),U=p(E),k=p(S),P=p(x);g.push(I,k,U,U,k,P)}}if(g.length===0)return null;const y=new xe;return y.setAttribute("position",new le(f,3)),y.setAttribute("normal",new le(d,3)),y.setAttribute("aFlowDir",new le(h,2)),y.setAttribute("aFlowFlux",new le(u,1)),y.setIndex(g),y}scatterExactSurfaceEcology(t,e,n,i,r,o,a,c,l,f,d,h,u){const g=[],_=[],m=[],p=[],y=[],M=[],v=(x,A)=>{const I=ft(Math.floor(x),0,r-2),U=ft(Math.floor(A),0,r-2),k=x-I,P=A-U,F=U*r+I,H=F+1,z=F+r,W=z+1,V=o[F]*(1-k)*(1-P)+o[H]*k*(1-P)+o[z]*(1-k)*P+o[W]*k*P,J=Math.min(o[F],o[H],o[z],o[W]),st=d.getY(F)*(1-k)*(1-P)+d.getY(H)*k*(1-P)+d.getY(z)*(1-k)*P+d.getY(W)*k*P,Ct=Math.max(a[F],a[H],a[z],a[W]),$=Math.max(c[F],c[H],c[z],c[W]),ct=Math.max(l[F],l[H],l[z],l[W]),mt=Math.max(f[F],f[H],f[z],f[W]);return{h:V,minH:J,slope:1-ft(st,0,1),er:Ct,fl:$,cut:ct,alluvial:mt}},T=(x,A,I)=>{const U=I*I;for(let k=0;k<h.length;k++){const P=h[k],F=Math.min(P.x0,P.x1)-I,H=Math.max(P.x0,P.x1)+I;if(x<F||x>H)continue;const z=Math.min(P.z0,P.z1)-I,W=Math.max(P.z0,P.z1)+I;if(A<z||A>W)continue;const V=P.x1-P.x0,J=P.z1-P.z0,st=V*V+J*J||1,Ct=ft(((x-P.x0)*V+(A-P.z0)*J)/st,0,1),$=Ot(P.isTunnel0,P.isTunnel1,Ct),ct=Ot(P.portalDist0,P.portalDist1,Ct);if($>.5&&ct>11.5)continue;const mt=P.x0+V*Ct,tt=P.z0+J*Ct,gt=$>.5?I+3.2:I;if((x-mt)*(x-mt)+(A-tt)*(A-tt)<gt*gt||(x-mt)*(x-mt)+(A-tt)*(A-tt)<U)return!0}return!1},b=Math.round(1650*this.quality.treeMultiplier);for(let x=0;x<b;x++){const A=1+u()*(r-3),I=1+u()*(r-3),U=e+A*i,k=n+I*i;if(T(U,k,6.4))continue;const P=v(A,I);if(P.fl>95||P.slope>.45||P.er>3.2||P.cut>.42||P.alluvial>.45&&u()<.72)continue;const F=Ni+P.h,H=1-Vt(3140,3360,F);if(u()>H)continue;const z=Ot(1.2,.72,Vt(2700,3300,F)),W=(.76+u()*.66)*z,V=.84+u()*.28,J=new B(V*(.92+u()*.12),V*1.04,V*(.9+u()*.12)),st=Vt(2840,3150,F)*.52+.32;u()<st?g.push({pos:new L(U,P.minH-.55,k),rotY:u()*Math.PI*2,sx:W*(.9+u()*.26),sy:W*(.9+u()*.34),tint:J}):_.push({pos:new L(U,P.minH-.68,k),rotY:u()*Math.PI*2,sx:W*(.95+u()*.42),sy:W*(.8+u()*.36),tint:J})}const R=Math.round(680*this.quality.treeMultiplier);for(let x=0;x<R;x++){const A=1+u()*(r-3),I=1+u()*(r-3),U=e+A*i,k=n+I*i;if(T(U,k,4.8))continue;const P=v(A,I);if(P.fl>110||P.slope>.46||P.cut>.55)continue;const F=Ni+P.h,H=.65+u()*1.08,z=F>3060&&u()>.58,W=.86+u()*.26;m.push({pos:new L(U,P.minH-.35,k),rotY:u()*Math.PI*2,sx:H*(.85+u()*.4),sy:H*(.68+u()*.42),tint:z?new B(W*1.12,W*1.02,W*.74):new B(W*.92,W*1.04,W*.9)})}const E=Math.round(860*this.quality.grassMultiplier);for(let x=0;x<E;x++){let A,I;if(h.length>0&&x<E*.5){const V=h[Math.floor(u()*h.length)],J=u(),st=Ot(V.x0,V.x1,J)+(u()-.5)*38,Ct=Ot(V.z0,V.z1,J)+(u()-.5)*38;if(A=(st-e)/i,I=(Ct-n)/i,A<1||A>r-3||I<1||I>r-3)continue}else A=1+u()*(r-3),I=1+u()*(r-3);const U=e+A*i,k=n+I*i;if(T(U,k,4.4))continue;const P=v(A,I);if(P.fl>110||P.slope>.54||P.cut>.55)continue;const F=Ni+P.h,H=.78+u()*.88,z=Vt(2880,3230,F),W=.88+u()*.24;p.push({pos:new L(U,P.minH-.12,k),rotY:u()*Math.PI*2,sx:H*(.9+u()*.45),sy:H*(.75+u()*.55),tint:new B(W*Ot(.92,1.12,z),W*Ot(1.04,1.02,z),W*Ot(.84,.76,z))})}const S=Math.round(70*this.quality.treeMultiplier);for(let x=0;x<S;x++){const A=1+u()*(r-3),I=1+u()*(r-3),U=e+A*i,k=n+I*i;if(T(U,k,6.2))continue;const P=v(A,I);if(P.er<.45||P.slope>.34)continue;const F=.5+u()*1.15,H=.78+u()*.3;y.push({pos:new L(U,P.minH-F*.45,k),rotY:u()*Math.PI*2,sx:F*(.85+u()*.45),sy:F*(.58+u()*.4),tint:new B(H*1.03,H,H*.96)})}for(let x=2;x<r-2;x+=2)for(let A=2;A<r-2;A+=2){if(c[x*r+A]<lr||u()>.36)continue;const U=A+(u()-.5)*1,k=x+(u()-.5)*1,P=e+U*i,F=n+k*i;if(T(P,F,6.5))continue;const H=v(U,k);if(H.slope>.35)continue;const z=.55+u()*1.1,W=.82+u()*.28;M.push({pos:new L(P,H.minH-z*.38,F),rotY:u()*Math.PI*2,sx:z*(.85+u()*.45),sy:z*(.52+u()*.36),tint:new B(W,W*1.02,W*1.05)})}this.addInstanced(t,this.assets.firGeometry,this.assets.firMaterial,g,this.quality.shadowsEnabled),this.addInstanced(t,this.assets.broadleafGeometry,this.assets.broadleafMaterial,_,this.quality.shadowsEnabled),this.addInstanced(t,this.assets.juniperGeometry,this.assets.juniperMaterial,m,!1),this.addInstanced(t,this.assets.grassGeometry,this.assets.grassMaterial,p,!1),this.addInstanced(t,this.assets.boulderGeometry,this.assets.boulderMaterial,y,!1),this.addInstanced(t,this.assets.riverBoulderGeometry,this.assets.riverBoulderMaterial,M,!1)}addInstanced(t,e,n,i,r){if(i.length===0)return;const o=new Cn(e,n,i.length),a=new te,c=new xn,l=new L,f=new L(0,1,0);for(let d=0;d<i.length;d++){const h=i[d];c.setFromAxisAngle(f,h.rotY),l.set(h.sx,h.sy,h.sx),a.compose(h.pos,c,l),o.setMatrixAt(d,a),o.setColorAt(d,h.tint)}o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.castShadow=r,o.receiveShadow=!0,t.add(o)}disposeTile(t){this.root.remove(t.group);for(const e of t.geometries)e.dispose()}clearAllTiles(){for(const t of this.tiles.values())this.disposeTile(t);this.tiles.clear()}dispose(){this.clearAllTiles();for(const t of this.workers)t.terminate();this.workers=[]}}function qg(s){const t={uTime:{value:0}},e=new Nt({map:s.roadColor,roughnessMap:s.roadRoughness,bumpMap:s.roadBump,bumpScale:.045,roughness:.86,metalness:.04}),n=new Nt({map:s.roadStencil14A,transparent:!0,roughness:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),i=new Nt({vertexColors:!0,roughness:.94,metalness:.02,flatShading:!1});i.onBeforeCompile=$=>{$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
         varying vec3 vGeoWorldPos;
         varying vec3 vGeoWorldNormal;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
         vGeoWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
         vGeoWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`),$.fragmentShader=$.fragmentShader.replace("#include <common>",`#include <common>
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
         diffuseColor.rgb = clamp(diffuseColor.rgb * microShade, 0.0, 1.0);`)};const r=new Nt({color:new B("#a4a8a4"),roughness:.88,metalness:.02,side:Ie}),o=new Nt({color:new B("#b6bab6"),bumpMap:s.terrainDetail,bumpScale:.06,roughness:.86,metalness:.03,side:Ie}),a=new Nt({map:s.tunnelLiner,roughness:.84,metalness:.04,side:Ie}),c=new Nt({color:new B("#9ca19d"),map:s.retainingWall,roughness:.9,metalness:.02,side:Ie}),l=new Nt({color:new B("#282e32"),roughness:.55,metalness:.5}),f=new Nt({color:new B("#fff5dc"),emissive:new B("#ffda8c"),emissiveIntensity:3.2,roughness:.2}),d=new Nt({color:new B("#d2f4e2"),emissive:new B("#34d399"),emissiveIntensity:1.5,roughness:.25}),h=new Nt({map:s.tunnelClearanceSign,emissiveMap:s.tunnelClearanceSign,emissive:new B("#ffe082"),emissiveIntensity:.28,roughness:.42}),u=new Nt({color:new B("#c2cacf"),roughness:.36,metalness:.64,side:Ie}),g=new Nt({color:new B("#70787e"),roughness:.6,metalness:.5}),_=new Nt({color:new B("#f59e1d"),emissive:new B("#ffaa1e"),emissiveIntensity:.25,roughness:.25,metalness:.15}),m={uTime:{value:0},uSunDir:{value:new L(.4,.6,-.6)},uSunColor:{value:new B("#fff4df")},uSkyColor:{value:new B("#9bc5ee")},uFogColor:{value:new B("#a9cae3")},uFogDensity:{value:8e-4}},p=new fn({transparent:!0,depthWrite:!0,side:Ie,uniforms:m,vertexShader:`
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
    `}),y=Yg(),M=new Nt({vertexColors:!0,roughness:.9,metalness:0,flatShading:!0}),v=$g(),T=new Nt({vertexColors:!0,roughness:.92,metalness:0,flatShading:!0}),b=Zg(),R=new Nt({vertexColors:!0,roughness:.9,metalness:0,flatShading:!0}),E=Kg(),S=new Nt({vertexColors:!0,roughness:.86,metalness:0,side:Ie});S.onBeforeCompile=$=>{$.uniforms.uTime=t.uTime,$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
       uniform float uTime;`),$.vertexShader=$.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       float tipFactor = clamp(position.y / 1.15, 0.0, 1.0);
       #ifdef USE_INSTANCING
         vec3 instPos = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
       #else
         vec3 instPos = vec3(0.0);
       #endif
       float sway = sin(uTime * 1.9 + instPos.x * 0.23 + instPos.z * 0.19) * 0.11
                  + cos(uTime * 3.1 + instPos.z * 0.37) * 0.035;
       transformed.x += sway * tipFactor * tipFactor;
       transformed.z += sway * 0.65 * tipFactor * tipFactor;`)};const x=Jg(),A=new Nt({vertexColors:!0,bumpMap:s.terrainDetail,bumpScale:.25,roughness:.9,metalness:.05,flatShading:!0}),I=jg(),U=new Nt({vertexColors:!0,roughness:.42,metalness:.12,flatShading:!1}),k=new Wt(.16,.045,.18),P=new Nt({color:new B("#f4b420"),emissive:new B("#ffaa14"),emissiveIntensity:.15,roughness:.3,metalness:.2}),F=new Nt({color:new B("#eef2f0"),emissive:new B("#e6f2ff"),emissiveIntensity:.12,roughness:.3,metalness:.2}),H=new Nt({map:s.chevronRight,emissiveMap:s.chevronRight,emissive:new B("#ffd044"),emissiveIntensity:.08,roughness:.45,metalness:.1}),z=new Nt({map:s.chevronLeft,emissiveMap:s.chevronLeft,emissive:new B("#ffd044"),emissiveIntensity:.08,roughness:.45,metalness:.1}),W=new Nt({color:new B("#8c9498"),roughness:.55,metalness:.55}),V=new Nt({color:new B("#e65d1e"),emissive:new B("#ff7226"),emissiveIntensity:.1,roughness:.4}),J=new Nt({color:new B("#e85f1c"),roughness:.45,metalness:.12}),st=new Nt({color:new B("#c8d4dc"),roughness:.08,metalness:.92});return{roadMaterial:e,roadStencilMaterial:n,terrainMaterial:i,concreteCurbMaterial:r,bridgeConcreteMaterial:o,tunnelLinerMaterial:a,tunnelPortalMaterial:c,tunnelLightFixtureMaterial:l,tunnelLightEmissiveMaterial:f,tunnelMarkerMaterial:d,tunnelClearanceMaterial:h,guardrailSteelMaterial:u,guardrailPostMaterial:g,guardrailDiscMaterial:_,streamMaterial:p,streamUniforms:m,firGeometry:y,firMaterial:M,broadleafGeometry:v,broadleafMaterial:T,juniperGeometry:b,juniperMaterial:R,grassGeometry:E,grassMaterial:S,boulderGeometry:x,boulderMaterial:A,riverBoulderGeometry:I,riverBoulderMaterial:U,catEyeAmberMaterial:P,catEyeWhiteMaterial:F,catEyeGeometry:k,chevronRightMaterial:H,chevronLeftMaterial:z,signPostMaterial:W,delineatorMaterial:V,mirrorHoodMaterial:J,mirrorGlassMaterial:st,windUniforms:t,setReflectorGlow:($,ct,mt)=>{const tt=Math.max($,ct*.55);P.emissiveIntensity=.14+tt*2.4,F.emissiveIntensity=.12+tt*1.9,_.emissiveIntensity=.22+tt*2.1,H.emissiveIntensity=.08+tt*.72,z.emissiveIntensity=.08+tt*.72,V.emissiveIntensity=.08+tt*.85,e.roughness=.86-mt*.52,e.metalness=.04+mt*.28,i.roughness=.94-mt*.24},dispose:()=>{e.dispose(),n.dispose(),i.dispose(),r.dispose(),o.dispose(),a.dispose(),c.dispose(),l.dispose(),f.dispose(),d.dispose(),h.dispose(),u.dispose(),g.dispose(),_.dispose(),p.dispose(),y.dispose(),M.dispose(),v.dispose(),T.dispose(),b.dispose(),R.dispose(),E.dispose(),S.dispose(),x.dispose(),A.dispose(),I.dispose(),U.dispose(),k.dispose(),P.dispose(),F.dispose(),H.dispose(),z.dispose(),W.dispose(),V.dispose(),J.dispose(),st.dispose()}}}function Ca(s){let t=0;const e=s.map(({geo:c,color:l})=>{const f=c.index?c.toNonIndexed():c.clone();return t+=f.attributes.position.count,{g:f,color:l}}),n=new Float32Array(t*3),i=new Float32Array(t*3),r=new Float32Array(t*3);let o=0;for(const{g:c,color:l}of e){c.computeVertexNormals();const f=c.attributes.position,d=c.attributes.normal;for(let h=0;h<f.count;h++){const u=(o+h)*3,g=f.getY(h),_=d.getY(h);n[u]=f.getX(h),n[u+1]=g,n[u+2]=f.getZ(h),i[u]=d.getX(h),i[u+1]=_,i[u+2]=d.getZ(h);const m=.84+Math.max(0,_)*.16+Math.min(.14,Math.max(0,g*.012));r[u]=Math.min(1,l.r*m),r[u+1]=Math.min(1,l.g*m),r[u+2]=Math.min(1,l.b*m)}o+=f.count,c.dispose()}const a=new xe;return a.setAttribute("position",new de(n,3)),a.setAttribute("normal",new de(i,3)),a.setAttribute("color",new de(r,3)),a}function Yg(){const s=[],t=new B("#66584c"),e=new Ue(.22,.38,8.2,6);e.translate(0,2.9,0),s.push({geo:e,color:t});const n=new Ue(.09,.22,6.6,6);n.rotateZ(.035),n.translate(.1,10.1,.04),s.push({geo:n,color:t});const i=[{y:4.5,angle:.15,reach:1.95,rx:2.35,ry:.62,rz:1.95,c:"#28452c"},{y:5.2,angle:2.25,reach:1.85,rx:2.2,ry:.58,rz:1.85,c:"#2e4e31"},{y:5.9,angle:4.35,reach:1.75,rx:2.1,ry:.56,rz:1.75,c:"#26422a"},{y:7.2,angle:1.05,reach:1.75,rx:2.15,ry:.56,rz:1.8,c:"#335536"},{y:7.9,angle:3.3,reach:1.65,rx:2,ry:.54,rz:1.7,c:"#2f5033"},{y:8.7,angle:5.4,reach:1.45,rx:1.85,ry:.52,rz:1.6,c:"#3a5f3c"},{y:10,angle:.6,reach:1.25,rx:1.75,ry:.5,rz:1.5,c:"#3f6741"},{y:10.9,angle:2.95,reach:1.05,rx:1.6,ry:.48,rz:1.4,c:"#3a603d"},{y:11.8,angle:4.9,reach:.8,rx:1.4,ry:.46,rz:1.25,c:"#457046"},{y:12.8,angle:1.7,reach:.25,rx:1.45,ry:.52,rz:1.3,c:"#497649"}];for(const r of i){const o=Math.cos(r.angle)*r.reach,a=Math.sin(r.angle)*r.reach,c=new Hn(1,0);c.scale(r.rx,r.ry,r.rz),c.rotateY(r.angle+.4),c.translate(o,r.y,a),s.push({geo:c,color:new B(r.c)});const l=new Hn(.76,0);l.scale(r.rx*.72,r.ry*.9,r.rz*.72),l.translate(o*1.18,r.y+.16,a*1.15),s.push({geo:l,color:new B(r.c)})}return Ca(s)}function $g(){const s=[],t=new Ue(.18,.32,5.2,6);t.translate(0,1.4,0),s.push({geo:t,color:new B("#5a4e42")});const e=[{x:0,y:4.8,z:0,rx:3.1,ry:2.3,rz:2.9,c:"#2a462b"},{x:1.8,y:4.1,z:1.1,rx:2.3,ry:1.85,rz:2.2,c:"#335433"},{x:-1.7,y:4.3,z:.9,rx:2.4,ry:1.9,rz:2.1,c:"#254026"},{x:.3,y:4.2,z:-1.7,rx:2.3,ry:1.8,rz:2.3,c:"#2f4e2f"},{x:.2,y:6.4,z:.1,rx:2.1,ry:1.65,rz:1.95,c:"#3c6139"}];for(const n of e){const i=new Cr(1,1);i.scale(n.rx,n.ry,n.rz),i.translate(n.x,n.y,n.z),s.push({geo:i,color:new B(n.c)})}return Ca(s)}function Zg(){const s=[],t=new Hn(1.1,0);t.scale(1.4,.72,1.25),t.translate(0,.45,0),s.push({geo:t,color:new B("#4a683b")});const e=new Hn(.84,0);e.scale(1.22,.64,1.12),e.translate(.78,.34,.34),s.push({geo:e,color:new B("#577742")});const n=new Hn(.78,0);return n.scale(1.18,.68,1.26),n.translate(-.7,.36,-.35),s.push({geo:n,color:new B("#3f5b34")}),Ca(s)}function Kg(){const s=[],t=[],e=[],n=new B("#5a7232"),i=new B("#b0b554"),r=5;for(let a=0;a<r;a++){const c=a/r*Math.PI*2+a%2*.28,l=.24+a%3*.08,f=.85+a%3*.18,d=.32,h=Math.cos(c)*.16,u=Math.sin(c)*.16,g=-Math.sin(c)*d,_=Math.cos(c)*d,m=Math.cos(c)*l,p=Math.sin(c)*l,y=[h-g,-.15,u-_],M=[h+g,-.15,u+_],v=[h+g*.52+m*.5,f*.55,u+_*.52+p*.5],T=[h-g*.52+m*.5,f*.55,u-_*.52+p*.5],b=[h+m*1.25,f,u+p*1.25],R=Math.cos(c),E=Math.sin(c),S=n.clone().lerp(i,.55),x=(A,I,U,k,P,F)=>{s.push(...A,...I,...U),t.push(R,.55,E,R,.55,E,R,.55,E),e.push(k.r,k.g,k.b,P.r,P.g,P.b,F.r,F.g,F.b)};x(y,M,v,n,n,S),x(y,v,T,n,S,S),x(T,v,b,S,S,i)}const o=new xe;return o.setAttribute("position",new le(s,3)),o.setAttribute("normal",new le(t,3)),o.setAttribute("color",new le(e,3)),o}function Jg(){const s=new Hn(1,0).toNonIndexed(),t=s.attributes.position,e=new Float32Array(t.count*3),n=new B("#686762");for(let i=0;i<t.count;i++){let r=t.getX(i),o=t.getY(i),a=t.getZ(i);r*=1.25,o*=.72,a*=1.05,t.setXYZ(i,r,o+.15,a);const c=.8+(o+1)*.14;e[i*3]=n.r*c,e[i*3+1]=n.g*c,e[i*3+2]=n.b*c}return s.setAttribute("color",new de(e,3)),s.computeVertexNormals(),s}function jg(){const s=new Cr(1,1),t=s.attributes.position,e=new Float32Array(t.count*3),n=new B("#4a5054"),i=new B("#7c7d78"),r=new B;for(let o=0;o<t.count;o++){let a=t.getX(o),c=t.getY(o),l=t.getZ(o);const f=1+.12*Math.sin(a*3.1+l*2.7);a*=1.32*f,c*=.65,l*=1.08*f,t.setXYZ(o,a,c+.08,l);const d=Math.min(1,Math.max(0,(c+.35)*1.1));r.copy(n).lerp(i,d*.65),e[o*3]=r.r,e[o*3+1]=r.g,e[o*3+2]=r.b}return s.setAttribute("color",new de(e,3)),s.computeVertexNormals(),s}class Qg{root=new ee;spline;assets;tileManager;textures;noise;quality;roadChunks=new Map;lastCenterRoadChunk=Number.NaN;cloudSeaMesh;cloudSeaMaterial;cloudPuffsMesh=null;cloudPuffOffsets=[];farMountainsGroup=new ee;farMountainMeshes=[];rainPoints;rainMaterial;rainPositions;rainCount=900;tunnelLightNear;tunnelLightAhead;constructor(t,e,n){this.textures=e,this.quality=n,this.spline=new Hc(t),this.noise=new ca(Zi(t)),this.assets=qg(e),this.tileManager=new Xg(t,this.spline,this.assets,n),this.root.add(this.tileManager.root);const{mesh:i,material:r}=this.createCloudSeaBlanket();this.cloudSeaMesh=i,this.cloudSeaMaterial=r,this.root.add(this.cloudSeaMesh),this.rebuildCloudPuffs(n.cloudPuffs),this.buildFarMountainRanges(),this.root.add(this.farMountainsGroup);const{lines:o,material:a,positions:c}=this.createRainSystem();this.rainPoints=o,this.rainMaterial=a,this.rainPositions=c,this.root.add(this.rainPoints),this.tunnelLightNear=new mc(16767126,0,42,1.35),this.tunnelLightAhead=new mc(16767126,0,48,1.35),this.root.add(this.tunnelLightNear,this.tunnelLightAhead);const l=this.spline.sample(0).position;this.tileManager.primeAround(l),this.updateStreaming(0,l)}resetSeed(t){this.clearAllRoadChunks(),this.spline=new Hc(t),this.noise=new ca(Zi(t)),this.lastCenterRoadChunk=Number.NaN,this.tileManager.resetWorld(t,this.spline);const e=this.spline.sample(0).position;this.tileManager.primeAround(e),this.updateStreaming(0,e)}setQuality(t,e,n){const i=t.cloudPuffs!==this.quality.cloudPuffs;this.quality=t,i&&this.rebuildCloudPuffs(t.cloudPuffs),this.tileManager.setQuality(t,n),this.updateStreaming(e,n)}updateStreaming(t,e){this.tileManager.updateStreaming(e);const n=Math.floor(t/ln);if(n===this.lastCenterRoadChunk)return;this.lastCenterRoadChunk=n;const i=n-this.quality.chunksBehind,r=n+this.quality.chunksAhead;this.spline.ensureGeneratedTo((r+2)*ln);for(const[o,a]of this.roadChunks.entries())(o<i||o>r)&&(this.root.remove(a.group),a.dispose(),this.roadChunks.delete(o));for(let o=i;o<=r;o++)if(!this.roadChunks.has(o)){const a=new Ig(o,this.spline,this.assets,this.textures);this.roadChunks.set(o,a),this.root.add(a.group)}}getWaterAudioIntensity(t,e){const n=this.tileManager.sampleNearbyWaterIntensity(t.x,t.z);return Math.min(1,Math.max(n,e*.72))}updateEnvironment(t,e,n,i,r,o,a,c,l,f,d,h,u,g,_=0,m=0){this.assets.windUniforms.uTime.value=e,this.assets.setReflectorGlow(Math.max(h,_*.85),u,g);const p=_>.02;if(this.tunnelLightNear.visible=p,this.tunnelLightAhead.visible=p,p){const b=this.spline.sample(m+4),R=this.spline.sample(m+24);this.tunnelLightNear.position.copy(b.position).addScaledVector(b.up,5.1),this.tunnelLightAhead.position.copy(R.position).addScaledVector(R.up,5.1),this.tunnelLightNear.intensity=_*26,this.tunnelLightAhead.intensity=_*22}const y=this.assets.streamUniforms;y.uTime.value=e,y.uSunDir.value.copy(i),y.uSunColor.value.copy(r),y.uSkyColor.value.copy(o),y.uFogColor.value.copy(l),y.uFogDensity.value=f;const M=d==="cloudsea"?n.y-82:d==="fog"?n.y-28:d==="rain"?n.y-95:n.y-160;this.cloudSeaMesh.position.set(n.x,zi.lerp(this.cloudSeaMesh.position.y,M,t*1.4),n.z);const v=this.cloudSeaMaterial.uniforms;if(v.uTime.value=e,v.uWorldOffset.value.set(n.x,n.z),v.uSunDir.value.copy(i),v.uTopColor.value.copy(a),v.uShadowColor.value.copy(c),v.uFogColor.value.copy(l),v.uOpacity.value=d==="cloudsea"?.9:d==="fog"?.86:d==="rain"?.75:.48,this.cloudPuffsMesh){const b=new te,R=new xn,E=new L,S=new L,x=new L(0,1,0),A=this.cloudPuffsMesh.material;A.color.copy(a),A.opacity=d==="cloudsea"?.34:d==="fog"?.46:d==="rain"?.28:.12;const I=this.cloudSeaMesh.position.y+18;for(let U=0;U<this.cloudPuffOffsets.length;U++){const k=this.cloudPuffOffsets[U],P=((k.x+e*k.speed)%1400+2100)%1400-700,F=((k.z+e*k.speed*.45)%1400+2100)%1400-700;E.set(n.x+P,I+k.y+Math.sin(e*.25+k.phase)*7,n.z+F),R.setFromAxisAngle(x,k.phase),S.set(k.scale,k.scale*.38,k.scale),b.compose(E,R,S),this.cloudPuffsMesh.setMatrixAt(U,b)}this.cloudPuffsMesh.instanceMatrix.needsUpdate=!0}this.farMountainsGroup.position.set(n.x,n.y-120,n.z);for(const b of this.farMountainMeshes){const R=new B("#283b34");b.mat.color.copy(l).lerp(R,b.depthTint*(1-h*.32))}const T=g*(1-_*.95);if(this.rainPoints.visible=T>.02,this.rainPoints.visible){this.rainMaterial.opacity=T*.48,this.rainPoints.position.set(n.x,n.y,n.z);const b=34*t,R=5.5*t;for(let E=0;E<this.rainCount;E++){const S=E*6;let x=this.rainPositions[S]-R,A=this.rainPositions[S+1]-b;const I=this.rainPositions[S+2];A<-12&&(A+=42,x=(Math.random()-.5)*62),x<-31&&(x+=62),this.rainPositions[S]=x,this.rainPositions[S+1]=A,this.rainPositions[S+2]=I,this.rainPositions[S+3]=x+.16,this.rainPositions[S+4]=A+1.05,this.rainPositions[S+5]=I}this.rainPoints.geometry.attributes.position.needsUpdate=!0}}createCloudSeaBlanket(){const t=new Be(4600,4600,96,96);t.rotateX(-Math.PI*.5);const e=new fn({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uWorldOffset:{value:new wt},uSunDir:{value:new L(.4,.5,-.6)},uTopColor:{value:new B("#f7f4ee")},uShadowColor:{value:new B("#8ba0b8")},uFogColor:{value:new B("#b6cce0")},uOpacity:{value:.9}},vertexShader:`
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
      `}),n=new xt(t,e);return n.position.y=360,n.renderOrder=2,{mesh:n,material:e}}rebuildCloudPuffs(t){this.cloudPuffsMesh&&(this.root.remove(this.cloudPuffsMesh),this.cloudPuffsMesh.geometry.dispose(),this.cloudPuffsMesh.material.dispose(),this.cloudPuffsMesh=null);const e=new Be(1,1);e.rotateX(-Math.PI*.5);const n=new fi({map:this.textures.cloudPuff,transparent:!0,depthWrite:!1,opacity:.34,side:Ie});this.cloudPuffsMesh=new Cn(e,n,t),this.cloudPuffsMesh.renderOrder=3,this.cloudPuffOffsets=[];for(let i=0;i<t;i++)this.cloudPuffOffsets.push({x:(Math.random()-.5)*1400,y:(Math.random()-.5)*45,z:(Math.random()-.5)*1400,scale:130+Math.random()*210,speed:4+Math.random()*8,phase:Math.random()*Math.PI*2});this.root.add(this.cloudPuffsMesh)}buildFarMountainRanges(){const t=[{innerR:680,outerR:1220,peakH:380,baseDrop:-240,phase:.4,depthTint:.56},{innerR:1220,outerR:1950,peakH:560,baseDrop:-220,phase:2.1,depthTint:.36},{innerR:1920,outerR:2900,peakH:760,baseDrop:-200,phase:4.3,depthTint:.2}];for(const e of t){const o=new Float32Array(4221),a=[];for(let d=0;d<=6;d++){const h=d/6,u=zi.lerp(e.innerR,e.outerR,h);for(let g=0;g<=200;g++){const _=g/200*Math.PI*2,m=Math.cos(_)*u,p=Math.sin(_)*u,y=this.noise.erodedMountain(m*.72+e.phase*180,p*.72-e.phase*140),M=Math.sin(h*Math.PI),v=.55+.45*Math.sin(_*5+e.phase)*Math.cos(_*3-e.phase),T=e.baseDrop+M*e.peakH*(.42+y.height*.72)*v+h*70,b=d*201+g;o[b*3]=m,o[b*3+1]=T,o[b*3+2]=p}}for(let d=0;d<6;d++)for(let h=0;h<200;h++){const u=d*201+h,g=u+1,_=(d+1)*201+h,m=_+1;a.push(u,g,_,g,m,_)}const c=new xe;c.setAttribute("position",new de(o,3)),c.setIndex(a),c.computeVertexNormals();const l=new Nt({color:new B("#475c6e"),roughness:1,metalness:0,flatShading:!1,fog:!0}),f=new xt(c,l);this.farMountainsGroup.add(f),this.farMountainMeshes.push({mesh:f,mat:l,depthTint:e.depthTint})}}createRainSystem(){const t=new Float32Array(this.rainCount*6);for(let r=0;r<this.rainCount;r++){const o=(Math.random()-.5)*62,a=(Math.random()-.2)*42,c=(Math.random()-.5)*62,l=r*6;t[l]=o,t[l+1]=a,t[l+2]=c,t[l+3]=o+.16,t[l+4]=a+1.05,t[l+5]=c}const e=new xe;e.setAttribute("position",new de(t,3));const n=new Al({color:new B("#c8d8e6"),transparent:!0,opacity:.4,depthWrite:!1}),i=new Fu(e,n);return i.visible=!1,i.frustumCulled=!1,{lines:i,material:n,positions:t}}clearAllRoadChunks(){for(const t of this.roadChunks.values())this.root.remove(t.group),t.dispose();this.roadChunks.clear()}dispose(){this.clearAllRoadChunks(),this.tileManager.dispose(),this.assets.dispose(),this.cloudSeaMesh.geometry.dispose(),this.cloudSeaMaterial.dispose(),this.cloudPuffsMesh&&(this.cloudPuffsMesh.geometry.dispose(),this.cloudPuffsMesh.material.dispose());for(const t of this.farMountainMeshes)t.mesh.geometry.dispose(),t.mat.dispose();this.rainPoints.geometry.dispose(),this.rainMaterial.dispose()}}const he=(s,t=18)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`,se={brandCrest:(s=20)=>he('<path d="M2.5 18.5L9.2 7.5L13.5 13.8L16.8 9.2L21.5 18.5"/><path d="M2 18.5H22" stroke-opacity="0.45"/>',s),scene:()=>he('<path d="M3 18l5.5-8 4.2 5.2 2.8-3.7L21 18H3z"/><circle cx="17.5" cy="6.5" r="2.2"/>'),vehicle:()=>he('<path d="M3.5 14.5l1.6-4.8A2 2 0 0 1 7 8.3h10a2 2 0 0 1 1.9 1.4l1.6 4.8"/><path d="M2.5 14.5h19v3.2a1 1 0 0 1-1 1h-1.2a1.5 1.5 0 0 1-3 0H7.7a1.5 1.5 0 0 1-3 0H3.5a1 1 0 0 1-1-1v-3.2z"/>'),moto:()=>he('<circle cx="5.5" cy="16.5" r="3"/><circle cx="18.5" cy="16.5" r="3"/><path d="M8.5 16.5h4.2l3.3-6.5h-4l-2.5 3.2H6.8"/><path d="M14.5 7.5h3.2l1.8 3.5"/>'),coach:()=>he('<rect x="3" y="6" width="18" height="11" rx="2"/><path d="M3 12.5h18"/><circle cx="7" cy="18.2" r="1.4"/><circle cx="17" cy="18.2" r="1.4"/>'),camera:()=>he('<path d="M3 9a2 2 0 0 1 2-2h2.2l1.5-2h6.6l1.5 2H19a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z"/><circle cx="12" cy="13" r="3.2"/>'),audio:()=>he('<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 6a8.5 8.5 0 0 1 0 12"/>'),audioMuted:()=>he('<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M16 9l5 6"/><path d="M21 9l-5 6"/>'),settings:()=>he('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'),eyeOff:()=>he('<path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-10-8-10-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="M1 1l22 22"/>'),eye:()=>he('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>'),help:()=>he('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.8.8c0 1.6-2.3 2.1-2.3 3.4"/><circle cx="12" cy="17.2" r="0.6" fill="currentColor"/>'),headlight:(s=16)=>he('<path d="M9 6a6 6 0 0 0 0 12h2V6H9z"/><path d="M14.5 7.5l5-1"/><path d="M14.5 12h5.5"/><path d="M14.5 16.5l5 1"/>',s),shuffle:(s=16)=>he('<path d="M16 3h5v5"/><path d="M4 20L21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/>',s),reset:(s=16)=>he('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',s),close:(s=18)=>he('<path d="M18 6L6 18"/><path d="M6 6l12 12"/>',s),sunrise:(s=16)=>he('<path d="M12 3v3"/><path d="M4.9 10.9l2.1 2.1"/><path d="M19.1 10.9l-2.1 2.1"/><path d="M2 18h20"/><path d="M7 18a5 5 0 0 1 10 0"/>',s),sun:(s=16)=>he('<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M4.9 4.9l1.4 1.4"/><path d="M17.7 17.7l1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M4.9 19.1l1.4-1.4"/><path d="M17.7 6.3l1.4-1.4"/>',s),sunset:(s=16)=>he('<path d="M12 10V4"/><path d="M2 18h20"/><path d="M6 18a6 6 0 0 1 12 0"/><path d="M4 21h16" stroke-opacity="0.5"/>',s),twilight:(s=16)=>he('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',s),stars:(s=16)=>he('<path d="M12 3l1.4 3.6L17 8l-3.6 1.4L12 13l-1.4-3.6L7 8l3.6-1.4L12 3z"/><path d="M18.5 14l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z"/><circle cx="6" cy="17" r="1" fill="currentColor"/>',s),cloudSea:(s=16)=>he('<path d="M6.5 16h11a4 4 0 0 0 .5-7.95A5.5 5.5 0 0 0 7.2 6.8 3.8 3.8 0 0 0 6.5 16z"/><path d="M3 19.5h18" stroke-opacity="0.6"/>',s),fog:(s=16)=>he('<path d="M3 9h18"/><path d="M5 13.5h14"/><path d="M3 18h16"/>',s),rain:(s=16)=>he('<path d="M6 14h12a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 8.5 6 3.5 3.5 0 0 0 6 14z"/><path d="M8 17l-1 3"/><path d="M12 17l-1 3"/><path d="M16 17l-1 3"/>',s),music:(s=16)=>he('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',s),minus:(s=14)=>he('<path d="M5 12h14"/>',s),plus:(s=14)=>he('<path d="M12 5v14"/><path d="M5 12h14"/>',s),chevronLeft:(s=20)=>he('<path d="M15 18l-6-6 6-6"/>',s),chevronRight:(s=20)=>he('<path d="M9 18l6-6-6-6"/>',s)},tv={chase:"追尾視角",cockpit:"第一人稱座艙",hood:"車頭視角",orbit:"自由環繞"};class ev{root;actions;settings;activeDrawer=null;toastTimer=null;entryCueDismissed=!1;elAltVal;elGradeVal;elZoneDot;elZoneName;elOdoVal;elOdoUnit;elSpeedVal;elSpeedUnit;elAvgVal;elCurvePath;elAutosteerBtn;elCruiseDown;elCruiseUp;elHeadlightChip;elCameraChip;elBrandSeed;elMuteBtn;elEntryCue;elToast;elDrawerAnchor;elTouchLayer;elTimeSliderVal=null;elTimeSliderInput=null;elFpsVal=null;tLeft=!1;tRight=!1;tGas=!1;tBrake=!1;constructor(t,e,n){this.root=t,this.settings={...e},this.actions=n,this.mountSkeleton(),this.syncSettingsUI(e),window.setTimeout(()=>this.dismissEntryCue(),7e3)}mountSkeleton(){this.root.innerHTML=`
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
        ${se.eye()}
        <span>顯示介面 (H)</span>
      </button>

      <div class="touch-controls-layer ${this.settings.touchControlsVisible?"":"hidden"}" id="touch-layer">
        <div class="touch-cluster">
          <button type="button" class="touch-btn" id="touch-left" aria-label="左轉">${se.chevronLeft()}</button>
          <button type="button" class="touch-btn" id="touch-right" aria-label="右轉">${se.chevronRight()}</button>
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
                ${se.minus()}
              </button>
              <button type="button" class="autosteer-pill active" id="btn-autosteer" aria-pressed="true" title="切換自動駕駛 (E)">
                AUTOSTEER
              </button>
              <button type="button" class="cruise-nudge-btn" id="btn-cruise-up" aria-label="提高巡航時速" title="提高巡航速 (+)">
                ${se.plus()}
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
                ${se.headlight(14)}
                <span>自動頭燈</span>
              </button>
              <button type="button" class="status-micro-btn" id="chip-camera" title="切換鏡頭 (C)">
                ${se.camera()}
                <span>追尾視角</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Bottom Minimal Navigation Dock -->
        <nav class="dock-row" aria-label="模擬器控制列">
          <div class="dock-brand">
            ${se.brandCrest(18)}
            <span class="dock-brand-name">雲嶺 3275</span>
            <span class="dock-brand-seed" id="hud-brand-seed">WULING-3275</span>
          </div>

          <div class="dock-tabs">
            <button type="button" class="dock-tab-btn" data-tab="scene" aria-expanded="false">
              ${se.scene()}<span>場景</span>
            </button>
            <button type="button" class="dock-tab-btn" data-tab="vehicle" aria-expanded="false">
              ${se.vehicle()}<span>載具</span>
            </button>
            <button type="button" class="dock-tab-btn" data-tab="camera" aria-expanded="false">
              ${se.camera()}<span>鏡頭</span>
            </button>
            <button type="button" class="dock-tab-btn" data-tab="audio" aria-expanded="false">
              ${se.music(18)}<span>聲景</span>
            </button>
            <button type="button" class="dock-tab-btn" data-tab="settings" aria-expanded="false">
              ${se.settings()}<span>設定</span>
            </button>
          </div>

          <div class="dock-actions">
            <button type="button" class="icon-action-btn" id="btn-mute" aria-label="靜音或開啟音效" title="靜音 / 開啟 (M)">
              ${se.audio()}
            </button>
            <button type="button" class="icon-action-btn" id="btn-hide-hud" aria-label="純淨攝影模式" title="隱藏介面 (H)">
              ${se.eyeOff()}
            </button>
            <button type="button" class="icon-action-btn" id="btn-help" aria-label="操作快捷鍵" title="操作指南 (?)">
              ${se.help()}
            </button>
          </div>
        </nav>
      </div>
    `,this.elAltVal=this.root.querySelector("#hud-alt"),this.elGradeVal=this.root.querySelector("#hud-grade"),this.elZoneDot=this.root.querySelector("#hud-zone-dot"),this.elZoneName=this.root.querySelector("#hud-zone-name"),this.elOdoVal=this.root.querySelector("#hud-odo"),this.elOdoUnit=this.root.querySelector("#hud-odo-unit"),this.elSpeedVal=this.root.querySelector("#hud-speed"),this.elSpeedUnit=this.root.querySelector("#hud-speed-unit"),this.elAvgVal=this.root.querySelector("#hud-avg"),this.elCurvePath=this.root.querySelector("#hud-curve-path"),this.elAutosteerBtn=this.root.querySelector("#btn-autosteer"),this.elCruiseDown=this.root.querySelector("#btn-cruise-down"),this.elCruiseUp=this.root.querySelector("#btn-cruise-up"),this.elHeadlightChip=this.root.querySelector("#chip-headlight"),this.elCameraChip=this.root.querySelector("#chip-camera"),this.elBrandSeed=this.root.querySelector("#hud-brand-seed"),this.elMuteBtn=this.root.querySelector("#btn-mute"),this.elEntryCue=this.root.querySelector("#hud-entry-cue"),this.elToast=this.root.querySelector("#hud-toast"),this.elDrawerAnchor=this.root.querySelector("#hud-drawer-anchor"),this.elTouchLayer=this.root.querySelector("#touch-layer"),this.bindStaticHandlers(),this.bindTouchHandlers()}bindStaticHandlers(){this.elAutosteerBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleAutosteer()}),this.elCruiseDown.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onAdjustCruise(-5)}),this.elCruiseUp.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onAdjustCruise(5)}),this.elHeadlightChip.addEventListener("click",()=>{this.actions.onUserInteraction();const t=["auto","on","off"],e=t[(t.indexOf(this.settings.headlightMode)+1)%t.length];this.actions.onSelectHeadlightMode(e)}),this.elCameraChip.addEventListener("click",()=>{this.actions.onUserInteraction();const t=["chase","cockpit","hood","orbit"],e=t[(t.indexOf(this.settings.cameraMode)+1)%t.length];this.actions.onSelectCamera(e)}),this.root.querySelectorAll(".dock-tab-btn").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction();const e=t.dataset.tab;this.toggleDrawer(e)})}),this.elMuteBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMute()}),this.root.querySelector("#btn-hide-hud").addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleHudHidden()}),this.root.querySelector("#btn-restore-hud").addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleHudHidden()}),this.root.querySelector("#btn-help").addEventListener("click",()=>{this.actions.onUserInteraction(),this.toggleDrawer("help")}),document.getElementById("scene-canvas")?.addEventListener("pointerdown",()=>{this.activeDrawer&&this.closeDrawer()})}bindTouchHandlers(){const t=()=>{const n=(this.tRight?1:0)-(this.tLeft?1:0);this.actions.onTouchInput(n,this.tGas?1:0,this.tBrake?1:0)},e=(n,i)=>{const r=this.root.querySelector(n);if(!r)return;const o=a=>{a&&this.actions.onUserInteraction(),r.classList.toggle("pressed",a),i(a),t()};r.addEventListener("pointerdown",a=>{a.preventDefault(),r.setPointerCapture(a.pointerId),o(!0)}),r.addEventListener("pointerup",()=>o(!1)),r.addEventListener("pointercancel",()=>o(!1))};e("#touch-left",n=>this.tLeft=n),e("#touch-right",n=>this.tRight=n),e("#touch-gas",n=>this.tGas=n),e("#touch-brake",n=>this.tBrake=n)}dismissEntryCue(){this.entryCueDismissed||(this.entryCueDismissed=!0,this.elEntryCue.classList.add("faded"))}showToast(t){this.elToast.textContent=t,this.elToast.classList.add("visible"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.elToast.classList.remove("visible"),this.toastTimer=null},2200)}toggleDrawer(t){this.activeDrawer===t?this.closeDrawer():(this.activeDrawer=t,this.renderDrawer())}closeDrawer(){this.activeDrawer&&(this.activeDrawer=null,this.elDrawerAnchor.classList.remove("open"),this.updateDockTabHighlights())}updateDockTabHighlights(){this.root.querySelectorAll(".dock-tab-btn").forEach(e=>{const n=e.dataset.tab===this.activeDrawer;e.setAttribute("aria-expanded",n?"true":"false")}),this.root.querySelector("#btn-help")?.classList.toggle("active",this.activeDrawer==="help")}syncSettingsUI(t){this.settings={...t},this.root.classList.toggle("hud-hidden",t.hudHidden),this.elTouchLayer.classList.toggle("hidden",!t.touchControlsVisible||t.hudHidden),this.elBrandSeed.textContent=t.seed,this.elAutosteerBtn.classList.toggle("active",t.autosteer),this.elAutosteerBtn.setAttribute("aria-pressed",t.autosteer?"true":"false"),this.elAutosteerBtn.textContent=t.autosteer?`AUTOSTEER · ${Math.round(t.cruiseTargetKmh)}`:"MANUAL DRIVE",this.elCruiseDown.classList.toggle("hidden-nudge",!t.autosteer),this.elCruiseUp.classList.toggle("hidden-nudge",!t.autosteer),this.elMuteBtn.innerHTML=t.audioMuted?se.audioMuted():se.audio(),this.elMuteBtn.classList.toggle("active",t.audioMuted);const e=this.elCameraChip.querySelector("span");e&&(e.textContent=tv[t.cameraMode]),this.elSpeedUnit.textContent=t.speedUnit==="mph"?"MPH":"KM/H",this.elOdoUnit.textContent=t.speedUnit==="mph"?"MI":"KM",this.activeDrawer&&this.renderDrawer()}updateTelemetry(t,e){const i=this.settings.speedUnit==="mph"?.621371:1;this.elAltVal.textContent=Math.round(t.altitudeMeters).toLocaleString("en-US");const r=t.gradePercent>=0?"+":"";this.elGradeVal.textContent=`${r}${t.gradePercent.toFixed(1)}%`,this.elZoneDot.dataset.zone!==t.zoneId&&(this.elZoneDot.dataset.zone=t.zoneId,this.elZoneName.textContent=t.zoneName),this.elOdoVal.textContent=(t.odometerKm*i).toFixed(1),this.elSpeedVal.textContent=(t.speedKmh*i).toFixed(1),this.elAvgVal.textContent=(t.avg5kmKmh*i).toFixed(1),this.elHeadlightChip.classList.toggle("lit",t.headlightsActive);const o=this.elHeadlightChip.querySelector("span");if(o){const a=this.settings.headlightMode==="auto"?t.headlightsActive?"頭燈已啟":"自動頭燈":this.settings.headlightMode==="on"?"頭燈常亮":"頭燈關閉";o.textContent=a}if(t.upcomingCurvePoints.length>1){let a="";for(let c=0;c<t.upcomingCurvePoints.length;c++){const l=t.upcomingCurvePoints[c],f=(l.x*42).toFixed(1),d=(-l.y*52).toFixed(1);a+=c===0?`M ${f} ${d}`:` L ${f} ${d}`}this.elCurvePath.setAttribute("d",a)}this.activeDrawer==="scene"&&this.settings.autoTimeCycle&&this.elTimeSliderVal&&this.elTimeSliderInput&&(this.elTimeSliderVal.textContent=vo(e),this.elTimeSliderInput.value=e.toFixed(2)),this.activeDrawer==="settings"&&this.elFpsVal&&(this.elFpsVal.textContent=`${Math.round(t.fps)} FPS`)}renderDrawer(){this.elTimeSliderVal=null,this.elTimeSliderInput=null,this.elFpsVal=null,this.updateDockTabHighlights();let t="",e="";if(this.activeDrawer==="scene"){t="高山場景與天象";const n=[{id:"dawn",label:"晨曦雲海",icon:se.sunrise()},{id:"noon",label:"晴朗高山",icon:se.sun()},{id:"sunset",label:"金紅夕陽",icon:se.sunset()},{id:"twilight",label:"紫暮藍調",icon:se.twilight()},{id:"night",label:"暗空星空",icon:se.stars()}],i=[{id:"clear",label:"晴朗通透",icon:se.sun()},{id:"cloudsea",label:"雲海山嵐",icon:se.cloudSea()},{id:"fog",label:"午後濃霧",icon:se.fog()},{id:"rain",label:"高山細雨",icon:se.rain()}];e=`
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
            <span class="control-val-mono" id="drawer-time-val">${vo(this.settings.timeOfDay)}</span>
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
          <div class="control-row-head"><span>無限山路種子碼（Seed）</span></div>
          <form class="seed-input-row" id="seed-form">
            <input type="text" class="seed-input" id="seed-input" value="${nv(this.settings.seed)}" maxlength="20" aria-label="山路種子碼" />
            <button type="submit" class="action-pill-btn primary">套用路段</button>
            <button type="button" class="action-pill-btn" id="btn-random-seed" title="隨機生成全新台灣山道">
              ${se.shuffle()}<span>換條山路</span>
            </button>
          </form>
        </div>
      `}else if(this.activeDrawer==="vehicle"){t="載具與塗裝";const n=[{id:"coupe",label:"雲嶺 GT 跑車",sub:"流線雙門 · 靈敏巡航",icon:se.vehicle()},{id:"moto",label:"稜線流線重機",sub:"過彎傾角 · 座艙雙鏡",icon:se.moto()},{id:"coach",label:"合歡觀光巴士",sub:"高視野 · 沉穩懸吊",icon:se.coach()}],i=[{id:"auto",label:"自動感應"},{id:"on",label:"頭燈常亮"},{id:"off",label:"關閉頭燈"}];e=`
        <div class="control-group">
          <div class="control-row-head"><span>選擇載具</span></div>
          <div class="choice-grid choice-grid-3">
            ${n.map(r=>`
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
            ${As.map(r=>`
              <button type="button" class="paint-swatch-btn ${this.settings.vehiclePaintId===r.id?"selected":""}" data-paint="${r.id}">
                <span class="swatch-dot" style="background:${r.hex}"></span>
                <span>${r.name}</span>
              </button>`).join("")}
          </div>
        </div>

        <div class="control-group">
          <div class="control-row-head"><span>車燈模式（快捷鍵 L）</span></div>
          <div class="choice-grid choice-grid-3">
            ${i.map(r=>`
              <button type="button" class="choice-btn ${this.settings.headlightMode===r.id?"selected":""}" data-hl="${r.id}">
                <span>${r.label}</span>
              </button>`).join("")}
          </div>
        </div>

        <div class="seed-input-row">
          <button type="button" class="action-pill-btn" id="btn-reset-road" style="flex:1">
            ${se.reset()}<span>回正至右側車道（R）</span>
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
            ${n.map(r=>`
              <button type="button" class="choice-btn ${this.settings.quality===r?"selected":""}" data-quality="${r}">
                <span>${Ui[r].label}</span>
                <span class="choice-btn-sub">${i[r]}</span>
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
          ${[["油門 / 煞車倒車","W S / ↑ ↓"],["左右轉向","A D / ← →"],["自動巡航開關","E"],["增減巡航目標速","+ - / Q Z"],["切換四種鏡頭","C"],["切換車燈模式","L"],["隱藏介面攝影模式","H"],["回正至右側車道","R"],["快速切換五段天色","1 – 5"],["靜音 / 開啟聲景","M"],["拖曳畫面環顧山景","滑鼠左鍵"],["環繞鏡頭縮放","滑鼠滾輪"]].map(([i,r])=>`<div class="shortcut-item"><span>${i}</span><kbd class="keycap">${r}</kbd></div>`).join("")}
        </div>
        <div style="font-size:12px;color:var(--mist-dim);line-height:1.5">
          支援 Xbox / PlayStation 標準手把（左類比轉向、RT/LT 油門煞車、Y 換鏡頭、X 自動駕駛、B 車燈）。
        </div>
      `);this.elDrawerAnchor.innerHTML=`
      <div class="drawer-surface">
        <div class="drawer-header">
          <h2 class="drawer-title">${t}</h2>
          <button type="button" class="drawer-close-btn" id="drawer-close" aria-label="關閉面板">
            ${se.close()}
          </button>
        </div>
        <div class="drawer-body">${e}</div>
      </div>
    `,this.elDrawerAnchor.classList.add("open"),this.bindDrawerEvents()}bindDrawerEvents(){if(this.elDrawerAnchor.querySelector("#drawer-close")?.addEventListener("click",()=>this.closeDrawer()),this.activeDrawer==="scene")this.elDrawerAnchor.querySelectorAll("[data-lighting]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectLightingPreset(t.dataset.lighting)})}),this.elTimeSliderVal=this.elDrawerAnchor.querySelector("#drawer-time-val"),this.elTimeSliderInput=this.elDrawerAnchor.querySelector("#drawer-time-slider"),this.elTimeSliderInput?.addEventListener("input",()=>{const t=Number(this.elTimeSliderInput.value);this.elTimeSliderVal&&(this.elTimeSliderVal.textContent=vo(t)),this.actions.onSetTimeOfDay(t)}),this.elDrawerAnchor.querySelector("#switch-autotime")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleAutoTimeCycle()}),this.elDrawerAnchor.querySelectorAll("[data-weather]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectWeatherPreset(t.dataset.weather)})}),this.elDrawerAnchor.querySelector("#seed-form")?.addEventListener("submit",t=>{t.preventDefault();const n=this.elDrawerAnchor.querySelector("#seed-input")?.value.trim().toUpperCase();n&&this.actions.onApplySeed(n)}),this.elDrawerAnchor.querySelector("#btn-random-seed")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onRandomizeSeed()});else if(this.activeDrawer==="vehicle")this.elDrawerAnchor.querySelectorAll("[data-vehicle]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectVehicle(t.dataset.vehicle)})}),this.elDrawerAnchor.querySelectorAll("[data-paint]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectPaint(t.dataset.paint)})}),this.elDrawerAnchor.querySelectorAll("[data-hl]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectHeadlightMode(t.dataset.hl)})}),this.elDrawerAnchor.querySelector("#btn-reset-road")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onResetRoad()});else if(this.activeDrawer==="camera"){this.elDrawerAnchor.querySelectorAll("[data-cam]").forEach(n=>{n.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectCamera(n.dataset.cam)})});const t=this.elDrawerAnchor.querySelector("#drawer-fov-slider"),e=this.elDrawerAnchor.querySelector("#drawer-fov-val");t?.addEventListener("input",()=>{const n=Number(t.value);e&&(e.textContent=`${n}°`),this.actions.onSetFov(n)})}else if(this.activeDrawer==="audio"){this.elDrawerAnchor.querySelector("#switch-sound-on")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMute()}),this.elDrawerAnchor.querySelector("#switch-music-on")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMusic()});const t=this.elDrawerAnchor.querySelector("#vol-master"),e=this.elDrawerAnchor.querySelector("#vol-ambient"),n=this.elDrawerAnchor.querySelector("#vol-music"),i=this.elDrawerAnchor.querySelector("#vol-master-val"),r=this.elDrawerAnchor.querySelector("#vol-ambient-val"),o=this.elDrawerAnchor.querySelector("#vol-music-val"),a=()=>{this.actions.onUserInteraction();const c=Number(t?.value??this.settings.masterVolume),l=Number(e?.value??this.settings.ambientVolume),f=Number(n?.value??this.settings.musicVolume);i&&(i.textContent=`${Math.round(c*100)}%`),r&&(r.textContent=`${Math.round(l*100)}%`),o&&(o.textContent=`${Math.round(f*100)}%`),this.actions.onSetVolumes(c,l,f)};t?.addEventListener("input",a),e?.addEventListener("input",a),n?.addEventListener("input",a)}else this.activeDrawer==="settings"&&(this.elFpsVal=this.elDrawerAnchor.querySelector("#drawer-fps-val"),this.elDrawerAnchor.querySelectorAll("[data-quality]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectQuality(t.dataset.quality)})}),this.elDrawerAnchor.querySelectorAll("[data-unit]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectSpeedUnit(t.dataset.unit)})}),this.elDrawerAnchor.querySelector("#switch-touch")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleTouchControls()}))}}function vo(s){const t=(s%24+24)%24,e=Math.floor(t),n=Math.floor((t-e)*60);return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function nv(s){return s.replace(/[&<>"']/g,t=>{switch(t){case"&":return"&amp;";case"<":return"&lt;";case">":return"&gt;";case'"':return"&quot;";default:return"&#39;"}})}function Jc(s){let t="dawn",e=1/0;for(const[n,i]of Object.entries(la)){const r=Math.min(Math.abs(s-i),24-Math.abs(s-i));r<e&&(e=r,t=n)}return t}const iv={dawn:"晨曦雲海",noon:"晴朗高山",sunset:"金紅夕陽",twilight:"紫暮藍調",night:"暗空星空"},sv={clear:"晴朗通透",cloudsea:"雲海山嵐",fog:"午後濃霧",rain:"高山細雨"},rv={coupe:"雲嶺 GT 雙門跑車",moto:"稜線流線重機",coach:"合歡觀光巴士"},jc={chase:"追尾視角",cockpit:"第一人稱座艙",hood:"車頭視角",orbit:"自由環繞"};function ov(s){return s<2850?{id:"fir",name:"台灣冷杉林帶"}:s<3060?{id:"juniper",name:"玉山圓柏過渡帶"}:{id:"bamboo",name:"玉山箭竹稜線"}}function av(){const s=document.getElementById("scene-canvas"),t=document.getElementById("hud-root");if(!s||!t)return;const e="ontouchstart"in window||navigator.maxTouchPoints>0,n={seed:"WULING-3275",lightingPreset:"dawn",weatherPreset:"cloudsea",timeOfDay:la.dawn,autoTimeCycle:!1,vehicleType:"coupe",vehiclePaintId:As[0].id,headlightMode:"auto",cameraMode:"chase",cameraFov:62,autosteer:!0,cruiseTargetKmh:72,quality:"balanced",speedUnit:"kmh",hudHidden:!1,touchControlsVisible:e&&window.innerWidth<900,audioMuted:!1,musicEnabled:!0,masterVolume:.72,ambientVolume:.75,musicVolume:.48};re.enabled=!0;const i=new ag({canvas:s,antialias:!0,powerPreference:"high-performance"});i.outputColorSpace=ze,i.toneMapping=nl,i.toneMappingExposure=1.04,i.shadowMap.enabled=Ui[n.quality].shadowsEnabled,i.shadowMap.type=tl;const r=()=>{const P=Ui[n.quality];i.setPixelRatio(Math.min(window.devicePixelRatio||1,P.maxDpr)),i.setSize(window.innerWidth,window.innerHeight,!1)};r();const o=new Au,a=new $e(n.cameraFov,window.innerWidth/window.innerHeight,.12,4200),c=xg(i.capabilities.getMaxAnisotropy()),l=new Qg(n.seed,c,Ui[n.quality]);o.add(l.root);const f=new _g(o,Ui[n.quality]),d=new lg;d.setVolumes(n.audioMuted,n.musicEnabled,n.masterVolume,n.ambientVolume,n.musicVolume);const h=new vg(l.spline,n.vehicleType);let u=Gc(n.vehicleType,n.vehiclePaintId,c);o.add(u.root);const g=new ug;g.baseFov=n.cameraFov,g.setMode(n.cameraMode,u);const _=P=>{P!==n.vehicleType&&(n.vehicleType=P,o.remove(u.root),u.dispose(),u=Gc(P,n.vehiclePaintId,c),o.add(u.root),h.setVehicleType(P),d.setVehicleType(P),g.setMode(n.cameraMode,u),v.syncSettingsUI(n),v.showToast(`已切換載具：${rv[P]}`))},m=()=>{v.dismissEntryCue(),d.unlock()},p=P=>{n.lightingPreset=P,n.timeOfDay=la[P],n.autoTimeCycle=!1,v.syncSettingsUI(n),v.showToast(`天色：${iv[P]}`)},y=P=>{n.weatherPreset=P,v.syncSettingsUI(n),v.showToast(`氣候：${sv[P]}`)},M=P=>{n.seed=P,l.resetSeed(P),h.resetToRoad(l.spline,!0),g.snapToTarget(),v.syncSettingsUI(n),v.showToast(`已生成全新高山路段：${P}`)},v=new ev(t,n,{onSelectLightingPreset:p,onSelectWeatherPreset:y,onSetTimeOfDay:P=>{n.timeOfDay=P,n.autoTimeCycle=!1,n.lightingPreset=Jc(P)},onToggleAutoTimeCycle:()=>{n.autoTimeCycle=!n.autoTimeCycle,v.syncSettingsUI(n),v.showToast(n.autoTimeCycle?"動態時間流逝：開啟":"動態時間流逝：暫停")},onApplySeed:M,onRandomizeSeed:()=>M(cg()),onSelectVehicle:_,onSelectPaint:P=>{const F=As.find(H=>H.id===P);F&&(n.vehiclePaintId=P,u.setPaint(F),v.syncSettingsUI(n))},onSelectHeadlightMode:P=>{n.headlightMode=P,v.syncSettingsUI(n);const F=P==="auto"?"自動感應":P==="on"?"常亮":"關閉";v.showToast(`車燈：${F}`)},onResetRoad:()=>{h.resetToRoad(l.spline,!1),g.snapToTarget(),v.showToast("已回正至右側車道")},onSelectCamera:P=>{n.cameraMode=P,g.setMode(P,u),v.syncSettingsUI(n),v.showToast(`鏡頭：${jc[P]}`)},onSetFov:P=>{n.cameraFov=P,g.baseFov=P},onToggleAutosteer:()=>{n.autosteer=!n.autosteer,v.syncSettingsUI(n),v.showToast(n.autosteer?`自動巡航已啟用（${n.cruiseTargetKmh} KM/H）`:"已切換為手動駕駛")},onAdjustCruise:P=>{n.cruiseTargetKmh=ft(n.cruiseTargetKmh+P,35,125),v.syncSettingsUI(n)},onToggleHudHidden:()=>{n.hudHidden=!n.hudHidden,n.hudHidden&&v.closeDrawer(),v.syncSettingsUI(n)},onToggleMute:()=>{n.audioMuted=!n.audioMuted,d.setVolumes(n.audioMuted,n.musicEnabled,n.masterVolume,n.ambientVolume,n.musicVolume),v.syncSettingsUI(n),v.showToast(n.audioMuted?"聲景已靜音":"聲景已開啟")},onToggleMusic:()=>{n.musicEnabled=!n.musicEnabled,d.setVolumes(n.audioMuted,n.musicEnabled,n.masterVolume,n.ambientVolume,n.musicVolume),v.syncSettingsUI(n)},onSetVolumes:(P,F,H)=>{n.masterVolume=P,n.ambientVolume=F,n.musicVolume=H,d.setVolumes(n.audioMuted,n.musicEnabled,P,F,H)},onSelectQuality:P=>{n.quality=P;const F=Ui[P];i.shadowMap.enabled=F.shadowsEnabled,r(),f.applyQuality(F),l.setQuality(F,h.state.roadS,h.state.position),v.syncSettingsUI(n),v.showToast(`畫質預設：${F.label}`)},onSelectSpeedUnit:P=>{n.speedUnit=P,v.syncSettingsUI(n)},onToggleTouchControls:()=>{n.touchControlsVisible=!n.touchControlsVisible,v.syncSettingsUI(n)},onTouchInput:(P,F,H)=>{b.touchSteer=P,b.touchThrottle=F,b.touchBrake=H},onUserInteraction:m}),T=["dawn","noon","sunset","twilight","night"],b=new hg(s,{onToggleAutosteer:()=>{n.autosteer=!n.autosteer,v.syncSettingsUI(n),v.showToast(n.autosteer?`自動巡航已啟用（${n.cruiseTargetKmh} KM/H）`:"已切換為手動駕駛")},onCycleCamera:()=>{const P=g.cycleMode(u);n.cameraMode=P,v.syncSettingsUI(n),v.showToast(`鏡頭：${jc[P]}`)},onCycleHeadlights:()=>{const P=["auto","on","off"],F=P[(P.indexOf(n.headlightMode)+1)%P.length];n.headlightMode=F,v.syncSettingsUI(n);const H=F==="auto"?"自動感應":F==="on"?"常亮":"關閉";v.showToast(`車燈：${H}`)},onToggleHud:()=>{n.hudHidden=!n.hudHidden,n.hudHidden&&v.closeDrawer(),v.syncSettingsUI(n)},onResetRoad:()=>{h.resetToRoad(l.spline,!1),g.snapToTarget(),v.showToast("已回正至右側車道")},onAdjustCruise:P=>{n.cruiseTargetKmh=ft(n.cruiseTargetKmh+P,35,125),v.syncSettingsUI(n)},onToggleMute:()=>{n.audioMuted=!n.audioMuted,d.setVolumes(n.audioMuted,n.musicEnabled,n.masterVolume,n.ambientVolume,n.musicVolume),v.syncSettingsUI(n),v.showToast(n.audioMuted?"聲景已靜音":"聲景已開啟")},onToggleHelp:()=>v.toggleDrawer("help"),onCloseDrawer:()=>v.closeDrawer(),onQuickLightingPreset:P=>{P>=0&&P<T.length&&p(T[P])},onPointerDrag:(P,F)=>g.onPointerDrag(P,F),onPointerUp:()=>g.onPointerUp(),onWheel:P=>g.onWheel(P),onFirstInteraction:m});window.addEventListener("resize",()=>{a.aspect=window.innerWidth/window.innerHeight,a.updateProjectionMatrix(),r()});let R=performance.now(),E=0,S=60,x=0,A=0,I=-1;const U={speedKmh:66,avg5kmKmh:66,odometerKm:0,altitudeMeters:2960,gradePercent:0,zoneName:"玉山圓柏過渡帶",zoneId:"juniper",autosteer:n.autosteer,cruiseTargetKmh:n.cruiseTargetKmh,headlightsActive:!1,cameraMode:n.cameraMode,steeringAngle:0,throttle:0,brake:0,upcomingCurvePoints:[],roadS:0,fps:60},k=P=>{requestAnimationFrame(k);const F=(P-R)*.001;R=P;const H=Math.min(Math.max(F,.001),.05);E+=H,F>.001&&(S=S*.92+1/F*.08),n.autoTimeCycle&&(n.timeOfDay=(n.timeOfDay+H*.22)%24,n.lightingPreset=Jc(n.timeOfDay));const z=b.getDrivingInput(),{disengagedAutosteer:W}=h.update(H,l.spline,z,n.autosteer,n.cruiseTargetKmh);W&&(n.autosteer=!1,v.syncSettingsUI(n),v.showToast("已接手手動駕駛（按 E 恢復自動巡航）"));const V=h.state,J=V.roadSample.tunnelFactor>.25?1:0;if(A=zi.lerp(A,J,1-Math.exp(-6.5*H)),J>.5){for(const tt of l.spline.tunnels)if(V.roadS>=tt.sEnter-2&&V.roadS<=tt.sExit&&tt.id!==I){I=tt.id,v.showToast(`進入 ${tt.name}（${Math.round(tt.length)}M）`);break}}l.updateStreaming(V.roadS,V.position);const st=f.update(H,E,n.timeOfDay,n.weatherPreset,V.position,i);l.updateEnvironment(H,E,V.position,st.sunDir,st.sunColor,st.skyColor,st.cloudTopColor,st.cloudShadowColor,st.horizonFogColor,st.fogDensity,n.weatherPreset,st.nightFactor,st.fogFactor,st.rainFactor,A,V.roadS),u.root.position.copy(V.position),u.root.quaternion.copy(V.quaternion),u.bodyGroup.rotation.set(V.bodyPitch,0,V.bodyRoll);for(const tt of u.frontWheelPivots)tt.rotation.y=-V.steerAngle*.42;for(const tt of u.spinningWheels)tt.rotation.x=-V.wheelSpin;u.steeringWheel&&(u.steeringWheel.rotation.z=-V.steerAngle*1.45);const Ct=A>.08||V.roadSample.portalDist>-24&&V.roadSample.portalDist<0,$=n.headlightMode==="on"||n.headlightMode==="auto"&&(st.autoHeadlightsNeeded||Ct);u.setLights($,V.brakingApplied,Math.max(st.nightFactor,A*.92));const ct=Math.abs(V.speedMs)*3.6;n.cameraMode==="cockpit"&&u.updateDashboard(ct,V.roadSample.altitudeMeters,n.autosteer,V.throttleApplied,$),g.update(H,E,a,u,V);const mt=l.getWaterAudioIntensity(V.position,V.roadSample.bridgeFactor);if(d.update(H,ct,V.throttleApplied,V.roadSample.altitudeMeters,st.rainFactor,mt,A),i.render(o,a),x++,x%3===0){const tt=ov(V.roadSample.altitudeMeters);U.speedKmh=ct,U.avg5kmKmh=V.avg5kmKmh,U.odometerKm=V.odometerMeters/1e3,U.altitudeMeters=V.roadSample.altitudeMeters,U.gradePercent=V.roadSample.grade*100,U.zoneName=tt.name,U.zoneId=tt.id,U.autosteer=n.autosteer,U.cruiseTargetKmh=n.cruiseTargetKmh,U.headlightsActive=$,U.cameraMode=n.cameraMode,U.steeringAngle=V.steerAngle,U.throttle=V.throttleApplied,U.brake=V.brakingApplied?1:0,U.upcomingCurvePoints=l.spline.getUpcomingCurve(V.roadS,240,18),U.roadS=V.roadS,U.fps=S,v.updateTelemetry(U,n.timeOfDay)}};requestAnimationFrame(k)}av();
