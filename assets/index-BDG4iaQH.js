(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Kr="175",Qh=0,Sl=1,tu=2,jr=1,eu=2,Kn=3,ei=0,un=1,ze=2,hi=0,cs=1,us=2,_l=3,bl=4,nu=5,bi=100,iu=101,su=102,ou=103,au=104,ru=200,lu=201,cu=202,hu=203,sr=204,or=205,uu=206,du=207,fu=208,pu=209,mu=210,gu=211,vu=212,xu=213,Mu=214,ar=0,rr=1,lr=2,ds=3,cr=4,hr=5,ur=6,dr=7,rh=0,yu=1,wu=2,ui=0,Su=1,_u=2,bu=3,lh=4,Tu=5,Eu=6,Au=7,ch=300,fs=301,ps=302,fr=303,pr=304,ia=306,Ei=1e3,Ai=1001,mr=1002,vn=1003,Cu=1004,no=1005,gn=1006,da=1007,ci=1008,On=1009,hh=1010,uh=1011,qs=1012,Qr=1013,Ri=1014,kn=1015,ys=1016,tl=1017,el=1018,Ys=1020,dh=35902,fh=1021,ph=1022,In=1023,mh=1024,gh=1025,$s=1026,Zs=1027,nl=1028,il=1029,vh=1030,sl=1031,ol=1033,Go=33776,Ho=33777,Wo=33778,Vo=33779,gr=35840,vr=35841,xr=35842,Mr=35843,yr=36196,wr=37492,Sr=37496,_r=37808,br=37809,Tr=37810,Er=37811,Ar=37812,Cr=37813,Rr=37814,Pr=37815,Lr=37816,Dr=37817,Ir=37818,Fr=37819,Nr=37820,Ur=37821,Xo=36492,kr=36494,zr=36495,xh=36283,Or=36284,Br=36285,Gr=36286,Ru=3200,Pu=3201,Mh=0,Lu=1,Un="",nn="srgb",ms="srgb-linear",Zo="linear",Ue="srgb",zi=7680,Tl=519,Du=512,Iu=513,Fu=514,yh=515,Nu=516,Uu=517,ku=518,zu=519,Hr=35044,El="300 es",Qn=2e3,Jo=2001;class ws{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Al=1234567;const Bs=Math.PI/180,gs=180/Math.PI;function zn(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[o&255]+an[o>>8&255]+an[o>>16&255]+an[o>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function be(o,t,e){return Math.max(t,Math.min(e,o))}function al(o,t){return(o%t+t)%t}function Ou(o,t,e,n,i){return n+(o-t)*(i-n)/(e-t)}function Bu(o,t,e){return o!==t?(e-o)/(t-o):0}function Gs(o,t,e){return(1-e)*o+e*t}function Gu(o,t,e,n){return Gs(o,t,1-Math.exp(-e*n))}function Hu(o,t=1){return t-Math.abs(al(o,t*2)-t)}function Wu(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*(3-2*o))}function Vu(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*o*(o*(o*6-15)+10))}function Xu(o,t){return o+Math.floor(Math.random()*(t-o+1))}function qu(o,t){return o+Math.random()*(t-o)}function Yu(o){return o*(.5-Math.random())}function $u(o){o!==void 0&&(Al=o);let t=Al+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Zu(o){return o*Bs}function Ju(o){return o*gs}function Ku(o){return(o&o-1)===0&&o!==0}function ju(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function Qu(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function td(o,t,e,n,i){const s=Math.cos,a=Math.sin,r=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),p=s((t-n)/2),f=a((t-n)/2),u=s((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":o.set(r*h,l*p,l*f,r*c);break;case"YZY":o.set(l*f,r*h,l*p,r*c);break;case"ZXZ":o.set(l*p,l*f,r*h,r*c);break;case"XZX":o.set(r*h,l*m,l*u,r*c);break;case"YXY":o.set(l*u,r*h,l*m,r*c);break;case"ZYZ":o.set(l*m,l*u,r*h,r*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Dn(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function De(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Ci={DEG2RAD:Bs,RAD2DEG:gs,generateUUID:zn,clamp:be,euclideanModulo:al,mapLinear:Ou,inverseLerp:Bu,lerp:Gs,damp:Gu,pingpong:Hu,smoothstep:Wu,smootherstep:Vu,randInt:Xu,randFloat:qu,randFloatSpread:Yu,seededRandom:$u,degToRad:Zu,radToDeg:Ju,isPowerOfTwo:Ku,ceilPowerOfTwo:ju,floorPowerOfTwo:Qu,setQuaternionFromProperEuler:td,normalize:De,denormalize:Dn};class zt{constructor(t=0,e=0){zt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Me{constructor(t,e,n,i,s,a,r,l,c){Me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,r,l,c)}set(t,e,n,i,s,a,r,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=r,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],r=n[3],l=n[6],c=n[1],h=n[4],p=n[7],f=n[2],u=n[5],m=n[8],v=i[0],g=i[3],d=i[6],M=i[1],y=i[4],x=i[7],_=i[2],S=i[5],T=i[8];return s[0]=a*v+r*M+l*_,s[3]=a*g+r*y+l*S,s[6]=a*d+r*x+l*T,s[1]=c*v+h*M+p*_,s[4]=c*g+h*y+p*S,s[7]=c*d+h*x+p*T,s[2]=f*v+u*M+m*_,s[5]=f*g+u*y+m*S,s[8]=f*d+u*x+m*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*r*c-n*s*h+n*r*l+i*s*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],l=t[6],c=t[7],h=t[8],p=h*a-r*c,f=r*l-h*s,u=c*s-a*l,m=e*p+n*f+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=p*v,t[1]=(i*c-h*n)*v,t[2]=(r*n-i*a)*v,t[3]=f*v,t[4]=(h*e-i*l)*v,t[5]=(i*s-r*e)*v,t[6]=u*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,r){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*r)+a+t,-i*c,i*l,-i*(-c*a+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(fa.makeScale(t,e)),this}rotate(t){return this.premultiply(fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const fa=new Me;function wh(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Js(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function ed(){const o=Js("canvas");return o.style.display="block",o}const Cl={};function qo(o){o in Cl||(Cl[o]=!0,console.warn(o))}function nd(o,t,e){return new Promise(function(n,i){function s(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:i();break;case o.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function id(o){const t=o.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function sd(o){const t=o.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Rl=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pl=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function od(){const o={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ue&&(i.r=ti(i.r),i.g=ti(i.g),i.b=ti(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ue&&(i.r=hs(i.r),i.g=hs(i.g),i.b=hs(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Un?Zo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[ms]:{primaries:t,whitePoint:n,transfer:Zo,toXYZ:Rl,fromXYZ:Pl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:Ue,toXYZ:Rl,fromXYZ:Pl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),o}const Ce=od();function ti(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function hs(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Oi;class ad{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Oi===void 0&&(Oi=Js("canvas")),Oi.width=t.width,Oi.height=t.height;const i=Oi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Oi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Js("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=ti(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ti(e[n]/255)*255):e[n]=ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let rd=0;class rl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=zn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,r=i.length;a<r;a++)i[a].isDataTexture?s.push(pa(i[a].image)):s.push(pa(i[a]))}else s=pa(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function pa(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?ad.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ld=0;class sn extends ws{constructor(t=sn.DEFAULT_IMAGE,e=sn.DEFAULT_MAPPING,n=Ai,i=Ai,s=gn,a=ci,r=In,l=On,c=sn.DEFAULT_ANISOTROPY,h=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=zn(),this.name="",this.source=new rl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ch)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ei:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case mr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ei:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case mr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=ch;sn.DEFAULT_ANISOTROPY=1;class Pe{constructor(t=0,e=0,n=0,i=1){Pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],p=l[8],f=l[1],u=l[5],m=l[9],v=l[2],g=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(u+1)/2,_=(d+1)/2,S=(h+f)/4,T=(p+v)/4,C=(m+g)/4;return y>x&&y>_?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=S/n,s=T/n):x>_?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=S/i,s=C/i):_<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(_),n=T/s,i=C/s),this.set(n,i,s,e),this}let M=Math.sqrt((g-m)*(g-m)+(p-v)*(p-v)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(p-v)/M,this.z=(f-h)/M,this.w=Math.acos((c+u+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cd extends ws{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new sn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let r=0;r<a;r++)this.textures[r]=s.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new rl(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends cd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Sh extends sn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class hd extends sn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qe{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,r){let l=n[i+0],c=n[i+1],h=n[i+2],p=n[i+3];const f=s[a+0],u=s[a+1],m=s[a+2],v=s[a+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p;return}if(r===1){t[e+0]=f,t[e+1]=u,t[e+2]=m,t[e+3]=v;return}if(p!==v||l!==f||c!==u||h!==m){let g=1-r;const d=l*f+c*u+h*m+p*v,M=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){const _=Math.sqrt(y),S=Math.atan2(_,d*M);g=Math.sin(g*S)/_,r=Math.sin(r*S)/_}const x=r*M;if(l=l*g+f*x,c=c*g+u*x,h=h*g+m*x,p=p*g+v*x,g===1-r){const _=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=_,c*=_,h*=_,p*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,i,s,a){const r=n[i],l=n[i+1],c=n[i+2],h=n[i+3],p=s[a],f=s[a+1],u=s[a+2],m=s[a+3];return t[e]=r*m+h*p+l*u-c*f,t[e+1]=l*m+h*f+c*p-r*u,t[e+2]=c*m+h*u+r*f-l*p,t[e+3]=h*m-r*p-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,r=Math.cos,l=Math.sin,c=r(n/2),h=r(i/2),p=r(s/2),f=l(n/2),u=l(i/2),m=l(s/2);switch(a){case"XYZ":this._x=f*h*p+c*u*m,this._y=c*u*p-f*h*m,this._z=c*h*m+f*u*p,this._w=c*h*p-f*u*m;break;case"YXZ":this._x=f*h*p+c*u*m,this._y=c*u*p-f*h*m,this._z=c*h*m-f*u*p,this._w=c*h*p+f*u*m;break;case"ZXY":this._x=f*h*p-c*u*m,this._y=c*u*p+f*h*m,this._z=c*h*m+f*u*p,this._w=c*h*p-f*u*m;break;case"ZYX":this._x=f*h*p-c*u*m,this._y=c*u*p+f*h*m,this._z=c*h*m-f*u*p,this._w=c*h*p+f*u*m;break;case"YZX":this._x=f*h*p+c*u*m,this._y=c*u*p+f*h*m,this._z=c*h*m-f*u*p,this._w=c*h*p-f*u*m;break;case"XZY":this._x=f*h*p-c*u*m,this._y=c*u*p-f*h*m,this._z=c*h*m+f*u*p,this._w=c*h*p+f*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],r=e[5],l=e[9],c=e[2],h=e[6],p=e[10],f=n+r+p;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(a-i)*u}else if(n>r&&n>p){const u=2*Math.sqrt(1+n-r-p);this._w=(h-l)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(s+c)/u}else if(r>p){const u=2*Math.sqrt(1+r-n-p);this._w=(s-c)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+p-n-r);this._w=(a-i)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,r=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*r+i*c-s*l,this._y=i*h+a*l+s*r-n*c,this._z=s*h+a*c+n*l-i*r,this._w=a*h-n*r-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let r=a*t._w+n*t._x+i*t._y+s*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-r*r;if(l<=Number.EPSILON){const u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,r),p=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*p+this._w*f,this._x=n*p+this._x*f,this._y=i*p+this._y*f,this._z=s*p+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ll.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ll.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,r=t.z,l=t.w,c=2*(a*i-r*n),h=2*(r*e-s*i),p=2*(s*n-a*e);return this.x=e+l*c+a*p-r*h,this.y=n+l*h+r*c-s*p,this.z=i+l*p+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,r=e.y,l=e.z;return this.x=i*l-s*r,this.y=s*a-n*l,this.z=n*r-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ma.copy(this).projectOnVector(t),this.sub(ma)}reflect(t){return this.sub(ma.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ma=new D,Ll=new qe;class Ii{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=s.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,Rn):Rn.fromBufferAttribute(s,a),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),io.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox)),io.applyMatrix4(t.matrixWorld),this.union(io)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bs),so.subVectors(this.max,bs),Bi.subVectors(t.a,bs),Gi.subVectors(t.b,bs),Hi.subVectors(t.c,bs),ni.subVectors(Gi,Bi),ii.subVectors(Hi,Gi),gi.subVectors(Bi,Hi);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-gi.z,gi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,gi.z,0,-gi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-gi.y,gi.x,0];return!ga(e,Bi,Gi,Hi,so)||(e=[1,0,0,0,1,0,0,0,1],!ga(e,Bi,Gi,Hi,so))?!1:(oo.crossVectors(ni,ii),e=[oo.x,oo.y,oo.z],ga(e,Bi,Gi,Hi,so))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Xn=[new D,new D,new D,new D,new D,new D,new D,new D],Rn=new D,io=new Ii,Bi=new D,Gi=new D,Hi=new D,ni=new D,ii=new D,gi=new D,bs=new D,so=new D,oo=new D,vi=new D;function ga(o,t,e,n,i){for(let s=0,a=o.length-3;s<=a;s+=3){vi.fromArray(o,s);const r=i.x*Math.abs(vi.x)+i.y*Math.abs(vi.y)+i.z*Math.abs(vi.z),l=t.dot(vi),c=e.dot(vi),h=n.dot(vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const ud=new Ii,Ts=new D,va=new D;class Fi{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ud.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ts.subVectors(t,this.center);const e=Ts.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ts,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(va.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ts.copy(t.center).add(va)),this.expandByPoint(Ts.copy(t.center).sub(va))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const qn=new D,xa=new D,ao=new D,si=new D,Ma=new D,ro=new D,ya=new D;class ll{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){xa.copy(t).add(e).multiplyScalar(.5),ao.copy(e).sub(t).normalize(),si.copy(this.origin).sub(xa);const s=t.distanceTo(e)*.5,a=-this.direction.dot(ao),r=si.dot(this.direction),l=-si.dot(ao),c=si.lengthSq(),h=Math.abs(1-a*a);let p,f,u,m;if(h>0)if(p=a*l-r,f=a*r-l,m=s*h,p>=0)if(f>=-m)if(f<=m){const v=1/h;p*=v,f*=v,u=p*(p+a*f+2*r)+f*(a*p+f+2*l)+c}else f=s,p=Math.max(0,-(a*f+r)),u=-p*p+f*(f+2*l)+c;else f=-s,p=Math.max(0,-(a*f+r)),u=-p*p+f*(f+2*l)+c;else f<=-m?(p=Math.max(0,-(-a*s+r)),f=p>0?-s:Math.min(Math.max(-s,-l),s),u=-p*p+f*(f+2*l)+c):f<=m?(p=0,f=Math.min(Math.max(-s,-l),s),u=f*(f+2*l)+c):(p=Math.max(0,-(a*s+r)),f=p>0?s:Math.min(Math.max(-s,-l),s),u=-p*p+f*(f+2*l)+c);else f=a>0?-s:s,p=Math.max(0,-(a*f+r)),u=-p*p+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),i&&i.copy(xa).addScaledVector(ao,f),u}intersectSphere(t,e){qn.subVectors(t.center,this.origin);const n=qn.dot(this.direction),i=qn.dot(qn)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),r=n-a,l=n+a;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,r,l;const c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),p>=0?(r=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(r=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),n>l||r>i)||((r>n||n!==n)&&(n=r),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,n,i,s){Ma.subVectors(e,t),ro.subVectors(n,t),ya.crossVectors(Ma,ro);let a=this.direction.dot(ya),r;if(a>0){if(i)return null;r=1}else if(a<0)r=-1,a=-a;else return null;si.subVectors(this.origin,t);const l=r*this.direction.dot(ro.crossVectors(si,ro));if(l<0)return null;const c=r*this.direction.dot(Ma.cross(si));if(c<0||l+c>a)return null;const h=-r*si.dot(ya);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(t,e,n,i,s,a,r,l,c,h,p,f,u,m,v,g){he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,r,l,c,h,p,f,u,m,v,g)}set(t,e,n,i,s,a,r,l,c,h,p,f,u,m,v,g){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=i,d[1]=s,d[5]=a,d[9]=r,d[13]=l,d[2]=c,d[6]=h,d[10]=p,d[14]=f,d[3]=u,d[7]=m,d[11]=v,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Wi.setFromMatrixColumn(t,0).length(),s=1/Wi.setFromMatrixColumn(t,1).length(),a=1/Wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),r=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),p=Math.sin(s);if(t.order==="XYZ"){const f=a*h,u=a*p,m=r*h,v=r*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=u+m*c,e[5]=f-v*c,e[9]=-r*l,e[2]=v-f*c,e[6]=m+u*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,u=l*p,m=c*h,v=c*p;e[0]=f+v*r,e[4]=m*r-u,e[8]=a*c,e[1]=a*p,e[5]=a*h,e[9]=-r,e[2]=u*r-m,e[6]=v+f*r,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,u=l*p,m=c*h,v=c*p;e[0]=f-v*r,e[4]=-a*p,e[8]=m+u*r,e[1]=u+m*r,e[5]=a*h,e[9]=v-f*r,e[2]=-a*c,e[6]=r,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,u=a*p,m=r*h,v=r*p;e[0]=l*h,e[4]=m*c-u,e[8]=f*c+v,e[1]=l*p,e[5]=v*c+f,e[9]=u*c-m,e[2]=-c,e[6]=r*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,u=a*c,m=r*l,v=r*c;e[0]=l*h,e[4]=v-f*p,e[8]=m*p+u,e[1]=p,e[5]=a*h,e[9]=-r*h,e[2]=-c*h,e[6]=u*p+m,e[10]=f-v*p}else if(t.order==="XZY"){const f=a*l,u=a*c,m=r*l,v=r*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=f*p+v,e[5]=a*h,e[9]=u*p-m,e[2]=m*p-u,e[6]=r*h,e[10]=v*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dd,t,fd)}lookAt(t,e,n){const i=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),oi.crossVectors(n,pn),oi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),oi.crossVectors(n,pn)),oi.normalize(),lo.crossVectors(pn,oi),i[0]=oi.x,i[4]=lo.x,i[8]=pn.x,i[1]=oi.y,i[5]=lo.y,i[9]=pn.y,i[2]=oi.z,i[6]=lo.z,i[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],r=n[4],l=n[8],c=n[12],h=n[1],p=n[5],f=n[9],u=n[13],m=n[2],v=n[6],g=n[10],d=n[14],M=n[3],y=n[7],x=n[11],_=n[15],S=i[0],T=i[4],C=i[8],b=i[12],w=i[1],R=i[5],z=i[9],k=i[13],N=i[2],B=i[6],G=i[10],et=i[14],H=i[3],at=i[7],K=i[11],Y=i[15];return s[0]=a*S+r*w+l*N+c*H,s[4]=a*T+r*R+l*B+c*at,s[8]=a*C+r*z+l*G+c*K,s[12]=a*b+r*k+l*et+c*Y,s[1]=h*S+p*w+f*N+u*H,s[5]=h*T+p*R+f*B+u*at,s[9]=h*C+p*z+f*G+u*K,s[13]=h*b+p*k+f*et+u*Y,s[2]=m*S+v*w+g*N+d*H,s[6]=m*T+v*R+g*B+d*at,s[10]=m*C+v*z+g*G+d*K,s[14]=m*b+v*k+g*et+d*Y,s[3]=M*S+y*w+x*N+_*H,s[7]=M*T+y*R+x*B+_*at,s[11]=M*C+y*z+x*G+_*K,s[15]=M*b+y*k+x*et+_*Y,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],r=t[5],l=t[9],c=t[13],h=t[2],p=t[6],f=t[10],u=t[14],m=t[3],v=t[7],g=t[11],d=t[15];return m*(+s*l*p-i*c*p-s*r*f+n*c*f+i*r*u-n*l*u)+v*(+e*l*u-e*c*f+s*a*f-i*a*u+i*c*h-s*l*h)+g*(+e*c*p-e*r*u-s*a*p+n*a*u+s*r*h-n*c*h)+d*(-i*r*h-e*l*p+e*r*f+i*a*p-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],l=t[6],c=t[7],h=t[8],p=t[9],f=t[10],u=t[11],m=t[12],v=t[13],g=t[14],d=t[15],M=p*g*c-v*f*c+v*l*u-r*g*u-p*l*d+r*f*d,y=m*f*c-h*g*c-m*l*u+a*g*u+h*l*d-a*f*d,x=h*v*c-m*p*c+m*r*u-a*v*u-h*r*d+a*p*d,_=m*p*l-h*v*l-m*r*f+a*v*f+h*r*g-a*p*g,S=e*M+n*y+i*x+s*_;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/S;return t[0]=M*T,t[1]=(v*f*s-p*g*s-v*i*u+n*g*u+p*i*d-n*f*d)*T,t[2]=(r*g*s-v*l*s+v*i*c-n*g*c-r*i*d+n*l*d)*T,t[3]=(p*l*s-r*f*s-p*i*c+n*f*c+r*i*u-n*l*u)*T,t[4]=y*T,t[5]=(h*g*s-m*f*s+m*i*u-e*g*u-h*i*d+e*f*d)*T,t[6]=(m*l*s-a*g*s-m*i*c+e*g*c+a*i*d-e*l*d)*T,t[7]=(a*f*s-h*l*s+h*i*c-e*f*c-a*i*u+e*l*u)*T,t[8]=x*T,t[9]=(m*p*s-h*v*s-m*n*u+e*v*u+h*n*d-e*p*d)*T,t[10]=(a*v*s-m*r*s+m*n*c-e*v*c-a*n*d+e*r*d)*T,t[11]=(h*r*s-a*p*s-h*n*c+e*p*c+a*n*u-e*r*u)*T,t[12]=_*T,t[13]=(h*v*i-m*p*i+m*n*f-e*v*f-h*n*g+e*p*g)*T,t[14]=(m*r*i-a*v*i-m*n*l+e*v*l+a*n*g-e*r*g)*T,t[15]=(a*p*i-h*r*i+h*n*l-e*p*l-a*n*f+e*r*f)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,r=t.y,l=t.z,c=s*a,h=s*r;return this.set(c*a+n,c*r-i*l,c*l+i*r,0,c*r+i*l,h*r+n,h*l-i*a,0,c*l-i*r,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,r=e._z,l=e._w,c=s+s,h=a+a,p=r+r,f=s*c,u=s*h,m=s*p,v=a*h,g=a*p,d=r*p,M=l*c,y=l*h,x=l*p,_=n.x,S=n.y,T=n.z;return i[0]=(1-(v+d))*_,i[1]=(u+x)*_,i[2]=(m-y)*_,i[3]=0,i[4]=(u-x)*S,i[5]=(1-(f+d))*S,i[6]=(g+M)*S,i[7]=0,i[8]=(m+y)*T,i[9]=(g-M)*T,i[10]=(1-(f+v))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Wi.set(i[0],i[1],i[2]).length();const a=Wi.set(i[4],i[5],i[6]).length(),r=Wi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Pn.copy(this);const c=1/s,h=1/a,p=1/r;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=p,Pn.elements[9]*=p,Pn.elements[10]*=p,e.setFromRotationMatrix(Pn),n.x=s,n.y=a,n.z=r,this}makePerspective(t,e,n,i,s,a,r=Qn){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),p=(e+t)/(e-t),f=(n+i)/(n-i);let u,m;if(r===Qn)u=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(r===Jo)u=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,r=Qn){const l=this.elements,c=1/(e-t),h=1/(n-i),p=1/(a-s),f=(e+t)*c,u=(n+i)*h;let m,v;if(r===Qn)m=(a+s)*p,v=-2*p;else if(r===Jo)m=s*p,v=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Wi=new D,Pn=new he,dd=new D(0,0,0),fd=new D(1,1,1),oi=new D,lo=new D,pn=new D,Dl=new he,Il=new qe;class xn{constructor(t=0,e=0,n=0,i=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],r=i[8],l=i[1],c=i[5],h=i[9],p=i[2],f=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(be(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-be(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(r,u));break;case"XZY":this._z=Math.asin(-be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Dl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Il.setFromEuler(this),this.setFromQuaternion(Il,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class _h{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let pd=0;const Fl=new D,Vi=new qe,Yn=new he,co=new D,Es=new D,md=new D,gd=new qe,Nl=new D(1,0,0),Ul=new D(0,1,0),kl=new D(0,0,1),zl={type:"added"},vd={type:"removed"},Xi={type:"childadded",child:null},wa={type:"childremoved",child:null};class Ve extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ve.DEFAULT_UP.clone();const t=new D,e=new xn,n=new qe,i=new D(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new he},normalMatrix:{value:new Me}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _h,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(Nl,t)}rotateY(t){return this.rotateOnAxis(Ul,t)}rotateZ(t){return this.rotateOnAxis(kl,t)}translateOnAxis(t,e){return Fl.copy(t).applyQuaternion(this.quaternion),this.position.add(Fl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nl,t)}translateY(t){return this.translateOnAxis(Ul,t)}translateZ(t){return this.translateOnAxis(kl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?co.copy(t):co.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Es,co,this.up):Yn.lookAt(co,Es,this.up),this.quaternion.setFromRotationMatrix(Yn),i&&(Yn.extractRotation(i.matrixWorld),Vi.setFromRotationMatrix(Yn),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zl),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vd),wa.child=t,this.dispatchEvent(wa),wa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zl),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,t,md),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,gd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const p=l[c];s(t.shapes,p)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(s(t.materials,this.material[l]));i.material=r}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];i.animations.push(s(t.animations,l))}}if(e){const r=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),p=a(t.shapes),f=a(t.skeletons),u=a(t.animations),m=a(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ve.DEFAULT_UP=new D(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ln=new D,$n=new D,Sa=new D,Zn=new D,qi=new D,Yi=new D,Ol=new D,_a=new D,ba=new D,Ta=new D,Ea=new Pe,Aa=new Pe,Ca=new Pe;class bn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ln.subVectors(t,e),i.cross(Ln);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Ln.subVectors(i,e),$n.subVectors(n,e),Sa.subVectors(t,e);const a=Ln.dot(Ln),r=Ln.dot($n),l=Ln.dot(Sa),c=$n.dot($n),h=$n.dot(Sa),p=a*c-r*r;if(p===0)return s.set(0,0,0),null;const f=1/p,u=(c*l-r*h)*f,m=(a*h-r*l)*f;return s.set(1-u-m,m,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,i,s,a,r,l){return this.getBarycoord(t,e,n,i,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(r,Zn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return Ea.setScalar(0),Aa.setScalar(0),Ca.setScalar(0),Ea.fromBufferAttribute(t,e),Aa.fromBufferAttribute(t,n),Ca.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Ea,s.x),a.addScaledVector(Aa,s.y),a.addScaledVector(Ca,s.z),a}static isFrontFacing(t,e,n,i){return Ln.subVectors(n,e),$n.subVectors(t,e),Ln.cross($n).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Ln.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return bn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,r;qi.subVectors(i,n),Yi.subVectors(s,n),_a.subVectors(t,n);const l=qi.dot(_a),c=Yi.dot(_a);if(l<=0&&c<=0)return e.copy(n);ba.subVectors(t,i);const h=qi.dot(ba),p=Yi.dot(ba);if(h>=0&&p<=h)return e.copy(i);const f=l*p-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(qi,a);Ta.subVectors(t,s);const u=qi.dot(Ta),m=Yi.dot(Ta);if(m>=0&&u<=m)return e.copy(s);const v=u*c-l*m;if(v<=0&&c>=0&&m<=0)return r=c/(c-m),e.copy(n).addScaledVector(Yi,r);const g=h*m-u*p;if(g<=0&&p-h>=0&&u-m>=0)return Ol.subVectors(s,i),r=(p-h)/(p-h+(u-m)),e.copy(i).addScaledVector(Ol,r);const d=1/(g+v+f);return a=v*d,r=f*d,e.copy(n).addScaledVector(qi,a).addScaledVector(Yi,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},ho={h:0,s:0,l:0};function Ra(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}class W{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Ce.workingColorSpace){if(t=al(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Ra(a,s,t+1/3),this.g=Ra(a,s,t),this.b=Ra(a,s,t-1/3)}return Ce.toWorkingColorSpace(this,i),this}setStyle(t,e=nn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],r=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){const n=bh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ti(t.r),this.g=ti(t.g),this.b=ti(t.b),this}copyLinearToSRGB(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return Ce.fromWorkingColorSpace(rn.copy(this),t),Math.round(be(rn.r*255,0,255))*65536+Math.round(be(rn.g*255,0,255))*256+Math.round(be(rn.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.fromWorkingColorSpace(rn.copy(this),e);const n=rn.r,i=rn.g,s=rn.b,a=Math.max(n,i,s),r=Math.min(n,i,s);let l,c;const h=(r+a)/2;if(r===a)l=0,c=0;else{const p=a-r;switch(c=h<=.5?p/(a+r):p/(2-a-r),a){case n:l=(i-s)/p+(i<s?6:0);break;case i:l=(s-n)/p+2;break;case s:l=(n-i)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.fromWorkingColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=nn){Ce.fromWorkingColorSpace(rn.copy(this),t);const e=rn.r,n=rn.g,i=rn.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(ho);const n=Gs(ai.h,ho.h,e),i=Gs(ai.s,ho.s,e),s=Gs(ai.l,ho.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rn=new W;W.NAMES=bh;let xd=0;class fi extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=zn(),this.name="",this.type="Material",this.blending=cs,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sr,this.blendDst=or,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zi,this.stencilZFail=zi,this.stencilZPass=zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cs&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sr&&(n.blendSrc=this.blendSrc),this.blendDst!==or&&(n.blendDst=this.blendDst),this.blendEquation!==bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const r in s){const l=s[r];delete l.metadata,a.push(l)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ni extends fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new W(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const $e=new D,uo=new zt;let Md=0;class ce{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Md++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hr,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)uo.fromBufferAttribute(this,e),uo.applyMatrix3(t),this.setXY(e,uo.x,uo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=De(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),i=De(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),i=De(i,this.array),s=De(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hr&&(t.usage=this.usage),t}}class Th extends ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Eh extends ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Xe extends ce{constructor(t,e,n){super(new Float32Array(t),e,n)}}let yd=0;const Sn=new he,Pa=new Ve,$i=new D,mn=new Ii,As=new Ii,en=new D;class Ie extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wh(t)?Eh:Th)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Me().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return Pa.lookAt(t),Pa.updateMatrix(),this.applyMatrix4(Pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($i).negate(),this.translate($i.x,$i.y,$i.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];mn.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const r=e[s];As.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(mn.min,As.min),mn.expandByPoint(en),en.addVectors(mn.max,As.max),mn.expandByPoint(en)):(mn.expandByPoint(As.min),mn.expandByPoint(As.max))}mn.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)en.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(en));if(e)for(let s=0,a=e.length;s<a;s++){const r=e[s],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)en.fromBufferAttribute(r,c),l&&($i.fromBufferAttribute(t,c),en.add($i)),i=Math.max(i,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ce(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let C=0;C<n.count;C++)r[C]=new D,l[C]=new D;const c=new D,h=new D,p=new D,f=new zt,u=new zt,m=new zt,v=new D,g=new D;function d(C,b,w){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),p.fromBufferAttribute(n,w),f.fromBufferAttribute(s,C),u.fromBufferAttribute(s,b),m.fromBufferAttribute(s,w),h.sub(c),p.sub(c),u.sub(f),m.sub(f);const R=1/(u.x*m.y-m.x*u.y);isFinite(R)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(p,-u.y).multiplyScalar(R),g.copy(p).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(R),r[C].add(v),r[b].add(v),r[w].add(v),l[C].add(g),l[b].add(g),l[w].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,b=M.length;C<b;++C){const w=M[C],R=w.start,z=w.count;for(let k=R,N=R+z;k<N;k+=3)d(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const y=new D,x=new D,_=new D,S=new D;function T(C){_.fromBufferAttribute(i,C),S.copy(_);const b=r[C];y.copy(b),y.sub(_.multiplyScalar(_.dot(b))).normalize(),x.crossVectors(S,b);const R=x.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,R)}for(let C=0,b=M.length;C<b;++C){const w=M[C],R=w.start,z=w.count;for(let k=R,N=R+z;k<N;k+=3)T(t.getX(k+0)),T(t.getX(k+1)),T(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const i=new D,s=new D,a=new D,r=new D,l=new D,c=new D,h=new D,p=new D;if(t)for(let f=0,u=t.count;f<u;f+=3){const m=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,s),p.subVectors(i,s),h.cross(p),r.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),r.add(h),l.add(h),c.add(h),n.setXYZ(m,r.x,r.y,r.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),p.subVectors(i,s),h.cross(p),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(r,l){const c=r.array,h=r.itemSize,p=r.normalized,f=new c.constructor(l.length*h);let u=0,m=0;for(let v=0,g=l.length;v<g;v++){r.isInterleavedBufferAttribute?u=l[v]*r.data.stride+r.offset:u=l[v]*h;for(let d=0;d<h;d++)f[m++]=c[u++]}return new ce(f,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ie,n=this.index.array,i=this.attributes;for(const r in i){const l=i[r],c=t(l,n);e.setAttribute(r,c)}const s=this.morphAttributes;for(const r in s){const l=[],c=s[r];for(let h=0,p=c.length;h<p;h++){const f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const c=a[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let p=0,f=c.length;p<f;p++){const u=c[p];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],p=s[c];for(let f=0,u=p.length;f<u;f++)h.push(p[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bl=new he,xi=new ll,fo=new Fi,Gl=new D,po=new D,mo=new D,go=new D,La=new D,vo=new D,Hl=new D,xo=new D;class ht extends Ve{constructor(t=new Ie,e=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const r=this.morphTargetInfluences;if(s&&r){vo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=r[l],p=s[l];h!==0&&(La.fromBufferAttribute(p,t),a?vo.addScaledVector(La,h):vo.addScaledVector(La.sub(e),h))}e.add(vo)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(s),xi.copy(t.ray).recast(t.near),!(fo.containsPoint(xi.origin)===!1&&(xi.intersectSphere(fo,Gl)===null||xi.origin.distanceToSquared(Gl)>(t.far-t.near)**2))&&(Bl.copy(s).invert(),xi.copy(t.ray).applyMatrix4(Bl),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,r=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,p=s.attributes.normal,f=s.groups,u=s.drawRange;if(r!==null)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){const g=f[m],d=a[g.materialIndex],M=Math.max(g.start,u.start),y=Math.min(r.count,Math.min(g.start+g.count,u.start+u.count));for(let x=M,_=y;x<_;x+=3){const S=r.getX(x),T=r.getX(x+1),C=r.getX(x+2);i=Mo(this,d,t,n,c,h,p,S,T,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,u.start),v=Math.min(r.count,u.start+u.count);for(let g=m,d=v;g<d;g+=3){const M=r.getX(g),y=r.getX(g+1),x=r.getX(g+2);i=Mo(this,a,t,n,c,h,p,M,y,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){const g=f[m],d=a[g.materialIndex],M=Math.max(g.start,u.start),y=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let x=M,_=y;x<_;x+=3){const S=x,T=x+1,C=x+2;i=Mo(this,d,t,n,c,h,p,S,T,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let g=m,d=v;g<d;g+=3){const M=g,y=g+1,x=g+2;i=Mo(this,a,t,n,c,h,p,M,y,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function wd(o,t,e,n,i,s,a,r){let l;if(t.side===un?l=n.intersectTriangle(a,s,i,!0,r):l=n.intersectTriangle(i,s,a,t.side===ei,r),l===null)return null;xo.copy(r),xo.applyMatrix4(o.matrixWorld);const c=e.ray.origin.distanceTo(xo);return c<e.near||c>e.far?null:{distance:c,point:xo.clone(),object:o}}function Mo(o,t,e,n,i,s,a,r,l,c){o.getVertexPosition(r,po),o.getVertexPosition(l,mo),o.getVertexPosition(c,go);const h=wd(o,t,e,n,po,mo,go,Hl);if(h){const p=new D;bn.getBarycoord(Hl,po,mo,go,p),i&&(h.uv=bn.getInterpolatedAttribute(i,r,l,c,p,new zt)),s&&(h.uv1=bn.getInterpolatedAttribute(s,r,l,c,p,new zt)),a&&(h.normal=bn.getInterpolatedAttribute(a,r,l,c,p,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:r,b:l,c,normal:new D,materialIndex:0};bn.getNormal(po,mo,go,f.normal),h.face=f,h.barycoord=p}return h}class Ct extends Ie{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const r=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],p=[];let f=0,u=0;m("z","y","x",-1,-1,n,e,t,a,s,0),m("z","y","x",1,-1,n,e,-t,a,s,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(p,2));function m(v,g,d,M,y,x,_,S,T,C,b){const w=x/T,R=_/C,z=x/2,k=_/2,N=S/2,B=T+1,G=C+1;let et=0,H=0;const at=new D;for(let K=0;K<G;K++){const Y=K*R-k;for(let mt=0;mt<B;mt++){const xt=mt*w-z;at[v]=xt*M,at[g]=Y*y,at[d]=N,c.push(at.x,at.y,at.z),at[v]=0,at[g]=0,at[d]=S>0?1:-1,h.push(at.x,at.y,at.z),p.push(mt/T),p.push(1-K/C),et+=1}}for(let K=0;K<C;K++)for(let Y=0;Y<T;Y++){const mt=f+Y+B*K,xt=f+Y+B*(K+1),V=f+(Y+1)+B*(K+1),st=f+(Y+1)+B*K;l.push(mt,xt,st),l.push(xt,V,st),H+=6}r.addGroup(u,H,b),u+=H,f+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ct(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function vs(o){const t={};for(const e in o){t[e]={};for(const n in o[e]){const i=o[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function cn(o){const t={};for(let e=0;e<o.length;e++){const n=vs(o[e]);for(const i in n)t[i]=n[i]}return t}function Sd(o){const t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}function Ah(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}const _d={clone:vs,merge:cn};var bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class on extends fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bd,this.fragmentShader=Td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=Sd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ch extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ri=new D,Wl=new zt,Vl=new zt;class hn extends Ch{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=gs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Bs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gs*2*Math.atan(Math.tan(Bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,Wl,Vl),e.subVectors(Vl,Wl)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Bs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const r=this.filmOffset;r!==0&&(s+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Zi=-90,Ji=1;class Ed extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new hn(Zi,Ji,t,e);i.layers=this.layers,this.add(i);const s=new hn(Zi,Ji,t,e);s.layers=this.layers,this.add(s);const a=new hn(Zi,Ji,t,e);a.layers=this.layers,this.add(a);const r=new hn(Zi,Ji,t,e);r.layers=this.layers,this.add(r);const l=new hn(Zi,Ji,t,e);l.layers=this.layers,this.add(l);const c=new hn(Zi,Ji,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,r,l]=e;for(const c of e)this.remove(c);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,r,l,c,h]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,r),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(p,f,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Rh extends sn{constructor(t=[],e=fs,n,i,s,a,r,l,c,h){super(t,e,n,i,s,a,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ad extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Rh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ct(5,5,5),s=new on({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:hi});s.uniforms.tEquirect.value=e;const a=new ht(i,s),r=e.minFilter;return e.minFilter===ci&&(e.minFilter=gn),new Ed(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}class pe extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cd={type:"move"};class Da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),d=this._getHandJoint(c,v);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=h.position.distanceTo(p.position),u=.02,m=.005;c.inputState.pinching&&f>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity)):r.hasLinearVelocity=!1,i.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Cd)))}return r!==null&&(r.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class cl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new W(t),this.density=e}clone(){return new cl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ph extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Rd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Hr,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ln=new D;class Ko{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=De(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Dn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Dn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Dn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Dn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),n=De(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),n=De(n,this.array),i=De(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),n=De(n,this.array),i=De(i,this.array),s=De(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ce(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ko(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class jo extends fi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new W(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ki;const Cs=new D,ji=new D,Qi=new D,ts=new zt,Rs=new zt,Lh=new he,yo=new D,Ps=new D,wo=new D,Xl=new zt,Ia=new zt,ql=new zt;class ks extends Ve{constructor(t=new jo){if(super(),this.isSprite=!0,this.type="Sprite",Ki===void 0){Ki=new Ie;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Rd(e,5);Ki.setIndex([0,1,2,0,2,3]),Ki.setAttribute("position",new Ko(n,3,0,!1)),Ki.setAttribute("uv",new Ko(n,2,3,!1))}this.geometry=Ki,this.material=t,this.center=new zt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ji.setFromMatrixScale(this.matrixWorld),Lh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ji.multiplyScalar(-Qi.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const a=this.center;So(yo.set(-.5,-.5,0),Qi,a,ji,i,s),So(Ps.set(.5,-.5,0),Qi,a,ji,i,s),So(wo.set(.5,.5,0),Qi,a,ji,i,s),Xl.set(0,0),Ia.set(1,0),ql.set(1,1);let r=t.ray.intersectTriangle(yo,Ps,wo,!1,Cs);if(r===null&&(So(Ps.set(-.5,.5,0),Qi,a,ji,i,s),Ia.set(0,1),r=t.ray.intersectTriangle(yo,wo,Ps,!1,Cs),r===null))return;const l=t.ray.origin.distanceTo(Cs);l<t.near||l>t.far||e.push({distance:l,point:Cs.clone(),uv:bn.getInterpolation(Cs,yo,Ps,wo,Xl,Ia,ql,new zt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function So(o,t,e,n,i,s){ts.subVectors(o,e).addScalar(.5).multiply(n),i!==void 0?(Rs.x=s*ts.x-i*ts.y,Rs.y=i*ts.x+s*ts.y):Rs.copy(ts),o.copy(t),o.x+=Rs.x,o.y+=Rs.y,o.applyMatrix4(Lh)}class Pd extends sn{constructor(t=null,e=1,n=1,i,s,a,r,l,c=vn,h=vn,p,f){super(null,a,r,l,c,h,i,s,p,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qo extends ce{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const es=new he,Yl=new he,_o=[],$l=new Ii,Ld=new he,Ls=new ht,Ds=new Fi;class Ze extends ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ld)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,es),$l.copy(t.boundingBox).applyMatrix4(es),this.boundingBox.union($l)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,es),Ds.copy(t.boundingSphere).applyMatrix4(es),this.boundingSphere.union(Ds)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let r=0;r<n.length;r++)n[r]=i[a+r]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ds.copy(this.boundingSphere),Ds.applyMatrix4(n),t.ray.intersectsSphere(Ds)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,es),Yl.multiplyMatrices(n,es),Ls.matrixWorld=Yl,Ls.raycast(t,_o);for(let a=0,r=_o.length;a<r;a++){const l=_o[a];l.instanceId=s,l.object=this,e.push(l)}_o.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pd(new Float32Array(i*this.count),i,this.count,nl,kn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const r=this.geometry.morphTargetsRelative?1:1-a,l=i*t;s[l]=r,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Fa=new D,Dd=new D,Id=new Me;class li{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Fa.subVectors(n,e).cross(Dd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Fa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Id.getNormalMatrix(t),i=this.coplanarPoint(Fa).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new Fi,bo=new D;class hl{constructor(t=new li,e=new li,n=new li,i=new li,s=new li,a=new li){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(i),r[4].copy(s),r[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn){const n=this.planes,i=t.elements,s=i[0],a=i[1],r=i[2],l=i[3],c=i[4],h=i[5],p=i[6],f=i[7],u=i[8],m=i[9],v=i[10],g=i[11],d=i[12],M=i[13],y=i[14],x=i[15];if(n[0].setComponents(l-s,f-c,g-u,x-d).normalize(),n[1].setComponents(l+s,f+c,g+u,x+d).normalize(),n[2].setComponents(l+a,f+h,g+m,x+M).normalize(),n[3].setComponents(l-a,f-h,g-m,x-M).normalize(),n[4].setComponents(l-r,f-p,g-v,x-y).normalize(),e===Qn)n[5].setComponents(l+r,f+p,g+v,x+y).normalize();else if(e===Jo)n[5].setComponents(r,p,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(bo.x=i.normal.x>0?t.max.x:t.min.x,bo.y=i.normal.y>0?t.max.y:t.min.y,bo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(bo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Fd extends fi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new W(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ta=new D,ea=new D,Zl=new he,Is=new ll,To=new Fi,Na=new D,Jl=new D;class Nd extends Ve{constructor(t=new Ie,e=new Fd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)ta.fromBufferAttribute(e,i-1),ea.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ta.distanceTo(ea);t.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(i),To.radius+=s,t.ray.intersectsSphere(To)===!1)return;Zl.copy(i).invert(),Is.copy(t.ray).applyMatrix4(Zl);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const u=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=u,g=m-1;v<g;v+=c){const d=h.getX(v),M=h.getX(v+1),y=Eo(this,t,Is,l,d,M,v);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(u),d=Eo(this,t,Is,l,v,g,m-1);d&&e.push(d)}}else{const u=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let v=u,g=m-1;v<g;v+=c){const d=Eo(this,t,Is,l,v,v+1,v);d&&e.push(d)}if(this.isLineLoop){const v=Eo(this,t,Is,l,m-1,u,m-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Eo(o,t,e,n,i,s,a){const r=o.geometry.attributes.position;if(ta.fromBufferAttribute(r,i),ea.fromBufferAttribute(r,s),e.distanceSqToSegment(ta,ea,Na,Jl)>n)return;Na.applyMatrix4(o.matrixWorld);const c=t.ray.origin.distanceTo(Na);if(!(c<t.near||c>t.far))return{distance:c,point:Jl.clone().applyMatrix4(o.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:o}}const Kl=new D,jl=new D;class Ud extends Nd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Kl.fromBufferAttribute(e,i),jl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Kl.distanceTo(jl);t.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class kd extends fi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new W(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ql=new he,Wr=new ll,Ao=new Fi,Co=new D;class zd extends Ve{constructor(t=new Ie,e=new kd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(i),Ao.radius+=s,t.ray.intersectsSphere(Ao)===!1)return;Ql.copy(i).invert(),Wr.copy(t.ray).applyMatrix4(Ql);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=n.index,p=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let m=f,v=u;m<v;m++){const g=c.getX(m);Co.fromBufferAttribute(p,g),tc(Co,g,l,i,t,e,this)}}else{const f=Math.max(0,a.start),u=Math.min(p.count,a.start+a.count);for(let m=f,v=u;m<v;m++)Co.fromBufferAttribute(p,m),tc(Co,m,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function tc(o,t,e,n,i,s,a){const r=Wr.distanceSqToPoint(o);if(r<e){const l=new D;Wr.closestPointToPoint(o,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Te extends sn{constructor(t,e,n,i,s,a,r,l,c){super(t,e,n,i,s,a,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Dh extends sn{constructor(t,e,n=Ri,i,s,a,r=vn,l=vn,c,h=$s){if(h!==$s&&h!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,i,s,a,r,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Bn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const s=n.length;let a;e?a=e:a=t*n[s-1];let r=0,l=s-1,c;for(;r<=l;)if(i=Math.floor(r+(l-r)/2),c=n[i]-a,c<0)r=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);const h=n[i],f=n[i+1]-h,u=(a-h)/f;return(i+u)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),r=this.getPoint(s),l=e||(a.isVector2?new zt:new D);return l.copy(r).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,i=[],s=[],a=[],r=new D,l=new he;for(let u=0;u<=t;u++){const m=u/t;i[u]=this.getTangentAt(m,new D)}s[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),p=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),f<=c&&n.set(0,0,1),r.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],r),a[0].crossVectors(i[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),a[u]=a[u-1].clone(),r.crossVectors(i[u-1],i[u]),r.length()>Number.EPSILON){r.normalize();const m=Math.acos(be(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(r,m))}a[u].crossVectors(i[u],s[u])}if(e===!0){let u=Math.acos(be(s[0].dot(s[t]),-1,1));u/=t,i[0].dot(r.crossVectors(s[0],s[t]))>0&&(u=-u);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],u*m)),a[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ul extends Bn{constructor(t=0,e=0,n=1,i=1,s=0,a=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=r,this.aRotation=l}getPoint(t,e=new zt){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const r=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*p+this.aX,c=f*p+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Od extends ul{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function dl(){let o=0,t=0,e=0,n=0;function i(s,a,r,l){o=s,t=r,e=-3*s+3*a-2*r-l,n=2*s-2*a+r+l}return{initCatmullRom:function(s,a,r,l,c){i(a,r,c*(r-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,r,l,c,h,p){let f=(a-s)/c-(r-s)/(c+h)+(r-a)/h,u=(r-a)/h-(l-a)/(h+p)+(l-r)/p;f*=h,u*=h,i(a,r,f,u)},calc:function(s){const a=s*s,r=a*s;return o+t*s+e*a+n*r}}}const Ro=new D,Ua=new dl,ka=new dl,za=new dl;class Bd extends Bn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){const n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t;let r=Math.floor(a),l=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/s)+1)*s:l===0&&r===s-1&&(r=s-2,l=1);let c,h;this.closed||r>0?c=i[(r-1)%s]:(Ro.subVectors(i[0],i[1]).add(i[0]),c=Ro);const p=i[r%s],f=i[(r+1)%s];if(this.closed||r+2<s?h=i[(r+2)%s]:(Ro.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Ro),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(p),u),v=Math.pow(p.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Ua.initNonuniformCatmullRom(c.x,p.x,f.x,h.x,m,v,g),ka.initNonuniformCatmullRom(c.y,p.y,f.y,h.y,m,v,g),za.initNonuniformCatmullRom(c.z,p.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Ua.initCatmullRom(c.x,p.x,f.x,h.x,this.tension),ka.initCatmullRom(c.y,p.y,f.y,h.y,this.tension),za.initCatmullRom(c.z,p.z,f.z,h.z,this.tension));return n.set(Ua.calc(l),ka.calc(l),za.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ec(o,t,e,n,i){const s=(n-t)*.5,a=(i-e)*.5,r=o*o,l=o*r;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*r+s*o+e}function Gd(o,t){const e=1-o;return e*e*t}function Hd(o,t){return 2*(1-o)*o*t}function Wd(o,t){return o*o*t}function Hs(o,t,e,n){return Gd(o,t)+Hd(o,e)+Wd(o,n)}function Vd(o,t){const e=1-o;return e*e*e*t}function Xd(o,t){const e=1-o;return 3*e*e*o*t}function qd(o,t){return 3*(1-o)*o*o*t}function Yd(o,t){return o*o*o*t}function Ws(o,t,e,n,i){return Vd(o,t)+Xd(o,e)+qd(o,n)+Yd(o,i)}class Ih extends Bn{constructor(t=new zt,e=new zt,n=new zt,i=new zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new zt){const n=e,i=this.v0,s=this.v1,a=this.v2,r=this.v3;return n.set(Ws(t,i.x,s.x,a.x,r.x),Ws(t,i.y,s.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class $d extends Bn{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){const n=e,i=this.v0,s=this.v1,a=this.v2,r=this.v3;return n.set(Ws(t,i.x,s.x,a.x,r.x),Ws(t,i.y,s.y,a.y,r.y),Ws(t,i.z,s.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Fh extends Bn{constructor(t=new zt,e=new zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new zt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zd extends Bn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nh extends Bn{constructor(t=new zt,e=new zt,n=new zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new zt){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(Hs(t,i.x,s.x,a.x),Hs(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jd extends Bn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(Hs(t,i.x,s.x,a.x),Hs(t,i.y,s.y,a.y),Hs(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Uh extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new zt){const n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),r=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],p=i[a>i.length-3?i.length-1:a+2];return n.set(ec(r,l.x,c.x,h.x,p.x),ec(r,l.y,c.y,h.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new zt().fromArray(i))}return this}}var Vr=Object.freeze({__proto__:null,ArcCurve:Od,CatmullRomCurve3:Bd,CubicBezierCurve:Ih,CubicBezierCurve3:$d,EllipseCurve:ul,LineCurve:Fh,LineCurve3:Zd,QuadraticBezierCurve:Nh,QuadraticBezierCurve3:Jd,SplineCurve:Uh});class Kd extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const a=i[s]-n,r=this.curves[s],l=r.getLength(),c=l===0?0:1-a/l;return r.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const a=s[i],r=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(r);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Vr[i.type]().fromJSON(i))}return this}}class Xr extends Kd{constructor(t){super(),this.type="Path",this.currentPoint=new zt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Fh(this.currentPoint.clone(),new zt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Nh(this.currentPoint.clone(),new zt(t,e),new zt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,a){const r=new Ih(this.currentPoint.clone(),new zt(t,e),new zt(n,i),new zt(s,a));return this.curves.push(r),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Uh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,a){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+r,e+l,n,i,s,a),this}absarc(t,e,n,i,s,a){return this.absellipse(t,e,n,n,i,s,a),this}ellipse(t,e,n,i,s,a,r,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,a,r,l),this}absellipse(t,e,n,i,s,a,r,l){const c=new ul(t,e,n,i,s,a,r,l);if(this.curves.length>0){const p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Se extends Ie{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],p=[],f=[],u=[];let m=0;const v=[],g=n/2;let d=0;M(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(u,2));function M(){const x=new D,_=new D;let S=0;const T=(e-t)/n;for(let C=0;C<=s;C++){const b=[],w=C/s,R=w*(e-t)+t;for(let z=0;z<=i;z++){const k=z/i,N=k*l+r,B=Math.sin(N),G=Math.cos(N);_.x=R*B,_.y=-w*n+g,_.z=R*G,p.push(_.x,_.y,_.z),x.set(B,T,G).normalize(),f.push(x.x,x.y,x.z),u.push(k,1-w),b.push(m++)}v.push(b)}for(let C=0;C<i;C++)for(let b=0;b<s;b++){const w=v[b][C],R=v[b+1][C],z=v[b+1][C+1],k=v[b][C+1];(t>0||b!==0)&&(h.push(w,R,k),S+=3),(e>0||b!==s-1)&&(h.push(R,z,k),S+=3)}c.addGroup(d,S,0),d+=S}function y(x){const _=m,S=new zt,T=new D;let C=0;const b=x===!0?t:e,w=x===!0?1:-1;for(let z=1;z<=i;z++)p.push(0,g*w,0),f.push(0,w,0),u.push(.5,.5),m++;const R=m;for(let z=0;z<=i;z++){const N=z/i*l+r,B=Math.cos(N),G=Math.sin(N);T.x=b*G,T.y=g*w,T.z=b*B,p.push(T.x,T.y,T.z),f.push(0,w,0),S.x=B*.5+.5,S.y=G*.5*w+.5,u.push(S.x,S.y),m++}for(let z=0;z<i;z++){const k=_+z,N=R+z;x===!0?h.push(N,N+1,k):h.push(N+1,N,k),C+=3}c.addGroup(d,C,x===!0?1:2),d+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Se(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class sa extends Ie{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],a=[];r(i),c(n),h(),this.setAttribute("position",new Xe(s,3)),this.setAttribute("normal",new Xe(s.slice(),3)),this.setAttribute("uv",new Xe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function r(M){const y=new D,x=new D,_=new D;for(let S=0;S<e.length;S+=3)u(e[S+0],y),u(e[S+1],x),u(e[S+2],_),l(y,x,_,M)}function l(M,y,x,_){const S=_+1,T=[];for(let C=0;C<=S;C++){T[C]=[];const b=M.clone().lerp(x,C/S),w=y.clone().lerp(x,C/S),R=S-C;for(let z=0;z<=R;z++)z===0&&C===S?T[C][z]=b:T[C][z]=b.clone().lerp(w,z/R)}for(let C=0;C<S;C++)for(let b=0;b<2*(S-C)-1;b++){const w=Math.floor(b/2);b%2===0?(f(T[C][w+1]),f(T[C+1][w]),f(T[C][w])):(f(T[C][w+1]),f(T[C+1][w+1]),f(T[C+1][w]))}}function c(M){const y=new D;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(M),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function h(){const M=new D;for(let y=0;y<s.length;y+=3){M.x=s[y+0],M.y=s[y+1],M.z=s[y+2];const x=g(M)/2/Math.PI+.5,_=d(M)/Math.PI+.5;a.push(x,1-_)}m(),p()}function p(){for(let M=0;M<a.length;M+=6){const y=a[M+0],x=a[M+2],_=a[M+4],S=Math.max(y,x,_),T=Math.min(y,x,_);S>.9&&T<.1&&(y<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),_<.2&&(a[M+4]+=1))}}function f(M){s.push(M.x,M.y,M.z)}function u(M,y){const x=M*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function m(){const M=new D,y=new D,x=new D,_=new D,S=new zt,T=new zt,C=new zt;for(let b=0,w=0;b<s.length;b+=9,w+=6){M.set(s[b+0],s[b+1],s[b+2]),y.set(s[b+3],s[b+4],s[b+5]),x.set(s[b+6],s[b+7],s[b+8]),S.set(a[w+0],a[w+1]),T.set(a[w+2],a[w+3]),C.set(a[w+4],a[w+5]),_.copy(M).add(y).add(x).divideScalar(3);const R=g(_);v(S,w+0,M,R),v(T,w+2,y,R),v(C,w+4,x,R)}}function v(M,y,x,_){_<0&&M.x===1&&(a[y]=M.x-1),x.x===0&&x.z===0&&(a[y]=_/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sa(t.vertices,t.indices,t.radius,t.details)}}class oa extends sa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new oa(t.radius,t.detail)}}class xs extends Xr{constructor(t){super(t),this.uuid=zn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Xr().fromJSON(i))}return this}}function jd(o,t,e=2){const n=t&&t.length,i=n?t[0]*e:o.length;let s=kh(o,0,i,e,!0);const a=[];if(!s||s.next===s.prev)return a;let r,l,c;if(n&&(s=sf(o,t,s,e)),o.length>80*e){r=1/0,l=1/0;let h=-1/0,p=-1/0;for(let f=e;f<i;f+=e){const u=o[f],m=o[f+1];u<r&&(r=u),m<l&&(l=m),u>h&&(h=u),m>p&&(p=m)}c=Math.max(h-r,p-l),c=c!==0?32767/c:0}return Ks(s,a,e,r,l,c,0),a}function kh(o,t,e,n,i){let s;if(i===mf(o,t,e,n)>0)for(let a=t;a<e;a+=n)s=nc(a/n|0,o[a],o[a+1],s);else for(let a=e-n;a>=t;a-=n)s=nc(a/n|0,o[a],o[a+1],s);return s&&Ms(s,s.next)&&(Qs(s),s=s.next),s}function Pi(o,t){if(!o)return o;t||(t=o);let e=o,n;do if(n=!1,!e.steiner&&(Ms(e,e.next)||We(e.prev,e,e.next)===0)){if(Qs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ks(o,t,e,n,i,s,a){if(!o)return;!a&&s&&cf(o,n,i,s);let r=o;for(;o.prev!==o.next;){const l=o.prev,c=o.next;if(s?tf(o,n,i,s):Qd(o)){t.push(l.i,o.i,c.i),Qs(o),o=c.next,r=c.next;continue}if(o=c,o===r){a?a===1?(o=ef(Pi(o),t),Ks(o,t,e,n,i,s,2)):a===2&&nf(o,t,e,n,i,s):Ks(Pi(o),t,e,n,i,s,1);break}}}function Qd(o){const t=o.prev,e=o,n=o.next;if(We(t,e,n)>=0)return!1;const i=t.x,s=e.x,a=n.x,r=t.y,l=e.y,c=n.y,h=Math.min(i,s,a),p=Math.min(r,l,c),f=Math.max(i,s,a),u=Math.max(r,l,c);let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=p&&m.y<=u&&zs(i,r,s,l,a,c,m.x,m.y)&&We(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function tf(o,t,e,n){const i=o.prev,s=o,a=o.next;if(We(i,s,a)>=0)return!1;const r=i.x,l=s.x,c=a.x,h=i.y,p=s.y,f=a.y,u=Math.min(r,l,c),m=Math.min(h,p,f),v=Math.max(r,l,c),g=Math.max(h,p,f),d=qr(u,m,t,e,n),M=qr(v,g,t,e,n);let y=o.prevZ,x=o.nextZ;for(;y&&y.z>=d&&x&&x.z<=M;){if(y.x>=u&&y.x<=v&&y.y>=m&&y.y<=g&&y!==i&&y!==a&&zs(r,h,l,p,c,f,y.x,y.y)&&We(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=u&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&zs(r,h,l,p,c,f,x.x,x.y)&&We(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=d;){if(y.x>=u&&y.x<=v&&y.y>=m&&y.y<=g&&y!==i&&y!==a&&zs(r,h,l,p,c,f,y.x,y.y)&&We(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=M;){if(x.x>=u&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&zs(r,h,l,p,c,f,x.x,x.y)&&We(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function ef(o,t){let e=o;do{const n=e.prev,i=e.next.next;!Ms(n,i)&&Oh(n,e,e.next,i)&&js(n,i)&&js(i,n)&&(t.push(n.i,e.i,i.i),Qs(e),Qs(e.next),e=o=i),e=e.next}while(e!==o);return Pi(e)}function nf(o,t,e,n,i,s){let a=o;do{let r=a.next.next;for(;r!==a.prev;){if(a.i!==r.i&&df(a,r)){let l=Bh(a,r);a=Pi(a,a.next),l=Pi(l,l.next),Ks(a,t,e,n,i,s,0),Ks(l,t,e,n,i,s,0);return}r=r.next}a=a.next}while(a!==o)}function sf(o,t,e,n){const i=[];for(let s=0,a=t.length;s<a;s++){const r=t[s]*n,l=s<a-1?t[s+1]*n:o.length,c=kh(o,r,l,n,!1);c===c.next&&(c.steiner=!0),i.push(uf(c))}i.sort(of);for(let s=0;s<i.length;s++)e=af(i[s],e);return e}function of(o,t){let e=o.x-t.x;if(e===0&&(e=o.y-t.y,e===0)){const n=(o.next.y-o.y)/(o.next.x-o.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function af(o,t){const e=rf(o,t);if(!e)return t;const n=Bh(e,o);return Pi(n,n.next),Pi(e,e.next)}function rf(o,t){let e=t;const n=o.x,i=o.y;let s=-1/0,a;if(Ms(o,e))return e;do{if(Ms(o,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const p=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>s&&(s=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;const r=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&zh(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){const p=Math.abs(i-e.y)/(n-e.x);js(e,o)&&(p<h||p===h&&(e.x>a.x||e.x===a.x&&lf(a,e)))&&(a=e,h=p)}e=e.next}while(e!==r);return a}function lf(o,t){return We(o.prev,o,t.prev)<0&&We(t.next,o,o.next)<0}function cf(o,t,e,n){let i=o;do i.z===0&&(i.z=qr(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==o);i.prevZ.nextZ=null,i.prevZ=null,hf(i)}function hf(o){let t,e=1;do{let n=o,i;o=null;let s=null;for(t=0;n;){t++;let a=n,r=0;for(let c=0;c<e&&(r++,a=a.nextZ,!!a);c++);let l=e;for(;r>0||l>0&&a;)r!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,r--):(i=a,a=a.nextZ,l--),s?s.nextZ=i:o=i,i.prevZ=s,s=i;n=a}s.nextZ=null,e*=2}while(t>1);return o}function qr(o,t,e,n,i){return o=(o-e)*i|0,t=(t-n)*i|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,o|t<<1}function uf(o){let t=o,e=o;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==o);return e}function zh(o,t,e,n,i,s,a,r){return(i-a)*(t-r)>=(o-a)*(s-r)&&(o-a)*(n-r)>=(e-a)*(t-r)&&(e-a)*(s-r)>=(i-a)*(n-r)}function zs(o,t,e,n,i,s,a,r){return!(o===a&&t===r)&&zh(o,t,e,n,i,s,a,r)}function df(o,t){return o.next.i!==t.i&&o.prev.i!==t.i&&!ff(o,t)&&(js(o,t)&&js(t,o)&&pf(o,t)&&(We(o.prev,o,t.prev)||We(o,t.prev,t))||Ms(o,t)&&We(o.prev,o,o.next)>0&&We(t.prev,t,t.next)>0)}function We(o,t,e){return(t.y-o.y)*(e.x-t.x)-(t.x-o.x)*(e.y-t.y)}function Ms(o,t){return o.x===t.x&&o.y===t.y}function Oh(o,t,e,n){const i=Lo(We(o,t,e)),s=Lo(We(o,t,n)),a=Lo(We(e,n,o)),r=Lo(We(e,n,t));return!!(i!==s&&a!==r||i===0&&Po(o,e,t)||s===0&&Po(o,n,t)||a===0&&Po(e,o,n)||r===0&&Po(e,t,n))}function Po(o,t,e){return t.x<=Math.max(o.x,e.x)&&t.x>=Math.min(o.x,e.x)&&t.y<=Math.max(o.y,e.y)&&t.y>=Math.min(o.y,e.y)}function Lo(o){return o>0?1:o<0?-1:0}function ff(o,t){let e=o;do{if(e.i!==o.i&&e.next.i!==o.i&&e.i!==t.i&&e.next.i!==t.i&&Oh(e,e.next,o,t))return!0;e=e.next}while(e!==o);return!1}function js(o,t){return We(o.prev,o,o.next)<0?We(o,t,o.next)>=0&&We(o,o.prev,t)>=0:We(o,t,o.prev)<0||We(o,o.next,t)<0}function pf(o,t){let e=o,n=!1;const i=(o.x+t.x)/2,s=(o.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==o);return n}function Bh(o,t){const e=Yr(o.i,o.x,o.y),n=Yr(t.i,t.x,t.y),i=o.next,s=t.prev;return o.next=t,t.prev=o,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function nc(o,t,e,n){const i=Yr(o,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Qs(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function Yr(o,t,e){return{i:o,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mf(o,t,e,n){let i=0;for(let s=t,a=e-n;s<e;s+=n)i+=(o[a]-o[s])*(o[s+1]+o[a+1]),a=s;return i}class gf{static triangulate(t,e,n=2){return jd(t,e,n)}}class Vs{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return Vs.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];ic(t),sc(n,t);let a=t.length;e.forEach(ic);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,sc(n,e[l]);const r=gf.triangulate(n,i);for(let l=0;l<r.length;l+=3)s.push(r.slice(l,l+3));return s}}function ic(o){const t=o.length;t>2&&o[t-1].equals(o[0])&&o.pop()}function sc(o,t){for(let e=0;e<t.length;e++)o.push(t[e].x),o.push(t[e].y)}class Li extends Ie{constructor(t=new xs([new zt(.5,.5),new zt(-.5,.5),new zt(-.5,-.5),new zt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let r=0,l=t.length;r<l;r++){const c=t[r];a(c)}this.setAttribute("position",new Xe(i,3)),this.setAttribute("uv",new Xe(s,2)),this.computeVertexNormals();function a(r){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:vf;let y,x=!1,_,S,T,C;d&&(y=d.getSpacedPoints(h),x=!0,f=!1,_=d.computeFrenetFrames(h,!1),S=new D,T=new D,C=new D),f||(g=0,u=0,m=0,v=0);const b=r.extractPoints(c);let w=b.shape;const R=b.holes;if(!Vs.isClockWise(w)){w=w.reverse();for(let q=0,dt=R.length;q<dt;q++){const ct=R[q];Vs.isClockWise(ct)&&(R[q]=ct.reverse())}}function k(q){const ct=10000000000000001e-36;let Mt=q[0];for(let ft=1;ft<=q.length;ft++){const L=ft%q.length,E=q[L],F=E.x-Mt.x,P=E.y-Mt.y,Z=F*F+P*P,X=Math.max(Math.abs(E.x),Math.abs(E.y),Math.abs(Mt.x),Math.abs(Mt.y)),lt=ct*X*X;if(Z<=lt){q.splice(L,1),ft--;continue}Mt=E}}k(w),R.forEach(k);const N=R.length,B=w;for(let q=0;q<N;q++){const dt=R[q];w=w.concat(dt)}function G(q,dt,ct){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(dt,ct)}const et=w.length;function H(q,dt,ct){let Mt,ft,L;const E=q.x-dt.x,F=q.y-dt.y,P=ct.x-q.x,Z=ct.y-q.y,X=E*E+F*F,lt=E*Z-F*P;if(Math.abs(lt)>Number.EPSILON){const Q=Math.sqrt(X),pt=Math.sqrt(P*P+Z*Z),Tt=dt.x-F/Q,vt=dt.y+E/Q,At=ct.x-Z/pt,Pt=ct.y+P/pt,Ot=((At-Tt)*Z-(Pt-vt)*P)/(E*Z-F*P);Mt=Tt+E*Ot-q.x,ft=vt+F*Ot-q.y;const Nt=Mt*Mt+ft*ft;if(Nt<=2)return new zt(Mt,ft);L=Math.sqrt(Nt/2)}else{let Q=!1;E>Number.EPSILON?P>Number.EPSILON&&(Q=!0):E<-Number.EPSILON?P<-Number.EPSILON&&(Q=!0):Math.sign(F)===Math.sign(Z)&&(Q=!0),Q?(Mt=-F,ft=E,L=Math.sqrt(X)):(Mt=E,ft=F,L=Math.sqrt(X/2))}return new zt(Mt/L,ft/L)}const at=[];for(let q=0,dt=B.length,ct=dt-1,Mt=q+1;q<dt;q++,ct++,Mt++)ct===dt&&(ct=0),Mt===dt&&(Mt=0),at[q]=H(B[q],B[ct],B[Mt]);const K=[];let Y,mt=at.concat();for(let q=0,dt=N;q<dt;q++){const ct=R[q];Y=[];for(let Mt=0,ft=ct.length,L=ft-1,E=Mt+1;Mt<ft;Mt++,L++,E++)L===ft&&(L=0),E===ft&&(E=0),Y[Mt]=H(ct[Mt],ct[L],ct[E]);K.push(Y),mt=mt.concat(Y)}const xt=[],V=[];for(let q=0;q<g;q++){const dt=q/g,ct=u*Math.cos(dt*Math.PI/2),Mt=m*Math.sin(dt*Math.PI/2)+v;for(let ft=0,L=B.length;ft<L;ft++){const E=G(B[ft],at[ft],Mt);Rt(E.x,E.y,-ct),dt==0&&xt.push(E)}for(let ft=0,L=N;ft<L;ft++){const E=R[ft];Y=K[ft];const F=[];for(let P=0,Z=E.length;P<Z;P++){const X=G(E[P],Y[P],Mt);Rt(X.x,X.y,-ct),dt==0&&F.push(X)}dt==0&&V.push(F)}}const st=Vs.triangulateShape(xt,V),J=st.length,j=m+v;for(let q=0;q<et;q++){const dt=f?G(w[q],mt[q],j):w[q];x?(T.copy(_.normals[0]).multiplyScalar(dt.x),S.copy(_.binormals[0]).multiplyScalar(dt.y),C.copy(y[0]).add(T).add(S),Rt(C.x,C.y,C.z)):Rt(dt.x,dt.y,0)}for(let q=1;q<=h;q++)for(let dt=0;dt<et;dt++){const ct=f?G(w[dt],mt[dt],j):w[dt];x?(T.copy(_.normals[q]).multiplyScalar(ct.x),S.copy(_.binormals[q]).multiplyScalar(ct.y),C.copy(y[q]).add(T).add(S),Rt(C.x,C.y,C.z)):Rt(ct.x,ct.y,p/h*q)}for(let q=g-1;q>=0;q--){const dt=q/g,ct=u*Math.cos(dt*Math.PI/2),Mt=m*Math.sin(dt*Math.PI/2)+v;for(let ft=0,L=B.length;ft<L;ft++){const E=G(B[ft],at[ft],Mt);Rt(E.x,E.y,p+ct)}for(let ft=0,L=R.length;ft<L;ft++){const E=R[ft];Y=K[ft];for(let F=0,P=E.length;F<P;F++){const Z=G(E[F],Y[F],Mt);x?Rt(Z.x,Z.y+y[h-1].y,y[h-1].x+ct):Rt(Z.x,Z.y,p+ct)}}}I(),$();function I(){const q=i.length/3;if(f){let dt=0,ct=et*dt;for(let Mt=0;Mt<J;Mt++){const ft=st[Mt];yt(ft[2]+ct,ft[1]+ct,ft[0]+ct)}dt=h+g*2,ct=et*dt;for(let Mt=0;Mt<J;Mt++){const ft=st[Mt];yt(ft[0]+ct,ft[1]+ct,ft[2]+ct)}}else{for(let dt=0;dt<J;dt++){const ct=st[dt];yt(ct[2],ct[1],ct[0])}for(let dt=0;dt<J;dt++){const ct=st[dt];yt(ct[0]+et*h,ct[1]+et*h,ct[2]+et*h)}}n.addGroup(q,i.length/3-q,0)}function $(){const q=i.length/3;let dt=0;gt(B,dt),dt+=B.length;for(let ct=0,Mt=R.length;ct<Mt;ct++){const ft=R[ct];gt(ft,dt),dt+=ft.length}n.addGroup(q,i.length/3-q,1)}function gt(q,dt){let ct=q.length;for(;--ct>=0;){const Mt=ct;let ft=ct-1;ft<0&&(ft=q.length-1);for(let L=0,E=h+g*2;L<E;L++){const F=et*L,P=et*(L+1),Z=dt+Mt+F,X=dt+ft+F,lt=dt+ft+P,Q=dt+Mt+P;St(Z,X,lt,Q)}}}function Rt(q,dt,ct){l.push(q),l.push(dt),l.push(ct)}function yt(q,dt,ct){U(q),U(dt),U(ct);const Mt=i.length/3,ft=M.generateTopUV(n,i,Mt-3,Mt-2,Mt-1);Gt(ft[0]),Gt(ft[1]),Gt(ft[2])}function St(q,dt,ct,Mt){U(q),U(dt),U(Mt),U(dt),U(ct),U(Mt);const ft=i.length/3,L=M.generateSideWallUV(n,i,ft-6,ft-3,ft-2,ft-1);Gt(L[0]),Gt(L[1]),Gt(L[3]),Gt(L[1]),Gt(L[2]),Gt(L[3])}function U(q){i.push(l[q*3+0]),i.push(l[q*3+1]),i.push(l[q*3+2])}function Gt(q){s.push(q.x),s.push(q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return xf(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,a=t.shapes.length;s<a;s++){const r=e[t.shapes[s]];n.push(r)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Vr[i.type]().fromJSON(i)),new Li(n,t.options)}}const vf={generateTopUV:function(o,t,e,n,i){const s=t[e*3],a=t[e*3+1],r=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new zt(s,a),new zt(r,l),new zt(c,h)]},generateSideWallUV:function(o,t,e,n,i,s){const a=t[e*3],r=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],p=t[n*3+2],f=t[i*3],u=t[i*3+1],m=t[i*3+2],v=t[s*3],g=t[s*3+1],d=t[s*3+2];return Math.abs(r-h)<Math.abs(a-c)?[new zt(a,1-l),new zt(c,1-p),new zt(f,1-m),new zt(v,1-d)]:[new zt(r,1-l),new zt(h,1-p),new zt(u,1-m),new zt(g,1-d)]}};function xf(o,t,e){if(e.shapes=[],Array.isArray(o))for(let n=0,i=o.length;n<i;n++){const s=o[n];e.shapes.push(s.uuid)}else e.shapes.push(o.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class fl extends sa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fl(t.radius,t.detail)}}class Ge extends Ie{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,r=Math.floor(n),l=Math.floor(i),c=r+1,h=l+1,p=t/r,f=e/l,u=[],m=[],v=[],g=[];for(let d=0;d<h;d++){const M=d*f-a;for(let y=0;y<c;y++){const x=y*p-s;m.push(x,-M,0),v.push(0,0,1),g.push(y/r),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<r;M++){const y=M+c*d,x=M+c*(d+1),_=M+1+c*(d+1),S=M+1+c*d;u.push(y,x,S),u.push(x,_,S)}this.setIndex(u),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.width,t.height,t.widthSegments,t.heightSegments)}}class Di extends Ie{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+r,Math.PI);let c=0;const h=[],p=new D,f=new D,u=[],m=[],v=[],g=[];for(let d=0;d<=n;d++){const M=[],y=d/n;let x=0;d===0&&a===0?x=.5/e:d===n&&l===Math.PI&&(x=-.5/e);for(let _=0;_<=e;_++){const S=_/e;p.x=-t*Math.cos(i+S*s)*Math.sin(a+y*r),p.y=t*Math.cos(a+y*r),p.z=t*Math.sin(i+S*s)*Math.sin(a+y*r),m.push(p.x,p.y,p.z),f.copy(p).normalize(),v.push(f.x,f.y,f.z),g.push(S+x,1-y),M.push(c++)}h.push(M)}for(let d=0;d<n;d++)for(let M=0;M<e;M++){const y=h[d][M+1],x=h[d][M],_=h[d+1][M],S=h[d+1][M+1];(d!==0||a>0)&&u.push(y,x,S),(d!==n-1||l<Math.PI)&&u.push(x,_,S)}this.setIndex(u),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Di(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class eo extends Ie{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const a=[],r=[],l=[],c=[],h=new D,p=new D,f=new D;for(let u=0;u<=n;u++)for(let m=0;m<=i;m++){const v=m/i*s,g=u/n*Math.PI*2;p.x=(t+e*Math.cos(g))*Math.cos(v),p.y=(t+e*Math.cos(g))*Math.sin(v),p.z=e*Math.sin(g),r.push(p.x,p.y,p.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(p,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/i),c.push(u/n)}for(let u=1;u<=n;u++)for(let m=1;m<=i;m++){const v=(i+1)*u+m-1,g=(i+1)*(u-1)+m-1,d=(i+1)*(u-1)+m,M=(i+1)*u+m;a.push(v,g,M),a.push(g,d,M)}this.setIndex(a),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new eo(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class kt extends fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new W(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mh,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Mf extends fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ru,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class yf extends fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const oc={enabled:!1,files:{},add:function(o,t){this.enabled!==!1&&(this.files[o]=t)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class wf{constructor(t,e,n){const i=this;let s=!1,a=0,r=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){r++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,r),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,r),a===r&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){const p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=c.length;p<f;p+=2){const u=c[p],m=c[p+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null}}}const Sf=new wf;class pl{constructor(t){this.manager=t!==void 0?t:Sf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}pl.DEFAULT_MATERIAL_NAME="__DEFAULT";class _f extends pl{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=oc.get(t);if(a!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0),a;const r=Js("img");function l(){h(),oc.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(p){h(),i&&i(p),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){r.removeEventListener("load",l,!1),r.removeEventListener("error",c,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),s.manager.itemStart(t),r.src=t,r}}class bf extends pl{constructor(t){super(t)}load(t,e,n,i){const s=new sn,a=new _f(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(r){s.image=r,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class aa extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new W(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Tf extends aa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Oa=new he,ac=new D,rc=new D;class ml{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hl,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ac.setFromMatrixPosition(t.matrixWorld),e.position.copy(ac),rc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rc),e.updateMatrixWorld(),Oa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ef extends ml{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=gs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Af extends aa{constructor(t,e,n=0,i=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Ef}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const lc=new he,Fs=new D,Ba=new D;class Cf extends ml{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new zt(4,2),this._viewportCount=6,this._viewports=[new Pe(2,1,1,1),new Pe(0,1,1,1),new Pe(3,1,1,1),new Pe(1,1,1,1),new Pe(3,0,1,1),new Pe(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Fs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Fs),Ba.copy(n.position),Ba.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ba),n.updateMatrixWorld(),i.makeTranslation(-Fs.x,-Fs.y,-Fs.z),lc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lc)}}class cc extends aa{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Cf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class gl extends Ch{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,r=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Rf extends ml{constructor(){super(new gl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pf extends aa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Rf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Lf extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function hc(o,t,e,n){const i=Df(n);switch(e){case fh:return o*t;case mh:return o*t;case gh:return o*t*2;case nl:return o*t/i.components*i.byteLength;case il:return o*t/i.components*i.byteLength;case vh:return o*t*2/i.components*i.byteLength;case sl:return o*t*2/i.components*i.byteLength;case ph:return o*t*3/i.components*i.byteLength;case In:return o*t*4/i.components*i.byteLength;case ol:return o*t*4/i.components*i.byteLength;case Go:case Ho:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Wo:case Vo:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case vr:case Mr:return Math.max(o,16)*Math.max(t,8)/4;case gr:case xr:return Math.max(o,8)*Math.max(t,8)/2;case yr:case wr:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Sr:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case _r:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case br:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Tr:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Er:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case Ar:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case Cr:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Rr:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Pr:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case Lr:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Dr:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Ir:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Fr:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Nr:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Ur:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Xo:case kr:case zr:return Math.ceil(o/4)*Math.ceil(t/4)*16;case xh:case Or:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Br:case Gr:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Df(o){switch(o){case On:case hh:return{byteLength:1,components:1};case qs:case uh:case ys:return{byteLength:2,components:1};case tl:case el:return{byteLength:2,components:4};case Ri:case Qr:case kn:return{byteLength:4,components:1};case dh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kr);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Gh(){let o=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=o.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=o.requestAnimationFrame(i),t=!0)},stop:function(){o.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){o=s}}}function If(o){const t=new WeakMap;function e(r,l){const c=r.array,h=r.usage,p=c.byteLength,f=o.createBuffer();o.bindBuffer(l,f),o.bufferData(l,c,h),r.onUploadCallback();let u;if(c instanceof Float32Array)u=o.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?u=o.HALF_FLOAT:u=o.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=o.SHORT;else if(c instanceof Uint32Array)u=o.UNSIGNED_INT;else if(c instanceof Int32Array)u=o.INT;else if(c instanceof Int8Array)u=o.BYTE;else if(c instanceof Uint8Array)u=o.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:p}}function n(r,l,c){const h=l.array,p=l.updateRanges;if(o.bindBuffer(c,r),p.length===0)o.bufferSubData(c,0,h);else{p.sort((u,m)=>u.start-m.start);let f=0;for(let u=1;u<p.length;u++){const m=p[f],v=p[u];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,p[f]=v)}p.length=f+1;for(let u=0,m=p.length;u<m;u++){const v=p[u];o.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(o.deleteBuffer(l.buffer),t.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=t.get(r);(!h||h.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:i,remove:s,update:a}}var Ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nf=`#ifdef USE_ALPHAHASH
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
#endif`,Uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bf=`#ifdef USE_AOMAP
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
#endif`,Gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hf=`#ifdef USE_BATCHING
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
#endif`,Wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yf=`#ifdef USE_IRIDESCENCE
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
#endif`,$f=`#ifdef USE_BUMPMAP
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ip=`#define PI 3.141592653589793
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
} // validated`,sp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,op=`vec3 transformedNormal = objectNormal;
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
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wp=`#ifdef USE_GRADIENTMAP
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
}`,Sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tp=`uniform bool receiveShadow;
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
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lp=`PhysicalMaterial material;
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
#endif`,Dp=`struct PhysicalMaterial {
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
}`,Ip=`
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Np=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Up=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wp=`#if defined( USE_POINTS_UV )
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
#endif`,Vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`#ifdef USE_MORPHTARGETS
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
#endif`,Jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,n0=`#ifdef USE_NORMALMAP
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
#endif`,i0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,c0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x0=`float getShadowMask() {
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
}`,M0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y0=`#ifdef USE_SKINNING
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
#endif`,w0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,_0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A0=`#ifdef USE_TRANSMISSION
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
#endif`,C0=`#ifdef USE_TRANSMISSION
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const I0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F0=`uniform sampler2D t2D;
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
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
}`,B0=`#if DEPTH_PACKING == 3200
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
}`,G0=`#define DISTANCE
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
}`,H0=`#define DISTANCE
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`uniform float scale;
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
}`,q0=`uniform vec3 diffuse;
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
}`,Y0=`#include <common>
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
}`,$0=`uniform vec3 diffuse;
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
}`,Z0=`#define LAMBERT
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
}`,J0=`#define LAMBERT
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
}`,K0=`#define MATCAP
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
}`,j0=`#define MATCAP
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
}`,Q0=`#define NORMAL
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
}`,am=`#define TOON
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
}`,rm=`uniform float size;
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
}`,we={alphahash_fragment:Ff,alphahash_pars_fragment:Nf,alphamap_fragment:Uf,alphamap_pars_fragment:kf,alphatest_fragment:zf,alphatest_pars_fragment:Of,aomap_fragment:Bf,aomap_pars_fragment:Gf,batching_pars_vertex:Hf,batching_vertex:Wf,begin_vertex:Vf,beginnormal_vertex:Xf,bsdfs:qf,iridescence_fragment:Yf,bumpmap_pars_fragment:$f,clipping_planes_fragment:Zf,clipping_planes_pars_fragment:Jf,clipping_planes_pars_vertex:Kf,clipping_planes_vertex:jf,color_fragment:Qf,color_pars_fragment:tp,color_pars_vertex:ep,color_vertex:np,common:ip,cube_uv_reflection_fragment:sp,defaultnormal_vertex:op,displacementmap_pars_vertex:ap,displacementmap_vertex:rp,emissivemap_fragment:lp,emissivemap_pars_fragment:cp,colorspace_fragment:hp,colorspace_pars_fragment:up,envmap_fragment:dp,envmap_common_pars_fragment:fp,envmap_pars_fragment:pp,envmap_pars_vertex:mp,envmap_physical_pars_fragment:Ep,envmap_vertex:gp,fog_vertex:vp,fog_pars_vertex:xp,fog_fragment:Mp,fog_pars_fragment:yp,gradientmap_pars_fragment:wp,lightmap_pars_fragment:Sp,lights_lambert_fragment:_p,lights_lambert_pars_fragment:bp,lights_pars_begin:Tp,lights_toon_fragment:Ap,lights_toon_pars_fragment:Cp,lights_phong_fragment:Rp,lights_phong_pars_fragment:Pp,lights_physical_fragment:Lp,lights_physical_pars_fragment:Dp,lights_fragment_begin:Ip,lights_fragment_maps:Fp,lights_fragment_end:Np,logdepthbuf_fragment:Up,logdepthbuf_pars_fragment:kp,logdepthbuf_pars_vertex:zp,logdepthbuf_vertex:Op,map_fragment:Bp,map_pars_fragment:Gp,map_particle_fragment:Hp,map_particle_pars_fragment:Wp,metalnessmap_fragment:Vp,metalnessmap_pars_fragment:Xp,morphinstance_vertex:qp,morphcolor_vertex:Yp,morphnormal_vertex:$p,morphtarget_pars_vertex:Zp,morphtarget_vertex:Jp,normal_fragment_begin:Kp,normal_fragment_maps:jp,normal_pars_fragment:Qp,normal_pars_vertex:t0,normal_vertex:e0,normalmap_pars_fragment:n0,clearcoat_normal_fragment_begin:i0,clearcoat_normal_fragment_maps:s0,clearcoat_pars_fragment:o0,iridescence_pars_fragment:a0,opaque_fragment:r0,packing:l0,premultiplied_alpha_fragment:c0,project_vertex:h0,dithering_fragment:u0,dithering_pars_fragment:d0,roughnessmap_fragment:f0,roughnessmap_pars_fragment:p0,shadowmap_pars_fragment:m0,shadowmap_pars_vertex:g0,shadowmap_vertex:v0,shadowmask_pars_fragment:x0,skinbase_vertex:M0,skinning_pars_vertex:y0,skinning_vertex:w0,skinnormal_vertex:S0,specularmap_fragment:_0,specularmap_pars_fragment:b0,tonemapping_fragment:T0,tonemapping_pars_fragment:E0,transmission_fragment:A0,transmission_pars_fragment:C0,uv_pars_fragment:R0,uv_pars_vertex:P0,uv_vertex:L0,worldpos_vertex:D0,background_vert:I0,background_frag:F0,backgroundCube_vert:N0,backgroundCube_frag:U0,cube_vert:k0,cube_frag:z0,depth_vert:O0,depth_frag:B0,distanceRGBA_vert:G0,distanceRGBA_frag:H0,equirect_vert:W0,equirect_frag:V0,linedashed_vert:X0,linedashed_frag:q0,meshbasic_vert:Y0,meshbasic_frag:$0,meshlambert_vert:Z0,meshlambert_frag:J0,meshmatcap_vert:K0,meshmatcap_frag:j0,meshnormal_vert:Q0,meshnormal_frag:tm,meshphong_vert:em,meshphong_frag:nm,meshphysical_vert:im,meshphysical_frag:sm,meshtoon_vert:om,meshtoon_frag:am,points_vert:rm,points_frag:lm,shadow_vert:cm,shadow_frag:hm,sprite_vert:um,sprite_frag:dm},$t={common:{diffuse:{value:new W(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new W(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new W(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},Nn={basic:{uniforms:cn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:cn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new W(0)}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:cn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:cn([$t.common,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.roughnessmap,$t.metalnessmap,$t.fog,$t.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:cn([$t.common,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.gradientmap,$t.fog,$t.lights,{emissive:{value:new W(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:cn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:cn([$t.points,$t.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:cn([$t.common,$t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:cn([$t.common,$t.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:cn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:cn([$t.sprite,$t.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distanceRGBA:{uniforms:cn([$t.common,$t.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distanceRGBA_vert,fragmentShader:we.distanceRGBA_frag},shadow:{uniforms:cn([$t.lights,$t.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};Nn.physical={uniforms:cn([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};const Do={r:0,b:0,g:0},yi=new xn,fm=new he;function pm(o,t,e,n,i,s,a){const r=new W(0);let l=s===!0?0:1,c,h,p=null,f=0,u=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1;const _=m(y);_===null?d(r,l):_&&_.isColor&&(d(_,1),x=!0);const S=o.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(o.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function g(y,x){const _=m(x);_&&(_.isCubeTexture||_.mapping===ia)?(h===void 0&&(h=new ht(new Ct(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:vs(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),yi.copy(x.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fm.makeRotationFromEuler(yi)),h.material.toneMapped=Ce.getTransfer(_.colorSpace)!==Ue,(p!==_||f!==_.version||u!==o.toneMapping)&&(h.material.needsUpdate=!0,p=_,f=_.version,u=o.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ht(new Ge(2,2),new on({name:"BackgroundMaterial",uniforms:vs(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Ce.getTransfer(_.colorSpace)!==Ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(p!==_||f!==_.version||u!==o.toneMapping)&&(c.material.needsUpdate=!0,p=_,f=_.version,u=o.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,x){y.getRGB(Do,Ah(o)),n.buffers.color.setClear(Do.r,Do.g,Do.b,x,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(y,x=1){r.set(y),l=x,d(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(r,l)},render:v,addToRenderList:g,dispose:M}}function mm(o,t){const e=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,a=!1;function r(w,R,z,k,N){let B=!1;const G=p(k,z,R);s!==G&&(s=G,c(s.object)),B=u(w,k,z,N),B&&m(w,k,z,N),N!==null&&t.update(N,o.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,x(w,R,z,k),N!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return o.createVertexArray()}function c(w){return o.bindVertexArray(w)}function h(w){return o.deleteVertexArray(w)}function p(w,R,z){const k=z.wireframe===!0;let N=n[w.id];N===void 0&&(N={},n[w.id]=N);let B=N[R.id];B===void 0&&(B={},N[R.id]=B);let G=B[k];return G===void 0&&(G=f(l()),B[k]=G),G}function f(w){const R=[],z=[],k=[];for(let N=0;N<e;N++)R[N]=0,z[N]=0,k[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:z,attributeDivisors:k,object:w,attributes:{},index:null}}function u(w,R,z,k){const N=s.attributes,B=R.attributes;let G=0;const et=z.getAttributes();for(const H in et)if(et[H].location>=0){const K=N[H];let Y=B[H];if(Y===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(Y=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(Y=w.instanceColor)),K===void 0||K.attribute!==Y||Y&&K.data!==Y.data)return!0;G++}return s.attributesNum!==G||s.index!==k}function m(w,R,z,k){const N={},B=R.attributes;let G=0;const et=z.getAttributes();for(const H in et)if(et[H].location>=0){let K=B[H];K===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(K=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(K=w.instanceColor));const Y={};Y.attribute=K,K&&K.data&&(Y.data=K.data),N[H]=Y,G++}s.attributes=N,s.attributesNum=G,s.index=k}function v(){const w=s.newAttributes;for(let R=0,z=w.length;R<z;R++)w[R]=0}function g(w){d(w,0)}function d(w,R){const z=s.newAttributes,k=s.enabledAttributes,N=s.attributeDivisors;z[w]=1,k[w]===0&&(o.enableVertexAttribArray(w),k[w]=1),N[w]!==R&&(o.vertexAttribDivisor(w,R),N[w]=R)}function M(){const w=s.newAttributes,R=s.enabledAttributes;for(let z=0,k=R.length;z<k;z++)R[z]!==w[z]&&(o.disableVertexAttribArray(z),R[z]=0)}function y(w,R,z,k,N,B,G){G===!0?o.vertexAttribIPointer(w,R,z,N,B):o.vertexAttribPointer(w,R,z,k,N,B)}function x(w,R,z,k){v();const N=k.attributes,B=z.getAttributes(),G=R.defaultAttributeValues;for(const et in B){const H=B[et];if(H.location>=0){let at=N[et];if(at===void 0&&(et==="instanceMatrix"&&w.instanceMatrix&&(at=w.instanceMatrix),et==="instanceColor"&&w.instanceColor&&(at=w.instanceColor)),at!==void 0){const K=at.normalized,Y=at.itemSize,mt=t.get(at);if(mt===void 0)continue;const xt=mt.buffer,V=mt.type,st=mt.bytesPerElement,J=V===o.INT||V===o.UNSIGNED_INT||at.gpuType===Qr;if(at.isInterleavedBufferAttribute){const j=at.data,I=j.stride,$=at.offset;if(j.isInstancedInterleavedBuffer){for(let gt=0;gt<H.locationSize;gt++)d(H.location+gt,j.meshPerAttribute);w.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let gt=0;gt<H.locationSize;gt++)g(H.location+gt);o.bindBuffer(o.ARRAY_BUFFER,xt);for(let gt=0;gt<H.locationSize;gt++)y(H.location+gt,Y/H.locationSize,V,K,I*st,($+Y/H.locationSize*gt)*st,J)}else{if(at.isInstancedBufferAttribute){for(let j=0;j<H.locationSize;j++)d(H.location+j,at.meshPerAttribute);w.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let j=0;j<H.locationSize;j++)g(H.location+j);o.bindBuffer(o.ARRAY_BUFFER,xt);for(let j=0;j<H.locationSize;j++)y(H.location+j,Y/H.locationSize,V,K,Y*st,Y/H.locationSize*j*st,J)}}else if(G!==void 0){const K=G[et];if(K!==void 0)switch(K.length){case 2:o.vertexAttrib2fv(H.location,K);break;case 3:o.vertexAttrib3fv(H.location,K);break;case 4:o.vertexAttrib4fv(H.location,K);break;default:o.vertexAttrib1fv(H.location,K)}}}}M()}function _(){C();for(const w in n){const R=n[w];for(const z in R){const k=R[z];for(const N in k)h(k[N].object),delete k[N];delete R[z]}delete n[w]}}function S(w){if(n[w.id]===void 0)return;const R=n[w.id];for(const z in R){const k=R[z];for(const N in k)h(k[N].object),delete k[N];delete R[z]}delete n[w.id]}function T(w){for(const R in n){const z=n[R];if(z[w.id]===void 0)continue;const k=z[w.id];for(const N in k)h(k[N].object),delete k[N];delete z[w.id]}}function C(){b(),a=!0,s!==i&&(s=i,c(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:r,reset:C,resetDefaultState:b,dispose:_,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function gm(o,t,e){let n;function i(c){n=c}function s(c,h){o.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,p){p!==0&&(o.drawArraysInstanced(n,c,h,p),e.update(h,n,p))}function r(c,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,p);let u=0;for(let m=0;m<p;m++)u+=h[m];e.update(u,n,1)}function l(c,h,p,f){if(p===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<c.length;m++)a(c[m],h[m],f[m]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,p);let m=0;for(let v=0;v<p;v++)m+=h[v]*f[v];e.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function vm(o,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=o.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==In&&n.convert(T)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(T){const C=T===ys&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==On&&n.convert(T)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==kn&&!C)}function l(T){if(T==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const p=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),m=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=o.getParameter(o.MAX_TEXTURE_SIZE),g=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),d=o.getParameter(o.MAX_VERTEX_ATTRIBS),M=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),y=o.getParameter(o.MAX_VARYING_VECTORS),x=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),_=m>0,S=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:p,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:_,maxSamples:S}}function xm(o){const t=this;let e=null,n=0,i=!1,s=!1;const a=new li,r=new Me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){const u=p.length!==0||f||n!==0||i;return i=f,n=p.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,f){e=h(p,f,0)},this.setState=function(p,f,u){const m=p.clippingPlanes,v=p.clipIntersection,g=p.clipShadows,d=o.get(p);if(!i||m===null||m.length===0||s&&!g)s?h(null):c();else{const M=s?0:n,y=M*4;let x=d.clippingState||null;l.value=x,x=h(m,f,y,u);for(let _=0;_!==y;++_)x[_]=e[_];d.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,f,u,m){const v=p!==null?p.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const d=u+v*4,M=f.matrixWorldInverse;r.getNormalMatrix(M),(g===null||g.length<d)&&(g=new Float32Array(d));for(let y=0,x=u;y!==v;++y,x+=4)a.copy(p[y]).applyMatrix4(M,r),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Mm(o){let t=new WeakMap;function e(a,r){return r===fr?a.mapping=fs:r===pr&&(a.mapping=ps),a}function n(a){if(a&&a.isTexture){const r=a.mapping;if(r===fr||r===pr)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Ad(l.height);return c.fromEquirectangularTexture(o,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const r=a.target;r.removeEventListener("dispose",i);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const ls=4,uc=[.125,.215,.35,.446,.526,.582],Ti=20,Ga=new gl,dc=new W;let Ha=null,Wa=0,Va=0,Xa=!1;const _i=(1+Math.sqrt(5))/2,ns=1/_i,fc=[new D(-_i,ns,0),new D(_i,ns,0),new D(-ns,0,_i),new D(ns,0,_i),new D(0,_i,-ns),new D(0,_i,ns),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],ym=new D;class pc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:a=256,position:r=ym}=s;Ha=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,r),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ha,Wa,Va),this._renderer.xr.enabled=Xa,t.scissorTest=!1,Io(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fs||t.mapping===ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ha=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:ys,format:In,colorSpace:ms,depthBuffer:!1},i=mc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wm(s)),this._blurMaterial=Sm(s,t,e)}return i}_compileMaterial(t){const e=new ht(this._lodPlanes[0],t);this._renderer.compile(e,Ga)}_sceneToCubeUV(t,e,n,i,s){const l=new hn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],p=this._renderer,f=p.autoClear,u=p.toneMapping;p.getClearColor(dc),p.toneMapping=ui,p.autoClear=!1;const m=new Ni({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),v=new ht(new Ct,m);let g=!1;const d=t.background;d?d.isColor&&(m.color.copy(d),t.background=null,g=!0):(m.color.copy(dc),g=!0);for(let M=0;M<6;M++){const y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[M],s.y,s.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[M]));const x=this._cubeSize;Io(i,y*x,M>2?x:0,x,x),p.setRenderTarget(i),g&&p.render(v,l),p.render(t,l)}v.geometry.dispose(),v.material.dispose(),p.toneMapping=u,p.autoClear=f,t.background=d}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===fs||t.mapping===ps;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=vc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gc());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new ht(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=t;const l=this._cubeSize;Io(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ga)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),r=fc[(i-s-1)%fc.length];this._blur(t,s-1,s,a,r)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,r){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,p=new ht(this._lodPlanes[i],c),f=c.uniforms,u=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*Ti-1),v=s/m,g=isFinite(s)?1+Math.floor(h*v):Ti;g>Ti&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ti}`);const d=[];let M=0;for(let T=0;T<Ti;++T){const C=T/v,b=Math.exp(-C*C/2);d.push(b),T===0?M+=b:T<g&&(M+=2*b)}for(let T=0;T<d.length;T++)d[T]=d[T]/M;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=a==="latitudinal",r&&(f.poleAxis.value=r);const{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;const x=this._sizeLods[i],_=3*x*(i>y-ls?i-y+ls:0),S=4*(this._cubeSize-x);Io(e,_,S,3*x,2*x),l.setRenderTarget(e),l.render(p,Ga)}}function wm(o){const t=[],e=[],n=[];let i=o;const s=o-ls+1+uc.length;for(let a=0;a<s;a++){const r=Math.pow(2,i);e.push(r);let l=1/r;a>o-ls?l=uc[a-o+ls-1]:a===0&&(l=0),n.push(l);const c=1/(r-2),h=-c,p=1+c,f=[h,h,p,h,p,p,h,h,p,p,h,p],u=6,m=6,v=3,g=2,d=1,M=new Float32Array(v*m*u),y=new Float32Array(g*m*u),x=new Float32Array(d*m*u);for(let S=0;S<u;S++){const T=S%3*2/3-1,C=S>2?0:-1,b=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];M.set(b,v*m*S),y.set(f,g*m*S);const w=[S,S,S,S,S,S];x.set(w,d*m*S)}const _=new Ie;_.setAttribute("position",new ce(M,v)),_.setAttribute("uv",new ce(y,g)),_.setAttribute("faceIndex",new ce(x,d)),t.push(_),i>ls&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function mc(o,t,e){const n=new di(o,t,e);return n.texture.mapping=ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Io(o,t,e,n,i){o.viewport.set(t,e,n,i),o.scissor.set(t,e,n,i)}function Sm(o,t,e){const n=new Float32Array(Ti),i=new D(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:Ti,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:vl(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function gc(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vl(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function vc(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function vl(){return`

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
	`}function _m(o){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const l=r.mapping,c=l===fr||l===pr,h=l===fs||l===ps;if(c||h){let p=t.get(r);const f=p!==void 0?p.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==f)return e===null&&(e=new pc(o)),p=c?e.fromEquirectangular(r,p):e.fromCubemap(r,p),p.texture.pmremVersion=r.pmremVersion,t.set(r,p),p.texture;if(p!==void 0)return p.texture;{const u=r.image;return c&&u&&u.height>0||h&&u&&i(u)?(e===null&&(e=new pc(o)),p=c?e.fromEquirectangular(r):e.fromCubemap(r),p.texture.pmremVersion=r.pmremVersion,t.set(r,p),r.addEventListener("dispose",s),p.texture):null}}}return r}function i(r){let l=0;const c=6;for(let h=0;h<c;h++)r[h]!==void 0&&l++;return l===c}function s(r){const l=r.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function bm(o){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=o.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&qo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Tm(o,t,e,n){const i={},s=new WeakMap;function a(p){const f=p.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete i[f.id];const u=s.get(f);u&&(t.remove(u),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function r(p,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(p){const f=p.attributes;for(const u in f)t.update(f[u],o.ARRAY_BUFFER)}function c(p){const f=[],u=p.index,m=p.attributes.position;let v=0;if(u!==null){const M=u.array;v=u.version;for(let y=0,x=M.length;y<x;y+=3){const _=M[y+0],S=M[y+1],T=M[y+2];f.push(_,S,S,T,T,_)}}else if(m!==void 0){const M=m.array;v=m.version;for(let y=0,x=M.length/3-1;y<x;y+=3){const _=y+0,S=y+1,T=y+2;f.push(_,S,S,T,T,_)}}else return;const g=new(wh(f)?Eh:Th)(f,1);g.version=v;const d=s.get(p);d&&t.remove(d),s.set(p,g)}function h(p){const f=s.get(p);if(f){const u=p.index;u!==null&&f.version<u.version&&c(p)}else c(p);return s.get(p)}return{get:r,update:l,getWireframeAttribute:h}}function Em(o,t,e){let n;function i(f){n=f}let s,a;function r(f){s=f.type,a=f.bytesPerElement}function l(f,u){o.drawElements(n,u,s,f*a),e.update(u,n,1)}function c(f,u,m){m!==0&&(o.drawElementsInstanced(n,u,s,f*a,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,f,0,m);let g=0;for(let d=0;d<m;d++)g+=u[d];e.update(g,n,1)}function p(f,u,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<f.length;d++)c(f[d]/a,u[d],v[d]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,s,f,0,v,0,m);let d=0;for(let M=0;M<m;M++)d+=u[M]*v[M];e.update(d,n,1)}}this.setMode=i,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function Am(o){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,r){switch(e.calls++,a){case o.TRIANGLES:e.triangles+=r*(s/3);break;case o.LINES:e.lines+=r*(s/2);break;case o.LINE_STRIP:e.lines+=r*(s-1);break;case o.LINE_LOOP:e.lines+=r*s;break;case o.POINTS:e.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Cm(o,t,e){const n=new WeakMap,i=new Pe;function s(a,r,l){const c=a.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,p=h!==void 0?h.length:0;let f=n.get(r);if(f===void 0||f.count!==p){let b=function(){T.dispose(),n.delete(r),r.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const u=r.morphAttributes.position!==void 0,m=r.morphAttributes.normal!==void 0,v=r.morphAttributes.color!==void 0,g=r.morphAttributes.position||[],d=r.morphAttributes.normal||[],M=r.morphAttributes.color||[];let y=0;u===!0&&(y=1),m===!0&&(y=2),v===!0&&(y=3);let x=r.attributes.position.count*y,_=1;x>t.maxTextureSize&&(_=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const S=new Float32Array(x*_*4*p),T=new Sh(S,x,_,p);T.type=kn,T.needsUpdate=!0;const C=y*4;for(let w=0;w<p;w++){const R=g[w],z=d[w],k=M[w],N=x*_*4*w;for(let B=0;B<R.count;B++){const G=B*C;u===!0&&(i.fromBufferAttribute(R,B),S[N+G+0]=i.x,S[N+G+1]=i.y,S[N+G+2]=i.z,S[N+G+3]=0),m===!0&&(i.fromBufferAttribute(z,B),S[N+G+4]=i.x,S[N+G+5]=i.y,S[N+G+6]=i.z,S[N+G+7]=0),v===!0&&(i.fromBufferAttribute(k,B),S[N+G+8]=i.x,S[N+G+9]=i.y,S[N+G+10]=i.z,S[N+G+11]=k.itemSize===4?i.w:1)}}f={count:p,texture:T,size:new zt(x,_)},n.set(r,f),r.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(o,"morphTexture",a.morphTexture,e);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];const m=r.morphTargetsRelative?1:1-u;l.getUniforms().setValue(o,"morphTargetBaseInfluence",m),l.getUniforms().setValue(o,"morphTargetInfluences",c)}l.getUniforms().setValue(o,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(o,"morphTargetsTextureSize",f.size)}return{update:s}}function Rm(o,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,p=t.get(l,h);if(i.get(p)!==c&&(t.update(p),i.set(p,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),i.get(l)!==c&&(e.update(l.instanceMatrix,o.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,o.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return p}function a(){i=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const Hh=new sn,xc=new Dh(1,1),Wh=new Sh,Vh=new hd,Xh=new Rh,Mc=[],yc=[],wc=new Float32Array(16),Sc=new Float32Array(9),_c=new Float32Array(4);function Ss(o,t,e){const n=o[0];if(n<=0||n>0)return o;const i=t*e;let s=Mc[i];if(s===void 0&&(s=new Float32Array(i),Mc[i]=s),t!==0){n.toArray(s,0);for(let a=1,r=0;a!==t;++a)r+=e,o[a].toArray(s,r)}return s}function Qe(o,t){if(o.length!==t.length)return!1;for(let e=0,n=o.length;e<n;e++)if(o[e]!==t[e])return!1;return!0}function tn(o,t){for(let e=0,n=t.length;e<n;e++)o[e]=t[e]}function ra(o,t){let e=yc[t];e===void 0&&(e=new Int32Array(t),yc[t]=e);for(let n=0;n!==t;++n)e[n]=o.allocateTextureUnit();return e}function Pm(o,t){const e=this.cache;e[0]!==t&&(o.uniform1f(this.addr,t),e[0]=t)}function Lm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;o.uniform2fv(this.addr,t),tn(e,t)}}function Dm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;o.uniform3fv(this.addr,t),tn(e,t)}}function Im(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;o.uniform4fv(this.addr,t),tn(e,t)}}function Fm(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;o.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;_c.set(n),o.uniformMatrix2fv(this.addr,!1,_c),tn(e,n)}}function Nm(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;o.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Sc.set(n),o.uniformMatrix3fv(this.addr,!1,Sc),tn(e,n)}}function Um(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;o.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;wc.set(n),o.uniformMatrix4fv(this.addr,!1,wc),tn(e,n)}}function km(o,t){const e=this.cache;e[0]!==t&&(o.uniform1i(this.addr,t),e[0]=t)}function zm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;o.uniform2iv(this.addr,t),tn(e,t)}}function Om(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;o.uniform3iv(this.addr,t),tn(e,t)}}function Bm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;o.uniform4iv(this.addr,t),tn(e,t)}}function Gm(o,t){const e=this.cache;e[0]!==t&&(o.uniform1ui(this.addr,t),e[0]=t)}function Hm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;o.uniform2uiv(this.addr,t),tn(e,t)}}function Wm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;o.uniform3uiv(this.addr,t),tn(e,t)}}function Vm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;o.uniform4uiv(this.addr,t),tn(e,t)}}function Xm(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i);let s;this.type===o.SAMPLER_2D_SHADOW?(xc.compareFunction=yh,s=xc):s=Hh,e.setTexture2D(t||s,i)}function qm(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Vh,i)}function Ym(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Xh,i)}function $m(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Wh,i)}function Zm(o){switch(o){case 5126:return Pm;case 35664:return Lm;case 35665:return Dm;case 35666:return Im;case 35674:return Fm;case 35675:return Nm;case 35676:return Um;case 5124:case 35670:return km;case 35667:case 35671:return zm;case 35668:case 35672:return Om;case 35669:case 35673:return Bm;case 5125:return Gm;case 36294:return Hm;case 36295:return Wm;case 36296:return Vm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return $m}}function Jm(o,t){o.uniform1fv(this.addr,t)}function Km(o,t){const e=Ss(t,this.size,2);o.uniform2fv(this.addr,e)}function jm(o,t){const e=Ss(t,this.size,3);o.uniform3fv(this.addr,e)}function Qm(o,t){const e=Ss(t,this.size,4);o.uniform4fv(this.addr,e)}function tg(o,t){const e=Ss(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,e)}function eg(o,t){const e=Ss(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,e)}function ng(o,t){const e=Ss(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,e)}function ig(o,t){o.uniform1iv(this.addr,t)}function sg(o,t){o.uniform2iv(this.addr,t)}function og(o,t){o.uniform3iv(this.addr,t)}function ag(o,t){o.uniform4iv(this.addr,t)}function rg(o,t){o.uniform1uiv(this.addr,t)}function lg(o,t){o.uniform2uiv(this.addr,t)}function cg(o,t){o.uniform3uiv(this.addr,t)}function hg(o,t){o.uniform4uiv(this.addr,t)}function ug(o,t,e){const n=this.cache,i=t.length,s=ra(e,i);Qe(n,s)||(o.uniform1iv(this.addr,s),tn(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Hh,s[a])}function dg(o,t,e){const n=this.cache,i=t.length,s=ra(e,i);Qe(n,s)||(o.uniform1iv(this.addr,s),tn(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Vh,s[a])}function fg(o,t,e){const n=this.cache,i=t.length,s=ra(e,i);Qe(n,s)||(o.uniform1iv(this.addr,s),tn(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Xh,s[a])}function pg(o,t,e){const n=this.cache,i=t.length,s=ra(e,i);Qe(n,s)||(o.uniform1iv(this.addr,s),tn(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Wh,s[a])}function mg(o){switch(o){case 5126:return Jm;case 35664:return Km;case 35665:return jm;case 35666:return Qm;case 35674:return tg;case 35675:return eg;case 35676:return ng;case 5124:case 35670:return ig;case 35667:case 35671:return sg;case 35668:case 35672:return og;case 35669:case 35673:return ag;case 5125:return rg;case 36294:return lg;case 36295:return cg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return pg}}class gg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Zm(e.type)}}class vg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mg(e.type)}}class xg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const r=i[s];r.setValue(t,e[r.id],n)}}}const qa=/(\w+)(\])?(\[|\.)?/g;function bc(o,t){o.seq.push(t),o.map[t.id]=t}function Mg(o,t,e){const n=o.name,i=n.length;for(qa.lastIndex=0;;){const s=qa.exec(n),a=qa.lastIndex;let r=s[1];const l=s[2]==="]",c=s[3];if(l&&(r=r|0),c===void 0||c==="["&&a+2===i){bc(e,c===void 0?new gg(r,o,t):new vg(r,o,t));break}else{let p=e.map[r];p===void 0&&(p=new xg(r),bc(e,p)),e=p}}}class Yo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);Mg(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const r=e[s],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Tc(o,t,e){const n=o.createShader(t);return o.shaderSource(n,e),o.compileShader(n),n}const yg=37297;let wg=0;function Sg(o,t){const e=o.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const r=a+1;n.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return n.join(`
`)}const Ec=new Me;function _g(o){Ce._getMatrix(Ec,Ce.workingColorSpace,o);const t=`mat3( ${Ec.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(o)){case Zo:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function Ac(o,t,e){const n=o.getShaderParameter(t,o.COMPILE_STATUS),i=o.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Sg(o.getShaderSource(t),a)}else return i}function bg(o,t){const e=_g(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Tg(o,t){let e;switch(t){case Su:e="Linear";break;case _u:e="Reinhard";break;case bu:e="Cineon";break;case lh:e="ACESFilmic";break;case Eu:e="AgX";break;case Au:e="Neutral";break;case Tu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+o+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fo=new D;function Eg(){Ce.getLuminanceCoefficients(Fo);const o=Fo.x.toFixed(4),t=Fo.y.toFixed(4),e=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ag(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Os).join(`
`)}function Cg(o){const t=[];for(const e in o){const n=o[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Rg(o,t){const e={},n=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=o.getActiveAttrib(t,i),a=s.name;let r=1;s.type===o.FLOAT_MAT2&&(r=2),s.type===o.FLOAT_MAT3&&(r=3),s.type===o.FLOAT_MAT4&&(r=4),e[a]={type:s.type,location:o.getAttribLocation(t,a),locationSize:r}}return e}function Os(o){return o!==""}function Cc(o,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rc(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function $r(o){return o.replace(Pg,Dg)}const Lg=new Map;function Dg(o,t){let e=we[t];if(e===void 0){const n=Lg.get(t);if(n!==void 0)e=we[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return $r(e)}const Ig=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pc(o){return o.replace(Ig,Fg)}function Fg(o,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Lc(o){let t=`precision ${o.precision} float;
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
#define LOW_PRECISION`),t}function Ng(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===jr?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===eu?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ug(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case fs:case ps:t="ENVMAP_TYPE_CUBE";break;case ia:t="ENVMAP_TYPE_CUBE_UV";break}return t}function kg(o){let t="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case ps:t="ENVMAP_MODE_REFRACTION";break}return t}function zg(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case rh:t="ENVMAP_BLENDING_MULTIPLY";break;case yu:t="ENVMAP_BLENDING_MIX";break;case wu:t="ENVMAP_BLENDING_ADD";break}return t}function Og(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Bg(o,t,e,n){const i=o.getContext(),s=e.defines;let a=e.vertexShader,r=e.fragmentShader;const l=Ng(e),c=Ug(e),h=kg(e),p=zg(e),f=Og(e),u=Ag(e),m=Cg(s),v=i.createProgram();let g,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Os).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Os).join(`
`),d.length>0&&(d+=`
`)):(g=[Lc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),d=[Lc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?we.tonemapping_pars_fragment:"",e.toneMapping!==ui?Tg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,bg("linearToOutputTexel",e.outputColorSpace),Eg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Os).join(`
`)),a=$r(a),a=Cc(a,e),a=Rc(a,e),r=$r(r),r=Cc(r,e),r=Rc(r,e),a=Pc(a),r=Pc(r),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===El?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===El?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const y=M+g+a,x=M+d+r,_=Tc(i,i.VERTEX_SHADER,y),S=Tc(i,i.FRAGMENT_SHADER,x);i.attachShader(v,_),i.attachShader(v,S),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function T(R){if(o.debug.checkShaderErrors){const z=i.getProgramInfoLog(v).trim(),k=i.getShaderInfoLog(_).trim(),N=i.getShaderInfoLog(S).trim();let B=!0,G=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(B=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(i,v,_,S);else{const et=Ac(i,_,"vertex"),H=Ac(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+et+`
`+H)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(k===""||N==="")&&(G=!1);G&&(R.diagnostics={runnable:B,programLog:z,vertexShader:{log:k,prefix:g},fragmentShader:{log:N,prefix:d}})}i.deleteShader(_),i.deleteShader(S),C=new Yo(i,v),b=Rg(i,v)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(v,yg)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=S,this}let Gg=0;class Hg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Wg(t),e.set(t,n)),n}}class Wg{constructor(t){this.id=Gg++,this.code=t,this.usedTimes=0}}function Vg(o,t,e,n,i,s,a){const r=new _h,l=new Hg,c=new Set,h=[],p=i.logarithmicDepthBuffer,f=i.vertexTextures;let u=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,w,R,z,k){const N=z.fog,B=k.geometry,G=b.isMeshStandardMaterial?z.environment:null,et=(b.isMeshStandardMaterial?e:t).get(b.envMap||G),H=et&&et.mapping===ia?et.image.height:null,at=m[b.type];b.precision!==null&&(u=i.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));const K=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Y=K!==void 0?K.length:0;let mt=0;B.morphAttributes.position!==void 0&&(mt=1),B.morphAttributes.normal!==void 0&&(mt=2),B.morphAttributes.color!==void 0&&(mt=3);let xt,V,st,J;if(at){const Jt=Nn[at];xt=Jt.vertexShader,V=Jt.fragmentShader}else xt=b.vertexShader,V=b.fragmentShader,l.update(b),st=l.getVertexShaderID(b),J=l.getFragmentShaderID(b);const j=o.getRenderTarget(),I=o.state.buffers.depth.getReversed(),$=k.isInstancedMesh===!0,gt=k.isBatchedMesh===!0,Rt=!!b.map,yt=!!b.matcap,St=!!et,U=!!b.aoMap,Gt=!!b.lightMap,q=!!b.bumpMap,dt=!!b.normalMap,ct=!!b.displacementMap,Mt=!!b.emissiveMap,ft=!!b.metalnessMap,L=!!b.roughnessMap,E=b.anisotropy>0,F=b.clearcoat>0,P=b.dispersion>0,Z=b.iridescence>0,X=b.sheen>0,lt=b.transmission>0,Q=E&&!!b.anisotropyMap,pt=F&&!!b.clearcoatMap,Tt=F&&!!b.clearcoatNormalMap,vt=F&&!!b.clearcoatRoughnessMap,At=Z&&!!b.iridescenceMap,Pt=Z&&!!b.iridescenceThicknessMap,Ot=X&&!!b.sheenColorMap,Nt=X&&!!b.sheenRoughnessMap,ee=!!b.specularMap,ae=!!b.specularColorMap,fe=!!b.specularIntensityMap,ot=lt&&!!b.transmissionMap,Ht=lt&&!!b.thicknessMap,_t=!!b.gradientMap,Lt=!!b.alphaMap,Xt=b.alphaTest>0,Vt=!!b.alphaHash,ie=!!b.extensions;let Le=ui;b.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Le=o.toneMapping);const Oe={shaderID:at,shaderType:b.type,shaderName:b.name,vertexShader:xt,fragmentShader:V,defines:b.defines,customVertexShaderID:st,customFragmentShaderID:J,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:gt,batchingColor:gt&&k._colorsTexture!==null,instancing:$,instancingColor:$&&k.instanceColor!==null,instancingMorph:$&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?o.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ms,alphaToCoverage:!!b.alphaToCoverage,map:Rt,matcap:yt,envMap:St,envMapMode:St&&et.mapping,envMapCubeUVHeight:H,aoMap:U,lightMap:Gt,bumpMap:q,normalMap:dt,displacementMap:f&&ct,emissiveMap:Mt,normalMapObjectSpace:dt&&b.normalMapType===Lu,normalMapTangentSpace:dt&&b.normalMapType===Mh,metalnessMap:ft,roughnessMap:L,anisotropy:E,anisotropyMap:Q,clearcoat:F,clearcoatMap:pt,clearcoatNormalMap:Tt,clearcoatRoughnessMap:vt,dispersion:P,iridescence:Z,iridescenceMap:At,iridescenceThicknessMap:Pt,sheen:X,sheenColorMap:Ot,sheenRoughnessMap:Nt,specularMap:ee,specularColorMap:ae,specularIntensityMap:fe,transmission:lt,transmissionMap:ot,thicknessMap:Ht,gradientMap:_t,opaque:b.transparent===!1&&b.blending===cs&&b.alphaToCoverage===!1,alphaMap:Lt,alphaTest:Xt,alphaHash:Vt,combine:b.combine,mapUv:Rt&&v(b.map.channel),aoMapUv:U&&v(b.aoMap.channel),lightMapUv:Gt&&v(b.lightMap.channel),bumpMapUv:q&&v(b.bumpMap.channel),normalMapUv:dt&&v(b.normalMap.channel),displacementMapUv:ct&&v(b.displacementMap.channel),emissiveMapUv:Mt&&v(b.emissiveMap.channel),metalnessMapUv:ft&&v(b.metalnessMap.channel),roughnessMapUv:L&&v(b.roughnessMap.channel),anisotropyMapUv:Q&&v(b.anisotropyMap.channel),clearcoatMapUv:pt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&v(b.sheenRoughnessMap.channel),specularMapUv:ee&&v(b.specularMap.channel),specularColorMapUv:ae&&v(b.specularColorMap.channel),specularIntensityMapUv:fe&&v(b.specularIntensityMap.channel),transmissionMapUv:ot&&v(b.transmissionMap.channel),thicknessMapUv:Ht&&v(b.thicknessMap.channel),alphaMapUv:Lt&&v(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(dt||E),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!B.attributes.uv&&(Rt||Lt),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:I,skinning:k.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:mt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:o.shadowMap.enabled&&R.length>0,shadowMapType:o.shadowMap.type,toneMapping:Le,decodeVideoTexture:Rt&&b.map.isVideoTexture===!0&&Ce.getTransfer(b.map.colorSpace)===Ue,decodeVideoTextureEmissive:Mt&&b.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(b.emissiveMap.colorSpace)===Ue,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ze,flipSided:b.side===un,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ie&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&b.extensions.multiDraw===!0||gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function d(b){const w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)w.push(R),w.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(M(w,b),y(w,b),w.push(o.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function M(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function y(b,w){r.disableAll(),w.supportsVertexTextures&&r.enable(0),w.instancing&&r.enable(1),w.instancingColor&&r.enable(2),w.instancingMorph&&r.enable(3),w.matcap&&r.enable(4),w.envMap&&r.enable(5),w.normalMapObjectSpace&&r.enable(6),w.normalMapTangentSpace&&r.enable(7),w.clearcoat&&r.enable(8),w.iridescence&&r.enable(9),w.alphaTest&&r.enable(10),w.vertexColors&&r.enable(11),w.vertexAlphas&&r.enable(12),w.vertexUv1s&&r.enable(13),w.vertexUv2s&&r.enable(14),w.vertexUv3s&&r.enable(15),w.vertexTangents&&r.enable(16),w.anisotropy&&r.enable(17),w.alphaHash&&r.enable(18),w.batching&&r.enable(19),w.dispersion&&r.enable(20),w.batchingColor&&r.enable(21),b.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reverseDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),b.push(r.mask)}function x(b){const w=m[b.type];let R;if(w){const z=Nn[w];R=_d.clone(z.uniforms)}else R=b.uniforms;return R}function _(b,w){let R;for(let z=0,k=h.length;z<k;z++){const N=h[z];if(N.cacheKey===w){R=N,++R.usedTimes;break}}return R===void 0&&(R=new Bg(o,w,b,s),h.push(R)),R}function S(b){if(--b.usedTimes===0){const w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:x,acquireProgram:_,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:C}}function Xg(){let o=new WeakMap;function t(a){return o.has(a)}function e(a){let r=o.get(a);return r===void 0&&(r={},o.set(a,r)),r}function n(a){o.delete(a)}function i(a,r,l){o.get(a)[r]=l}function s(){o=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function qg(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function Dc(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function Ic(){const o=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(p,f,u,m,v,g){let d=o[t];return d===void 0?(d={id:p.id,object:p,geometry:f,material:u,groupOrder:m,renderOrder:p.renderOrder,z:v,group:g},o[t]=d):(d.id=p.id,d.object=p,d.geometry=f,d.material=u,d.groupOrder=m,d.renderOrder=p.renderOrder,d.z=v,d.group=g),t++,d}function r(p,f,u,m,v,g){const d=a(p,f,u,m,v,g);u.transmission>0?n.push(d):u.transparent===!0?i.push(d):e.push(d)}function l(p,f,u,m,v,g){const d=a(p,f,u,m,v,g);u.transmission>0?n.unshift(d):u.transparent===!0?i.unshift(d):e.unshift(d)}function c(p,f){e.length>1&&e.sort(p||qg),n.length>1&&n.sort(f||Dc),i.length>1&&i.sort(f||Dc)}function h(){for(let p=t,f=o.length;p<f;p++){const u=o[p];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:r,unshift:l,finish:h,sort:c}}function Yg(){let o=new WeakMap;function t(n,i){const s=o.get(n);let a;return s===void 0?(a=new Ic,o.set(n,[a])):i>=s.length?(a=new Ic,s.push(a)):a=s[i],a}function e(){o=new WeakMap}return{get:t,dispose:e}}function $g(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new W};break;case"SpotLight":e={position:new D,direction:new D,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new W,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new W,groundColor:new W};break;case"RectAreaLight":e={color:new W,position:new D,halfWidth:new D,halfHeight:new D};break}return o[t.id]=e,e}}}function Zg(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=e,e}}}let Jg=0;function Kg(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function jg(o){const t=new $g,e=Zg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const i=new D,s=new he,a=new he;function r(c){let h=0,p=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let u=0,m=0,v=0,g=0,d=0,M=0,y=0,x=0,_=0,S=0,T=0;c.sort(Kg);for(let b=0,w=c.length;b<w;b++){const R=c[b],z=R.color,k=R.intensity,N=R.distance,B=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=z.r*k,p+=z.g*k,f+=z.b*k;else if(R.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(R.sh.coefficients[G],k);T++}else if(R.isDirectionalLight){const G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const et=R.shadow,H=e.get(R);H.shadowIntensity=et.intensity,H.shadowBias=et.bias,H.shadowNormalBias=et.normalBias,H.shadowRadius=et.radius,H.shadowMapSize=et.mapSize,n.directionalShadow[u]=H,n.directionalShadowMap[u]=B,n.directionalShadowMatrix[u]=R.shadow.matrix,M++}n.directional[u]=G,u++}else if(R.isSpotLight){const G=t.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(z).multiplyScalar(k),G.distance=N,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[v]=G;const et=R.shadow;if(R.map&&(n.spotLightMap[_]=R.map,_++,et.updateMatrices(R),R.castShadow&&S++),n.spotLightMatrix[v]=et.matrix,R.castShadow){const H=e.get(R);H.shadowIntensity=et.intensity,H.shadowBias=et.bias,H.shadowNormalBias=et.normalBias,H.shadowRadius=et.radius,H.shadowMapSize=et.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=B,x++}v++}else if(R.isRectAreaLight){const G=t.get(R);G.color.copy(z).multiplyScalar(k),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=G,g++}else if(R.isPointLight){const G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){const et=R.shadow,H=e.get(R);H.shadowIntensity=et.intensity,H.shadowBias=et.bias,H.shadowNormalBias=et.normalBias,H.shadowRadius=et.radius,H.shadowMapSize=et.mapSize,H.shadowCameraNear=et.camera.near,H.shadowCameraFar=et.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=R.shadow.matrix,y++}n.point[m]=G,m++}else if(R.isHemisphereLight){const G=t.get(R);G.skyColor.copy(R.color).multiplyScalar(k),G.groundColor.copy(R.groundColor).multiplyScalar(k),n.hemi[d]=G,d++}}g>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$t.LTC_FLOAT_1,n.rectAreaLTC2=$t.LTC_FLOAT_2):(n.rectAreaLTC1=$t.LTC_HALF_1,n.rectAreaLTC2=$t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==u||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==d||C.numDirectionalShadows!==M||C.numPointShadows!==y||C.numSpotShadows!==x||C.numSpotMaps!==_||C.numLightProbes!==T)&&(n.directional.length=u,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+_-S,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,C.directionalLength=u,C.pointLength=m,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=d,C.numDirectionalShadows=M,C.numPointShadows=y,C.numSpotShadows=x,C.numSpotMaps=_,C.numLightProbes=T,n.version=Jg++)}function l(c,h){let p=0,f=0,u=0,m=0,v=0;const g=h.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){const y=c[d];if(y.isDirectionalLight){const x=n.directional[p];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),p++}else if(y.isSpotLight){const x=n.spot[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),u++}else if(y.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),a.identity(),s.copy(y.matrixWorld),s.premultiply(g),a.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:r,setupView:l,state:n}}function Fc(o){const t=new jg(o),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function r(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:r,setupLightsView:l,pushLight:s,pushShadow:a}}function Qg(o){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let r;return a===void 0?(r=new Fc(o),t.set(i,[r])):s>=a.length?(r=new Fc(o),a.push(r)):r=a[s],r}function n(){t=new WeakMap}return{get:e,dispose:n}}const tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ev=`uniform sampler2D shadow_pass;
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
}`;function nv(o,t,e){let n=new hl;const i=new zt,s=new zt,a=new Pe,r=new Mf({depthPacking:Pu}),l=new yf,c={},h=e.maxTextureSize,p={[ei]:un,[un]:ei,[ze]:ze},f=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:tv,fragmentShader:ev}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const m=new Ie;m.setAttribute("position",new ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ht(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jr;let d=this.type;this.render=function(S,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;const b=o.getRenderTarget(),w=o.getActiveCubeFace(),R=o.getActiveMipmapLevel(),z=o.state;z.setBlending(hi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const k=d!==Kn&&this.type===Kn,N=d===Kn&&this.type!==Kn;for(let B=0,G=S.length;B<G;B++){const et=S[B],H=et.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const at=H.getFrameExtents();if(i.multiply(at),s.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/at.x),i.x=s.x*at.x,H.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/at.y),i.y=s.y*at.y,H.mapSize.y=s.y)),H.map===null||k===!0||N===!0){const Y=this.type!==Kn?{minFilter:vn,magFilter:vn}:{};H.map!==null&&H.map.dispose(),H.map=new di(i.x,i.y,Y),H.map.texture.name=et.name+".shadowMap",H.camera.updateProjectionMatrix()}o.setRenderTarget(H.map),o.clear();const K=H.getViewportCount();for(let Y=0;Y<K;Y++){const mt=H.getViewport(Y);a.set(s.x*mt.x,s.y*mt.y,s.x*mt.z,s.y*mt.w),z.viewport(a),H.updateMatrices(et,Y),n=H.getFrustum(),x(T,C,H.camera,et,this.type)}H.isPointLightShadow!==!0&&this.type===Kn&&M(H,C),H.needsUpdate=!1}d=this.type,g.needsUpdate=!1,o.setRenderTarget(b,w,R)};function M(S,T){const C=t.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new di(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,o.setRenderTarget(S.mapPass),o.clear(),o.renderBufferDirect(T,null,C,f,v,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,o.setRenderTarget(S.map),o.clear(),o.renderBufferDirect(T,null,C,u,v,null)}function y(S,T,C,b){let w=null;const R=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)w=R;else if(w=C.isPointLight===!0?l:r,o.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const z=w.uuid,k=T.uuid;let N=c[z];N===void 0&&(N={},c[z]=N);let B=N[k];B===void 0&&(B=w.clone(),N[k]=B,T.addEventListener("dispose",_)),w=B}if(w.visible=T.visible,w.wireframe=T.wireframe,b===Kn?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:p[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const z=o.properties.get(w);z.light=C}return w}function x(S,T,C,b,w){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===Kn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);const k=t.update(S),N=S.material;if(Array.isArray(N)){const B=k.groups;for(let G=0,et=B.length;G<et;G++){const H=B[G],at=N[H.materialIndex];if(at&&at.visible){const K=y(S,at,b,w);S.onBeforeShadow(o,S,T,C,k,K,H),o.renderBufferDirect(C,null,k,K,S,H),S.onAfterShadow(o,S,T,C,k,K,H)}}}else if(N.visible){const B=y(S,N,b,w);S.onBeforeShadow(o,S,T,C,k,B,null),o.renderBufferDirect(C,null,k,B,S,null),S.onAfterShadow(o,S,T,C,k,B,null)}}const z=S.children;for(let k=0,N=z.length;k<N;k++)x(z[k],T,C,b,w)}function _(S){S.target.removeEventListener("dispose",_);for(const C in c){const b=c[C],w=S.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}const iv={[ar]:rr,[lr]:ur,[cr]:dr,[ds]:hr,[rr]:ar,[ur]:lr,[dr]:cr,[hr]:ds};function sv(o,t){function e(){let ot=!1;const Ht=new Pe;let _t=null;const Lt=new Pe(0,0,0,0);return{setMask:function(Xt){_t!==Xt&&!ot&&(o.colorMask(Xt,Xt,Xt,Xt),_t=Xt)},setLocked:function(Xt){ot=Xt},setClear:function(Xt,Vt,ie,Le,Oe){Oe===!0&&(Xt*=Le,Vt*=Le,ie*=Le),Ht.set(Xt,Vt,ie,Le),Lt.equals(Ht)===!1&&(o.clearColor(Xt,Vt,ie,Le),Lt.copy(Ht))},reset:function(){ot=!1,_t=null,Lt.set(-1,0,0,0)}}}function n(){let ot=!1,Ht=!1,_t=null,Lt=null,Xt=null;return{setReversed:function(Vt){if(Ht!==Vt){const ie=t.get("EXT_clip_control");Vt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),Ht=Vt;const Le=Xt;Xt=null,this.setClear(Le)}},getReversed:function(){return Ht},setTest:function(Vt){Vt?j(o.DEPTH_TEST):I(o.DEPTH_TEST)},setMask:function(Vt){_t!==Vt&&!ot&&(o.depthMask(Vt),_t=Vt)},setFunc:function(Vt){if(Ht&&(Vt=iv[Vt]),Lt!==Vt){switch(Vt){case ar:o.depthFunc(o.NEVER);break;case rr:o.depthFunc(o.ALWAYS);break;case lr:o.depthFunc(o.LESS);break;case ds:o.depthFunc(o.LEQUAL);break;case cr:o.depthFunc(o.EQUAL);break;case hr:o.depthFunc(o.GEQUAL);break;case ur:o.depthFunc(o.GREATER);break;case dr:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Lt=Vt}},setLocked:function(Vt){ot=Vt},setClear:function(Vt){Xt!==Vt&&(Ht&&(Vt=1-Vt),o.clearDepth(Vt),Xt=Vt)},reset:function(){ot=!1,_t=null,Lt=null,Xt=null,Ht=!1}}}function i(){let ot=!1,Ht=null,_t=null,Lt=null,Xt=null,Vt=null,ie=null,Le=null,Oe=null;return{setTest:function(Jt){ot||(Jt?j(o.STENCIL_TEST):I(o.STENCIL_TEST))},setMask:function(Jt){Ht!==Jt&&!ot&&(o.stencilMask(Jt),Ht=Jt)},setFunc:function(Jt,Be,He){(_t!==Jt||Lt!==Be||Xt!==He)&&(o.stencilFunc(Jt,Be,He),_t=Jt,Lt=Be,Xt=He)},setOp:function(Jt,Be,He){(Vt!==Jt||ie!==Be||Le!==He)&&(o.stencilOp(Jt,Be,He),Vt=Jt,ie=Be,Le=He)},setLocked:function(Jt){ot=Jt},setClear:function(Jt){Oe!==Jt&&(o.clearStencil(Jt),Oe=Jt)},reset:function(){ot=!1,Ht=null,_t=null,Lt=null,Xt=null,Vt=null,ie=null,Le=null,Oe=null}}}const s=new e,a=new n,r=new i,l=new WeakMap,c=new WeakMap;let h={},p={},f=new WeakMap,u=[],m=null,v=!1,g=null,d=null,M=null,y=null,x=null,_=null,S=null,T=new W(0,0,0),C=0,b=!1,w=null,R=null,z=null,k=null,N=null;const B=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,et=0;const H=o.getParameter(o.VERSION);H.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=et>=1):H.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=et>=2);let at=null,K={};const Y=o.getParameter(o.SCISSOR_BOX),mt=o.getParameter(o.VIEWPORT),xt=new Pe().fromArray(Y),V=new Pe().fromArray(mt);function st(ot,Ht,_t,Lt){const Xt=new Uint8Array(4),Vt=o.createTexture();o.bindTexture(ot,Vt),o.texParameteri(ot,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(ot,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ie=0;ie<_t;ie++)ot===o.TEXTURE_3D||ot===o.TEXTURE_2D_ARRAY?o.texImage3D(Ht,0,o.RGBA,1,1,Lt,0,o.RGBA,o.UNSIGNED_BYTE,Xt):o.texImage2D(Ht+ie,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Xt);return Vt}const J={};J[o.TEXTURE_2D]=st(o.TEXTURE_2D,o.TEXTURE_2D,1),J[o.TEXTURE_CUBE_MAP]=st(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[o.TEXTURE_2D_ARRAY]=st(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),J[o.TEXTURE_3D]=st(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),r.setClear(0),j(o.DEPTH_TEST),a.setFunc(ds),q(!1),dt(Sl),j(o.CULL_FACE),U(hi);function j(ot){h[ot]!==!0&&(o.enable(ot),h[ot]=!0)}function I(ot){h[ot]!==!1&&(o.disable(ot),h[ot]=!1)}function $(ot,Ht){return p[ot]!==Ht?(o.bindFramebuffer(ot,Ht),p[ot]=Ht,ot===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=Ht),ot===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=Ht),!0):!1}function gt(ot,Ht){let _t=u,Lt=!1;if(ot){_t=f.get(Ht),_t===void 0&&(_t=[],f.set(Ht,_t));const Xt=ot.textures;if(_t.length!==Xt.length||_t[0]!==o.COLOR_ATTACHMENT0){for(let Vt=0,ie=Xt.length;Vt<ie;Vt++)_t[Vt]=o.COLOR_ATTACHMENT0+Vt;_t.length=Xt.length,Lt=!0}}else _t[0]!==o.BACK&&(_t[0]=o.BACK,Lt=!0);Lt&&o.drawBuffers(_t)}function Rt(ot){return m!==ot?(o.useProgram(ot),m=ot,!0):!1}const yt={[bi]:o.FUNC_ADD,[iu]:o.FUNC_SUBTRACT,[su]:o.FUNC_REVERSE_SUBTRACT};yt[ou]=o.MIN,yt[au]=o.MAX;const St={[ru]:o.ZERO,[lu]:o.ONE,[cu]:o.SRC_COLOR,[sr]:o.SRC_ALPHA,[mu]:o.SRC_ALPHA_SATURATE,[fu]:o.DST_COLOR,[uu]:o.DST_ALPHA,[hu]:o.ONE_MINUS_SRC_COLOR,[or]:o.ONE_MINUS_SRC_ALPHA,[pu]:o.ONE_MINUS_DST_COLOR,[du]:o.ONE_MINUS_DST_ALPHA,[gu]:o.CONSTANT_COLOR,[vu]:o.ONE_MINUS_CONSTANT_COLOR,[xu]:o.CONSTANT_ALPHA,[Mu]:o.ONE_MINUS_CONSTANT_ALPHA};function U(ot,Ht,_t,Lt,Xt,Vt,ie,Le,Oe,Jt){if(ot===hi){v===!0&&(I(o.BLEND),v=!1);return}if(v===!1&&(j(o.BLEND),v=!0),ot!==nu){if(ot!==g||Jt!==b){if((d!==bi||x!==bi)&&(o.blendEquation(o.FUNC_ADD),d=bi,x=bi),Jt)switch(ot){case cs:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case us:o.blendFunc(o.ONE,o.ONE);break;case _l:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case bl:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ot);break}else switch(ot){case cs:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case us:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case _l:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case bl:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ot);break}M=null,y=null,_=null,S=null,T.set(0,0,0),C=0,g=ot,b=Jt}return}Xt=Xt||Ht,Vt=Vt||_t,ie=ie||Lt,(Ht!==d||Xt!==x)&&(o.blendEquationSeparate(yt[Ht],yt[Xt]),d=Ht,x=Xt),(_t!==M||Lt!==y||Vt!==_||ie!==S)&&(o.blendFuncSeparate(St[_t],St[Lt],St[Vt],St[ie]),M=_t,y=Lt,_=Vt,S=ie),(Le.equals(T)===!1||Oe!==C)&&(o.blendColor(Le.r,Le.g,Le.b,Oe),T.copy(Le),C=Oe),g=ot,b=!1}function Gt(ot,Ht){ot.side===ze?I(o.CULL_FACE):j(o.CULL_FACE);let _t=ot.side===un;Ht&&(_t=!_t),q(_t),ot.blending===cs&&ot.transparent===!1?U(hi):U(ot.blending,ot.blendEquation,ot.blendSrc,ot.blendDst,ot.blendEquationAlpha,ot.blendSrcAlpha,ot.blendDstAlpha,ot.blendColor,ot.blendAlpha,ot.premultipliedAlpha),a.setFunc(ot.depthFunc),a.setTest(ot.depthTest),a.setMask(ot.depthWrite),s.setMask(ot.colorWrite);const Lt=ot.stencilWrite;r.setTest(Lt),Lt&&(r.setMask(ot.stencilWriteMask),r.setFunc(ot.stencilFunc,ot.stencilRef,ot.stencilFuncMask),r.setOp(ot.stencilFail,ot.stencilZFail,ot.stencilZPass)),Mt(ot.polygonOffset,ot.polygonOffsetFactor,ot.polygonOffsetUnits),ot.alphaToCoverage===!0?j(o.SAMPLE_ALPHA_TO_COVERAGE):I(o.SAMPLE_ALPHA_TO_COVERAGE)}function q(ot){w!==ot&&(ot?o.frontFace(o.CW):o.frontFace(o.CCW),w=ot)}function dt(ot){ot!==Qh?(j(o.CULL_FACE),ot!==R&&(ot===Sl?o.cullFace(o.BACK):ot===tu?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):I(o.CULL_FACE),R=ot}function ct(ot){ot!==z&&(G&&o.lineWidth(ot),z=ot)}function Mt(ot,Ht,_t){ot?(j(o.POLYGON_OFFSET_FILL),(k!==Ht||N!==_t)&&(o.polygonOffset(Ht,_t),k=Ht,N=_t)):I(o.POLYGON_OFFSET_FILL)}function ft(ot){ot?j(o.SCISSOR_TEST):I(o.SCISSOR_TEST)}function L(ot){ot===void 0&&(ot=o.TEXTURE0+B-1),at!==ot&&(o.activeTexture(ot),at=ot)}function E(ot,Ht,_t){_t===void 0&&(at===null?_t=o.TEXTURE0+B-1:_t=at);let Lt=K[_t];Lt===void 0&&(Lt={type:void 0,texture:void 0},K[_t]=Lt),(Lt.type!==ot||Lt.texture!==Ht)&&(at!==_t&&(o.activeTexture(_t),at=_t),o.bindTexture(ot,Ht||J[ot]),Lt.type=ot,Lt.texture=Ht)}function F(){const ot=K[at];ot!==void 0&&ot.type!==void 0&&(o.bindTexture(ot.type,null),ot.type=void 0,ot.texture=void 0)}function P(){try{o.compressedTexImage2D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Z(){try{o.compressedTexImage3D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function X(){try{o.texSubImage2D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function lt(){try{o.texSubImage3D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Q(){try{o.compressedTexSubImage2D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function pt(){try{o.compressedTexSubImage3D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Tt(){try{o.texStorage2D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function vt(){try{o.texStorage3D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function At(){try{o.texImage2D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Pt(){try{o.texImage3D(...arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Ot(ot){xt.equals(ot)===!1&&(o.scissor(ot.x,ot.y,ot.z,ot.w),xt.copy(ot))}function Nt(ot){V.equals(ot)===!1&&(o.viewport(ot.x,ot.y,ot.z,ot.w),V.copy(ot))}function ee(ot,Ht){let _t=c.get(Ht);_t===void 0&&(_t=new WeakMap,c.set(Ht,_t));let Lt=_t.get(ot);Lt===void 0&&(Lt=o.getUniformBlockIndex(Ht,ot.name),_t.set(ot,Lt))}function ae(ot,Ht){const Lt=c.get(Ht).get(ot);l.get(Ht)!==Lt&&(o.uniformBlockBinding(Ht,Lt,ot.__bindingPointIndex),l.set(Ht,Lt))}function fe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),a.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),h={},at=null,K={},p={},f=new WeakMap,u=[],m=null,v=!1,g=null,d=null,M=null,y=null,x=null,_=null,S=null,T=new W(0,0,0),C=0,b=!1,w=null,R=null,z=null,k=null,N=null,xt.set(0,0,o.canvas.width,o.canvas.height),V.set(0,0,o.canvas.width,o.canvas.height),s.reset(),a.reset(),r.reset()}return{buffers:{color:s,depth:a,stencil:r},enable:j,disable:I,bindFramebuffer:$,drawBuffers:gt,useProgram:Rt,setBlending:U,setMaterial:Gt,setFlipSided:q,setCullFace:dt,setLineWidth:ct,setPolygonOffset:Mt,setScissorTest:ft,activeTexture:L,bindTexture:E,unbindTexture:F,compressedTexImage2D:P,compressedTexImage3D:Z,texImage2D:At,texImage3D:Pt,updateUBOMapping:ee,uniformBlockBinding:ae,texStorage2D:Tt,texStorage3D:vt,texSubImage2D:X,texSubImage3D:lt,compressedTexSubImage2D:Q,compressedTexSubImage3D:pt,scissor:Ot,viewport:Nt,reset:fe}}function ov(o,t,e,n,i,s,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap;let p;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,E){return u?new OffscreenCanvas(L,E):Js("canvas")}function v(L,E,F){let P=1;const Z=ft(L);if((Z.width>F||Z.height>F)&&(P=F/Math.max(Z.width,Z.height)),P<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const X=Math.floor(P*Z.width),lt=Math.floor(P*Z.height);p===void 0&&(p=m(X,lt));const Q=E?m(X,lt):p;return Q.width=X,Q.height=lt,Q.getContext("2d").drawImage(L,0,0,X,lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+X+"x"+lt+")."),Q}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),L;return L}function g(L){return L.generateMipmaps}function d(L){o.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function y(L,E,F,P,Z=!1){if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let X=E;if(E===o.RED&&(F===o.FLOAT&&(X=o.R32F),F===o.HALF_FLOAT&&(X=o.R16F),F===o.UNSIGNED_BYTE&&(X=o.R8)),E===o.RED_INTEGER&&(F===o.UNSIGNED_BYTE&&(X=o.R8UI),F===o.UNSIGNED_SHORT&&(X=o.R16UI),F===o.UNSIGNED_INT&&(X=o.R32UI),F===o.BYTE&&(X=o.R8I),F===o.SHORT&&(X=o.R16I),F===o.INT&&(X=o.R32I)),E===o.RG&&(F===o.FLOAT&&(X=o.RG32F),F===o.HALF_FLOAT&&(X=o.RG16F),F===o.UNSIGNED_BYTE&&(X=o.RG8)),E===o.RG_INTEGER&&(F===o.UNSIGNED_BYTE&&(X=o.RG8UI),F===o.UNSIGNED_SHORT&&(X=o.RG16UI),F===o.UNSIGNED_INT&&(X=o.RG32UI),F===o.BYTE&&(X=o.RG8I),F===o.SHORT&&(X=o.RG16I),F===o.INT&&(X=o.RG32I)),E===o.RGB_INTEGER&&(F===o.UNSIGNED_BYTE&&(X=o.RGB8UI),F===o.UNSIGNED_SHORT&&(X=o.RGB16UI),F===o.UNSIGNED_INT&&(X=o.RGB32UI),F===o.BYTE&&(X=o.RGB8I),F===o.SHORT&&(X=o.RGB16I),F===o.INT&&(X=o.RGB32I)),E===o.RGBA_INTEGER&&(F===o.UNSIGNED_BYTE&&(X=o.RGBA8UI),F===o.UNSIGNED_SHORT&&(X=o.RGBA16UI),F===o.UNSIGNED_INT&&(X=o.RGBA32UI),F===o.BYTE&&(X=o.RGBA8I),F===o.SHORT&&(X=o.RGBA16I),F===o.INT&&(X=o.RGBA32I)),E===o.RGB&&F===o.UNSIGNED_INT_5_9_9_9_REV&&(X=o.RGB9_E5),E===o.RGBA){const lt=Z?Zo:Ce.getTransfer(P);F===o.FLOAT&&(X=o.RGBA32F),F===o.HALF_FLOAT&&(X=o.RGBA16F),F===o.UNSIGNED_BYTE&&(X=lt===Ue?o.SRGB8_ALPHA8:o.RGBA8),F===o.UNSIGNED_SHORT_4_4_4_4&&(X=o.RGBA4),F===o.UNSIGNED_SHORT_5_5_5_1&&(X=o.RGB5_A1)}return(X===o.R16F||X===o.R32F||X===o.RG16F||X===o.RG32F||X===o.RGBA16F||X===o.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function x(L,E){let F;return L?E===null||E===Ri||E===Ys?F=o.DEPTH24_STENCIL8:E===kn?F=o.DEPTH32F_STENCIL8:E===qs&&(F=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ri||E===Ys?F=o.DEPTH_COMPONENT24:E===kn?F=o.DEPTH_COMPONENT32F:E===qs&&(F=o.DEPTH_COMPONENT16),F}function _(L,E){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==vn&&L.minFilter!==gn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function S(L){const E=L.target;E.removeEventListener("dispose",S),C(E),E.isVideoTexture&&h.delete(E)}function T(L){const E=L.target;E.removeEventListener("dispose",T),w(E)}function C(L){const E=n.get(L);if(E.__webglInit===void 0)return;const F=L.source,P=f.get(F);if(P){const Z=P[E.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&b(L),Object.keys(P).length===0&&f.delete(F)}n.remove(L)}function b(L){const E=n.get(L);o.deleteTexture(E.__webglTexture);const F=L.source,P=f.get(F);delete P[E.__cacheKey],a.memory.textures--}function w(L){const E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let P=0;P<6;P++){if(Array.isArray(E.__webglFramebuffer[P]))for(let Z=0;Z<E.__webglFramebuffer[P].length;Z++)o.deleteFramebuffer(E.__webglFramebuffer[P][Z]);else o.deleteFramebuffer(E.__webglFramebuffer[P]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[P])}else{if(Array.isArray(E.__webglFramebuffer))for(let P=0;P<E.__webglFramebuffer.length;P++)o.deleteFramebuffer(E.__webglFramebuffer[P]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let P=0;P<E.__webglColorRenderbuffer.length;P++)E.__webglColorRenderbuffer[P]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[P]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const F=L.textures;for(let P=0,Z=F.length;P<Z;P++){const X=n.get(F[P]);X.__webglTexture&&(o.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(F[P])}n.remove(L)}let R=0;function z(){R=0}function k(){const L=R;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),R+=1,L}function N(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function B(L,E){const F=n.get(L);if(L.isVideoTexture&&ct(L),L.isRenderTargetTexture===!1&&L.version>0&&F.__version!==L.version){const P=L.image;if(P===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(P.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(F,L,E);return}}e.bindTexture(o.TEXTURE_2D,F.__webglTexture,o.TEXTURE0+E)}function G(L,E){const F=n.get(L);if(L.version>0&&F.__version!==L.version){V(F,L,E);return}e.bindTexture(o.TEXTURE_2D_ARRAY,F.__webglTexture,o.TEXTURE0+E)}function et(L,E){const F=n.get(L);if(L.version>0&&F.__version!==L.version){V(F,L,E);return}e.bindTexture(o.TEXTURE_3D,F.__webglTexture,o.TEXTURE0+E)}function H(L,E){const F=n.get(L);if(L.version>0&&F.__version!==L.version){st(F,L,E);return}e.bindTexture(o.TEXTURE_CUBE_MAP,F.__webglTexture,o.TEXTURE0+E)}const at={[Ei]:o.REPEAT,[Ai]:o.CLAMP_TO_EDGE,[mr]:o.MIRRORED_REPEAT},K={[vn]:o.NEAREST,[Cu]:o.NEAREST_MIPMAP_NEAREST,[no]:o.NEAREST_MIPMAP_LINEAR,[gn]:o.LINEAR,[da]:o.LINEAR_MIPMAP_NEAREST,[ci]:o.LINEAR_MIPMAP_LINEAR},Y={[Du]:o.NEVER,[zu]:o.ALWAYS,[Iu]:o.LESS,[yh]:o.LEQUAL,[Fu]:o.EQUAL,[ku]:o.GEQUAL,[Nu]:o.GREATER,[Uu]:o.NOTEQUAL};function mt(L,E){if(E.type===kn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===gn||E.magFilter===da||E.magFilter===no||E.magFilter===ci||E.minFilter===gn||E.minFilter===da||E.minFilter===no||E.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,at[E.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,at[E.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,at[E.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,K[E.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,K[E.minFilter]),E.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,Y[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===vn||E.minFilter!==no&&E.minFilter!==ci||E.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");o.texParameterf(L,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function xt(L,E){let F=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",S));const P=E.source;let Z=f.get(P);Z===void 0&&(Z={},f.set(P,Z));const X=N(E);if(X!==L.__cacheKey){Z[X]===void 0&&(Z[X]={texture:o.createTexture(),usedTimes:0},a.memory.textures++,F=!0),Z[X].usedTimes++;const lt=Z[L.__cacheKey];lt!==void 0&&(Z[L.__cacheKey].usedTimes--,lt.usedTimes===0&&b(E)),L.__cacheKey=X,L.__webglTexture=Z[X].texture}return F}function V(L,E,F){let P=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(P=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(P=o.TEXTURE_3D);const Z=xt(L,E),X=E.source;e.bindTexture(P,L.__webglTexture,o.TEXTURE0+F);const lt=n.get(X);if(X.version!==lt.__version||Z===!0){e.activeTexture(o.TEXTURE0+F);const Q=Ce.getPrimaries(Ce.workingColorSpace),pt=E.colorSpace===Un?null:Ce.getPrimaries(E.colorSpace),Tt=E.colorSpace===Un||Q===pt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let vt=v(E.image,!1,i.maxTextureSize);vt=Mt(E,vt);const At=s.convert(E.format,E.colorSpace),Pt=s.convert(E.type);let Ot=y(E.internalFormat,At,Pt,E.colorSpace,E.isVideoTexture);mt(P,E);let Nt;const ee=E.mipmaps,ae=E.isVideoTexture!==!0,fe=lt.__version===void 0||Z===!0,ot=X.dataReady,Ht=_(E,vt);if(E.isDepthTexture)Ot=x(E.format===Zs,E.type),fe&&(ae?e.texStorage2D(o.TEXTURE_2D,1,Ot,vt.width,vt.height):e.texImage2D(o.TEXTURE_2D,0,Ot,vt.width,vt.height,0,At,Pt,null));else if(E.isDataTexture)if(ee.length>0){ae&&fe&&e.texStorage2D(o.TEXTURE_2D,Ht,Ot,ee[0].width,ee[0].height);for(let _t=0,Lt=ee.length;_t<Lt;_t++)Nt=ee[_t],ae?ot&&e.texSubImage2D(o.TEXTURE_2D,_t,0,0,Nt.width,Nt.height,At,Pt,Nt.data):e.texImage2D(o.TEXTURE_2D,_t,Ot,Nt.width,Nt.height,0,At,Pt,Nt.data);E.generateMipmaps=!1}else ae?(fe&&e.texStorage2D(o.TEXTURE_2D,Ht,Ot,vt.width,vt.height),ot&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,vt.width,vt.height,At,Pt,vt.data)):e.texImage2D(o.TEXTURE_2D,0,Ot,vt.width,vt.height,0,At,Pt,vt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ae&&fe&&e.texStorage3D(o.TEXTURE_2D_ARRAY,Ht,Ot,ee[0].width,ee[0].height,vt.depth);for(let _t=0,Lt=ee.length;_t<Lt;_t++)if(Nt=ee[_t],E.format!==In)if(At!==null)if(ae){if(ot)if(E.layerUpdates.size>0){const Xt=hc(Nt.width,Nt.height,E.format,E.type);for(const Vt of E.layerUpdates){const ie=Nt.data.subarray(Vt*Xt/Nt.data.BYTES_PER_ELEMENT,(Vt+1)*Xt/Nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,_t,0,0,Vt,Nt.width,Nt.height,1,At,ie)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,_t,0,0,0,Nt.width,Nt.height,vt.depth,At,Nt.data)}else e.compressedTexImage3D(o.TEXTURE_2D_ARRAY,_t,Ot,Nt.width,Nt.height,vt.depth,0,Nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?ot&&e.texSubImage3D(o.TEXTURE_2D_ARRAY,_t,0,0,0,Nt.width,Nt.height,vt.depth,At,Pt,Nt.data):e.texImage3D(o.TEXTURE_2D_ARRAY,_t,Ot,Nt.width,Nt.height,vt.depth,0,At,Pt,Nt.data)}else{ae&&fe&&e.texStorage2D(o.TEXTURE_2D,Ht,Ot,ee[0].width,ee[0].height);for(let _t=0,Lt=ee.length;_t<Lt;_t++)Nt=ee[_t],E.format!==In?At!==null?ae?ot&&e.compressedTexSubImage2D(o.TEXTURE_2D,_t,0,0,Nt.width,Nt.height,At,Nt.data):e.compressedTexImage2D(o.TEXTURE_2D,_t,Ot,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?ot&&e.texSubImage2D(o.TEXTURE_2D,_t,0,0,Nt.width,Nt.height,At,Pt,Nt.data):e.texImage2D(o.TEXTURE_2D,_t,Ot,Nt.width,Nt.height,0,At,Pt,Nt.data)}else if(E.isDataArrayTexture)if(ae){if(fe&&e.texStorage3D(o.TEXTURE_2D_ARRAY,Ht,Ot,vt.width,vt.height,vt.depth),ot)if(E.layerUpdates.size>0){const _t=hc(vt.width,vt.height,E.format,E.type);for(const Lt of E.layerUpdates){const Xt=vt.data.subarray(Lt*_t/vt.data.BYTES_PER_ELEMENT,(Lt+1)*_t/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Lt,vt.width,vt.height,1,At,Pt,Xt)}E.clearLayerUpdates()}else e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,At,Pt,vt.data)}else e.texImage3D(o.TEXTURE_2D_ARRAY,0,Ot,vt.width,vt.height,vt.depth,0,At,Pt,vt.data);else if(E.isData3DTexture)ae?(fe&&e.texStorage3D(o.TEXTURE_3D,Ht,Ot,vt.width,vt.height,vt.depth),ot&&e.texSubImage3D(o.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,At,Pt,vt.data)):e.texImage3D(o.TEXTURE_3D,0,Ot,vt.width,vt.height,vt.depth,0,At,Pt,vt.data);else if(E.isFramebufferTexture){if(fe)if(ae)e.texStorage2D(o.TEXTURE_2D,Ht,Ot,vt.width,vt.height);else{let _t=vt.width,Lt=vt.height;for(let Xt=0;Xt<Ht;Xt++)e.texImage2D(o.TEXTURE_2D,Xt,Ot,_t,Lt,0,At,Pt,null),_t>>=1,Lt>>=1}}else if(ee.length>0){if(ae&&fe){const _t=ft(ee[0]);e.texStorage2D(o.TEXTURE_2D,Ht,Ot,_t.width,_t.height)}for(let _t=0,Lt=ee.length;_t<Lt;_t++)Nt=ee[_t],ae?ot&&e.texSubImage2D(o.TEXTURE_2D,_t,0,0,At,Pt,Nt):e.texImage2D(o.TEXTURE_2D,_t,Ot,At,Pt,Nt);E.generateMipmaps=!1}else if(ae){if(fe){const _t=ft(vt);e.texStorage2D(o.TEXTURE_2D,Ht,Ot,_t.width,_t.height)}ot&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,At,Pt,vt)}else e.texImage2D(o.TEXTURE_2D,0,Ot,At,Pt,vt);g(E)&&d(P),lt.__version=X.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function st(L,E,F){if(E.image.length!==6)return;const P=xt(L,E),Z=E.source;e.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+F);const X=n.get(Z);if(Z.version!==X.__version||P===!0){e.activeTexture(o.TEXTURE0+F);const lt=Ce.getPrimaries(Ce.workingColorSpace),Q=E.colorSpace===Un?null:Ce.getPrimaries(E.colorSpace),pt=E.colorSpace===Un||lt===Q?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const Tt=E.isCompressedTexture||E.image[0].isCompressedTexture,vt=E.image[0]&&E.image[0].isDataTexture,At=[];for(let Lt=0;Lt<6;Lt++)!Tt&&!vt?At[Lt]=v(E.image[Lt],!0,i.maxCubemapSize):At[Lt]=vt?E.image[Lt].image:E.image[Lt],At[Lt]=Mt(E,At[Lt]);const Pt=At[0],Ot=s.convert(E.format,E.colorSpace),Nt=s.convert(E.type),ee=y(E.internalFormat,Ot,Nt,E.colorSpace),ae=E.isVideoTexture!==!0,fe=X.__version===void 0||P===!0,ot=Z.dataReady;let Ht=_(E,Pt);mt(o.TEXTURE_CUBE_MAP,E);let _t;if(Tt){ae&&fe&&e.texStorage2D(o.TEXTURE_CUBE_MAP,Ht,ee,Pt.width,Pt.height);for(let Lt=0;Lt<6;Lt++){_t=At[Lt].mipmaps;for(let Xt=0;Xt<_t.length;Xt++){const Vt=_t[Xt];E.format!==In?Ot!==null?ae?ot&&e.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Xt,0,0,Vt.width,Vt.height,Ot,Vt.data):e.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Xt,ee,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?ot&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Xt,0,0,Vt.width,Vt.height,Ot,Nt,Vt.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Xt,ee,Vt.width,Vt.height,0,Ot,Nt,Vt.data)}}}else{if(_t=E.mipmaps,ae&&fe){_t.length>0&&Ht++;const Lt=ft(At[0]);e.texStorage2D(o.TEXTURE_CUBE_MAP,Ht,ee,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(vt){ae?ot&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,At[Lt].width,At[Lt].height,Ot,Nt,At[Lt].data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,ee,At[Lt].width,At[Lt].height,0,Ot,Nt,At[Lt].data);for(let Xt=0;Xt<_t.length;Xt++){const ie=_t[Xt].image[Lt].image;ae?ot&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Xt+1,0,0,ie.width,ie.height,Ot,Nt,ie.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Xt+1,ee,ie.width,ie.height,0,Ot,Nt,ie.data)}}else{ae?ot&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,Ot,Nt,At[Lt]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,ee,Ot,Nt,At[Lt]);for(let Xt=0;Xt<_t.length;Xt++){const Vt=_t[Xt];ae?ot&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Xt+1,0,0,Ot,Nt,Vt.image[Lt]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Xt+1,ee,Ot,Nt,Vt.image[Lt])}}}g(E)&&d(o.TEXTURE_CUBE_MAP),X.__version=Z.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function J(L,E,F,P,Z,X){const lt=s.convert(F.format,F.colorSpace),Q=s.convert(F.type),pt=y(F.internalFormat,lt,Q,F.colorSpace),Tt=n.get(E),vt=n.get(F);if(vt.__renderTarget=E,!Tt.__hasExternalTextures){const At=Math.max(1,E.width>>X),Pt=Math.max(1,E.height>>X);Z===o.TEXTURE_3D||Z===o.TEXTURE_2D_ARRAY?e.texImage3D(Z,X,pt,At,Pt,E.depth,0,lt,Q,null):e.texImage2D(Z,X,pt,At,Pt,0,lt,Q,null)}e.bindFramebuffer(o.FRAMEBUFFER,L),dt(E)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,P,Z,vt.__webglTexture,0,q(E)):(Z===o.TEXTURE_2D||Z>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,P,Z,vt.__webglTexture,X),e.bindFramebuffer(o.FRAMEBUFFER,null)}function j(L,E,F){if(o.bindRenderbuffer(o.RENDERBUFFER,L),E.depthBuffer){const P=E.depthTexture,Z=P&&P.isDepthTexture?P.type:null,X=x(E.stencilBuffer,Z),lt=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Q=q(E);dt(E)?r.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Q,X,E.width,E.height):F?o.renderbufferStorageMultisample(o.RENDERBUFFER,Q,X,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,X,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,lt,o.RENDERBUFFER,L)}else{const P=E.textures;for(let Z=0;Z<P.length;Z++){const X=P[Z],lt=s.convert(X.format,X.colorSpace),Q=s.convert(X.type),pt=y(X.internalFormat,lt,Q,X.colorSpace),Tt=q(E);F&&dt(E)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Tt,pt,E.width,E.height):dt(E)?r.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Tt,pt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,pt,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function I(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(o.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const P=n.get(E.depthTexture);P.__renderTarget=E,(!P.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),B(E.depthTexture,0);const Z=P.__webglTexture,X=q(E);if(E.depthTexture.format===$s)dt(E)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Z,0,X):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Z,0);else if(E.depthTexture.format===Zs)dt(E)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Z,0,X):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function $(L){const E=n.get(L),F=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const P=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),P){const Z=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,P.removeEventListener("dispose",Z)};P.addEventListener("dispose",Z),E.__depthDisposeCallback=Z}E.__boundDepthTexture=P}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");I(E.__webglFramebuffer,L)}else if(F){E.__webglDepthbuffer=[];for(let P=0;P<6;P++)if(e.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[P]),E.__webglDepthbuffer[P]===void 0)E.__webglDepthbuffer[P]=o.createRenderbuffer(),j(E.__webglDepthbuffer[P],L,!1);else{const Z=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,X=E.__webglDepthbuffer[P];o.bindRenderbuffer(o.RENDERBUFFER,X),o.framebufferRenderbuffer(o.FRAMEBUFFER,Z,o.RENDERBUFFER,X)}}else if(e.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),j(E.__webglDepthbuffer,L,!1);else{const P=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Z),o.framebufferRenderbuffer(o.FRAMEBUFFER,P,o.RENDERBUFFER,Z)}e.bindFramebuffer(o.FRAMEBUFFER,null)}function gt(L,E,F){const P=n.get(L);E!==void 0&&J(P.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),F!==void 0&&$(L)}function Rt(L){const E=L.texture,F=n.get(L),P=n.get(E);L.addEventListener("dispose",T);const Z=L.textures,X=L.isWebGLCubeRenderTarget===!0,lt=Z.length>1;if(lt||(P.__webglTexture===void 0&&(P.__webglTexture=o.createTexture()),P.__version=E.version,a.memory.textures++),X){F.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps&&E.mipmaps.length>0){F.__webglFramebuffer[Q]=[];for(let pt=0;pt<E.mipmaps.length;pt++)F.__webglFramebuffer[Q][pt]=o.createFramebuffer()}else F.__webglFramebuffer[Q]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){F.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)F.__webglFramebuffer[Q]=o.createFramebuffer()}else F.__webglFramebuffer=o.createFramebuffer();if(lt)for(let Q=0,pt=Z.length;Q<pt;Q++){const Tt=n.get(Z[Q]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=o.createTexture(),a.memory.textures++)}if(L.samples>0&&dt(L)===!1){F.__webglMultisampledFramebuffer=o.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(o.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Q=0;Q<Z.length;Q++){const pt=Z[Q];F.__webglColorRenderbuffer[Q]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,F.__webglColorRenderbuffer[Q]);const Tt=s.convert(pt.format,pt.colorSpace),vt=s.convert(pt.type),At=y(pt.internalFormat,Tt,vt,pt.colorSpace,L.isXRRenderTarget===!0),Pt=q(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,Pt,At,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Q,o.RENDERBUFFER,F.__webglColorRenderbuffer[Q])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(F.__webglDepthRenderbuffer=o.createRenderbuffer(),j(F.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(o.FRAMEBUFFER,null)}}if(X){e.bindTexture(o.TEXTURE_CUBE_MAP,P.__webglTexture),mt(o.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps&&E.mipmaps.length>0)for(let pt=0;pt<E.mipmaps.length;pt++)J(F.__webglFramebuffer[Q][pt],L,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt);else J(F.__webglFramebuffer[Q],L,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);g(E)&&d(o.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(lt){for(let Q=0,pt=Z.length;Q<pt;Q++){const Tt=Z[Q],vt=n.get(Tt);e.bindTexture(o.TEXTURE_2D,vt.__webglTexture),mt(o.TEXTURE_2D,Tt),J(F.__webglFramebuffer,L,Tt,o.COLOR_ATTACHMENT0+Q,o.TEXTURE_2D,0),g(Tt)&&d(o.TEXTURE_2D)}e.unbindTexture()}else{let Q=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Q=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(Q,P.__webglTexture),mt(Q,E),E.mipmaps&&E.mipmaps.length>0)for(let pt=0;pt<E.mipmaps.length;pt++)J(F.__webglFramebuffer[pt],L,E,o.COLOR_ATTACHMENT0,Q,pt);else J(F.__webglFramebuffer,L,E,o.COLOR_ATTACHMENT0,Q,0);g(E)&&d(Q),e.unbindTexture()}L.depthBuffer&&$(L)}function yt(L){const E=L.textures;for(let F=0,P=E.length;F<P;F++){const Z=E[F];if(g(Z)){const X=M(L),lt=n.get(Z).__webglTexture;e.bindTexture(X,lt),d(X),e.unbindTexture()}}}const St=[],U=[];function Gt(L){if(L.samples>0){if(dt(L)===!1){const E=L.textures,F=L.width,P=L.height;let Z=o.COLOR_BUFFER_BIT;const X=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,lt=n.get(L),Q=E.length>1;if(Q)for(let pt=0;pt<E.length;pt++)e.bindFramebuffer(o.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+pt,o.RENDERBUFFER,null),e.bindFramebuffer(o.FRAMEBUFFER,lt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+pt,o.TEXTURE_2D,null,0);e.bindFramebuffer(o.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let pt=0;pt<E.length;pt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Z|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Z|=o.STENCIL_BUFFER_BIT)),Q){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,lt.__webglColorRenderbuffer[pt]);const Tt=n.get(E[pt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Tt,0)}o.blitFramebuffer(0,0,F,P,0,0,F,P,Z,o.NEAREST),l===!0&&(St.length=0,U.length=0,St.push(o.COLOR_ATTACHMENT0+pt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(St.push(X),U.push(X),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,U)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,St))}if(e.bindFramebuffer(o.READ_FRAMEBUFFER,null),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Q)for(let pt=0;pt<E.length;pt++){e.bindFramebuffer(o.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+pt,o.RENDERBUFFER,lt.__webglColorRenderbuffer[pt]);const Tt=n.get(E[pt]).__webglTexture;e.bindFramebuffer(o.FRAMEBUFFER,lt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+pt,o.TEXTURE_2D,Tt,0)}e.bindFramebuffer(o.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const E=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function q(L){return Math.min(i.maxSamples,L.samples)}function dt(L){const E=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ct(L){const E=a.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function Mt(L,E){const F=L.colorSpace,P=L.format,Z=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||F!==ms&&F!==Un&&(Ce.getTransfer(F)===Ue?(P!==In||Z!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),E}function ft(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=z,this.setTexture2D=B,this.setTexture2DArray=G,this.setTexture3D=et,this.setTextureCube=H,this.rebindTextures=gt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=yt,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=J,this.useMultisampledRTT=dt}function av(o,t){function e(n,i=Un){let s;const a=Ce.getTransfer(i);if(n===On)return o.UNSIGNED_BYTE;if(n===tl)return o.UNSIGNED_SHORT_4_4_4_4;if(n===el)return o.UNSIGNED_SHORT_5_5_5_1;if(n===dh)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===hh)return o.BYTE;if(n===uh)return o.SHORT;if(n===qs)return o.UNSIGNED_SHORT;if(n===Qr)return o.INT;if(n===Ri)return o.UNSIGNED_INT;if(n===kn)return o.FLOAT;if(n===ys)return o.HALF_FLOAT;if(n===fh)return o.ALPHA;if(n===ph)return o.RGB;if(n===In)return o.RGBA;if(n===mh)return o.LUMINANCE;if(n===gh)return o.LUMINANCE_ALPHA;if(n===$s)return o.DEPTH_COMPONENT;if(n===Zs)return o.DEPTH_STENCIL;if(n===nl)return o.RED;if(n===il)return o.RED_INTEGER;if(n===vh)return o.RG;if(n===sl)return o.RG_INTEGER;if(n===ol)return o.RGBA_INTEGER;if(n===Go||n===Ho||n===Wo||n===Vo)if(a===Ue)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Go)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Go)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ho)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gr||n===vr||n===xr||n===Mr)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===gr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vr)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yr||n===wr||n===Sr)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===yr||n===wr)return a===Ue?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Sr)return a===Ue?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_r||n===br||n===Tr||n===Er||n===Ar||n===Cr||n===Rr||n===Pr||n===Lr||n===Dr||n===Ir||n===Fr||n===Nr||n===Ur)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===_r)return a===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===br)return a===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tr)return a===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Er)return a===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ar)return a===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cr)return a===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rr)return a===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pr)return a===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lr)return a===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dr)return a===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ir)return a===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fr)return a===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nr)return a===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ur)return a===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xo||n===kr||n===zr)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Xo)return a===Ue?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kr)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zr)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xh||n===Or||n===Br||n===Gr)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Xo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Or)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Br)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gr)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:e}}const rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lv=`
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

}`;class cv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new sn,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new on({vertexShader:rv,fragmentShader:lv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ht(new Ge(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hv extends ws{constructor(t,e){super();const n=this;let i=null,s=1,a=null,r="local-floor",l=1,c=null,h=null,p=null,f=null,u=null,m=null;const v=new cv,g=e.getContextAttributes();let d=null,M=null;const y=[],x=[],_=new zt;let S=null;const T=new hn;T.viewport=new Pe;const C=new hn;C.viewport=new Pe;const b=[T,C],w=new Lf;let R=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let st=y[V];return st===void 0&&(st=new Da,y[V]=st),st.getTargetRaySpace()},this.getControllerGrip=function(V){let st=y[V];return st===void 0&&(st=new Da,y[V]=st),st.getGripSpace()},this.getHand=function(V){let st=y[V];return st===void 0&&(st=new Da,y[V]=st),st.getHandSpace()};function k(V){const st=x.indexOf(V.inputSource);if(st===-1)return;const J=y[st];J!==void 0&&(J.update(V.inputSource,V.frame,c||a),J.dispatchEvent({type:V.type,data:V.inputSource}))}function N(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",B);for(let V=0;V<y.length;V++){const st=x[V];st!==null&&(x[V]=null,y[V].disconnect(st))}R=null,z=null,v.reset(),t.setRenderTarget(d),u=null,f=null,p=null,i=null,M=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return p},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(d=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",N),i.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,j=null,I=null;g.depth&&(I=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=g.stencil?Zs:$s,j=g.stencil?Ys:Ri);const $={colorFormat:e.RGBA8,depthFormat:I,scaleFactor:s};p=new XRWebGLBinding(i,e),f=p.createProjectionLayer($),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new di(f.textureWidth,f.textureHeight,{format:In,type:On,depthTexture:new Dh(f.textureWidth,f.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const J={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,e,J),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new di(u.framebufferWidth,u.framebufferHeight,{format:In,type:On,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(r),xt.setContext(i),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(V){for(let st=0;st<V.removed.length;st++){const J=V.removed[st],j=x.indexOf(J);j>=0&&(x[j]=null,y[j].disconnect(J))}for(let st=0;st<V.added.length;st++){const J=V.added[st];let j=x.indexOf(J);if(j===-1){for(let $=0;$<y.length;$++)if($>=x.length){x.push(J),j=$;break}else if(x[$]===null){x[$]=J,j=$;break}if(j===-1)break}const I=y[j];I&&I.connect(J)}}const G=new D,et=new D;function H(V,st,J){G.setFromMatrixPosition(st.matrixWorld),et.setFromMatrixPosition(J.matrixWorld);const j=G.distanceTo(et),I=st.projectionMatrix.elements,$=J.projectionMatrix.elements,gt=I[14]/(I[10]-1),Rt=I[14]/(I[10]+1),yt=(I[9]+1)/I[5],St=(I[9]-1)/I[5],U=(I[8]-1)/I[0],Gt=($[8]+1)/$[0],q=gt*U,dt=gt*Gt,ct=j/(-U+Gt),Mt=ct*-U;if(st.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Mt),V.translateZ(ct),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),I[10]===-1)V.projectionMatrix.copy(st.projectionMatrix),V.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const ft=gt+ct,L=Rt+ct,E=q-Mt,F=dt+(j-Mt),P=yt*Rt/L*ft,Z=St*Rt/L*ft;V.projectionMatrix.makePerspective(E,F,P,Z,ft,L),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function at(V,st){st===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(st.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let st=V.near,J=V.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(J=v.depthFar)),w.near=C.near=T.near=st,w.far=C.far=T.far=J,(R!==w.near||z!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),R=w.near,z=w.far),T.layers.mask=V.layers.mask|2,C.layers.mask=V.layers.mask|4,w.layers.mask=T.layers.mask|C.layers.mask;const j=V.parent,I=w.cameras;at(w,j);for(let $=0;$<I.length;$++)at(I[$],j);I.length===2?H(w,T,C):w.projectionMatrix.copy(T.projectionMatrix),K(V,w,j)};function K(V,st,J){J===null?V.matrix.copy(st.matrixWorld):(V.matrix.copy(J.matrixWorld),V.matrix.invert(),V.matrix.multiply(st.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(st.projectionMatrix),V.projectionMatrixInverse.copy(st.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=gs*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(V){l=V,f!==null&&(f.fixedFoveation=V),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=V)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let Y=null;function mt(V,st){if(h=st.getViewerPose(c||a),m=st,h!==null){const J=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let j=!1;J.length!==w.cameras.length&&(w.cameras.length=0,j=!0);for(let gt=0;gt<J.length;gt++){const Rt=J[gt];let yt=null;if(u!==null)yt=u.getViewport(Rt);else{const U=p.getViewSubImage(f,Rt);yt=U.viewport,gt===0&&(t.setRenderTargetTextures(M,U.colorTexture,U.depthStencilTexture),t.setRenderTarget(M))}let St=b[gt];St===void 0&&(St=new hn,St.layers.enable(gt),St.viewport=new Pe,b[gt]=St),St.matrix.fromArray(Rt.transform.matrix),St.matrix.decompose(St.position,St.quaternion,St.scale),St.projectionMatrix.fromArray(Rt.projectionMatrix),St.projectionMatrixInverse.copy(St.projectionMatrix).invert(),St.viewport.set(yt.x,yt.y,yt.width,yt.height),gt===0&&(w.matrix.copy(St.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),j===!0&&w.cameras.push(St)}const I=i.enabledFeatures;if(I&&I.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&p){const gt=p.getDepthInformation(J[0]);gt&&gt.isValid&&gt.texture&&v.init(t,gt,i.renderState)}}for(let J=0;J<y.length;J++){const j=x[J],I=y[J];j!==null&&I!==void 0&&I.update(j,st,c||a)}Y&&Y(V,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),m=null}const xt=new Gh;xt.setAnimationLoop(mt),this.setAnimationLoop=function(V){Y=V},this.dispose=function(){}}}const wi=new xn,uv=new he;function dv(o,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,Ah(o)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function i(g,d,M,y,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(g,d):d.isMeshToonMaterial?(s(g,d),p(g,d)):d.isMeshPhongMaterial?(s(g,d),h(g,d)):d.isMeshStandardMaterial?(s(g,d),f(g,d),d.isMeshPhysicalMaterial&&u(g,d,x)):d.isMeshMatcapMaterial?(s(g,d),m(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),v(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&r(g,d)):d.isPointsMaterial?l(g,d,M,y):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===un&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===un&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const M=t.get(d),y=M.envMap,x=M.envMapRotation;y&&(g.envMap.value=y,wi.copy(x),wi.x*=-1,wi.y*=-1,wi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),g.envMapRotation.value.setFromMatrix4(uv.makeRotationFromEuler(wi)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function r(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,M,y){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*M,g.scale.value=y*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function p(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function u(g,d,M){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===un&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function v(g,d){const M=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function fv(o,t,e,n){let i={},s={},a=[];const r=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const x=y.program;n.uniformBlockBinding(M,x)}function c(M,y){let x=i[M.id];x===void 0&&(m(M),x=h(M),i[M.id]=x,M.addEventListener("dispose",g));const _=y.program;n.updateUBOMapping(M,_);const S=t.render.frame;s[M.id]!==S&&(f(M),s[M.id]=S)}function h(M){const y=p();M.__bindingPointIndex=y;const x=o.createBuffer(),_=M.__size,S=M.usage;return o.bindBuffer(o.UNIFORM_BUFFER,x),o.bufferData(o.UNIFORM_BUFFER,_,S),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,y,x),x}function p(){for(let M=0;M<r;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const y=i[M.id],x=M.uniforms,_=M.__cache;o.bindBuffer(o.UNIFORM_BUFFER,y);for(let S=0,T=x.length;S<T;S++){const C=Array.isArray(x[S])?x[S]:[x[S]];for(let b=0,w=C.length;b<w;b++){const R=C[b];if(u(R,S,b,_)===!0){const z=R.__offset,k=Array.isArray(R.value)?R.value:[R.value];let N=0;for(let B=0;B<k.length;B++){const G=k[B],et=v(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,o.bufferSubData(o.UNIFORM_BUFFER,z+N,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,N),N+=et.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,z,R.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function u(M,y,x,_){const S=M.value,T=y+"_"+x;if(_[T]===void 0)return typeof S=="number"||typeof S=="boolean"?_[T]=S:_[T]=S.clone(),!0;{const C=_[T];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return _[T]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function m(M){const y=M.uniforms;let x=0;const _=16;for(let T=0,C=y.length;T<C;T++){const b=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,R=b.length;w<R;w++){const z=b[w],k=Array.isArray(z.value)?z.value:[z.value];for(let N=0,B=k.length;N<B;N++){const G=k[N],et=v(G),H=x%_,at=H%et.boundary,K=H+at;x+=at,K!==0&&_-K<et.storage&&(x+=_-K),z.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=et.storage}}}const S=x%_;return S>0&&(x+=_-S),M.__size=x,M.__cache={},this}function v(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function g(M){const y=M.target;y.removeEventListener("dispose",g);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),o.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function d(){for(const M in i)o.deleteBuffer(i[M]);a=[],i={},s={}}return{bind:l,update:c,dispose:d}}class Nc{constructor(t={}){const{canvas:e=ed(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,d=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let _=!1;this._outputColorSpace=nn;let S=0,T=0,C=null,b=-1,w=null;const R=new Pe,z=new Pe;let k=null;const N=new W(0);let B=0,G=e.width,et=e.height,H=1,at=null,K=null;const Y=new Pe(0,0,G,et),mt=new Pe(0,0,G,et);let xt=!1;const V=new hl;let st=!1,J=!1;const j=new he,I=new he,$=new D,gt=new Pe,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let yt=!1;function St(){return C===null?H:1}let U=n;function Gt(A,O){return e.getContext(A,O)}try{const A={alpha:!0,depth:i,stencil:s,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Kr}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Vt,!1),U===null){const O="webgl2";if(U=Gt(O,A),U===null)throw Gt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let q,dt,ct,Mt,ft,L,E,F,P,Z,X,lt,Q,pt,Tt,vt,At,Pt,Ot,Nt,ee,ae,fe,ot;function Ht(){q=new bm(U),q.init(),ae=new av(U,q),dt=new vm(U,q,t,ae),ct=new sv(U,q),dt.reverseDepthBuffer&&f&&ct.buffers.depth.setReversed(!0),Mt=new Am(U),ft=new Xg,L=new ov(U,q,ct,ft,dt,ae,Mt),E=new Mm(x),F=new _m(x),P=new If(U),fe=new mm(U,P),Z=new Tm(U,P,Mt,fe),X=new Rm(U,Z,P,Mt),Ot=new Cm(U,dt,L),vt=new xm(ft),lt=new Vg(x,E,F,q,dt,fe,vt),Q=new dv(x,ft),pt=new Yg,Tt=new Qg(q),Pt=new pm(x,E,F,ct,X,u,l),At=new nv(x,X,dt),ot=new fv(U,Mt,dt,ct),Nt=new gm(U,q,Mt),ee=new Em(U,q,Mt),Mt.programs=lt.programs,x.capabilities=dt,x.extensions=q,x.properties=ft,x.renderLists=pt,x.shadowMap=At,x.state=ct,x.info=Mt}Ht();const _t=new hv(x,U);this.xr=_t,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const A=q.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=q.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(A){A!==void 0&&(H=A,this.setSize(G,et,!1))},this.getSize=function(A){return A.set(G,et)},this.setSize=function(A,O,nt=!0){if(_t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=A,et=O,e.width=Math.floor(A*H),e.height=Math.floor(O*H),nt===!0&&(e.style.width=A+"px",e.style.height=O+"px"),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(G*H,et*H).floor()},this.setDrawingBufferSize=function(A,O,nt){G=A,et=O,H=nt,e.width=Math.floor(A*nt),e.height=Math.floor(O*nt),this.setViewport(0,0,A,O)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(Y)},this.setViewport=function(A,O,nt,rt){A.isVector4?Y.set(A.x,A.y,A.z,A.w):Y.set(A,O,nt,rt),ct.viewport(R.copy(Y).multiplyScalar(H).round())},this.getScissor=function(A){return A.copy(mt)},this.setScissor=function(A,O,nt,rt){A.isVector4?mt.set(A.x,A.y,A.z,A.w):mt.set(A,O,nt,rt),ct.scissor(z.copy(mt).multiplyScalar(H).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(A){ct.setScissorTest(xt=A)},this.setOpaqueSort=function(A){at=A},this.setTransparentSort=function(A){K=A},this.getClearColor=function(A){return A.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,nt=!0){let rt=0;if(A){let tt=!1;if(C!==null){const ut=C.texture.format;tt=ut===ol||ut===sl||ut===il}if(tt){const ut=C.texture.type,Dt=ut===On||ut===Ri||ut===qs||ut===Ys||ut===tl||ut===el,It=Pt.getClearColor(),Ft=Pt.getClearAlpha(),qt=It.r,Zt=It.g,wt=It.b;Dt?(m[0]=qt,m[1]=Zt,m[2]=wt,m[3]=Ft,U.clearBufferuiv(U.COLOR,0,m)):(v[0]=qt,v[1]=Zt,v[2]=wt,v[3]=Ft,U.clearBufferiv(U.COLOR,0,v))}else rt|=U.COLOR_BUFFER_BIT}O&&(rt|=U.DEPTH_BUFFER_BIT),nt&&(rt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),Pt.dispose(),pt.dispose(),Tt.dispose(),ft.dispose(),E.dispose(),F.dispose(),X.dispose(),fe.dispose(),ot.dispose(),lt.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Ye),_t.removeEventListener("sessionend",En),fn.stop()};function Lt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Xt(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;const A=Mt.autoReset,O=At.enabled,nt=At.autoUpdate,rt=At.needsUpdate,tt=At.type;Ht(),Mt.autoReset=A,At.enabled=O,At.autoUpdate=nt,At.needsUpdate=rt,At.type=tt}function Vt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ie(A){const O=A.target;O.removeEventListener("dispose",ie),Le(O)}function Le(A){Oe(A),ft.remove(A)}function Oe(A){const O=ft.get(A).programs;O!==void 0&&(O.forEach(function(nt){lt.releaseProgram(nt)}),A.isShaderMaterial&&lt.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,nt,rt,tt,ut){O===null&&(O=Rt);const Dt=tt.isMesh&&tt.matrixWorld.determinant()<0,It=Yt(A,O,nt,rt,tt);ct.setMaterial(rt,Dt);let Ft=nt.index,qt=1;if(rt.wireframe===!0){if(Ft=Z.getWireframeAttribute(nt),Ft===void 0)return;qt=2}const Zt=nt.drawRange,wt=nt.attributes.position;let bt=Zt.start*qt,Kt=(Zt.start+Zt.count)*qt;ut!==null&&(bt=Math.max(bt,ut.start*qt),Kt=Math.min(Kt,(ut.start+ut.count)*qt)),Ft!==null?(bt=Math.max(bt,0),Kt=Math.min(Kt,Ft.count)):wt!=null&&(bt=Math.max(bt,0),Kt=Math.min(Kt,wt.count));const Qt=Kt-bt;if(Qt<0||Qt===1/0)return;fe.setup(tt,rt,It,nt,Ft);let Et,oe=Nt;if(Ft!==null&&(Et=P.get(Ft),oe=ee,oe.setIndex(Et)),tt.isMesh)rt.wireframe===!0?(ct.setLineWidth(rt.wireframeLinewidth*St()),oe.setMode(U.LINES)):oe.setMode(U.TRIANGLES);else if(tt.isLine){let Wt=rt.linewidth;Wt===void 0&&(Wt=1),ct.setLineWidth(Wt*St()),tt.isLineSegments?oe.setMode(U.LINES):tt.isLineLoop?oe.setMode(U.LINE_LOOP):oe.setMode(U.LINE_STRIP)}else tt.isPoints?oe.setMode(U.POINTS):tt.isSprite&&oe.setMode(U.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)qo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),oe.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(q.get("WEBGL_multi_draw"))oe.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const Wt=tt._multiDrawStarts,le=tt._multiDrawCounts,ne=tt._multiDrawCount,ge=Ft?P.get(Ft).bytesPerElement:1,Re=ft.get(rt).currentProgram.getUniforms();for(let ve=0;ve<ne;ve++)Re.setValue(U,"_gl_DrawID",ve),oe.render(Wt[ve]/ge,le[ve])}else if(tt.isInstancedMesh)oe.renderInstances(bt,Qt,tt.count);else if(nt.isInstancedBufferGeometry){const Wt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,le=Math.min(nt.instanceCount,Wt);oe.renderInstances(bt,Qt,le)}else oe.render(bt,Qt)};function Jt(A,O,nt){A.transparent===!0&&A.side===ze&&A.forceSinglePass===!1?(A.side=un,A.needsUpdate=!0,Wn(A,O,nt),A.side=ei,A.needsUpdate=!0,Wn(A,O,nt),A.side=ze):Wn(A,O,nt)}this.compile=function(A,O,nt=null){nt===null&&(nt=A),d=Tt.get(nt),d.init(O),y.push(d),nt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(O.layers)&&(d.pushLight(tt),tt.castShadow&&d.pushShadow(tt))}),A!==nt&&A.traverseVisible(function(tt){tt.isLight&&tt.layers.test(O.layers)&&(d.pushLight(tt),tt.castShadow&&d.pushShadow(tt))}),d.setupLights();const rt=new Set;return A.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const ut=tt.material;if(ut)if(Array.isArray(ut))for(let Dt=0;Dt<ut.length;Dt++){const It=ut[Dt];Jt(It,nt,tt),rt.add(It)}else Jt(ut,nt,tt),rt.add(ut)}),d=y.pop(),rt},this.compileAsync=function(A,O,nt=null){const rt=this.compile(A,O,nt);return new Promise(tt=>{function ut(){if(rt.forEach(function(Dt){ft.get(Dt).currentProgram.isReady()&&rt.delete(Dt)}),rt.size===0){tt(A);return}setTimeout(ut,10)}q.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Be=null;function He(A){Be&&Be(A)}function Ye(){fn.stop()}function En(){fn.start()}const fn=new Gh;fn.setAnimationLoop(He),typeof self<"u"&&fn.setContext(self),this.setAnimationLoop=function(A){Be=A,_t.setAnimationLoop(A),A===null?fn.stop():fn.start()},_t.addEventListener("sessionstart",Ye),_t.addEventListener("sessionend",En),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(O),O=_t.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,O,C),d=Tt.get(A,y.length),d.init(O),y.push(d),I.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),V.setFromProjectionMatrix(I),J=this.localClippingEnabled,st=vt.init(this.clippingPlanes,J),g=pt.get(A,M.length),g.init(),M.push(g),_t.enabled===!0&&_t.isPresenting===!0){const ut=x.xr.getDepthSensingMesh();ut!==null&&An(ut,O,-1/0,x.sortObjects)}An(A,O,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(at,K),yt=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,yt&&Pt.addToRenderList(g,A),this.info.render.frame++,st===!0&&vt.beginShadows();const nt=d.state.shadowsArray;At.render(nt,A,O),st===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();const rt=g.opaque,tt=g.transmissive;if(d.setupLights(),O.isArrayCamera){const ut=O.cameras;if(tt.length>0)for(let Dt=0,It=ut.length;Dt<It;Dt++){const Ft=ut[Dt];Hn(rt,tt,A,Ft)}yt&&Pt.render(A);for(let Dt=0,It=ut.length;Dt<It;Dt++){const Ft=ut[Dt];pi(g,A,Ft,Ft.viewport)}}else tt.length>0&&Hn(rt,tt,A,O),yt&&Pt.render(A),pi(g,A,O);C!==null&&T===0&&(L.updateMultisampleRenderTarget(C),L.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(x,A,O),fe.resetDefaultState(),b=-1,w=null,y.pop(),y.length>0?(d=y[y.length-1],st===!0&&vt.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function An(A,O,nt,rt){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)nt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||V.intersectsSprite(A)){rt&&gt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(I);const Dt=X.update(A),It=A.material;It.visible&&g.push(A,Dt,It,nt,gt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||V.intersectsObject(A))){const Dt=X.update(A),It=A.material;if(rt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),gt.copy(A.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),gt.copy(Dt.boundingSphere.center)),gt.applyMatrix4(A.matrixWorld).applyMatrix4(I)),Array.isArray(It)){const Ft=Dt.groups;for(let qt=0,Zt=Ft.length;qt<Zt;qt++){const wt=Ft[qt],bt=It[wt.materialIndex];bt&&bt.visible&&g.push(A,Dt,bt,nt,gt.z,wt)}}else It.visible&&g.push(A,Dt,It,nt,gt.z,null)}}const ut=A.children;for(let Dt=0,It=ut.length;Dt<It;Dt++)An(ut[Dt],O,nt,rt)}function pi(A,O,nt,rt){const tt=A.opaque,ut=A.transmissive,Dt=A.transparent;d.setupLightsView(nt),st===!0&&vt.setGlobalState(x.clippingPlanes,nt),rt&&ct.viewport(R.copy(rt)),tt.length>0&&Cn(tt,O,nt),ut.length>0&&Cn(ut,O,nt),Dt.length>0&&Cn(Dt,O,nt),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Hn(A,O,nt,rt){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[rt.id]===void 0&&(d.state.transmissionRenderTarget[rt.id]=new di(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float")?ys:On,minFilter:ci,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));const ut=d.state.transmissionRenderTarget[rt.id],Dt=rt.viewport||R;ut.setSize(Dt.z*x.transmissionResolutionScale,Dt.w*x.transmissionResolutionScale);const It=x.getRenderTarget();x.setRenderTarget(ut),x.getClearColor(N),B=x.getClearAlpha(),B<1&&x.setClearColor(16777215,.5),x.clear(),yt&&Pt.render(nt);const Ft=x.toneMapping;x.toneMapping=ui;const qt=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),d.setupLightsView(rt),st===!0&&vt.setGlobalState(x.clippingPlanes,rt),Cn(A,nt,rt),L.updateMultisampleRenderTarget(ut),L.updateRenderTargetMipmap(ut),q.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let wt=0,bt=O.length;wt<bt;wt++){const Kt=O[wt],Qt=Kt.object,Et=Kt.geometry,oe=Kt.material,Wt=Kt.group;if(oe.side===ze&&Qt.layers.test(rt.layers)){const le=oe.side;oe.side=un,oe.needsUpdate=!0,wn(Qt,nt,rt,Et,oe,Wt),oe.side=le,oe.needsUpdate=!0,Zt=!0}}Zt===!0&&(L.updateMultisampleRenderTarget(ut),L.updateRenderTargetMipmap(ut))}x.setRenderTarget(It),x.setClearColor(N,B),qt!==void 0&&(rt.viewport=qt),x.toneMapping=Ft}function Cn(A,O,nt){const rt=O.isScene===!0?O.overrideMaterial:null;for(let tt=0,ut=A.length;tt<ut;tt++){const Dt=A[tt],It=Dt.object,Ft=Dt.geometry,qt=Dt.group;let Zt=Dt.material;Zt.allowOverride===!0&&rt!==null&&(Zt=rt),It.layers.test(nt.layers)&&wn(It,O,nt,Ft,Zt,qt)}}function wn(A,O,nt,rt,tt,ut){A.onBeforeRender(x,O,nt,rt,tt,ut),A.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),tt.onBeforeRender(x,O,nt,rt,A,ut),tt.transparent===!0&&tt.side===ze&&tt.forceSinglePass===!1?(tt.side=un,tt.needsUpdate=!0,x.renderBufferDirect(nt,O,rt,tt,A,ut),tt.side=ei,tt.needsUpdate=!0,x.renderBufferDirect(nt,O,rt,tt,A,ut),tt.side=ze):x.renderBufferDirect(nt,O,rt,tt,A,ut),A.onAfterRender(x,O,nt,rt,tt,ut)}function Wn(A,O,nt){O.isScene!==!0&&(O=Rt);const rt=ft.get(A),tt=d.state.lights,ut=d.state.shadowsArray,Dt=tt.state.version,It=lt.getParameters(A,tt.state,ut,O,nt),Ft=lt.getProgramCacheKey(It);let qt=rt.programs;rt.environment=A.isMeshStandardMaterial?O.environment:null,rt.fog=O.fog,rt.envMap=(A.isMeshStandardMaterial?F:E).get(A.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,qt===void 0&&(A.addEventListener("dispose",ie),qt=new Map,rt.programs=qt);let Zt=qt.get(Ft);if(Zt!==void 0){if(rt.currentProgram===Zt&&rt.lightsStateVersion===Dt)return mi(A,It),Zt}else It.uniforms=lt.getUniforms(A),A.onBeforeCompile(It,x),Zt=lt.acquireProgram(It,Ft),qt.set(Ft,Zt),rt.uniforms=It.uniforms;const wt=rt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(wt.clippingPlanes=vt.uniform),mi(A,It),rt.needsLights=ue(A),rt.lightsStateVersion=Dt,rt.needsLights&&(wt.ambientLightColor.value=tt.state.ambient,wt.lightProbe.value=tt.state.probe,wt.directionalLights.value=tt.state.directional,wt.directionalLightShadows.value=tt.state.directionalShadow,wt.spotLights.value=tt.state.spot,wt.spotLightShadows.value=tt.state.spotShadow,wt.rectAreaLights.value=tt.state.rectArea,wt.ltc_1.value=tt.state.rectAreaLTC1,wt.ltc_2.value=tt.state.rectAreaLTC2,wt.pointLights.value=tt.state.point,wt.pointLightShadows.value=tt.state.pointShadow,wt.hemisphereLights.value=tt.state.hemi,wt.directionalShadowMap.value=tt.state.directionalShadowMap,wt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,wt.spotShadowMap.value=tt.state.spotShadowMap,wt.spotLightMatrix.value=tt.state.spotLightMatrix,wt.spotLightMap.value=tt.state.spotLightMap,wt.pointShadowMap.value=tt.state.pointShadowMap,wt.pointShadowMatrix.value=tt.state.pointShadowMatrix),rt.currentProgram=Zt,rt.uniformsList=null,Zt}function Vn(A){if(A.uniformsList===null){const O=A.currentProgram.getUniforms();A.uniformsList=Yo.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function mi(A,O){const nt=ft.get(A);nt.outputColorSpace=O.outputColorSpace,nt.batching=O.batching,nt.batchingColor=O.batchingColor,nt.instancing=O.instancing,nt.instancingColor=O.instancingColor,nt.instancingMorph=O.instancingMorph,nt.skinning=O.skinning,nt.morphTargets=O.morphTargets,nt.morphNormals=O.morphNormals,nt.morphColors=O.morphColors,nt.morphTargetsCount=O.morphTargetsCount,nt.numClippingPlanes=O.numClippingPlanes,nt.numIntersection=O.numClipIntersection,nt.vertexAlphas=O.vertexAlphas,nt.vertexTangents=O.vertexTangents,nt.toneMapping=O.toneMapping}function Yt(A,O,nt,rt,tt){O.isScene!==!0&&(O=Rt),L.resetTextureUnits();const ut=O.fog,Dt=rt.isMeshStandardMaterial?O.environment:null,It=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ms,Ft=(rt.isMeshStandardMaterial?F:E).get(rt.envMap||Dt),qt=rt.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,Zt=!!nt.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),wt=!!nt.morphAttributes.position,bt=!!nt.morphAttributes.normal,Kt=!!nt.morphAttributes.color;let Qt=ui;rt.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Qt=x.toneMapping);const Et=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,oe=Et!==void 0?Et.length:0,Wt=ft.get(rt),le=d.state.lights;if(st===!0&&(J===!0||A!==w)){const _e=A===w&&rt.id===b;vt.setState(rt,A,_e)}let ne=!1;rt.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==le.state.version||Wt.outputColorSpace!==It||tt.isBatchedMesh&&Wt.batching===!1||!tt.isBatchedMesh&&Wt.batching===!0||tt.isBatchedMesh&&Wt.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&Wt.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&Wt.instancing===!1||!tt.isInstancedMesh&&Wt.instancing===!0||tt.isSkinnedMesh&&Wt.skinning===!1||!tt.isSkinnedMesh&&Wt.skinning===!0||tt.isInstancedMesh&&Wt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Wt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Wt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Wt.instancingMorph===!1&&tt.morphTexture!==null||Wt.envMap!==Ft||rt.fog===!0&&Wt.fog!==ut||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==vt.numPlanes||Wt.numIntersection!==vt.numIntersection)||Wt.vertexAlphas!==qt||Wt.vertexTangents!==Zt||Wt.morphTargets!==wt||Wt.morphNormals!==bt||Wt.morphColors!==Kt||Wt.toneMapping!==Qt||Wt.morphTargetsCount!==oe)&&(ne=!0):(ne=!0,Wt.__version=rt.version);let ge=Wt.currentProgram;ne===!0&&(ge=Wn(rt,O,tt));let Re=!1,ve=!1,Fe=!1;const me=ge.getUniforms(),Ee=Wt.uniforms;if(ct.useProgram(ge.program)&&(Re=!0,ve=!0,Fe=!0),rt.id!==b&&(b=rt.id,ve=!0),Re||w!==A){ct.buffers.depth.getReversed()?(j.copy(A.projectionMatrix),id(j),sd(j),me.setValue(U,"projectionMatrix",j)):me.setValue(U,"projectionMatrix",A.projectionMatrix),me.setValue(U,"viewMatrix",A.matrixWorldInverse);const Ae=me.map.cameraPosition;Ae!==void 0&&Ae.setValue(U,$.setFromMatrixPosition(A.matrixWorld)),dt.logarithmicDepthBuffer&&me.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&me.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),w!==A&&(w=A,ve=!0,Fe=!0)}if(tt.isSkinnedMesh){me.setOptional(U,tt,"bindMatrix"),me.setOptional(U,tt,"bindMatrixInverse");const _e=tt.skeleton;_e&&(_e.boneTexture===null&&_e.computeBoneTexture(),me.setValue(U,"boneTexture",_e.boneTexture,L))}tt.isBatchedMesh&&(me.setOptional(U,tt,"batchingTexture"),me.setValue(U,"batchingTexture",tt._matricesTexture,L),me.setOptional(U,tt,"batchingIdTexture"),me.setValue(U,"batchingIdTexture",tt._indirectTexture,L),me.setOptional(U,tt,"batchingColorTexture"),tt._colorsTexture!==null&&me.setValue(U,"batchingColorTexture",tt._colorsTexture,L));const xe=nt.morphAttributes;if((xe.position!==void 0||xe.normal!==void 0||xe.color!==void 0)&&Ot.update(tt,nt,ge),(ve||Wt.receiveShadow!==tt.receiveShadow)&&(Wt.receiveShadow=tt.receiveShadow,me.setValue(U,"receiveShadow",tt.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(Ee.envMap.value=Ft,Ee.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&O.environment!==null&&(Ee.envMapIntensity.value=O.environmentIntensity),ve&&(me.setValue(U,"toneMappingExposure",x.toneMappingExposure),Wt.needsLights&&se(Ee,Fe),ut&&rt.fog===!0&&Q.refreshFogUniforms(Ee,ut),Q.refreshMaterialUniforms(Ee,rt,H,et,d.state.transmissionRenderTarget[A.id]),Yo.upload(U,Vn(Wt),Ee,L)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Yo.upload(U,Vn(Wt),Ee,L),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&me.setValue(U,"center",tt.center),me.setValue(U,"modelViewMatrix",tt.modelViewMatrix),me.setValue(U,"normalMatrix",tt.normalMatrix),me.setValue(U,"modelMatrix",tt.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){const _e=rt.uniformsGroups;for(let Ae=0,Je=_e.length;Ae<Je;Ae++){const Ke=_e[Ae];ot.update(Ke,ge),ot.bind(Ke,ge)}}return ge}function se(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function ue(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,O,nt){const rt=ft.get(A);rt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),ft.get(A.texture).__webglTexture=O,ft.get(A.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:nt,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){const nt=ft.get(A);nt.__webglFramebuffer=O,nt.__useDefaultFramebuffer=O===void 0};const re=U.createFramebuffer();this.setRenderTarget=function(A,O=0,nt=0){C=A,S=O,T=nt;let rt=!0,tt=null,ut=!1,Dt=!1;if(A){const Ft=ft.get(A);if(Ft.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(U.FRAMEBUFFER,null),rt=!1;else if(Ft.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(Ft.__hasExternalTextures)L.rebindTextures(A,ft.get(A.texture).__webglTexture,ft.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const wt=A.depthTexture;if(Ft.__boundDepthTexture!==wt){if(wt!==null&&ft.has(wt)&&(A.width!==wt.image.width||A.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}const qt=A.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Dt=!0);const Zt=ft.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Zt[O])?tt=Zt[O][nt]:tt=Zt[O],ut=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?tt=ft.get(A).__webglMultisampledFramebuffer:Array.isArray(Zt)?tt=Zt[nt]:tt=Zt,R.copy(A.viewport),z.copy(A.scissor),k=A.scissorTest}else R.copy(Y).multiplyScalar(H).floor(),z.copy(mt).multiplyScalar(H).floor(),k=xt;if(nt!==0&&(tt=re),ct.bindFramebuffer(U.FRAMEBUFFER,tt)&&rt&&ct.drawBuffers(A,tt),ct.viewport(R),ct.scissor(z),ct.setScissorTest(k),ut){const Ft=ft.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ft.__webglTexture,nt)}else if(Dt){const Ft=ft.get(A.texture),qt=O;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ft.__webglTexture,nt,qt)}else if(A!==null&&nt!==0){const Ft=ft.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ft.__webglTexture,nt)}b=-1},this.readRenderTargetPixels=function(A,O,nt,rt,tt,ut,Dt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=ft.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(It=It[Dt]),It){ct.bindFramebuffer(U.FRAMEBUFFER,It);try{const Ft=A.texture,qt=Ft.format,Zt=Ft.type;if(!dt.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!dt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-rt&&nt>=0&&nt<=A.height-tt&&U.readPixels(O,nt,rt,tt,ae.convert(qt),ae.convert(Zt),ut)}finally{const Ft=C!==null?ft.get(C).__webglFramebuffer:null;ct.bindFramebuffer(U.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(A,O,nt,rt,tt,ut,Dt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=ft.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(It=It[Dt]),It)if(O>=0&&O<=A.width-rt&&nt>=0&&nt<=A.height-tt){ct.bindFramebuffer(U.FRAMEBUFFER,It);const Ft=A.texture,qt=Ft.format,Zt=Ft.type;if(!dt.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!dt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const wt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,wt),U.bufferData(U.PIXEL_PACK_BUFFER,ut.byteLength,U.STREAM_READ),U.readPixels(O,nt,rt,tt,ae.convert(qt),ae.convert(Zt),0);const bt=C!==null?ft.get(C).__webglFramebuffer:null;ct.bindFramebuffer(U.FRAMEBUFFER,bt);const Kt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await nd(U,Kt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,wt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ut),U.deleteBuffer(wt),U.deleteSync(Kt),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,nt=0){const rt=Math.pow(2,-nt),tt=Math.floor(A.image.width*rt),ut=Math.floor(A.image.height*rt),Dt=O!==null?O.x:0,It=O!==null?O.y:0;L.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,nt,0,0,Dt,It,tt,ut),ct.unbindTexture()};const de=U.createFramebuffer(),jt=U.createFramebuffer();this.copyTextureToTexture=function(A,O,nt=null,rt=null,tt=0,ut=null){ut===null&&(tt!==0?(qo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=tt,tt=0):ut=0);let Dt,It,Ft,qt,Zt,wt,bt,Kt,Qt;const Et=A.isCompressedTexture?A.mipmaps[ut]:A.image;if(nt!==null)Dt=nt.max.x-nt.min.x,It=nt.max.y-nt.min.y,Ft=nt.isBox3?nt.max.z-nt.min.z:1,qt=nt.min.x,Zt=nt.min.y,wt=nt.isBox3?nt.min.z:0;else{const xe=Math.pow(2,-tt);Dt=Math.floor(Et.width*xe),It=Math.floor(Et.height*xe),A.isDataArrayTexture?Ft=Et.depth:A.isData3DTexture?Ft=Math.floor(Et.depth*xe):Ft=1,qt=0,Zt=0,wt=0}rt!==null?(bt=rt.x,Kt=rt.y,Qt=rt.z):(bt=0,Kt=0,Qt=0);const oe=ae.convert(O.format),Wt=ae.convert(O.type);let le;O.isData3DTexture?(L.setTexture3D(O,0),le=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(L.setTexture2DArray(O,0),le=U.TEXTURE_2D_ARRAY):(L.setTexture2D(O,0),le=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);const ne=U.getParameter(U.UNPACK_ROW_LENGTH),ge=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Re=U.getParameter(U.UNPACK_SKIP_PIXELS),ve=U.getParameter(U.UNPACK_SKIP_ROWS),Fe=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Et.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Et.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,qt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Zt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,wt);const me=A.isDataArrayTexture||A.isData3DTexture,Ee=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){const xe=ft.get(A),_e=ft.get(O),Ae=ft.get(xe.__renderTarget),Je=ft.get(_e.__renderTarget);ct.bindFramebuffer(U.READ_FRAMEBUFFER,Ae.__webglFramebuffer),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let Ke=0;Ke<Ft;Ke++)me&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ft.get(A).__webglTexture,tt,wt+Ke),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ft.get(O).__webglTexture,ut,Qt+Ke)),U.blitFramebuffer(qt,Zt,Dt,It,bt,Kt,Dt,It,U.DEPTH_BUFFER_BIT,U.NEAREST);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(tt!==0||A.isRenderTargetTexture||ft.has(A)){const xe=ft.get(A),_e=ft.get(O);ct.bindFramebuffer(U.READ_FRAMEBUFFER,de),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,jt);for(let Ae=0;Ae<Ft;Ae++)me?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,xe.__webglTexture,tt,wt+Ae):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xe.__webglTexture,tt),Ee?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,_e.__webglTexture,ut,Qt+Ae):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_e.__webglTexture,ut),tt!==0?U.blitFramebuffer(qt,Zt,Dt,It,bt,Kt,Dt,It,U.COLOR_BUFFER_BIT,U.NEAREST):Ee?U.copyTexSubImage3D(le,ut,bt,Kt,Qt+Ae,qt,Zt,Dt,It):U.copyTexSubImage2D(le,ut,bt,Kt,qt,Zt,Dt,It);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ee?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(le,ut,bt,Kt,Qt,Dt,It,Ft,oe,Wt,Et.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(le,ut,bt,Kt,Qt,Dt,It,Ft,oe,Et.data):U.texSubImage3D(le,ut,bt,Kt,Qt,Dt,It,Ft,oe,Wt,Et):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ut,bt,Kt,Dt,It,oe,Wt,Et.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ut,bt,Kt,Et.width,Et.height,oe,Et.data):U.texSubImage2D(U.TEXTURE_2D,ut,bt,Kt,Dt,It,oe,Wt,Et);U.pixelStorei(U.UNPACK_ROW_LENGTH,ne),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ge),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Re),U.pixelStorei(U.UNPACK_SKIP_ROWS,ve),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Fe),ut===0&&O.generateMipmaps&&U.generateMipmap(le),ct.unbindTexture()},this.copyTextureToTexture3D=function(A,O,nt=null,rt=null,tt=0){return qo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,O,nt,rt,tt)},this.initRenderTarget=function(A){ft.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),ct.unbindTexture()},this.resetState=function(){S=0,T=0,C=null,ct.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}}function la(o){let t=2166136261;for(let e=0;e<o.length;e++)t^=o.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function ca(o){let t=o>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function pv(){const o=["WULING","HEHUAN","CHILAI","TAROKO","YUSHAN","NANHU","BILU","SYUESHAN"],t=o[Math.floor(Math.random()*o.length)],e=2800+Math.floor(Math.random()*820);return`${t}-${e}`}const is=.8,ss=.6;class as{perm=new Uint8Array(512);valTable=new Float32Array(256);constructor(t){const e=ca(t),n=new Uint8Array(256);for(let i=0;i<256;i++)n[i]=i,this.valTable[i]=e()*2-1;for(let i=255;i>0;i--){const s=Math.floor(e()*(i+1)),a=n[i];n[i]=n[s],n[s]=a}for(let i=0;i<512;i++)this.perm[i]=n[i&255]}fade(t){return t*t*t*(t*(t*6-15)+10)}lerp(t,e,n){return t+n*(e-t)}grad(t,e,n){const i=t&7,s=i<4?e:n,a=i<4?n:e;return((i&1)!==0?-s:s)+((i&2)!==0?-2*a:2*a)}sample(t,e){const n=Math.floor(t),i=Math.floor(e),s=t-n,a=e-i,r=n&255,l=i&255,c=this.fade(s),h=this.fade(a),p=this.perm,f=p[p[r]+l],u=p[p[r]+l+1],m=p[p[r+1]+l],v=p[p[r+1]+l+1],g=this.lerp(this.grad(f,s,a),this.grad(m,s-1,a),c),d=this.lerp(this.grad(u,s,a-1),this.grad(v,s-1,a-1),c);return this.lerp(g,d,h)*.48}valueWithDeriv(t,e,n){const i=Math.floor(t),s=Math.floor(e),a=t-i,r=e-s,l=i&255,c=s&255,h=this.perm,p=this.valTable,f=p[h[h[l]+c]],u=p[h[h[l+1]+c]],m=p[h[h[l]+c+1]],v=p[h[h[l+1]+c+1]],g=a*a*a*(a*(a*6-15)+10),d=r*r*r*(r*(r*6-15)+10),M=30*a*a*(a*(a-2)+1),y=30*r*r*(r*(r-2)+1),x=f,_=u-f,S=m-f,T=f-u-m+v,C=x+_*g+S*d+T*g*d,b=M*(_+T*d),w=y*(S+T*g);return n?(n.v=C,n.dx=b,n.dy=w,n):{v:C,dx:b,dy:w}}fbm(t,e,n=4,i=2.03,s=.5){let a=0,r=.5,l=0,c=t,h=e;for(let p=0;p<n;p++){a+=r*this.sample(c,h),l+=r;const f=(is*c-ss*h)*i,u=(ss*c+is*h)*i;c=f,h=u,r*=s}return a/l}iqMountainFbm(t,e,n=5,i=.85){let s=0,a=.52,r=0,l=0,c=0,h=t,p=e;const f={v:0,dx:0,dy:0};for(let u=0;u<n;u++){this.valueWithDeriv(h,p,f),l+=f.dx,c+=f.dy;const m=1/(1+i*(l*l+c*c));s+=a*(f.v*.5+.5)*m,r+=a;const v=(is*h-ss*p)*2.04+3.17,g=(ss*h+is*p)*2.04-5.41;h=v,p=g,a*=.49}return it(s/(r||1),0,1)}swissRidged(t,e,n=5,i=.16){let s=0,a=.54,r=0,l=1,c=0,h=0,p=t,f=e;const u={v:0,dx:0,dy:0};for(let m=0;m<n;m++){this.valueWithDeriv(p+i*c,f+i*h,u);const v=Math.abs(u.v);let g=1-v;g=g*g;const d=u.v>=0?1:-1,M=-2*(1-v)*d*a;c+=u.dx*M,h+=u.dy*M;const y=g*l;s+=y*a,r+=a,l=it(y*1.9,.12,1);const x=(is*p-ss*f)*2.06-2.31,_=(ss*p+is*f)*2.06+4.83;p=x,f=_,a*=.48}return it(s/(r||1),0,1)}ridged(t,e,n=4){let i=0,s=.5,a=1,r=1,l=0;for(let c=0;c<n;c++){let h=1-Math.abs(this.sample(t*a,e*a));h=h*h*r,r=Math.min(1,Math.max(0,h*1.85)),i+=h*s,l+=s,a*=2.06,s*=.48}return i/l}erodedMountain(t,e){const n=this.fbm(t*.0021+11.4,e*.0021-7.8,3)*115,i=this.fbm(t*.0021-19.2,e*.0021+23.1,3)*115,s=t+n,a=e+i,r=this.swissRidged(s*.0022,a*.0022,4,.18),l=this.iqMountainFbm(s*.0055+4.3,a*.0055-2.9,3,.9),c=Math.abs(this.sample(s*.0135+1.7,a*.0135-3.4)),h=Math.abs(this.sample(s*.027-6.1,a*.027+8.2)),p=Bt(.28,0,c)*.72+Bt(.22,0,h)*.28,f=this.fbm(s*.032,a*.032,3),u=this.fbm(t*.0095-31.2,e*.0095+14.6,3),m=Bt(.36,.62,u);return{height:r*.72+l*.34-p*.22+f*.08,gully:p,screeScar:m,strata:f}}}function it(o,t,e){return o<t?t:o>e?e:o}function Bt(o,t,e){const n=it((e-o)/(t-o),0,1);return n*n*(3-2*n)}function Ut(o,t,e){return o+(t-o)*e}class mv{ctx=null;isStarted=!1;masterGain=null;ambientGain=null;musicGain=null;engOscA=null;engOscB=null;engFilter=null;engGain=null;tireFilter=null;tireGain=null;windFilter=null;windGain=null;rainFilter=null;rainGain=null;creekFilter=null;creekGain=null;screechFilter=null;screechGain=null;nitroFilter=null;nitroGain=null;padOscs=[];padFilter=null;padGain=null;delayNode=null;chordTimer=0;chordIndex=0;noteTimer=2.4;lastHornAt=0;shedPillarPhase=0;muted=!1;musicEnabled=!0;masterVol=.72;ambientVol=.75;musicVol=.48;vehicleType="coupe";chords=[[146.83,220,277.18,369.99],[123.47,185,277.18,329.63],[98,196,246.94,369.99],[110,164.81,246.94,329.63]];bellScale=[587.33,659.25,739.99,880,987.77,1108.73];unlock(){if(this.isStarted){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,this.isStarted=!0;const n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=3,n.connect(e.destination),this.masterGain=e.createGain(),this.masterGain.gain.value=1e-4,this.masterGain.connect(n),this.ambientGain=e.createGain(),this.ambientGain.gain.value=this.ambientVol,this.ambientGain.connect(this.masterGain),this.musicGain=e.createGain(),this.musicGain.gain.value=this.musicEnabled?this.musicVol:0,this.musicGain.connect(this.masterGain),this.engOscA=e.createOscillator(),this.engOscB=e.createOscillator(),this.engFilter=e.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.frequency.value=240,this.engFilter.Q.value=1.6,this.engGain=e.createGain(),this.engGain.gain.value=.08,this.engOscA.connect(this.engFilter),this.engOscB.connect(this.engFilter),this.engFilter.connect(this.engGain),this.engGain.connect(this.ambientGain),this.engOscA.start(),this.engOscB.start(),this.applyVehicleVoice(this.vehicleType);const i=e.sampleRate*4,s=e.createBuffer(1,i,e.sampleRate),a=s.getChannelData(0);let r=0,l=0,c=0,h=0,p=0,f=0,u=0;for(let w=0;w<i;w++){const R=Math.random()*2-1;r=.99886*r+R*.0555179,l=.99332*l+R*.0750759,c=.969*c+R*.153852,h=.8665*h+R*.3104856,p=.55*p+R*.5329522,f=-.7616*f-R*.016898,a[w]=(r+l+c+h+p+f+u+R*.5362)*.045,u=R*.115926}const m=()=>{const w=e.createBufferSource();return w.buffer=s,w.loop=!0,w.start(),w},v=m();this.tireFilter=e.createBiquadFilter(),this.tireFilter.type="bandpass",this.tireFilter.frequency.value=180,this.tireFilter.Q.value=.85,this.tireGain=e.createGain(),this.tireGain.gain.value=.02,v.connect(this.tireFilter),this.tireFilter.connect(this.tireGain),this.tireGain.connect(this.ambientGain);const g=m();this.windFilter=e.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=520,this.windFilter.Q.value=1.8,this.windGain=e.createGain(),this.windGain.gain.value=.03,g.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.ambientGain);const d=m();this.rainFilter=e.createBiquadFilter(),this.rainFilter.type="highpass",this.rainFilter.frequency.value=1850,this.rainGain=e.createGain(),this.rainGain.gain.value=0,d.connect(this.rainFilter),this.rainFilter.connect(this.rainGain),this.rainGain.connect(this.ambientGain);const M=m();this.creekFilter=e.createBiquadFilter(),this.creekFilter.type="bandpass",this.creekFilter.frequency.value=920,this.creekFilter.Q.value=.75,this.creekGain=e.createGain(),this.creekGain.gain.value=.05,M.connect(this.creekFilter),this.creekFilter.connect(this.creekGain),this.creekGain.connect(this.ambientGain);const y=m();this.screechFilter=e.createBiquadFilter(),this.screechFilter.type="bandpass",this.screechFilter.frequency.value=1750,this.screechFilter.Q.value=7.5,this.screechGain=e.createGain(),this.screechGain.gain.value=0,y.connect(this.screechFilter),this.screechFilter.connect(this.screechGain),this.screechGain.connect(this.ambientGain);const x=m();this.nitroFilter=e.createBiquadFilter(),this.nitroFilter.type="bandpass",this.nitroFilter.frequency.value=680,this.nitroFilter.Q.value=1.3,this.nitroGain=e.createGain(),this.nitroGain.gain.value=0,x.connect(this.nitroFilter),this.nitroFilter.connect(this.nitroGain),this.nitroGain.connect(this.ambientGain),this.padFilter=e.createBiquadFilter(),this.padFilter.type="lowpass",this.padFilter.frequency.value=620,this.padFilter.Q.value=.7,this.padGain=e.createGain(),this.padGain.gain.value=.095,this.delayNode=e.createDelay(1.2),this.delayNode.delayTime.value=.54;const _=e.createGain();_.gain.value=.36;const S=e.createBiquadFilter();S.type="lowpass",S.frequency.value=1400,this.padFilter.connect(this.padGain),this.padGain.connect(this.musicGain),this.padGain.connect(this.delayNode),this.delayNode.connect(S),S.connect(_),_.connect(this.delayNode),S.connect(this.musicGain);const T=this.chords[0];this.padOscs=T.map((w,R)=>{const z=e.createOscillator();z.type=R%2===0?"sine":"triangle",z.frequency.value=w,z.detune.value=(R-1.5)*4.5;const k=e.createGain();return k.gain.value=R===0?.35:.22,z.connect(k),k.connect(this.padFilter),z.start(),z});const C=e.currentTime,b=this.muted?1e-4:this.masterVol;this.masterGain.gain.exponentialRampToValueAtTime(Math.max(1e-4,b),C+1.4)}isActive(){return this.isStarted&&this.ctx!==null&&this.ctx.state==="running"}setVehicleType(t){this.vehicleType=t,this.isStarted&&this.applyVehicleVoice(t)}applyVehicleVoice(t){!this.engOscA||!this.engOscB||(t==="moto"?(this.engOscA.type="sine",this.engOscB.type="triangle"):t==="coach"?(this.engOscA.type="sawtooth",this.engOscB.type="sine"):(this.engOscA.type="triangle",this.engOscB.type="sawtooth"))}setVolumes(t,e,n,i,s){if(this.muted=t,this.musicEnabled=e,this.masterVol=it(n,0,1),this.ambientVol=it(i,0,1),this.musicVol=it(s,0,1),!this.ctx||!this.masterGain||!this.ambientGain||!this.musicGain)return;const a=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:this.masterVol,a,.08),this.ambientGain.gain.setTargetAtTime(this.ambientVol,a,.08),this.musicGain.gain.setTargetAtTime(this.musicEnabled?this.musicVol:0,a,.25)}update(t,e,n,i,s,a=0,r=0,l=0,c=0,h=0,p=0,f=5.6){if(!this.ctx||!this.isStarted||this.ctx.state!=="running")return;const u=this.ctx.currentTime,m=it(e/120,0,1.2),v=Math.max(0,e/3.6),g=it((i-2550)/700,0,1),d=it(h,0,1),M=it(Math.max(r,d*.4),0,1),y=1-it(Math.max(r,d*.72),0,1)*.88,x=it((p-.2)/.8,0,1);if(this.engOscA&&this.engOscB&&this.engFilter&&this.engGain){let _=62+m*92+n*16,S=1.5,T=180+m*420+n*180,C=.065+m*.055+n*.04;this.vehicleType==="moto"?(_=115+m*195+n*24,S=1.498,T=340+m*680,C=.055+m*.05+n*.03):this.vehicleType==="coach"&&(_=44+m*58+n*12,S=2,T=135+m*220+n*95,C=.075+m*.05+n*.035),this.engOscA.frequency.setTargetAtTime(_,u,.08),this.engOscB.frequency.setTargetAtTime(_*S,u,.08),this.engFilter.frequency.setTargetAtTime(T*(1+M*.35),u,.1),this.engFilter.Q.setTargetAtTime(1.6+M*2.4,u,.14),this.engGain.gain.setTargetAtTime(C*(1+M*.32),u,.1)}if(this.tireFilter&&this.tireGain){const _=(140+m*320+M*160)*(1-x*.35),S=m*(.34+M*.2)*(1-x*.32);this.tireFilter.frequency.setTargetAtTime(_,u,.12),this.tireFilter.Q.setTargetAtTime(.85+M*1.4,u,.14),this.tireGain.gain.setTargetAtTime(it(S,0,.52),u,.12)}if(this.windFilter&&this.windGain){let _=0;d>.05&&v>1&&(this.shedPillarPhase+=v/Math.max(3.5,f)*t*Math.PI*2,_=Math.sin(this.shedPillarPhase)*d*it(v/22,.25,1));const S=(340+m*520+g*260)*(1+_*.14),T=(.04+g*.085+m*m*.2)*y*(1+_*.18);this.windFilter.frequency.setTargetAtTime(S,u,.12),this.windGain.gain.setTargetAtTime(Math.max(0,T),u,.12)}if(this.rainGain&&this.rainGain.gain.setTargetAtTime(s*.38*y,u,.24),this.creekFilter&&this.creekGain){const _=780+a*640+Math.sin(u*1.4)*65,S=(.065+a*.28)*y;this.creekFilter.frequency.setTargetAtTime(_,u,.16),this.creekGain.gain.setTargetAtTime(S,u,.18)}if(this.screechFilter&&this.screechGain){const _=it(l,0,1),S=1480+_*640+Math.sin(u*24)*95;this.screechFilter.frequency.setTargetAtTime(S,u,.06),this.screechGain.gain.setTargetAtTime(_*.26*(1+r*.3),u,.06)}if(this.nitroFilter&&this.nitroGain){const _=it(c,0,1.35);this.nitroFilter.frequency.setTargetAtTime(520+_*680,u,.08),this.nitroGain.gain.setTargetAtTime(_*.22,u,.08)}if(this.musicEnabled&&!this.muted&&this.padOscs.length>0&&this.padFilter){if(this.chordTimer+=t,this.chordTimer>9.5){this.chordTimer=0,this.chordIndex=(this.chordIndex+1)%this.chords.length;const S=this.chords[this.chordIndex];for(let T=0;T<this.padOscs.length;T++)this.padOscs[T].frequency.setTargetAtTime(S[T],u,1.6)}const _=480+Math.sin(u*.22)*180+g*220;this.padFilter.frequency.setTargetAtTime(_,u,.4),this.noteTimer-=t,this.noteTimer<=0&&(this.noteTimer=3.2+Math.random()*4.5,this.triggerAlpineNote())}}triggerAlpineNote(){if(!this.ctx||!this.delayNode||!this.musicGain)return;const t=this.ctx.currentTime,e=this.bellScale[Math.floor(Math.random()*this.bellScale.length)],n=this.ctx.createOscillator();n.type="sine",n.frequency.value=e;const i=this.ctx.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.065,t+.04),i.gain.exponentialRampToValueAtTime(1e-4,t+3.4),n.connect(i),i.connect(this.delayNode),i.connect(this.musicGain),n.start(t),n.stop(t+3.6)}playHorn(){if(!this.ctx||!this.ambientGain||this.muted)return;const t=this.ctx.currentTime;if(t-this.lastHornAt<1.1)return;this.lastHornAt=t;const e=this.ctx.createBiquadFilter();e.type="bandpass",e.frequency.value=980,e.Q.value=1.4;const n=this.ctx.createGain();n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(.16,t+.025),n.gain.setValueAtTime(.16,t+.24),n.gain.exponentialRampToValueAtTime(1e-4,t+.36),e.connect(n),n.connect(this.ambientGain);for(const i of[415.3,523.25]){const s=this.ctx.createOscillator();s.type="sawtooth",s.frequency.value=i,s.connect(e),s.start(t),s.stop(t+.38)}}playBoostIgnition(t){if(!this.ctx||!this.ambientGain||this.muted)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type=t==="cww"||t==="nitro"?"sawtooth":"triangle";const i=t==="cww"?180:t==="nitro"?150:210,s=t==="cww"?880:t==="nitro"?660:t==="super_mini"?540:420,a=t==="cww"||t==="nitro"?.45:.26;n.frequency.setValueAtTime(i,e),n.frequency.exponentialRampToValueAtTime(s,e+a*.72);const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(600,e),r.frequency.exponentialRampToValueAtTime(2800,e+a*.65);const l=this.ctx.createGain(),c=t==="cww"?.17:t==="nitro"?.14:.1;l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(c,e+.03),l.gain.exponentialRampToValueAtTime(1e-4,e+a),n.connect(r),r.connect(l),l.connect(this.ambientGain),n.start(e),n.stop(e+a+.04)}playNitroCharged(){if(!this.ctx||!this.ambientGain||this.muted)return;const t=this.ctx.currentTime;[880,1318.5].forEach((n,i)=>{const s=this.ctx.createOscillator();s.type="sine",s.frequency.value=n;const a=this.ctx.createGain(),r=t+i*.07;a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(.11,r+.015),a.gain.exponentialRampToValueAtTime(1e-4,r+.28),s.connect(a),a.connect(this.ambientGain),s.start(r),s.stop(r+.3)})}dispose(){this.ctx&&(this.ctx.close(),this.ctx=null)}}class gv{keys=new Set;callbacks;canvas;isDragging=!1;lastPointerX=0;lastPointerY=0;prevGamepadButtons=[];touchSteer=0;touchThrottle=0;touchBrake=0;constructor(t,e){this.canvas=t,this.callbacks=e,this.bindEvents()}triggerTouchNitro(){}bindEvents(){window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("blur",this.handleBlur),this.canvas.addEventListener("pointerdown",this.handlePointerDown),window.addEventListener("pointermove",this.handlePointerMove),window.addEventListener("pointerup",this.handlePointerUp),this.canvas.addEventListener("wheel",this.handleWheel,{passive:!0})}isTypingInInput(t){if(!(t instanceof HTMLElement))return!1;const e=t.tagName;return e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||t.isContentEditable}handleKeyDown=t=>{if(this.isTypingInInput(t.target)){t.key==="Escape"&&(t.target.blur(),this.callbacks.onCloseDrawer());return}this.callbacks.onFirstInteraction();const e=t.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&t.preventDefault(),!t.repeat)switch(e){case"KeyE":this.callbacks.onToggleAutosteer();break;case"KeyC":this.callbacks.onCycleCamera();break;case"KeyL":this.callbacks.onCycleHeadlights();break;case"KeyH":this.callbacks.onToggleHud();break;case"KeyR":this.callbacks.onResetRoad();break;case"KeyM":this.callbacks.onToggleMap();break;case"KeyN":this.callbacks.onToggleMute();break;case"KeyQ":case"Equal":this.callbacks.onAdjustCruise(5);break;case"KeyZ":case"Minus":this.callbacks.onAdjustCruise(-5);break;case"Slash":t.shiftKey&&this.callbacks.onToggleHelp();break;case"Escape":this.callbacks.onCloseDrawer();break;case"Digit1":case"Digit2":case"Digit3":case"Digit4":case"Digit5":this.callbacks.onQuickLightingPreset(Number(e.slice(5))-1);break}this.keys.add(e)};handleKeyUp=t=>{this.keys.delete(t.code)};handleBlur=()=>{this.keys.clear(),this.isDragging=!1,this.callbacks.onPointerUp()};handlePointerDown=t=>{this.callbacks.onFirstInteraction(),t.button===0&&(this.isDragging=!0,this.lastPointerX=t.clientX,this.lastPointerY=t.clientY)};handlePointerMove=t=>{if(!this.isDragging)return;const e=t.clientX-this.lastPointerX,n=t.clientY-this.lastPointerY;this.lastPointerX=t.clientX,this.lastPointerY=t.clientY,this.callbacks.onPointerDrag(e,n)};handlePointerUp=()=>{this.isDragging&&(this.isDragging=!1,this.callbacks.onPointerUp())};handleWheel=t=>{this.callbacks.onWheel(t.deltaY)};getDrivingInput(){let t=this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0,e=this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0,n=0;(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(n-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(n+=1);let i=this.keys.has("Space");const s=!1,a=!1;Math.abs(this.touchSteer)>.01&&(n=this.touchSteer),this.touchThrottle>t&&(t=this.touchThrottle),this.touchBrake>e&&(e=this.touchBrake);const l=(navigator.getGamepads?navigator.getGamepads():[]).find(c=>c&&c.connected);if(l){const h=Math.abs(l.axes[0]??0)>.14?l.axes[0]:0;Math.abs(h)>Math.abs(n)&&(n=h);const p=l.buttons[7]?.value??0,f=l.buttons[6]?.value??0;p>t&&(t=p),f>e&&(e=f),l.buttons[0]?.pressed&&(i=!0);const u=(m,v)=>{const g=!!l.buttons[m]?.pressed;g&&!this.prevGamepadButtons[m]&&(this.callbacks.onFirstInteraction(),v()),this.prevGamepadButtons[m]=g};u(3,()=>this.callbacks.onCycleCamera()),u(2,()=>this.callbacks.onToggleAutosteer()),u(1,()=>this.callbacks.onCycleHeadlights())}return{throttle:t,brake:e,steer:n,handbrake:i,drift:s,nitro:a}}dispose(){window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("blur",this.handleBlur),this.canvas.removeEventListener("pointerdown",this.handlePointerDown),window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerup",this.handlePointerUp),this.canvas.removeEventListener("wheel",this.handleWheel)}}const Tn=`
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
`,ha=`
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
`;function vv(o=2800){const i=new Float32Array(o*2*3),s=new Float32Array(o*2*3);let a=51337;const r=()=>(a=a*1664525+1013904223>>>0,a/4294967296);for(let f=0;f<o;f++){const u=(r()-.5)*68,m=(r()-.5)*44,v=(r()-.5)*68,g=.72+r()*.65,d=r(),M=f*6;i[M]=u,i[M+1]=m,i[M+2]=v,i[M+3]=u,i[M+4]=m,i[M+5]=v,s[M]=g,s[M+1]=0,s[M+2]=d,s[M+3]=g,s[M+4]=1,s[M+5]=d}const l=new Ie;l.setAttribute("position",new ce(i,3)),l.setAttribute("aRainSeed",new ce(s,3));const c={uTime:{value:0},uOpacity:{value:0},uColor:{value:new W("#cfe0ec")},uWindVec:{value:new D(-4.2,-36,-2.5)}},h=new on({transparent:!0,depthWrite:!1,uniforms:c,vertexShader:`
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
    `}),p=new Ud(l,h);return p.frustumCulled=!1,p.visible=!1,p.renderOrder=10,{mesh:p,uniforms:c,dispose:()=>{l.dispose(),h.dispose()}}}function Uc(o=2e3){const i=new Float32Array(o*3),s=new Float32Array(o*4);let a=88173;const r=()=>(a=a*1664525+1013904223>>>0,a/4294967296);for(let f=0;f<o;f++)i[f*3]=(r()-.5)*62,i[f*3+1]=(r()-.5)*38,i[f*3+2]=(r()-.5)*62,s[f*4]=.7+r()*.6,s[f*4+1]=2.6+r()*3.8,s[f*4+2]=r()*Math.PI*2,s[f*4+3]=.9+r()*1.9;const l=new Ie;l.setAttribute("position",new ce(i,3)),l.setAttribute("aSnowSeed",new ce(s,4));const c={uTime:{value:0},uOpacity:{value:0},uColor:{value:new W("#eef5fb")},uWindVec:{value:new D(-1.8,-4,-.9)},uPointScale:{value:36}},h=new on({transparent:!0,depthWrite:!1,uniforms:c,vertexShader:`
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
    `}),p=new zd(l,h);return p.frustumCulled=!1,p.visible=!1,p.renderOrder=11,{mesh:p,uniforms:c,dispose:()=>{l.dispose(),h.dispose()}}}function xv(){const o=new Ph,t=new gl(-1,1,1,-1,0,1),e={uTime:{value:0},uRainIntensity:{value:0},uSnowIntensity:{value:0},uMistIntensity:{value:0},uSpeedFactor:{value:.4},uAspect:{value:16/9},uFogTint:{value:new W("#9ab0be")},uHeadlightGlow:{value:0}},n=new Ge(2,2),i=new on({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:`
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

      ${Tn}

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
    `}),s=new ht(n,i);return o.add(s),{scene:o,camera:t,uniforms:e,dispose:()=>{n.dispose(),i.dispose()}}}const to=[{id:"snow-pearl",name:"雪白珍珠",hex:"#EDEFF2",metalness:.25,roughness:.24},{id:"wuling-slate",name:"武嶺岩灰",hex:"#4B555E",metalness:.55,roughness:.28},{id:"fir-emerald",name:"冷杉墨綠",hex:"#234234",metalness:.45,roughness:.26},{id:"dawn-copper",name:"晨曦銅金",hex:"#B4693E",metalness:.58,roughness:.25},{id:"darksky-navy",name:"暗空深藍",hex:"#1F314D",metalness:.52,roughness:.25}],rs={low:{id:"low",label:"流暢",maxDpr:1,shadowMapSize:512,shadowsEnabled:!1,chunksAhead:8,chunksBehind:2,treeMultiplier:.48,grassMultiplier:.42,cloudPuffs:18,terrainCols:28,terrainRows:12,snowFlakes:900,snowShedShadows:!1},balanced:{id:"balanced",label:"平衡",maxDpr:1.25,shadowMapSize:2048,shadowsEnabled:!0,chunksAhead:10,chunksBehind:2,treeMultiplier:.85,grassMultiplier:.8,cloudPuffs:28,terrainCols:36,terrainRows:14,snowFlakes:2e3,snowShedShadows:!0},ultra:{id:"ultra",label:"極致",maxDpr:1.5,shadowMapSize:2048,shadowsEnabled:!0,chunksAhead:13,chunksBehind:3,treeMultiplier:1.15,grassMultiplier:1.15,cloudPuffs:44,terrainCols:44,terrainRows:18,snowFlakes:3400,snowShedShadows:!0}};class Mv{mode="chase";baseFov=62;currentPos=new D;currentLook=new D;initialized=!1;orbitYaw=.42;orbitPitch=.24;orbitDistance=7.4;chaseGlanceYaw=0;chaseGlancePitch=0;isPointerDragging=!1;smoothedTunnelBlend=0;smoothedShedBlend=0;tmpPos=new D;tmpLook=new D;tmpUp=new D(0,1,0);setMode(t,e){this.mode=t,e.setCockpitViewMode(t==="cockpit"),t==="orbit"&&(this.orbitDistance=e.type==="coach"?13.5:e.type==="moto"?5.6:7.4),this.initialized=!1}cycleMode(t){const e=["chase","cockpit","hood","orbit"],n=e[(e.indexOf(this.mode)+1)%e.length];return this.setMode(n,t),n}onPointerDrag(t,e){this.isPointerDragging=!0;const n=.0052;this.mode==="orbit"?(this.orbitYaw-=t*n,this.orbitPitch=it(this.orbitPitch+e*n,.06,1.15)):this.mode==="chase"&&(this.chaseGlanceYaw=it(this.chaseGlanceYaw-t*n,-1.6,1.6),this.chaseGlancePitch=it(this.chaseGlancePitch+e*n,-.18,.65))}onPointerUp(){this.isPointerDragging=!1}onWheel(t){this.mode==="orbit"&&(this.orbitDistance=it(this.orbitDistance+t*.006,3.6,22))}snapToTarget(){this.initialized=!1}update(t,e,n,i,s){const a=Math.min(t,.05),r=Math.abs(s.speedMs)*3.6,l=it((r-45)*.085,0,9),c=(s.nitroTimer>.01?11.5:0)+(s.miniBoostTimer>.01?5.5:0)+(s.cwwBoostActive?4.5:0),h=this.mode==="orbit"?0:l+c,p=this.baseFov+h;if(Math.abs(n.fov-p)>.02&&(n.fov=Ut(n.fov,p,1-Math.exp(-7.5*a)),n.updateProjectionMatrix()),!this.isPointerDragging&&this.mode==="chase"){const _=Math.exp(-3.2*a);this.chaseGlanceYaw*=_,this.chaseGlancePitch*=_}if(i.root.updateMatrixWorld(!0),this.mode==="cockpit"){this.tmpPos.copy(i.cockpitAnchor);const _=Math.sin(e*26)*.0022*it(r/80,0,1);this.tmpPos.y+=_,i.bodyGroup.localToWorld(this.tmpPos);const S=it(s.roadSample.curvature*140,-2.8,2.8);this.tmpLook.set(i.cockpitAnchor.x+S,i.cockpitAnchor.y-.18,i.cockpitAnchor.z-22),i.bodyGroup.localToWorld(this.tmpLook),n.position.copy(this.tmpPos);const T=i.type==="moto"?.42:.25;this.tmpUp.set(0,1,0).applyAxisAngle(new D(0,0,1),s.bodyRoll*T),this.tmpUp.applyQuaternion(s.quaternion).normalize(),n.up.copy(this.tmpUp),n.lookAt(this.tmpLook);return}if(n.up.set(0,1,0),this.mode==="hood"){this.tmpPos.copy(i.hoodAnchor),i.bodyGroup.localToWorld(this.tmpPos);const _=it(s.roadSample.curvature*160,-3.5,3.5);this.tmpLook.set(_,i.hoodAnchor.y-.2,i.hoodAnchor.z-26),i.bodyGroup.localToWorld(this.tmpLook),n.position.copy(this.tmpPos),n.lookAt(this.tmpLook);return}const u=s.roadSample.tunnelFactor>.05||s.roadSample.portalDist>-16?1:0,m=s.roadSample.snowShedFactor>.05?1:0;this.smoothedTunnelBlend=Ut(this.smoothedTunnelBlend,u,1-Math.exp(-5.5*a)),this.smoothedShedBlend=Ut(this.smoothedShedBlend,m,1-Math.exp(-5.5*a));const v=Math.max(this.smoothedTunnelBlend,this.smoothedShedBlend),g=Ut(4.9,4.75,this.smoothedShedBlend);if(this.mode==="orbit"){const _=s.position.clone().add(new D(0,i.type==="coach"?1.85:.95,0)),S=-s.roadSample.heading+this.orbitYaw,T=Ut(this.orbitDistance,Math.min(this.orbitDistance,6.4),v),C=Ut(this.orbitPitch,Math.min(this.orbitPitch,.24),v),b=Math.cos(C)*T,w=Math.sin(C)*T;if(this.tmpPos.set(_.x+Math.sin(S)*b,_.y+w,_.z+Math.cos(S)*b),v>.15){const R=s.roadSample.position.y+Math.min(4.85,g);this.tmpPos.y>R&&(this.tmpPos.y=Ut(this.tmpPos.y,R,v))}if(this.tmpLook.copy(_),!this.initialized)this.currentPos.copy(this.tmpPos),this.currentLook.copy(this.tmpLook),this.initialized=!0;else{const R=1-Math.exp(-10*a);this.currentPos.lerp(this.tmpPos,R),this.currentLook.lerp(this.tmpLook,R)}n.position.copy(this.currentPos),n.lookAt(this.currentLook);return}const d=i.chaseOffset.clone(),M=(s.nitroTimer>.01?.95:0)+(s.cwwBoostActive?.45:0);if(d.z+=M,v>.01){const _=i.type==="coach"?4.2:2.35,S=i.type==="coach"?9.6:6.2;d.y=Ut(d.y,Math.min(d.y,_),v),d.z=Ut(d.z,Math.min(d.z,S),v)}if(Math.abs(this.chaseGlanceYaw)>.001||Math.abs(this.chaseGlancePitch)>.001){const _=d.length(),S=Math.asin(it(d.y/_,-.9,.9)),T=it(S+this.chaseGlancePitch,.08,Ut(.95,.25,v));d.set(Math.sin(this.chaseGlanceYaw)*Math.cos(T)*_,Math.sin(T)*_,Math.cos(this.chaseGlanceYaw)*Math.cos(T)*_)}const y=it(-s.roadSample.curvature*58,-1.35,1.35)*(1-v*.78),x=it(-s.driftSlipAngle*2.15,-1.35,1.35)*(1-v*.72);if(d.x+=y+x,s.nitroTimer>.01||s.miniBoostTimer>.01){const _=s.cwwBoostActive?.052:s.nitroTimer>.01?.036:.02;d.x+=Math.sin(e*58)*_,d.y+=Math.cos(e*73)*_*.7}if(this.tmpPos.copy(d).applyQuaternion(s.travelQuaternion).add(s.position),v>.2){const _=s.roadSample.position.y+g;this.tmpPos.y>_&&(this.tmpPos.y=Ut(this.tmpPos.y,_,v))}if(this.tmpLook.copy(i.chaseLookOffset),this.tmpLook.x+=it(s.roadSample.curvature*140,-3,3)+s.driftSlipAngle*2.2,this.tmpLook.applyQuaternion(s.travelQuaternion).add(s.position),!this.initialized)this.currentPos.copy(this.tmpPos),this.currentLook.copy(this.tmpLook),this.initialized=!0;else{const _=1-Math.exp(-8.5*a),S=1-Math.exp(-11*a);this.currentPos.lerp(this.tmpPos,_),this.currentLook.lerp(this.tmpLook,S)}n.position.copy(this.currentPos),n.lookAt(this.currentLook)}}function kc(o,t,e){const n=to.find(i=>i.id===t)??to[0];return o==="moto"?wv(n,e):o==="coach"?Sv(n,e):yv(n,e)}function xl(o){const t=document.createElement("canvas");t.width=512,t.height=192;const e=t.getContext("2d"),n=new Te(t);n.colorSpace=nn;let i="";const s=(a,r,l,c,h)=>{const p=Math.round(a),f=Math.round(r),u=Math.round(c*12),m=`${p}|${f}|${l?1:0}|${u}|${h?1:0}`;if(m===i)return;i=m,e.fillStyle="#090d10",e.fillRect(0,0,512,192),e.strokeStyle="rgba(220, 232, 236, 0.14)",e.lineWidth=3,e.beginPath(),e.roundRect(8,8,496,176,36),e.stroke();const v=(g,d,M,y,x)=>{e.strokeStyle="rgba(255,255,255,0.12)",e.lineWidth=10,e.lineCap="round",e.beginPath(),e.arc(g,d,M,Math.PI*.78,Math.PI*2.22),e.stroke(),e.strokeStyle=x,e.beginPath(),e.arc(g,d,M,Math.PI*.78,Math.PI*(.78+1.44*Math.min(1,Math.max(0,y)))),e.stroke()};v(118,102,54,a/145,o),v(394,102,54,.18+c*.82,"#69b87a"),e.fillStyle="#f2f4f2",e.textAlign="center",e.textBaseline="middle",e.font='600 44px "Barlow Semi Condensed", sans-serif',e.fillText(String(p),118,96),e.fillStyle="#9aa8ae",e.font='500 15px "Barlow", sans-serif',e.fillText("KM/H",118,130),e.fillStyle="#f2f4f2",e.font='600 32px "Barlow Semi Condensed", sans-serif',e.fillText(String(f),394,96),e.fillStyle="#9aa8ae",e.font='500 15px "Barlow", sans-serif',e.fillText("ALT M",394,128),e.fillStyle="#8fa0a8",e.font='600 16px "Barlow", sans-serif',e.fillText("台14甲 · WULING",256,56),l?(e.fillStyle="rgba(232, 168, 37, 0.18)",e.strokeStyle="#e8a825",e.lineWidth=2,e.beginPath(),e.roundRect(190,82,132,34,17),e.fill(),e.stroke(),e.fillStyle="#f5c242",e.font='600 15px "Barlow", sans-serif',e.fillText("AUTOSTEER",256,100)):(e.fillStyle="rgba(240, 244, 242, 0.08)",e.beginPath(),e.roundRect(198,82,116,34,17),e.fill(),e.fillStyle="#a9b4b8",e.font='500 15px "Barlow", sans-serif',e.fillText("MANUAL",256,100)),e.fillStyle=h?"#64b8ff":"rgba(255,255,255,0.22)",e.font='600 14px "Barlow", sans-serif',e.fillText(h?"HEADLIGHTS ON":"LIGHTS AUTO",256,146),n.needsUpdate=!0};return s(0,3e3,!0,.3,!1),{texture:n,update:s}}function qh(o,t="#f4f5f2",e="#161a1e"){const n=document.createElement("canvas");n.width=256,n.height=96;const i=n.getContext("2d");i.fillStyle=t,i.fillRect(0,0,256,96),i.strokeStyle="#20262b",i.lineWidth=5,i.strokeRect(4,4,248,88),i.fillStyle=e,i.font='700 48px "Barlow Semi Condensed", sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(o,128,52);const s=new Te(n);return s.colorSpace=nn,s}function na(o,t,e,n){const i=new pe,s=new Se(o,o,t,24);s.rotateZ(Math.PI*.5);const a=new ht(s,e);a.castShadow=!0;const r=new Se(o*.64,o*.64,t+.015,16);r.rotateZ(Math.PI*.5);const l=new ht(r,n),c=new Ct(t+.024,o*1.12,o*.14);for(let h=0;h<3;h++){const p=new ht(c,e);p.rotation.x=h/3*Math.PI,i.add(p)}return i.add(a,l),i}function Ml(o,t,e,n,i){const s=new Af(16773590,0,110,Math.PI*.27,.58,1.35);s.position.set(0,1.05,-1.8);const a=new Ve;a.position.set(0,-1.4,-28),o.add(s,a),s.target=a;const r=new Ge(n*.85,i*.72);r.rotateX(-Math.PI*.5);const l=new Ni({map:t.headlightBeam,color:new W("#ffe8be"),transparent:!0,opacity:0,blending:us,depthWrite:!1}),c=new ht(r,l);c.position.set(0,.22,-i*.36-1.55),c.renderOrder=4,o.add(c);const h=new jo({map:t.lightGlow,color:new W("#fff2d4"),transparent:!0,opacity:0,blending:us,depthWrite:!1});for(const p of e){const f=new ks(h);f.position.copy(p),f.scale.set(.85,.85,.85),o.add(f)}return{spot:s,beamMat:l,spriteMat:h,dispose:()=>{r.dispose(),l.dispose(),h.dispose()}}}function yv(o,t){const e=new pe,n=new pe,i=new pe,s=new pe;e.add(n),n.add(i,s);const a=new kt({color:new W(o.hex),metalness:o.metalness,roughness:o.roughness}),r=new kt({color:"#171b1f",roughness:.55,metalness:.25}),l=new kt({color:"#1b242c",roughness:.1,metalness:.82,transparent:!0,opacity:.88}),c=new kt({color:"#1d2023",roughness:.86,metalness:.05}),h=new kt({color:"#cfd5dc",roughness:.26,metalness:.84}),p=new kt({color:"#ffffff",emissive:"#fff3d6",emissiveIntensity:.6,roughness:.15}),f=new kt({color:"#9c1616",emissive:"#ff2424",emissiveIntensity:.45,roughness:.2}),u=new xs;u.moveTo(-2.06,.34),u.lineTo(-2.12,.88),u.quadraticCurveTo(-1.85,.96,-1.1,.95),u.lineTo(.88,.92),u.quadraticCurveTo(1.6,.84,2.08,.64),u.quadraticCurveTo(2.18,.52,2.12,.32),u.lineTo(-2.06,.34);const m=new Li(u,{depth:1.72,bevelEnabled:!0,bevelThickness:.09,bevelSize:.07,bevelSegments:4});m.translate(0,0,-.86),m.rotateY(Math.PI*.5);const v=new ht(m,a);v.castShadow=!0,v.receiveShadow=!0,i.add(v);const g=new xs;g.moveTo(-1.62,.92),g.quadraticCurveTo(-.88,1.35,-.15,1.36),g.quadraticCurveTo(.38,1.34,.86,.92),g.lineTo(-1.62,.92);const d=new Li(g,{depth:1.24,bevelEnabled:!0,bevelThickness:.1,bevelSize:.06,bevelSegments:4});d.translate(0,0,-.62),d.rotateY(Math.PI*.5);const M=new ht(d,a);M.castShadow=!0,i.add(M);const y=new ht(new Ct(1.44,.28,.24),r);y.position.set(0,.38,2.14);const x=new ht(new Ct(1.82,.18,3.85),r);x.position.set(0,.32,.02),i.add(y,x);const _=new ht(new Ge(1.12,.62),l);_.position.set(0,1.15,1.26),_.rotation.x=-.96,i.add(_);const S=new ht(new Ge(1.16,.68),l);S.position.set(0,1.14,-.62),S.rotation.x=-.88,S.rotation.y=Math.PI,i.add(S);for(const j of[-1,1]){const I=new ht(new Ge(1.52,.29),l);I.position.set(j*.725,1.12,.18),I.rotation.y=j*Math.PI*.5,i.add(I)}for(const j of[-1,1]){const I=new ht(new Ct(.22,.055,.12),r);I.position.set(j*.94,.96,-.52);const $=new ht(new Ct(.18,.11,.15),a);$.position.set(j*1.03,.98,-.5),i.add(I,$)}for(const j of[-1,1]){const I=new ht(new Ct(.42,.085,.12),p);I.position.set(j*.64,.68,-2.14),I.rotation.y=j*-.18,i.add(I)}const T=new ht(new Ct(1.66,.14,.08),r);T.position.set(0,.82,2.2),i.add(T);for(const j of[-1,1]){const I=new ht(new Ct(.52,.085,.05),f);I.position.set(j*.54,.82,2.23),i.add(I)}const C=new ht(new Se(.055,.055,.03,16),h);C.rotation.x=Math.PI*.5,C.position.set(0,.82,2.24),i.add(C);const b=qh("TW-3275","#f5d238","#15181c"),w=new kt({map:b,roughness:.42}),R=new ht(new Ge(.54,.19),w);R.position.set(0,.57,2.245),i.add(R);const z=[],k=[],N=[{x:-.89,z:-1.34,front:!0},{x:.89,z:-1.34,front:!0},{x:-.9,z:1.32,front:!1},{x:.9,z:1.32,front:!1}];for(const j of N){const I=new pe;I.position.set(j.x,.35,j.z);const $=na(.35,.24,c,h);I.add($),n.add(I),j.front&&z.push(I),k.push($)}const B=xl("#5bc4f5"),G=new kt({color:"#15191d",roughness:.78}),et=new ht(new Ct(1.56,.34,.52),G);et.position.set(0,.82,-.78),s.add(et);const H=new ht(new Ct(1.52,.06,1.05),a);H.position.set(0,.85,-1.55),H.rotation.x=.08,s.add(H);const at=new Ni({map:B.texture}),K=new ht(new Ge(.42,.155),at);K.position.set(-.34,.95,-.62),K.rotation.x=-.18,s.add(K);const Y=new pe;Y.position.set(-.34,.92,-.36),Y.rotation.x=-.34;const mt=new ht(new eo(.165,.02,10,28),r),xt=new ht(new Se(.05,.05,.035,14),r);xt.rotation.x=Math.PI*.5;const V=new ht(new Ct(.3,.028,.02),h),st=new ht(new Ct(.032,.14,.02),h);st.position.y=-.08,Y.add(mt,xt,V,st),s.add(Y);for(const j of[-1,1]){const I=new ht(new Ct(.065,.58,.075),r);I.position.set(j*.74,1.15,-.58),I.rotation.x=.62,I.rotation.z=j*.14,s.add(I)}s.visible=!1;const J=Ml(n,t,[new D(-.64,.66,-2.2),new D(.64,.66,-2.2)],7.8,38);return{type:"coupe",root:e,bodyGroup:n,cockpitGroup:s,exteriorGroup:i,steeringWheel:Y,frontWheelPivots:z,spinningWheels:k,cockpitAnchor:new D(-.34,1.13,.04),hoodAnchor:new D(0,1.14,-.92),chaseOffset:new D(0,2.25,5.75),chaseLookOffset:new D(0,1.05,-8),halfWidth:1.02,setPaint:j=>{a.color.set(j.hex),a.metalness=j.metalness,a.roughness=j.roughness},setLights:(j,I,$)=>{const gt=j?1:0,Rt=Math.max(0,($-.32)/.68);p.emissiveIntensity=j?2.1:.2,J.spot.intensity=gt*(10+Rt*54),J.beamMat.opacity=gt*Rt*.16,J.spriteMat.opacity=gt*(.18+Rt*.42),f.emissiveIntensity=I?2.8:j?.95+Rt*.75:.22},updateDashboard:B.update,setCockpitViewMode:j=>{s.visible=j,i.visible=!j},dispose:()=>{J.dispose(),B.texture.dispose(),b.dispose()}}}function wv(o,t){const e=new pe,n=new pe,i=new pe,s=new pe;e.add(n),n.add(i,s);const a=new kt({color:new W(o.hex),metalness:o.metalness,roughness:o.roughness}),r=new kt({color:"#14181c",roughness:.48,metalness:.35}),l=new kt({color:"#121820",roughness:.08,metalness:.85,transparent:!0,opacity:.9}),c=new kt({color:"#1b1e21",roughness:.86}),h=new kt({color:"#d7dce2",roughness:.28,metalness:.82}),p=new kt({color:"#ffffff",emissive:"#fff4da",emissiveIntensity:.8}),f=new kt({color:"#9e1616",emissive:"#ff2626",emissiveIntensity:.5}),u=new xs;u.moveTo(-.96,.46),u.lineTo(-1.08,.96),u.quadraticCurveTo(-.68,1.06,-.12,1.38),u.quadraticCurveTo(.48,1.44,.92,.96),u.quadraticCurveTo(1.22,.72,1.15,.44),u.lineTo(-.96,.46);const m=new Li(u,{depth:.44,bevelEnabled:!0,bevelThickness:.15,bevelSize:.09,bevelSegments:4});m.translate(0,0,-.22),m.rotateY(Math.PI*.5);const v=m.attributes.position;for(let at=0;at<v.count;at++){const K=v.getZ(at);if(K>.2){const Y=1-Math.min(.42,(K-.2)*.36);v.setX(at,v.getX(at)*Y)}}m.computeVertexNormals();const g=new ht(m,a);g.castShadow=!0,i.add(g);const d=new Di(.42,18,14);d.scale(.88,1.04,1.52);const M=new ht(d,l);M.position.set(0,1.18,-.16),i.add(M);const y=new ht(new Ct(.3,.1,.08),p);y.position.set(0,.76,-1.24);const x=new ht(new Ct(.24,.46,.08),r);x.position.set(0,.76,1.15);const _=new ht(new Ct(.22,.1,.05),f);_.position.set(0,.94,1.19),i.add(y,x,_);const S=new pe;S.position.set(0,.34,-.84);const T=na(.34,.19,c,h);S.add(T);const C=na(.35,.24,c,h);C.position.set(0,.35,.82),n.add(S,C);const b=xl("#38c7f4"),w=new kt({color:"#252c34",roughness:.45,metalness:.38}),R=new ht(new Ct(.76,.24,.22),w);R.position.set(0,.995,-.88),R.rotation.x=-.24,s.add(R);const z=new ht(new Ct(.72,.032,.18),w);z.position.set(0,1.115,-.84),z.rotation.x=-.14,s.add(z);const k=new Ni({map:b.texture}),N=new ht(new Ge(.56,.21),k);N.position.set(0,1.03,-.755),N.rotation.x=-.2,s.add(N);const B=new kt({color:"#88a8be",emissive:"#3b5266",emissiveIntensity:.32,roughness:.08,metalness:.88});for(const at of[-1,1]){const K=new ht(new Ct(.32,.032,.045),w);K.position.set(at*.46,.99,-.82),K.rotation.z=at*.34;const Y=new ht(new Ct(.19,.105,.038),w);Y.position.set(at*.62,1.075,-.8),Y.rotation.y=at*-.18;const mt=new ht(new Ge(.16,.08),B);mt.position.set(at*.62,1.075,-.778),mt.rotation.y=at*-.18,s.add(K,Y,mt)}const G=new pe;G.position.set(0,.84,-.64);const et=new ht(new Se(.018,.018,.56,10),w);et.rotation.z=Math.PI*.5,G.add(et),s.add(G),s.visible=!1;const H=Ml(n,t,[new D(0,.76,-1.3)],6.6,40);return{type:"moto",root:e,bodyGroup:n,cockpitGroup:s,exteriorGroup:i,steeringWheel:G,frontWheelPivots:[S],spinningWheels:[T,C],cockpitAnchor:new D(0,1.21,-.1),hoodAnchor:new D(0,1.12,-.85),chaseOffset:new D(0,1.85,4.35),chaseLookOffset:new D(0,.92,-8),halfWidth:.62,setPaint:at=>{a.color.set(at.hex),a.metalness=at.metalness,a.roughness=at.roughness},setLights:(at,K,Y)=>{const mt=at?1:0,xt=Math.max(0,(Y-.32)/.68);p.emissiveIntensity=at?2.2:.2,H.spot.intensity=mt*(12+xt*56),H.beamMat.opacity=mt*xt*.16,H.spriteMat.opacity=mt*(.2+xt*.42),f.emissiveIntensity=K?2.8:at?1+xt*.7:.22},updateDashboard:b.update,setCockpitViewMode:at=>{s.visible=at,i.visible=!at},dispose:()=>{H.dispose(),b.texture.dispose()}}}function Sv(o,t){const e=new pe,n=new pe,i=new pe,s=new pe;e.add(n),n.add(i,s);const a=new kt({color:new W(o.hex),metalness:o.metalness*.7,roughness:o.roughness+.06}),r=new kt({color:"#1a1f24",roughness:.55}),l=new kt({color:"#1b2024",emissive:"#f5b868",emissiveIntensity:0,roughness:.1,metalness:.75}),c=new kt({color:"#1d2023",roughness:.88}),h=new kt({color:"#cfd6dc",roughness:.3,metalness:.8}),p=new kt({color:"#ffffff",emissive:"#fff2d0",emissiveIntensity:.6}),f=new kt({color:"#9c1616",emissive:"#ff2222",emissiveIntensity:.4}),u=new xs;u.moveTo(-4.7,.5),u.lineTo(-4.75,3.15),u.quadraticCurveTo(-4.65,3.35,-4.35,3.35),u.lineTo(3.95,3.35),u.quadraticCurveTo(4.65,3.32,4.78,2.55),u.lineTo(4.85,.85),u.quadraticCurveTo(4.82,.5,4.5,.5),u.lineTo(-4.7,.5);const m=new Li(u,{depth:2.26,bevelEnabled:!0,bevelThickness:.12,bevelSize:.1,bevelSegments:3});m.translate(0,0,-1.13),m.rotateY(Math.PI*.5);const v=new ht(m,a);v.castShadow=!0,v.receiveShadow=!0,i.add(v);const g=new ht(new Ct(1.5,.24,3.2),a);g.position.set(0,3.52,-.4),i.add(g);const d=new ht(new Ct(2.34,1.85,.18),l);d.position.set(0,2.22,-4.84),d.rotation.x=.08;const M=new ht(new Ct(2.54,1.28,7.6),l);M.position.set(0,2.38,-.2);const y=new ht(new Ct(2.42,.26,9.2),r);y.position.set(0,.52,0),i.add(d,M,y);for(const K of[-1,1]){const Y=new ht(new Ct(.16,.42,.18),r);Y.position.set(K*1.42,2.35,-4.75);const mt=new ht(new Ct(.28,.06,.08),r);mt.position.set(K*1.32,2.52,-4.7),i.add(Y,mt)}for(const K of[-1,1]){const Y=new ht(new Ct(.45,.14,.1),p);Y.position.set(K*.84,.92,-4.92);const mt=new ht(new Ct(.42,.22,.08),f);mt.position.set(K*.92,1.15,4.84),i.add(Y,mt)}const x=qh("KKB-3275","#f3f4f2","#171c22"),_=new kt({map:x,roughness:.45}),S=new ht(new Ge(.62,.22),_);S.position.set(0,.88,4.86),i.add(S);const T=[],C=[],b=[{x:-1.16,z:-2.85,front:!0},{x:1.16,z:-2.85,front:!0},{x:-1.16,z:2.55,front:!1},{x:1.16,z:2.55,front:!1}];for(const K of b){const Y=new pe;Y.position.set(K.x,.5,K.z);const mt=na(.5,.34,c,h);Y.add(mt),n.add(Y),K.front&&T.push(Y),C.push(mt)}const w=xl("#e8a825"),R=new kt({color:"#1b2024",roughness:.78}),z=new ht(new Ct(2.32,.38,.72),R);z.position.set(0,1.72,-4.42),s.add(z);const k=new Ni({map:w.texture}),N=new ht(new Ge(.48,.18),k);N.position.set(-.62,1.92,-4.34),N.rotation.x=-.35,s.add(N);const B=new pe;B.position.set(-.62,1.88,-3.96),B.rotation.x=-.78;const G=new ht(new eo(.22,.022,10,28),r),et=new ht(new Ct(.42,.032,.02),r);B.add(G,et),s.add(B);const H=new ht(new Ct(2.38,.18,.36),r);H.position.set(0,2.86,-4.45),s.add(H);for(const K of[-1,1]){const Y=new ht(new Ct(.09,1.25,.09),r);Y.position.set(K*1.14,2.34,-4.46),s.add(Y)}s.visible=!1;const at=Ml(n,t,[new D(-.84,.92,-5),new D(.84,.92,-5)],9.2,44);return at.spot.position.set(0,1.25,-4.6),at.spot.target.position.set(0,-1.6,-34),{type:"coach",root:e,bodyGroup:n,cockpitGroup:s,exteriorGroup:i,steeringWheel:B,frontWheelPivots:T,spinningWheels:C,cockpitAnchor:new D(-.62,2.32,-3.55),hoodAnchor:new D(0,2.1,-4.85),chaseOffset:new D(0,4.1,10.6),chaseLookOffset:new D(0,1.9,-10),halfWidth:1.28,setPaint:K=>{a.color.set(K.hex),a.metalness=K.metalness*.7,a.roughness=K.roughness+.06},setLights:(K,Y,mt)=>{const xt=K?1:0,V=Math.max(0,(mt-.32)/.68);p.emissiveIntensity=K?2.1:.2,at.spot.intensity=xt*(14+V*62),at.beamMat.opacity=xt*V*.18,at.spriteMat.opacity=xt*(.2+V*.42),f.emissiveIntensity=Y?2.8:K?1+V*.7:.22,l.emissiveIntensity=K?.12+V*.36:0},updateDashboard:w.update,setCockpitViewMode:K=>{s.visible=K,i.visible=!K},dispose:()=>{at.dispose(),w.texture.dispose(),x.dispose()}}}const dn=2320,zc=Math.cos(.35),Oc=Math.sin(.35),Bc=.8,Gc=.6,Hc=["南湖大山","中央尖山","奇萊北峰","合歡主峰","奇萊主山","畢祿山","屏風山","合歡北峰","石門山","志佳陽大山","無明山","鈴鳴山","閂山","審馬陣山","巴巴山","馬比杉山","雪山東峰","品田山","桃山","池有山","白姑大山","能高主峰","守城大山","合歡東峰"];class Yh{noise;warpNoise;detailNoise;biomeTempNoise;biomeMoistNoise;seedInt;constructor(t){this.seedInt=la(t),this.noise=new as(this.seedInt),this.warpNoise=new as(this.seedInt^1798476197),this.detailNoise=new as(this.seedInt^739982445),this.biomeTempNoise=new as(this.seedInt^1369957279),this.biomeMoistNoise=new as(this.seedInt^2101095193)}sampleEcosystem(t,e,n){const i=(2640-n)/360,s=this.biomeTempNoise.fbm(t*42e-5+3.1,e*42e-5-6.7,3)*.95,a=this.biomeMoistNoise.fbm(t*38e-5-11.4,e*38e-5+8.9,3),r=this.detailNoise.fbm(t*56e-5+21.7,e*56e-5-14.2,3),l=it(i*.56+s,-1.2,1.2),c=it(.52+a*.92,0,1),h=Bt(.02,.34,r+a*.14),p=Bt(-.56,-.16,l)*(1-Bt(.32,.78,l)),f=it(Bt(2860,3040,n)*.88+Bt(-.32,-.68,l)*.62,0,1.3),u=it(Bt(.08,-.34,l)*Ut(1.15,.42,c)*(1-f*.65),0,1.2),m=it(Bt(.26,-.22,l)*Ut(.55,1.15,c)*(1-f*.72),0,1.2),v=it(h*p*1.45,0,1.4),g=it(Bt(-.04,.48,l)*Bt(.38,.82,c),0,1.3),d=it((1-Math.abs(l-.1)*1.4)*(.65+c*.55)*(1-v*.55),.08,1.1),M=Math.max(.001,g+d+v+m+u+f),y={subtropical:g/M,cypress:d/M,autumn:v/M,fir:m/M,bamboo:u/M,scree:f/M},x=[["subtropical",y.subtropical,"溪谷闊葉筆筒樹林帶"],["cypress",y.cypress,"紅檜扁柏神木霧林帶"],["autumn",y.autumn,"楓槭山毛櫸金秋林帶"],["fir",y.fir,"亞高山冷杉鐵杉純林帶"],["bamboo",y.bamboo,"高山玉山箭竹草原帶"],["alpine_scree",y.scree,"寒帶裸岩碎石荒原帶"]];let _=x[1];for(let S=0;S<x.length;S++)x[S][1]>_[1]&&(_=x[S]);return{id:_[0],name:_[2],moisture:c,temperature:l,autumn:it(h*p,0,1),weights:y}}evalMusgraveMountain(t,e){let n=0,i=.54,s=0,a=1,r=t,l=e,c=0,h=0,p=0,f=0;for(let d=0;d<6;d++){const M=it(this.noise.sample(r,l)*1.48,-1,1);let y=1-Math.abs(M);y=y*y;const x=y*a;n+=x*i,s+=i,d<2?(c+=y*i,h+=i):(p+=x*i,f+=i),a=it(x*1.72+.16,.16,1);const _=(Bc*r-Gc*l)*2.08+7.13,S=(Gc*r+Bc*l)*2.08-4.37;r=_,l=S,i*=.51}const u=it(n/s,0,1),m=it(c/h,0,1),v=it(p/f,0,1),g=it(1-m,0,1);return{ridge:u,macroRidge:m,fineSpurs:v,valleyTrough:g}}sampleFast(t,e){const n=t*zc-e*Oc,i=t*Oc+e*zc,s=this.warpNoise.fbm(n*52e-5+4.7,i*44e-5-8.3,3)*380,a=this.warpNoise.fbm(n*44e-5-13.1,i*52e-5+6.9,3)*380,r=n+s,l=i+a,c=this.warpNoise.fbm(r*.00165-6.2,l*.00165+11.4,2)*84,h=this.warpNoise.fbm(r*.00165+15.8,l*.00165-5.3,2)*84,p=r+c,f=l+h,u=this.detailNoise.fbm(t*28e-5+4.3,e*28e-5-7.1,3),m=this.detailNoise.fbm(t*24e-5-14.2,e*24e-5+9.6,3),v=this.detailNoise.fbm(t*52e-5+23.4,e*52e-5+17.8,3),g=it(.5+u*.72,0,1),d=Bt(.06,.5,m+(.48-g)*.28),M=Bt(-.04,.45,g-.34-m*.25),y=Bt(.06,.38,v),x=it(Bt(-.22,.34,-u*.45+m*.58+.16),0,1),_=Bt(.45,.9,1-g)*(1-d*.65),S=this.evalMusgraveMountain(p*.00138,f*86e-5),T=this.evalMusgraveMountain(p*.00172+19.4,f*.00148-11.7),C=this.detailNoise.iqMountainFbm(p*.0012-5.4,f*.0012+8.9,4,1.05),b=S.ridge*.76+T.ridge*.16+C*.14,w=S.macroRidge*.78+T.macroRidge*.22,R=Ut(185,110,_)+M*42+this.detailNoise.fbm(t*38e-5-7.1,e*38e-5+5.2,2)*28,z=Math.pow(it(b,0,1.15),1.18),k=Ut(395,495,g)*Ut(1,1.08,d),N=Bt(.68,.96,S.valleyTrough),B=Bt(.72,.96,1-S.fineSpurs)*Bt(.25,.78,S.valleyTrough),G=N*54+B*26,et=Math.max(0,z*k-G),H=Bt(.48,.18,b)*Bt(.56,.86,S.valleyTrough),at=(1-it(S.valleyTrough,0,1))*520,K=this.detailNoise.fbm(p*.00105+19.7,f*.00105-14.3,2),Y=it(Bt(.032,.004,Math.abs(K))*Bt(.46,.78,S.valleyTrough)*Bt(.46,.16,b),0,1),mt=this.detailNoise.sample(p*.0032-8.4,f*.0032+12.6),xt=it(Bt(.026,.003,Math.abs(mt))*Bt(.32,.76,S.valleyTrough)*Bt(.24,.58,b)*(.55+d*.45),0,1),V=it(Math.max(Y,xt*.55),0,1),st=Y*4.5+xt*1.4,J=_*Bt(.42,.78,H)*(1-Y*.6),j=R+et-st,I=it(w*.6+S.fineSpurs*.4,0,1),$=this.detailNoise.fbm(p*.0022+13.7,f*.0022-9.4,3),gt=Bt(355,515,j)*Bt(.46,.78,b)*Bt(-.18,.28,$),Rt=Bt(.1,.42,$)*B*Bt(245,420,j),yt=it(gt*1+Rt*.9,0,1);return{y:j,streamMask:V,waterfallMask:xt,uFactor:_,alluvialFloorMask:J,ridgeMask:I,gorgeFactor:d,alpineGrassFactor:M,autumnFactor:y,moistureFactor:x,screeMask:yt,majorValleyDistM:at,valleyFloorY:R}}evalDendriticGully(t,e,n,i,s,a){const r=Math.hypot(n,i),l=Bt(.16,.48,r)*(1-s*.94)*(1-a*.8);let c=0,h=0;if(l>.01&&r>.02){const f=-n/r,u=-i/r,m=-u,v=f,g=t*m+e*v,d=t*f+e*u,M=this.noise.fbm(t*.0105+3.1,e*.0105-5.7,2)*22,y=(g+M)*.092+Math.sin(d*.02)*.85,x=1-Math.abs(Math.sin(y)),_=Math.pow(1-x,1.55),S=this.noise.fbm(t*.023-11.2,e*.023+8.4,2)*9.5,T=(g*2+d*.45+S)*.105,C=1-Math.abs(Math.sin(T)),b=Math.pow(1-C,1.7)*(.35+.65*_);h=it((_*.66+b*.34)*l,0,1),c=(_*4.2+b*1.8)*l}const p=this.noise.fbm(t*.022,e*.022,2)*(1+.8*(1-s));return{depth:c,gullyMask:h,fineMicro:p}}sample(t,e){const n=this.sampleFast(t,e),i=14,s=this.sampleFast(t+i,e).y,a=this.sampleFast(t,e+i).y,r=(s-n.y)/i,l=(a-n.y)/i,c=this.evalDendriticGully(t,e,r,l,n.alluvialFloorMask,n.streamMask);return{...n,y:n.y-c.depth+c.fineMicro,gullyMask:c.gullyMask}}sampleHeight(t,e){return this.sampleFast(t,e).y}getPeaksInBounds(t,e,n,i){const s=[],r=Math.floor(t/480)-1,l=Math.floor(e/480)+1,c=Math.floor(n/480)-1,h=Math.floor(i/480)+1;for(let p=c;p<=h;p++)for(let f=r;f<=l;f++){let u=(f+.5)*480,m=(p+.5)*480,v=-1e9;for(let _=-180;_<=180;_+=90)for(let S=-180;S<=180;S+=90){const T=u+S,C=m+_,b=this.sampleFast(T,C).y;b>v&&(v=b,u=T,m=C)}let g=!0;for(let _=0;_<8;_++){const S=_/8*Math.PI*2;if(this.sampleFast(u+Math.cos(S)*110,m+Math.sin(S)*110).y>v-2.5){g=!1;break}}if(!g||u<t||u>e||m<n||m>i)continue;const d=Math.round(dn+v);if(d<2700)continue;let M=!1;for(const _ of s)if(Math.hypot(_.x-u,_.z-m)<340){M=!0;break}if(M)continue;const y=Math.abs(Math.imul(f,73856093)^Math.imul(p,19349663)^this.seedInt),x=Hc[y%Hc.length];s.push({id:`${f},${p}`,name:x,x:u,z:m,altitudeMeters:d})}return s}}const _v=7.4,je=_v*.5,jn=je*.5,$o=[{code:"台14甲",label:"合歡山公路",mapColor:"#38bdf8",shieldColor:"#1b5da3"},{code:"台8線",label:"中橫公路",mapColor:"#f59e0b",shieldColor:"#1b5da3"},{code:"台7甲",label:"中橫宜蘭支線",mapColor:"#34d399",shieldColor:"#1b5da3"},{code:"台21線",label:"新中橫公路",mapColor:"#fb7185",shieldColor:"#1b5da3"},{code:"投89線",label:"力行產業道路",mapColor:"#a78bfa",shieldColor:"#2d7a4f"}],Ns=["大禹嶺","梨山","武嶺","昆陽","碧綠神木","慈恩","思源埡口","松雪樓","翠峰","鳶峰","關原","洛韶","福壽山","小風口","克難關","合歡溪口","天祥","華岡","梅峰","德基","佳陽","新白楊","金馬隧道口","武陵口"],Wc=["合歡隧道","碧綠隧道","大禹嶺隧道","松雪隧道","關原隧道","匡廬隧道","金馬隧道","衡山隧道","翠峰隧道","雲嶺隧道","白楊隧道","奇萊隧道"],Ne=6,bv=new D(0,1,0),No=256;function os(o){let t=o;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}class Tv{id;route;destinationName;startJunctionId;endJunctionId;branchSide;corridorHeading;length;minS;nodes;tunnels;snowSheds;slopeProtections;landmarks;turnouts;minX;maxX;minZ;maxZ;startOffsetNodes;constructor(t){this.id=t.id,this.route=t.route,this.destinationName=t.destinationName,this.startJunctionId=t.startJunctionId,this.endJunctionId=t.endJunctionId,this.branchSide=t.branchSide,this.corridorHeading=t.corridorHeading,this.nodes=t.nodes,this.startOffsetNodes=t.startOffsetNodes,this.tunnels=t.tunnels,this.snowSheds=t.snowSheds,this.slopeProtections=t.slopeProtections,this.landmarks=t.landmarks,this.turnouts=t.turnouts,this.minS=-t.startOffsetNodes*Ne,this.length=(t.nodes.length-1-t.startOffsetNodes)*Ne;let e=1/0,n=-1/0,i=1/0,s=-1/0;for(const a of t.nodes)a.x<e&&(e=a.x),a.x>n&&(n=a.x),a.z<i&&(i=a.z),a.z>s&&(s=a.z);this.minX=e,this.maxX=n,this.minZ=i,this.maxZ=s}getHalfWidthAt(t){const e=this.length-t;if(e>=0&&e<42){const n=Bt(42,0,e);return je+n*1.45}if(this.branchSide!=="root"&&t>=0&&t<24){const n=Bt(24,0,t);return je+n*.7}return je}getTurnoutExtrasAt(t){let e=0,n=0;for(let i=0;i<this.turnouts.length;i++){const s=this.turnouts[i];if(t<s.sStart||t>s.sEnd)continue;let a=0;t<s.sCoreStart?a=Bt(s.sStart,s.sCoreStart,t):t<=s.sCoreEnd?a=1:a=Bt(s.sEnd,s.sCoreEnd,t);const r=a*s.extraWidth;s.side<0?e=Math.max(e,r):n=Math.max(n,r)}return{left:e,right:n}}sample(t,e){const n=it(t,this.minS,this.length),i=n/Ne+this.startOffsetNodes,s=it(Math.floor(i),0,this.nodes.length-2),a=s+1,r=it(i-s,0,1),l=this.nodes[s],c=this.nodes[a],h=this.nodes[Math.max(0,s-1)],p=this.nodes[Math.min(this.nodes.length-1,a+1)],f=r*r,u=f*r,m=Uo(h.x,l.x,c.x,p.x,r,f,u),v=Uo(h.y,l.y,c.y,p.y,r,f,u),g=Uo(h.z,l.z,c.z,p.z,r,f,u),d=Ya(h.x,l.x,c.x,p.x,r,f),M=Ya(h.y,l.y,c.y,p.y,r,f),y=Ya(h.z,l.z,c.z,p.z,r,f),x=Math.hypot(d,y)||1,_=Math.hypot(d,M,y)||1,S=Math.atan2(d,-y),T=it(M/x,-.135,.135),C=Uo(h.curvature,l.curvature,c.curvature,p.curvature,r,f,u),b=Ut(l.cliffSide,c.cliffSide,r),w=Ut(l.terrainY,c.terrainY,r),R=Ut(l.bridgeFactor,c.bridgeFactor,r),z=Ut(l.tunnelFactor,c.tunnelFactor,r),k=Ut(l.portalDist,c.portalDist,r),N=Ut(l.uFactor,c.uFactor,r),B=e??{edgeId:this.id,s:n,position:new D,tangent:new D,right:new D,up:new D,heading:0,curvature:0,grade:0,altitudeMeters:dn,cliffSide:1,bankAngle:0,terrainY:0,bridgeFactor:0,bridgeClearance:0,tunnelFactor:0,portalDist:-999,snowShedFactor:0,snowShedCliffSide:0,snowShedPillarSpacing:5.6,turnoutExtraLeft:0,turnoutExtraRight:0,uFactor:0,halfWidth:je};B.edgeId=this.id,B.s=n,B.position.set(m,v,g),B.tangent.set(d/_,M/_,y/_),B.right.crossVectors(B.tangent,bv).normalize(),B.up.crossVectors(B.right,B.tangent).normalize();const G=it(-C*2.2,-.055,.055);if(Math.abs(G)>1e-4){const H=Math.cos(G),at=Math.sin(G),K=B.right.x,Y=B.right.y,mt=B.right.z,xt=B.up.x,V=B.up.y,st=B.up.z;B.right.set(K*H+xt*at,Y*H+V*at,mt*H+st*at).normalize(),B.up.set(xt*H-K*at,V*H-Y*at,st*H-mt*at).normalize()}B.heading=S,B.curvature=C,B.grade=T,B.altitudeMeters=dn+v,B.cliffSide=b,B.bankAngle=G,B.terrainY=w,B.bridgeFactor=R,B.bridgeClearance=Math.max(0,v-w),B.tunnelFactor=z,B.portalDist=k,B.snowShedFactor=0,B.snowShedCliffSide=0,B.snowShedPillarSpacing=5.6;for(let H=0;H<this.snowSheds.length;H++){const at=this.snowSheds[H];if(n>=at.sEnter&&n<=at.sExit){const K=Bt(0,4,n-at.sEnter),Y=Bt(0,4,at.sExit-n);B.snowShedFactor=Math.min(K,Y),B.snowShedCliffSide=at.cliffSide,B.snowShedPillarSpacing=at.pillarSpacing;break}}const et=this.getTurnoutExtrasAt(n);return B.turnoutExtraLeft=et.left,B.turnoutExtraRight=et.right,B.uFactor=N,B.halfWidth=this.getHalfWidthAt(n),B}}class Vc{tectonic;edges=new Map;junctions=new Map;rootEdgeId=0;rng;windingNoise;spatialGrid=new Map;globalSpineHeading=.25;nextEdgeId=0;nextJunctionId=1;nextTunnelId=1;nextSnowShedId=1;nextLandmarkId=1;nextTurnoutId=1;junctionNameCursor=0;version=1;constructor(t){this.tectonic=new Yh(t);const e=la(t);this.rng=ca(e^1367130551),this.windingNoise=new as(e^49734321),this.initNetwork()}getGraphVersion(){return this.version}getEdge(t){return this.edges.get(t)??this.edges.get(this.rootEdgeId)}getJunction(t){return this.junctions.get(t)}getAllLandmarks(){const t=[];for(const e of this.edges.values())for(let n=0;n<e.landmarks.length;n++)t.push(e.landmarks[n]);return t}getLandmarkById(t){for(const e of this.edges.values())for(let n=0;n<e.landmarks.length;n++)if(e.landmarks[n].id===t)return e.landmarks[n]}sample(t,e,n){return this.getEdge(t).sample(e,n)}indexEdgeSpatial(t){for(let e=0;e<t.nodes.length;e+=6){const n=t.nodes[e],i=Math.floor(n.x/No),s=Math.floor(n.z/No),a=`${i},${s}`;let r=this.spatialGrid.get(a);r||(r=[],this.spatialGrid.set(a,r)),r.push({x:n.x,z:n.z,edgeId:t.id,junctionA:t.startJunctionId,junctionB:t.endJunctionId})}}initNetwork(){let t=0,e=0,n=.28,i=1/0;for(let h=-360;h<=360;h+=60)for(let p=-360;p<=360;p+=60){const f=this.tectonic.sampleFast(p,h),u=this.tectonic.sampleHeight(p-26,h),m=this.tectonic.sampleHeight(p+26,h),v=this.tectonic.sampleHeight(p,h-26),g=this.tectonic.sampleHeight(p,h+26),d=(m-u)/52,M=(g-v)/52,y=Math.hypot(d,M),x=Math.abs(y-.46)*260,_=f.y-f.valleyFloorY,S=Math.abs(_-115)*1.35,T=f.streamMask*700+f.waterfallMask*500+f.alluvialFloorMask*240,C=y>.05?Math.atan2(-M,-d):.28,b=x+S+T;b<i&&(i=b,t=p,e=h,n=C)}this.globalSpineHeading=n;const a=this.tectonic.sample(t,e).y+.4,r=this.pickJunctionName(),l=this.buildSmoothEdge({id:this.nextEdgeId++,route:$o[0],destinationName:r,startJunctionId:null,branchSide:"root",startX:t,startY:a,startZ:e,startHeading:n,corridorHeading:n,startGrade:.012,targetLength:6240,backLeadNodes:24,initialTurnBias:0,depth:0});this.edges.set(l.id,l),this.indexEdgeSpatial(l);const c=this.junctions.get(l.endJunctionId);c&&this.expandJunction(c.id)}pickJunctionName(){const t=this.junctionNameCursor++;if(t<Ns.length)return Ns[t];const e=Ns[t%Ns.length],n=Math.floor(t/Ns.length)+1;return`${e} ${n}號口`}pickChildRoutes(t){const e=$o.filter(i=>i.code!==t.code),n=e[Math.floor(this.rng()*e.length)];return this.rng()<.5?[t,n]:[n,t]}ensureExpandedAround(t,e,n=2e3,i=1){let s=0;const a=n*n;if(e!==void 0){const l=this.edges.get(e);if(l){const c=this.junctions.get(l.endJunctionId);c&&!c.expanded&&(c.x-t.x)**2+(c.z-t.z)**2<=a&&(this.expandJunction(c.id),s++)}}if(s>=i)return!0;const r=[];for(const l of this.junctions.values()){if(l.expanded)continue;const c=l.x-t.x,h=l.z-t.z,p=c*c+h*h;p<=a&&r.push({id:l.id,dSq:p})}r.sort((l,c)=>l.dSq-c.dSq);for(const l of r){if(s>=i)break;this.expandJunction(l.id),s++}return s>0}expandJunction(t){const e=this.junctions.get(t);if(!e||e.expanded)return;e.expanded=!0;const i=(e.parentEdgeId!==null?this.edges.get(e.parentEdgeId):void 0)?.route??$o[0],[s,a]=this.pickChildRoutes(i),r=-(.52+this.rng()*.16),l=.52+this.rng()*.16,c=M=>{const y=os(M-this.globalSpineHeading);return this.globalSpineHeading+it(y,-1.24,1.24)},h=c(e.corridorHeading-(.34+this.rng()*.18)),p=c(e.corridorHeading+(.34+this.rng()*.18)),f=7200+Math.floor(this.rng()*400)*Ne,u=7200+Math.floor(this.rng()*400)*Ne,m=this.pickJunctionName(),v=this.pickJunctionName(),g=this.buildSmoothEdge({id:this.nextEdgeId++,route:s,destinationName:m,startJunctionId:e.id,branchSide:"left",startX:e.x,startY:e.y,startZ:e.z,startHeading:e.inHeading,corridorHeading:h,startGrade:e.grade,targetLength:f,backLeadNodes:0,initialTurnBias:r,depth:e.depth+1});this.edges.set(g.id,g),this.indexEdgeSpatial(g),e.leftEdgeId=g.id;const d=this.buildSmoothEdge({id:this.nextEdgeId++,route:a,destinationName:v,startJunctionId:e.id,branchSide:"right",startX:e.x,startY:e.y,startZ:e.z,startHeading:e.inHeading,corridorHeading:p,startGrade:e.grade,targetLength:u,backLeadNodes:0,initialTurnBias:l,depth:e.depth+1});this.edges.set(d.id,d),this.indexEdgeSpatial(d),e.rightEdgeId=d.id,this.version++}sampleRoadRepulsion(t,e,n){let i=0;const s=240,a=Math.floor(t/No),r=Math.floor(e/No),l=n!==null?this.junctions.get(n):void 0;for(let c=-1;c<=1;c++)for(let h=-1;h<=1;h++){const p=this.spatialGrid.get(`${a+h},${r+c}`);if(p)for(let f=0;f<p.length;f++){const u=p[f];if(l&&(u.junctionB===l.id||u.junctionA===l.id)&&Math.hypot(u.x-l.x,u.z-l.z)<160)continue;const m=Math.hypot(t-u.x,e-u.z);if(m<s){const v=1-m/s;i+=v*v*320}}}return i}buildSmoothEdge(t){const i=Math.max(80,Math.round(t.targetLength/Ne)),s=[],a=[],r=Math.cos(t.corridorHeading),l=Math.sin(t.corridorHeading);if(t.backLeadNodes>0){const F=[];let P=t.startX,Z=t.startY,X=t.startZ,lt=0;const Q=Math.sin(t.startHeading),pt=Math.cos(t.startHeading),Tt=pt,vt=Q;for(let At=1;At<=t.backLeadNodes;At++){P-=Q*Ne,X+=pt*Ne;const Pt=this.tectonic.sampleFast(P,X),Ot=it((Pt.y+.4-Z)/38,-.068,.068);lt=Ut(lt,Ot,.25),Z+=lt*Ne;const Nt=this.tectonic.sampleHeight(P-Tt*24,X-vt*24),ee=this.tectonic.sampleHeight(P+Tt*24,X+vt*24);F.push({s:-At*Ne,x:P,y:Z,z:X,terrainY:Pt.y,heading:t.startHeading,curvature:0,grade:-lt,cliffSide:it((Nt-ee)/11,-1,1),bridgeFactor:Bt(2.8,5,Z-Pt.y),tunnelFactor:0,portalDist:-999,uFactor:Pt.uFactor})}F.reverse(),s.push(...F)}const c=this.tectonic.sampleFast(t.startX,t.startZ),h=Math.cos(t.startHeading),p=Math.sin(t.startHeading),f=it((this.tectonic.sampleHeight(t.startX-h*24,t.startZ-p*24)-this.tectonic.sampleHeight(t.startX+h*24,t.startZ+p*24))/11,-1,1);s.push({s:0,x:t.startX,y:t.startY,z:t.startZ,terrainY:c.y,heading:t.startHeading,curvature:0,grade:it(t.startGrade,-.118,.118),cliffSide:f,bridgeFactor:0,tunnelFactor:0,portalDist:-999,uFactor:c.uFactor});const u=t.branchSide==="right"?-1:1,m=t.branchSide==="root"?0:12,v=t.startHeading+t.initialTurnBias,g=10,d=[];let M=1850+this.rng()*950;for(;M<t.targetLength-1100;)d.push(M),M+=3500+this.rng()*1400;let y=t.startHeading,x=this.rng()*Math.PI*2,_=0;for(let F=1;F<=i;F++){const P=s[s.length-1],Z=F*Ne;P.terrainY-P.y>9.5?_++:_=0;const X=this.windingNoise.fbm(P.x*72e-5+3.7,P.z*72e-5-8.1,2),lt=Bt(-.32,.34,X),Q=Ut(.024,.056,lt),pt=Ut(.0028,.0072,lt);let Tt=P.curvature,vt=P.heading;if(F<=m){const Hn=F/m,Cn=Ut(t.startHeading,v,Bt(0,1,Hn)),wn=it(os(Cn-P.heading)/22,-.022,.022);Tt=it(P.curvature+it(wn-P.curvature,-.0024,.0024),-.022,.022),vt=P.heading+(P.curvature+Tt)*.5*Ne}else if(F>i-g)Tt=Ut(P.curvature,0,.34),vt=P.heading+(P.curvature+Tt)*.5*Ne;else{if(F%2===1||F===m+1){let wn=!1;for(let O=0;O<d.length;O++){const nt=d[O];if(Z>=nt&&Z<=nt+135){wn=!0;break}}const Wn=Ut(.011,.028,lt);x+=Wn*(Ne*2);const Vn=Math.sin(x)*Ut(.45,1.32,lt)+this.windingNoise.sample(Z*.0048,t.id*7.3)*Ut(.28,.65,lt),mi=P.x-t.startX,Yt=P.z-t.startZ,se=mi*r+Yt*l,ue=it(-se/1350,-.48,.48),re=t.corridorHeading+ue+Vn,de=_>40;let jt=P.heading,A=1/0;for(let O=-5;O<=5;O++){const nt=O*.24,rt=P.heading+nt,tt=Math.sin(rt),ut=Math.cos(rt),Dt=Math.abs(os(rt-t.corridorHeading));if(Dt>2.02)continue;const It=P.x+tt*30,Ft=P.z-ut*30,qt=P.x+tt*72,Zt=P.z-ut*72,wt=this.tectonic.sampleFast(It,Ft),bt=this.tectonic.sampleFast(qt,Zt),Kt=Math.sin(Z*.0046+t.id*1.9)*90+Math.sin(Z*.0019+t.id*.7)*70,Qt=bt.valleyFloorY+Ut(125,78,bt.uFactor)+bt.alpineGrassFactor*52+Kt,Et=de?9.5:wn?.45:4.2,oe=Math.max(0,wt.y-(P.y+5.8))*Et,Wt=Math.max(0,bt.y-(P.y+11.5))*(Et*.48),le=Math.max(0,P.y-3.6-wt.y),ne=Math.max(0,P.y-6.8-bt.y),ge=le*9.5+le*le*.35,Re=ne*4.8+ne*ne*.12,ve=Math.abs(wt.y-P.y)*(wn&&!de?.25:.62),Fe=Math.abs(bt.y-Ut(P.y,Qt,.34))*.78,me=wt.streamMask*260+bt.streamMask*140+wt.waterfallMask*220+wt.alluvialFloorMask*160,Ee=ut,xe=tt,_e=this.tectonic.sampleHeight(It-Ee*18,Ft-xe*18),Ae=this.tectonic.sampleHeight(It+Ee*18,Ft+xe*18),Je=Math.abs(_e-Ae),Ke=(_e-Ae)*u>3?-22:0,Ui=Math.max(_e,Ae)>wt.y+3.5?-34:28,ua=(Je>5.5?-28:Je<1.8?22:0)+Ke+Ui,ki=Math.abs(os(rt-re)),Zh=Math.max(0,Dt-.72)**2*85+Dt*Dt*14+ki*ki*Ut(36,78,lt),Jh=!de&&wn&&bt.y-P.y>11&&bt.y-P.y<42?-75:0,Kh=F>20?this.sampleRoadRepulsion(qt,Zt,t.startJunctionId):0,jh=nt*nt*Ut(30,8,lt),wl=oe+Wt+ge+Re+ve+Fe+me+ua+Zh+Jh+Kh+jh;wl<A&&(A=wl,jt=rt)}y=jt}const Hn=os(y-P.heading),Cn=it(Hn/Ut(26,14.5,lt),-Q,Q);Tt=it(P.curvature+it(Cn-P.curvature,-pt,pt),-Q,Q),vt=P.heading+(P.curvature+Tt)*.5*Ne}const At=(P.heading+vt)*.5,Pt=P.x+Math.sin(At)*Ne,Ot=P.z-Math.cos(At)*Ne,Nt=this.tectonic.sampleFast(Pt,Ot),ee=Nt.y,ae=Math.cos(vt),fe=Math.sin(vt),ot=this.tectonic.sampleHeight(Pt-ae*24,Ot-fe*24),Ht=this.tectonic.sampleHeight(Pt+ae*24,Ot+fe*24),_t=it((ot-Ht)/11,-1,1),Lt=Ut(P.cliffSide,_t,.14),Xt=this.tectonic.sampleHeight(Pt+Math.sin(vt)*26,Ot-Math.cos(vt)*26),Vt=this.tectonic.sampleHeight(Pt+Math.sin(vt)*56,Ot-Math.cos(vt)*56),ie=Bt(i-16,i,F),Le=(Math.sin(Z*.0058+t.id*1.9)*18+Math.sin(Z*.0023+t.id*.7)*26)*(1-ie*.85),Oe=Ut(ee*.78+Xt*.16+Vt*.06+.35+Le*.25,ee+.35,ie*.8),Jt=it((Oe-P.y)/34,-.118,.118),Be=it(P.grade+it(Jt-P.grade,-.0098,.0098),-.118,.118),He=P.y+Be*Ne,Ye=it(Math.min(He,ee+4.8),90,820),En=Ye-ee,An=F>10&&F<i-10?Bt(2.8,4.6,En):0,pi=Ut(P.bridgeFactor,An,.28);s.push({s:Z,x:Pt,y:Ye,z:Ot,terrainY:ee,heading:vt,curvature:Tt,grade:Be,cliffSide:Lt,bridgeFactor:pi,tunnelFactor:0,portalDist:-999,uFactor:Nt.uFactor})}const S=t.backLeadNodes+(t.branchSide==="root"?1:2),T=s.length-3;if(T-S>6){const F=new Float64Array(s.length),P=new Float64Array(s.length),Z=new Float64Array(s.length);for(let X=0;X<2;X++){for(let lt=S;lt<=T;lt++){const Q=s[lt-1],pt=s[lt],Tt=s[lt+1];F[lt]=Q.x*.2+pt.x*.6+Tt.x*.2,P[lt]=Q.y*.24+pt.y*.52+Tt.y*.24,Z[lt]=Q.z*.2+pt.z*.6+Tt.z*.2}for(let lt=S;lt<=T;lt++)s[lt].x=F[lt],s[lt].y=P[lt],s[lt].z=Z[lt]}}for(let F=S;F<=T;F++){const P=s[F],Z=this.tectonic.sampleHeight(P.x,P.z);P.terrainY=Z,P.y>Z+5&&(P.y=Z+5)}const C=.115*Ne;for(let F=0;F<14;F++){for(let P=S;P<=T;P++)s[P].y>s[P-1].y+C&&(s[P].y=s[P-1].y+C);for(let P=T;P>=S;P--)s[P].y>s[P+1].y+C&&(s[P].y=s[P+1].y+C)}if(T-S>6){const F=new Float64Array(s.length);for(let P=0;P<3;P++){for(let Z=S;Z<=T;Z++)F[Z]=Math.min(s[Z].terrainY+5.2,s[Z-1].y*.25+s[Z].y*.5+s[Z+1].y*.25);for(let Z=S;Z<=T;Z++)s[Z].y=F[Z]}}for(let F=1;F<s.length-1;F++){const P=s[F-1],Z=s[F],X=s[F+1],lt=X.x-P.x,Q=X.y-P.y,pt=X.z-P.z,Tt=Math.hypot(lt,pt)||1;Z.heading=Math.atan2(lt,-pt),Z.grade=it(Q/Tt,-.125,.125),Z.terrainY=this.tectonic.sampleHeight(Z.x,Z.z);const vt=F-t.backLeadNodes,At=vt<10||vt>i-10;Z.bridgeFactor=At?0:Bt(2.9,4.7,Z.y-Z.terrainY)}const b=s[s.length-1],w=s[s.length-2];b.heading=Math.atan2(b.x-w.x,-(b.z-w.z)),b.grade=it((b.y-w.y)/(Math.hypot(b.x-w.x,b.z-w.z)||1),-.125,.125),b.terrainY=this.tectonic.sampleHeight(b.x,b.z),b.bridgeFactor=0;for(let F=1;F<s.length-1;F++){const P=s[F-1],Z=s[F],X=s[F+1],lt=os(X.heading-P.heading),Q=Math.hypot(X.x-P.x,X.z-P.z)||Ne*2;Z.curvature=it(lt/Q,-.056,.056)}const R=t.backLeadNodes+45,z=s.length-36;let k=-1,N=0,B=-999;for(let F=R;F<=z;F++){const P=s[F],Z=P.terrainY-P.y;if(Z>=13.5&&F>B+225)k<0?(k=F,N=Z):Z>N&&(N=Z);else if(k>=0){const X=F-1;if(X-k>=13&&N>=19){const Q=s[k].s,pt=s[X].s,Tt=this.nextTunnelId++,vt=Wc[(Tt-1)%Wc.length];a.push({id:Tt,edgeId:t.id,name:vt,sEnter:Q,sExit:pt,length:pt-Q}),B=X;for(let At=Math.max(t.backLeadNodes+6,k-6);At<=Math.min(s.length-8,X+6);At++){const Pt=s[At];if(At>=k&&At<=X)Pt.tunnelFactor=1,Pt.bridgeFactor=0,Pt.portalDist=Math.min(Pt.s-Q,pt-Pt.s);else if(Pt.tunnelFactor<.5){const Nt=-Math.min(Math.abs(Pt.s-Q),Math.abs(pt-Pt.s));Nt>Pt.portalDist&&(Pt.portalDist=Nt)}}}k=-1,N=0}}for(let F=0;F<2;F++)for(let P=t.backLeadNodes+2;P<s.length-2;P++)s[P].tunnelFactor>.5||(s[P].bridgeFactor=s[P-1].bridgeFactor*.25+s[P].bridgeFactor*.5+s[P+1].bridgeFactor*.25);const G=[],et=[],H=(F,P,Z=0)=>{for(let X=0;X<P.length;X++)if(F>=P[X].sEnter-Z&&F<=P[X].sExit+Z)return!0;return!1},at=(F,P)=>{const Z=Math.cos(F.heading)*P,X=Math.sin(F.heading)*P;return this.tectonic.sampleHeight(F.x+Z*20,F.z+X*20)-F.y},K=(F,P,Z)=>{if(F<100||P>t.targetLength-100||P-F<42)return!1;for(const Q of a)if(Q.id!==Z&&P>Q.sEnter-24&&F<Q.sExit+24)return!1;for(const Q of G)if(P>Q.sEnter-950&&F<Q.sExit+950)return!1;const X=it(Math.round(F/Ne)+t.backLeadNodes,0,s.length-1),lt=it(Math.round(P/Ne)+t.backLeadNodes,0,s.length-1);for(let Q=X;Q<=lt;Q+=2)if(s[Q].bridgeFactor>.05)return!1;return!0};for(let F=0;F<a.length;F++){const P=a[F];if(this.rng()<.2){const Z=Math.round((46+this.rng()*24)/6)*6,X=P.sEnter-Z,lt=P.sEnter;if(K(X,lt,P.id)){const Q=it(Math.round((X+lt)*.5/Ne)+t.backLeadNodes,0,s.length-1),pt=s[Q].cliffSide>=0?-1:1;G.push({id:this.nextSnowShedId++,sEnter:X,sExit:lt,length:Z,cliffSide:pt,pillarSpacing:5.2+this.rng()*1.2,adjacentToTunnel:!0,portalSide:"enter",tunnelName:P.name,tunnelLength:P.length}),P.shedOnEnter=!0}}if(this.rng()<.08){const Z=Math.round((44+this.rng()*20)/6)*6,X=P.sExit,lt=P.sExit+Z;if(K(X,lt,P.id)){const Q=it(Math.round((X+lt)*.5/Ne)+t.backLeadNodes,0,s.length-1),pt=s[Q].cliffSide>=0?-1:1;G.push({id:this.nextSnowShedId++,sEnter:X,sExit:lt,length:Z,cliffSide:pt,pillarSpacing:5.2+this.rng()*1.2,adjacentToTunnel:!0,portalSide:"exit",tunnelName:P.name,tunnelLength:P.length}),P.shedOnExit=!0}}}const Y=1;let mt=0,xt=-1,V=-1;const st=420,J=t.targetLength-320;for(let F=t.backLeadNodes;F<s.length-16;F++){const P=s[F];if(P.s<st||P.s>J||mt>=Y){xt=-1;continue}const Z=P.cliffSide>=0?-1:1;if(P.bridgeFactor<.05&&P.tunnelFactor<.05&&!H(P.s,a,160)&&!H(P.s,G,1100)&&at(P,Z)>=7.2&&(xt<0||Z===V)){xt<0&&(xt=F,V=Z);const lt=P.s-s[xt].s;if(lt>=92){const Q=it(lt,48,120),pt=s[xt].s,Tt=pt+Q;this.rng()<.28&&K(pt,Tt)&&(G.push({id:this.nextSnowShedId++,sEnter:pt,sExit:Tt,length:Q,cliffSide:V,pillarSpacing:5.2+this.rng()*1.2,adjacentToTunnel:!1,portalSide:"none"}),mt++),xt=-1}}else{if(xt>=0){const lt=s[xt].s,Q=P.s-Ne,pt=Q-lt;if(pt>=58&&K(lt,Q)&&this.rng()<.22){const Tt=Math.min(pt,114);G.push({id:this.nextSnowShedId++,sEnter:lt,sExit:lt+Tt,length:Tt,cliffSide:V,pillarSpacing:5.2+this.rng()*1.2,adjacentToTunnel:!1,portalSide:"none"}),mt++}}xt=-1}}G.sort((F,P)=>F.sEnter-P.sEnter);let j=-1,I=-1,$=0;const gt=10;for(let F=t.backLeadNodes;F<s.length-14;F++){const P=s[F];if(et.length>=gt||P.s<80||P.s>t.targetLength-110){j=-1;continue}const Z=P.cliffSide>=0?-1:1;if(P.bridgeFactor<.08&&P.tunnelFactor<.05&&!H(P.s,a,18)&&!H(P.s,G,12)&&at(P,Z)>=5.2&&(j<0||Z===I))j<0&&(j=F,I=Z),P.s-s[j].s>=78&&(et.push({sStart:s[j].s,sEnd:P.s,cliffSide:I,kind:$%2===0?"shotcrete_grid":"rockfall_net"}),$++,j=-1);else{if(j>=0){const lt=s[j].s,Q=P.s-Ne;Q-lt>=36&&(et.push({sStart:lt,sEnd:Q,cliffSide:I,kind:$%2===0?"shotcrete_grid":"rockfall_net"}),$++)}j=-1}}const Rt=[],yt=[],St=["松嶺山莊","合歡避難小屋","翠峰山屋","奇萊驛站","雲嵐山莊"],U=["昆陽觀景台","碧綠雲海台","鳶峰遠眺台","合歡溪谷台","稜線視野台"],Gt=(F,P)=>{if(F<145||P>t.targetLength-145)return!1;for(const lt of a)if(P>lt.sEnter-120&&F<lt.sExit+120)return!1;for(const lt of G)if(P>lt.sEnter-32&&F<lt.sExit+32)return!1;for(const lt of yt)if(P>lt.sStart-460&&F<lt.sEnd+460)return!1;const Z=it(Math.round(F/Ne)+t.backLeadNodes,0,s.length-1),X=it(Math.round(P/Ne)+t.backLeadNodes,0,s.length-1);for(let lt=Z;lt<=X;lt+=2)if(s[lt].bridgeFactor>.08)return!1;return!0},q=(F,P,Z)=>{const X=s[F],lt=P==="alpine_lodge"?42:34,Q=X.s-lt*.5,pt=X.s+lt*.5,Tt=Q-18,vt=pt+18;if(!Gt(Tt,vt))return;const At=Math.round(dn+X.y),Ot=X.cliffSide>=0?1:-1,Nt=P==="alpine_lodge"?4:P==="wuling_arch"?4.2:3.6,ee=this.nextLandmarkId++,ae=this.nextTurnoutId++;let fe="";P==="wuling_arch"?fe=At>=3240?"武嶺雲境牌樓":`雲嶺 ${At} 牌樓`:P==="alpine_lodge"?fe=St[(ee-1)%St.length]:fe=U[(ee-1)%U.length];const ot=Math.cos(X.heading),Ht=Math.sin(X.heading),_t=je+Nt+3.6;Rt.push({id:ee,edgeId:t.id,s:X.s,kind:P,name:fe,side:Ot,worldX:X.x+ot*Ot*_t,worldY:X.y,worldZ:X.z+Ht*Ot*_t,altitudeMeters:At,hasTurnout:!0,turnoutSide:Ot,turnoutExtraWidth:Nt,routeCode:t.route.code}),yt.push({id:ae,sStart:Tt,sCoreStart:Q,sCoreEnd:pt,sEnd:vt,side:Ot,extraWidth:Nt,landmarkId:ee})};if(t.id===0){let F=-1,P=-1/0,Z=-1,X=-1/0;for(let Q=t.backLeadNodes+28;Q<s.length-30;Q++){const pt=s[Q];if(!Gt(pt.s-35,pt.s+35))continue;const Tt=dn+pt.y;Math.abs(pt.grade)<.06&&Tt>=2950&&pt.y>P&&(P=pt.y,F=Q),Math.abs(pt.grade)<.075&&pt.y>X&&(X=pt.y,Z=Q)}const lt=F>=0?F:Z;lt>=0&&q(lt,"wuling_arch")}const dt=2,ct=[Math.round(t.backLeadNodes+i*(.24+this.rng()*.14)),Math.round(t.backLeadNodes+i*(.62+this.rng()*.14))];for(const F of ct){if(Rt.length>=dt)break;for(let P=0;P<=40;P+=4){const Z=it(F+(P%8===0?P:-P),t.backLeadNodes+28,s.length-28),X=s[Z];if(!Gt(X.s-39,X.s+39)||Math.abs(X.grade)>.068)continue;const lt=dn+X.y;let Q="scenic_overlook";lt>=2950&&Math.abs(X.grade)<.06&&this.rng()<.55?Q="wuling_arch":lt>=2550&&lt<=3050&&this.rng()<.52&&(Q="alpine_lodge"),q(Z,Q);break}}const Mt=1+(this.rng()<.65?1:0);let ft=0;for(let F=0;F<18&&ft<Mt;F++){const P=it(t.backLeadNodes+40+Math.floor(this.rng()*(i-80)),t.backLeadNodes+30,s.length-30),Z=s[P],X=28+Math.round(this.rng()*14),lt=Z.s-X*.5-18,Q=Z.s+X*.5+18;if(!Gt(lt,Q))continue;const pt=Z.cliffSide>=0?1:-1;yt.push({id:this.nextTurnoutId++,sStart:lt,sCoreStart:lt+18,sCoreEnd:Q-18,sEnd:Q,side:pt,extraWidth:3.2+this.rng()*.8,landmarkId:null}),ft++}yt.sort((F,P)=>F.sStart-P.sStart),Rt.sort((F,P)=>F.s-P.s);const L=this.nextJunctionId++,E={id:L,name:t.destinationName,x:b.x,y:b.y,z:b.z,inHeading:b.heading,corridorHeading:t.corridorHeading,grade:b.grade,altitudeMeters:dn+b.y,parentEdgeId:t.id,leftEdgeId:null,rightEdgeId:null,expanded:!1,depth:t.depth+1};return this.junctions.set(L,E),new Tv({id:t.id,route:t.route,destinationName:t.destinationName,startJunctionId:t.startJunctionId,endJunctionId:L,branchSide:t.branchSide,corridorHeading:t.corridorHeading,nodes:s,startOffsetNodes:t.backLeadNodes,tunnels:a,snowSheds:G,slopeProtections:et,landmarks:Rt,turnouts:yt})}getSegmentsForTileBounds(t,e,n,i,s=64){const a=[],r=t-s,l=e+s,c=n-s,h=i+s;for(const p of this.edges.values()){if(p.maxX<r||p.minX>l||p.maxZ<c||p.minZ>h)continue;const f=p.nodes;for(let u=0;u<f.length-1;u++){const m=f[u],v=f[u+1],g=Math.min(m.x,v.x);if(Math.max(m.x,v.x)<r||g>l)continue;const M=Math.min(m.z,v.z);if(Math.max(m.z,v.z)<c||M>h)continue;const x=(m.s+v.s)*.5,_=p.getTurnoutExtrasAt(m.s),S=p.getTurnoutExtrasAt(v.s);let T=0,C=0;for(let b=0;b<p.landmarks.length;b++){const w=p.landmarks[b];if(Math.abs(x-w.s)<=14){const R=w.kind==="alpine_lodge"?9.5:8.2;w.side<0?T=Math.max(T,R):C=Math.max(C,R)}}a.push({x0:m.x,y0:m.y,z0:m.z,x1:v.x,y1:v.y,z1:v.z,isBridge0:m.bridgeFactor,isBridge1:v.bridgeFactor,isTunnel0:m.tunnelFactor,isTunnel1:v.tunnelFactor,portalDist0:m.portalDist,portalDist1:v.portalDist,halfWidth:p.getHalfWidthAt(x),extraLeft0:_.left,extraLeft1:S.left,extraRight0:_.right,extraRight1:S.right,padLeft:T,padRight:C})}}return a}getTunnelPortalsForTileBounds(t,e,n,i,s=68){const a=[],r=t-s,l=e+s,c=n-s,h=i+s;for(const p of this.edges.values())if(p.tunnels.length!==0&&!(p.maxX<r||p.minX>l||p.maxZ<c||p.minZ>h))for(const f of p.tunnels){const u=p.sample(f.sEnter);if(u.position.x>=r&&u.position.x<=l&&u.position.z>=c&&u.position.z<=h){const v=Math.hypot(u.tangent.x,u.tangent.z)||1,g=u.tangent.x/v,d=u.tangent.z/v;a.push({x:u.position.x,y:u.position.y,z:u.position.z,dirX:g,dirZ:d,rightX:-d,rightZ:g,halfWidth:u.halfWidth,tunnelLength:f.length})}const m=p.sample(f.sExit);if(m.position.x>=r&&m.position.x<=l&&m.position.z>=c&&m.position.z<=h){const v=Math.hypot(m.tangent.x,m.tangent.z)||1,g=-m.tangent.x/v,d=-m.tangent.z/v;a.push({x:m.position.x,y:m.position.y,z:m.position.z,dirX:g,dirZ:d,rightX:-d,rightZ:g,halfWidth:m.halfWidth,tunnelLength:f.length})}}return a}findNavigationPlan(t,e){const n=this.edges.get(t),i=this.junctions.get(e);if(!n||!i)return null;if(n.endJunctionId===e)return{targetJunctionId:e,targetName:i.name,edgeIds:new Set([t]),turnsByJunction:new Map};const s=[{edgeId:t,parent:null,viaJunctionId:null,turn:null}],a=new Set([t]);for(;s.length>0;){const r=s.shift(),l=this.edges.get(r.edgeId);if(!l)continue;if(l.endJunctionId===e){const h=new Set,p=new Map;let f=r;for(;f;)h.add(f.edgeId),f.viaJunctionId!==null&&f.turn!==null&&p.set(f.viaJunctionId,f.turn),f=f.parent;return{targetJunctionId:e,targetName:i.name,edgeIds:h,turnsByJunction:p}}const c=this.junctions.get(l.endJunctionId);!c||!c.expanded||(c.leftEdgeId!==null&&!a.has(c.leftEdgeId)&&(a.add(c.leftEdgeId),s.push({edgeId:c.leftEdgeId,parent:r,viaJunctionId:c.id,turn:"left"})),c.rightEdgeId!==null&&!a.has(c.rightEdgeId)&&(a.add(c.rightEdgeId),s.push({edgeId:c.rightEdgeId,parent:r,viaJunctionId:c.id,turn:"right"})))}return null}findNavigationPlanToLandmark(t,e){const n=this.getLandmarkById(e);if(!n)return null;if(t===n.edgeId)return{targetJunctionId:-1,targetName:n.name,edgeIds:new Set([t]),turnsByJunction:new Map,targetLandmarkId:n.id,targetEdgeId:n.edgeId,targetS:n.s};const i=this.edges.get(n.edgeId);if(!i||i.startJunctionId===null)return null;const s=this.findNavigationPlan(t,i.startJunctionId);if(!s)return null;const a=this.junctions.get(i.startJunctionId);if(!a)return null;const r=a.leftEdgeId===n.edgeId?"left":a.rightEdgeId===n.edgeId?"right":null;return r?(s.edgeIds.add(n.edgeId),s.turnsByJunction.set(a.id,r),s.targetName=n.name,s.targetLandmarkId=n.id,s.targetEdgeId=n.edgeId,s.targetS=n.s,s):null}getUpcomingFork(t,e,n,i=240){const s=this.getEdge(t),a=s.length-e;if(a<-5||a>i)return null;const r=this.junctions.get(s.endJunctionId);if(!r||(r.expanded||this.expandJunction(r.id),r.leftEdgeId===null||r.rightEdgeId===null))return null;const l=this.edges.get(r.leftEdgeId),c=this.edges.get(r.rightEdgeId);return{junctionId:r.id,junctionName:r.name,distanceMeters:Math.max(0,a),leftEdgeId:l.id,leftRouteCode:l.route.code,leftDestName:l.destinationName,rightEdgeId:c.id,rightRouteCode:c.route.code,rightDestName:c.destinationName,selectedBranch:n}}sampleAhead(t,e,n,i,s){let a=this.getEdge(t),r=e+n,l=0;for(;r>a.length&&l<3;){const c=this.junctions.get(a.endJunctionId);if(!c)break;c.expanded||this.expandJunction(c.id);const h=i==="left"?c.leftEdgeId:c.rightEdgeId;if(h===null)break;r-=a.length,a=this.getEdge(h),l++}return a.sample(r,s)}getUpcomingCurve(t,e,n,i=240,s=20){const a=this.sample(t,e),r=Math.cos(a.heading),l=Math.sin(a.heading),c=[],h=this.sample(t,e);for(let p=0;p<s;p++){const f=p/(s-1)*i;this.sampleAhead(t,e,f,n,h);const u=h.position.x-a.position.x,m=h.position.z-a.position.z,v=u*r+m*l,g=u*l-m*r;c.push({x:it(v/115,-1,1),y:it(g/i,0,1)})}return c}}function Uo(o,t,e,n,i,s,a){return .5*(2*t+(-o+e)*i+(2*o-5*t+4*e-n)*s+(-o+3*t-3*e+n)*a)}function Ya(o,t,e,n,i,s){return .5*(-o+e+2*(2*o-5*t+4*e-n)*i+3*(-o+3*t-3*e+n)*s)}const Xc={coupe:{maxSpeedMs:138/3.6,accel:10.5,brakeDecel:20,drag:.0032,steerRate:2.15,maxBodyRoll:.075,isLeaningMoto:!1,wheelRadius:.35,halfWidth:1.02,halfLength:2.3,driftYawBonus:1.48,driftSlipMax:.58},moto:{maxSpeedMs:146/3.6,accel:12.6,brakeDecel:22,drag:.0029,steerRate:2.48,maxBodyRoll:.46,isLeaningMoto:!0,wheelRadius:.34,halfWidth:.62,halfLength:1.2,driftYawBonus:1.56,driftSlipMax:.52},coach:{maxSpeedMs:106/3.6,accel:6.8,brakeDecel:14.5,drag:.0039,steerRate:1.65,maxBodyRoll:.095,isLeaningMoto:!1,wheelRadius:.5,halfWidth:1.28,halfLength:4.8,driftYawBonus:1.38,driftSlipMax:.44}};class Ev{state;spec;speedHistory=[];manualSteerHold=0;overtakingActive=!1;overtakeTargetId=-1;grazeCooldown=0;constructor(t,e){this.spec=Xc[e];const n=t.sample(t.rootEdgeId,0);this.state={edgeId:t.rootEdgeId,roadS:0,selectedBranch:Math.random()<.5?"left":"right",lateralOffset:jn,headingOffset:0,speedMs:62/3.6,steerAngle:0,wheelSpin:0,bodyRoll:0,bodyPitch:0,position:new D,quaternion:new qe,travelQuaternion:new qe,forward:new D(0,0,-1),roadSample:n,odometerMeters:0,avg5kmKmh:62,throttleApplied:.35,brakingApplied:!1,isDrifting:!1,driftDir:0,driftSlipAngle:0,driftDuration:0,driftIntensity:0,driftTier:0,nitroCharge:0,nitroCount:0,nitroTimer:0,miniBoostTimer:0,cwwBoostActive:!1},this.syncWorldPose(t)}setVehicleType(t){this.spec=Xc[t],this.state.speedMs=Math.min(this.state.speedMs,this.spec.maxSpeedMs+22)}teleportTo(t,e,n,i){const s=t.getEdge(e);this.state.edgeId=s.id,this.state.roadS=it(n,s.minS,Math.max(0,s.length-12)),this.state.lateralOffset=i?.lateralOffset??jn,this.state.headingOffset=0,this.state.steerAngle=0,this.state.bodyRoll=0,this.state.bodyPitch=0,this.state.isDrifting=!1,this.state.driftDir=0,this.state.driftSlipAngle=0,this.state.driftDuration=0,this.state.driftIntensity=0,this.state.driftTier=0,this.state.speedMs=i?.stop?0:Math.max(this.state.speedMs,56/3.6),this.overtakingActive=!1,this.overtakeTargetId=-1,this.syncWorldPose(t)}resetToRoad(t,e=!1){this.state.lateralOffset=jn,this.state.headingOffset=0,this.state.steerAngle=0,this.state.bodyRoll=0,this.state.bodyPitch=0,this.state.isDrifting=!1,this.state.driftDir=0,this.state.driftSlipAngle=0,this.state.driftDuration=0,this.state.driftIntensity=0,this.state.driftTier=0,this.state.nitroTimer=0,this.state.miniBoostTimer=0,this.state.cwwBoostActive=!1,this.overtakingActive=!1,this.overtakeTargetId=-1,e?(this.state.edgeId=t.rootEdgeId,this.state.roadS=0,this.state.odometerMeters=0,this.state.speedMs=62/3.6,this.state.nitroCount=0,this.state.nitroCharge=0,this.speedHistory=[]):this.state.speedMs=Math.max(this.state.speedMs,42/3.6),this.syncWorldPose(t)}update(t,e,n,i,s,a,r){const l=Math.min(t,.05),c=this.state,h=this.spec;let p=!1,f=null,u=!1,m=!1,v=null,g=!1;this.grazeCooldown=Math.max(0,this.grazeCooldown-l);const d=e.getEdge(c.edgeId),M=d.endJunctionId,y=d.length-c.roadS;if(a){const yt=a.turnsByJunction.get(M);yt&&(c.selectedBranch=yt)}i&&Math.abs(n.steer)>.15?(this.manualSteerHold+=l,this.manualSteerHold>.16&&(p=!0,i=!1,this.manualSteerHold=0,this.overtakingActive=!1)):this.manualSteerHold=0;const x=d.sample(c.roadS);c.nitroTimer=0,c.miniBoostTimer=0,c.cwwBoostActive=!1,c.isDrifting=!1,c.driftDir=0,c.driftSlipAngle=0,c.driftDuration=0,c.driftIntensity=0,c.driftTier=0;let _=0,S=n.throttle,T=n.brake;if(i){c.isDrifting=!1,c.driftDir=0,c.driftDuration=0,c.driftTier=0;const yt=e.sampleAhead(c.edgeId,c.roadS,14,c.selectedBranch),St=e.sampleAhead(c.edgeId,c.roadS,30,c.selectedBranch),U=e.sampleAhead(c.edgeId,c.roadS,62,c.selectedBranch),Gt=Math.max(Math.abs(x.curvature),Math.abs(yt.curvature),Math.abs(St.curvature),Math.abs(U.curvature)*.85),q=it(128/(1+Gt*48),32,h.maxSpeedMs*3.6);let dt=Math.min(s,q,h.maxSpeedMs*3.6)/3.6,ct=jn+it(St.curvature*10,-.24,.24);const Mt=r?r.findLeadVehicle(c.edgeId,c.roadS,54):null;if(this.overtakingActive){const X=r&&Gt<.018&&y>100&&x.tunnelFactor<.1&&r.isLeftLaneClearForOvertake(c.edgeId,c.roadS,16,130);let lt=!1;if(r){for(const Q of r.getAgents())if(Q.id===this.overtakeTargetId&&Q.edgeId===c.edgeId){c.roadS<Q.roadS+Q.halfLength+12&&(lt=!0);break}}!X||!lt?(this.overtakingActive=!1,this.overtakeTargetId=-1):ct=-jn*.92}else if(Mt&&Mt.gapMeters<48)if(r&&Mt.gapMeters<34&&Mt.agent.speedMs<dt-2.2&&Gt<.012&&y>180&&x.tunnelFactor<.1&&r.isLeftLaneClearForOvertake(c.edgeId,c.roadS,24,165))this.overtakingActive=!0,this.overtakeTargetId=Mt.agent.id,ct=-jn*.92;else{const lt=h.halfLength+16;if(Mt.gapMeters<lt)dt=Math.min(dt,Math.max(0,Mt.agent.speedMs-3.5));else{const Q=it((Mt.gapMeters-lt)/28,0,1);dt=Math.min(dt,Ut(Mt.agent.speedMs,dt,Q))}}const ft=!this.overtakingActive&&y<55?(c.selectedBranch==="left"?-1.45:.65)*(1-y/55):0,E=ct+ft-c.lateralOffset,P=it(E*.11,-.32,.32)-c.headingOffset,Z=(x.curvature*.65+yt.curvature*.35)*21;if(_=it(P*2.2+Z,-1,1),n.throttle>.05)S=n.throttle,T=0;else if(n.brake>.05)S=0,T=n.brake;else{const X=dt-c.speedMs;X>.35?(S=it(X*.26,0,.85),T=0):X<-.5?(S=0,T=it(-X*.18,0,.72)):(S=.08,T=0)}}else _=n.steer;const C=1-Math.exp(-(i?8.5:11)*l);c.steerAngle=Ut(c.steerAngle,_,C);const b=c.speedMs,w=h.maxSpeedMs,R=S,z=it(c.speedMs/w,0,1.1),k=R*h.accel*(1-.5*z*z),N=-9.81*x.grade*.32,B=-h.drag*c.speedMs*Math.abs(c.speedMs)-.14*Math.sign(c.speedMs),G=n.handbrake?h.brakeDecel*.72:0,et=T*h.brakeDecel+G;let H=k+N+B;c.speedMs>.05?(H-=et,c.speedMs=Math.max(0,c.speedMs+H*l)):T>.2&&!i?c.speedMs=it(c.speedMs-T*5.2*l,-8,w):c.speedMs=Math.max(0,c.speedMs+Math.max(0,k)*l),c.speedMs=it(c.speedMs,-8,w);const at=Math.abs(c.speedMs),K=it(at/5.5,0,1)*(1-.28*it(z,0,1)),Y=c.steerAngle*h.steerRate*K*Math.sign(c.speedMs||1),mt=c.speedMs*Math.cos(c.headingOffset)*l,xt=c.speedMs*Math.sin(c.headingOffset)*l;if(c.roadS+=mt,c.lateralOffset+=xt,c.headingOffset+=(Y-x.curvature*c.speedMs)*l,c.headingOffset=it(c.headingOffset,-.88,.88),!i&&!c.isDrifting&&Math.abs(n.steer)<.05&&at>4&&(c.headingOffset*=Math.exp(-1.15*l)),c.roadS>=d.length){const yt=e.getJunction(d.endJunctionId);if(yt){yt.expanded||e.expandJunction(yt.id),a&&a.targetJunctionId===yt.id&&(u=!0);let St=c.selectedBranch;i||(St=c.lateralOffset+c.headingOffset*6.5<.15?"left":"right");const U=St==="left"?yt.leftEdgeId:yt.rightEdgeId;if(U!==null){const Gt=c.roadS-d.length;c.edgeId=U,c.roadS=Gt,this.overtakingActive=!1,this.overtakeTargetId=-1,c.selectedBranch=Math.random()<.5?"left":"right",c.lateralOffset=it(c.lateralOffset,-2.5,2.5),f=e.getEdge(U)}else c.roadS=d.length}}else if(c.roadS<d.minS)if(d.startJunctionId!==null){const yt=e.getJunction(d.startJunctionId);if(yt&&yt.parentEdgeId!==null){const St=e.getEdge(yt.parentEdgeId);c.edgeId=St.id,c.roadS=Math.max(St.minS,St.length+(c.roadS-d.minS))}else c.roadS=d.minS}else c.roadS=d.minS;a&&a.targetLandmarkId!==void 0&&a.targetEdgeId===c.edgeId&&a.targetS!==void 0&&Math.abs(c.roadS-a.targetS)<28&&(u=!0);const V=e.sample(c.edgeId,c.roadS),st=-(V.halfWidth+V.turnoutExtraLeft-h.halfWidth+.25),J=V.halfWidth+V.turnoutExtraRight-h.halfWidth+.25;if(c.lateralOffset>J?(c.lateralOffset=J,c.headingOffset>0&&(c.headingOffset*=.2),c.speedMs*=Math.max(.9,1-.35*l)):c.lateralOffset<st&&(c.lateralOffset=st,c.headingOffset<0&&(c.headingOffset*=.2),c.speedMs*=Math.max(.9,1-.35*l)),this.syncWorldPose(e),r&&this.grazeCooldown<=0){const yt=r.checkPlayerGraze(c.position,c.roadSample.right,h.halfWidth,h.halfLength);yt&&yt.hit&&(m=!0,this.grazeCooldown=.65,c.lateralOffset=it(c.lateralOffset+yt.pushLatSign*.95,st,J),c.headingOffset=it(c.headingOffset+yt.pushLatSign*.08,-.5,.5),c.speedMs=yt.sameDir?Math.min(c.speedMs*.78,yt.otherSpeedMs):Math.max(5,c.speedMs*.64),this.syncWorldPose(e))}const j=(c.speedMs-b)/l,I=c.speedMs*Y,$=it(j*.004,-.045,.048),gt=h.isLeaningMoto?it(-I*.038,-h.maxBodyRoll,h.maxBodyRoll):it(I*.01,-h.maxBodyRoll,h.maxBodyRoll),Rt=1-Math.exp(-8.5*l);for(c.bodyPitch=Ut(c.bodyPitch,$,Rt),c.bodyRoll=Ut(c.bodyRoll,gt,Rt),c.wheelSpin+=c.speedMs/h.wheelRadius*l,c.odometerMeters+=Math.abs(mt),c.throttleApplied=R,c.brakingApplied=T>.12||n.handbrake,this.speedHistory.push({s:c.odometerMeters,speedMs:c.speedMs});this.speedHistory.length>2&&c.odometerMeters-this.speedHistory[0].s>5e3;)this.speedHistory.shift();if(this.speedHistory.length>0){let yt=0;const St=Math.max(1,Math.floor(this.speedHistory.length/40));let U=0;for(let Gt=0;Gt<this.speedHistory.length;Gt+=St)yt+=this.speedHistory[Gt].speedMs,U++;c.avg5kmKmh=yt/Math.max(1,U)*3.6}return{disengagedAutosteer:p,enteredEdge:f,arrivedAtTarget:u,collidedWithTraffic:m,triggeredBoost:v,bankedNitroCanister:g}}syncWorldPose(t){const e=this.state,n=t.sample(e.edgeId,e.roadS);e.roadSample=n,e.position.copy(n.position).addScaledVector(n.right,e.lateralOffset).addScaledVector(n.up,.05);const i=Math.atan(n.grade),s=n.heading+e.headingOffset,a=new xn(i,-s,n.bankAngle,"YXZ");e.travelQuaternion.setFromEuler(a);const r=s+e.driftSlipAngle,l=new xn(i,-r,n.bankAngle,"YXZ");e.quaternion.setFromEuler(l),e.forward.set(0,0,-1).applyQuaternion(e.quaternion).normalize()}}function Av(){const o={uTime:{value:0},uZenith:{value:new W("#1f5fc2")},uMidSky:{value:new W("#64a2e3")},uHorizon:{value:new W("#bedaf0")},uSunDir:{value:new D(.3,.5,-.8)},uSunColor:{value:new W("#fff5df")},uCloudTint:{value:new W("#ffffff")},uCloudCover:{value:.45},uRainFactor:{value:0},uFogFactor:{value:0},uSnowFactor:{value:0},uStarOpacity:{value:0}};return{material:new on({side:un,depthWrite:!1,fog:!1,uniforms:o,vertexShader:`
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

      ${Tn}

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
    `}),uniforms:o}}const $h={dawn:6,noon:12.6,sunset:17.85,twilight:18.65,night:22.5},Si=[{hour:0,zenith:new W("#04070f"),midSky:new W("#0b1322"),horizon:new W("#182334"),sunColor:new W("#8eb0d8"),fogColor:new W("#101926"),cloudTop:new W("#303d52"),cloudShadow:new W("#131b28"),hemiSky:new W("#2a3e5e"),hemiGround:new W("#141b1e"),sunIntensity:.42,hemiIntensity:.48,exposure:1.05,sunElevationDeg:-26,sunAzimuthDeg:205,starOpacity:1,skyCloudTint:new W("#263245")},{hour:5.1,zenith:new W("#111d36"),midSky:new W("#2c3c5c"),horizon:new W("#9c6b64"),sunColor:new W("#ffaa70"),fogColor:new W("#4a4c62"),cloudTop:new W("#b58d82"),cloudShadow:new W("#363e54"),hemiSky:new W("#5a6a8c"),hemiGround:new W("#232a28"),sunIntensity:.72,hemiIntensity:.62,exposure:1.04,sunElevationDeg:-2,sunAzimuthDeg:78,starOpacity:.42,skyCloudTint:new W("#d89c7f")},{hour:6,zenith:new W("#215294"),midSky:new W("#649cd2"),horizon:new W("#ecc69e"),sunColor:new W("#ffd8a2"),fogColor:new W("#b6cde0"),cloudTop:new W("#fff2de"),cloudShadow:new W("#6680a2"),hemiSky:new W("#9ec6f0"),hemiGround:new W("#4a5c44"),sunIntensity:4.1,hemiIntensity:1.24,exposure:1.18,sunElevationDeg:14.5,sunAzimuthDeg:64,starOpacity:0,skyCloudTint:new W("#ffe8ca")},{hour:9.2,zenith:new W("#1f5cb4"),midSky:new W("#66a0dc"),horizon:new W("#c2ddf0"),sunColor:new W("#fff2d8"),fogColor:new W("#a6c8e0"),cloudTop:new W("#fafaf7"),cloudShadow:new W("#7490ac"),hemiSky:new W("#a4cef4"),hemiGround:new W("#4f6246"),sunIntensity:4.05,hemiIntensity:1.32,exposure:1.18,sunElevationDeg:39,sunAzimuthDeg:52,starOpacity:0,skyCloudTint:new W("#ffffff")},{hour:12.6,zenith:new W("#1b58bc"),midSky:new W("#5c9cde"),horizon:new W("#bedaf0"),sunColor:new W("#fff8eb"),fogColor:new W("#a2c4df"),cloudTop:new W("#fcfcfa"),cloudShadow:new W("#7692ae"),hemiSky:new W("#a8d2f6"),hemiGround:new W("#54664a"),sunIntensity:4,hemiIntensity:1.38,exposure:1.16,sunElevationDeg:59,sunAzimuthDeg:18,starOpacity:0,skyCloudTint:new W("#ffffff")},{hour:17.85,zenith:new W("#26345c"),midSky:new W("#845a66"),horizon:new W("#f48c58"),sunColor:new W("#ff9652"),fogColor:new W("#c8866c"),cloudTop:new W("#ffc296"),cloudShadow:new W("#484460"),hemiSky:new W("#b6b2d4"),hemiGround:new W("#4d4640"),sunIntensity:3.95,hemiIntensity:1.16,exposure:1.2,sunElevationDeg:9.8,sunAzimuthDeg:-68,starOpacity:.05,skyCloudTint:new W("#ffaa7e")},{hour:18.65,zenith:new W("#232542"),midSky:new W("#4c476b"),horizon:new W("#8c718c"),sunColor:new W("#b69cc8"),fogColor:new W("#5a5272"),cloudTop:new W("#887c9b"),cloudShadow:new W("#322f4a"),hemiSky:new W("#6a628a"),hemiGround:new W("#24262c"),sunIntensity:.68,hemiIntensity:.64,exposure:1.04,sunElevationDeg:-3.5,sunAzimuthDeg:-82,starOpacity:.36,skyCloudTint:new W("#997f9c")},{hour:22.5,zenith:new W("#050812"),midSky:new W("#0c1424"),horizon:new W("#192536"),sunColor:new W("#90b2da"),fogColor:new W("#111a28"),cloudTop:new W("#324056"),cloudShadow:new W("#141c29"),hemiSky:new W("#2d4264"),hemiGround:new W("#151c1f"),sunIntensity:.44,hemiIntensity:.5,exposure:1.06,sunElevationDeg:-24,sunAzimuthDeg:-135,starOpacity:1,skyCloudTint:new W("#283549")},{hour:24,zenith:new W("#04070f"),midSky:new W("#0b1322"),horizon:new W("#182334"),sunColor:new W("#8eb0d8"),fogColor:new W("#101926"),cloudTop:new W("#303d52"),cloudShadow:new W("#131b28"),hemiSky:new W("#2a3e5e"),hemiGround:new W("#141b1e"),sunIntensity:.42,hemiIntensity:.48,exposure:1.05,sunElevationDeg:-26,sunAzimuthDeg:-155,starOpacity:1,skyCloudTint:new W("#263245")}],ko=530,Cv=-200,Rv=430;function qc(o){const t=Math.sin(o*127.1+311.7)*43758.5453123;return t-Math.floor(t)}function $a(o){const t=Math.floor(o),e=o-t,n=e*e*(3-2*e);return Ut(qc(t),qc(t+1),n)}class Pv{skyMesh;sunLight;hemiLight;fog;skyMaterial;skyUniforms;out={sunDir:new D(.4,.6,-.6),sunColor:new W("#fff4df"),skyColor:new W("#9bc5ee"),groundBounceColor:new W("#425236"),cloudTopColor:new W,cloudShadowColor:new W,horizonFogColor:new W,fogDensity:55e-5,mistBaseY:420,mistBandStrength:.45,cloudBandIntensity:.65,nightFactor:0,fogFactor:0,rainFactor:0,cloudSeaWeight:0,snowFactor:0,snowAccumulation:0,snowLineWorldY:ko,frostRoughnessBoost:0,activeWeatherLabel:"晴朗通透",autoHeadlightsNeeded:!1};curClearWeight=1;curCloudSeaWeight=0;curFogWeight=0;curRainWeight=0;curSnowWeight=0;curSnowAccumulation=0;curSnowLineY=ko;curFrostBoost=0;weatherClock=0;cZenith=new W;cMid=new W;cHorizon=new W;cSun=new W;cFog=new W;cSkyCloud=new W;cHemiSky=new W;cHemiGround=new W;cTaiwanRainSky=new W("#546d7e");cTaiwanRainMist=new W("#849eac");cTaiwanFogMist=new W("#aec2cc");cTaiwanSnowSky=new W("#7f96aa");cTaiwanSnowMist=new W("#c8d8e4");cNightFog=new W("#142030");constructor(t,e){const n=new Di(9500,44,26),{material:i,uniforms:s}=Av();this.skyMaterial=i,this.skyUniforms=s,this.skyMesh=new ht(n,this.skyMaterial),this.skyMesh.frustumCulled=!1,t.add(this.skyMesh),this.sunLight=new Pf(16770748,3.6),this.sunLight.castShadow=e.shadowsEnabled,this.sunLight.shadow.mapSize.set(e.shadowMapSize,e.shadowMapSize),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=310;const a=92;this.sunLight.shadow.camera.left=-a,this.sunLight.shadow.camera.right=a,this.sunLight.shadow.camera.top=a,this.sunLight.shadow.camera.bottom=-a,this.sunLight.shadow.bias=-35e-5,this.sunLight.shadow.normalBias=.048,t.add(this.sunLight),t.add(this.sunLight.target),this.hemiLight=new Tf(11195124,5531210,1.32),t.add(this.hemiLight),this.fog=new cl(11127523,55e-5),t.fog=this.fog}applyQuality(t){this.sunLight.castShadow=t.shadowsEnabled,this.sunLight.shadow.mapSize.width!==t.shadowMapSize&&(this.sunLight.shadow.mapSize.set(t.shadowMapSize,t.shadowMapSize),this.sunLight.shadow.map&&(this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null))}update(t,e,n,i,s,a,r=!1,l=!1,c=2640){const h=(n%24+24)%24;let p=Si[0],f=Si[1];for(let L=0;L<Si.length-1;L++)if(h>=Si[L].hour&&h<=Si[L+1].hour){p=Si[L],f=Si[L+1];break}const u=Math.max(.001,f.hour-p.hour),m=Bt(0,1,(h-p.hour)/u);let v=i==="clear"?1:0,g=i==="cloudsea"?1:0,d=i==="fog"?1:0,M=i==="rain"?1:0,y=i==="snow"?1:0;if(r){this.weatherClock+=t*.0045;const L=$a(this.weatherClock*1+3.1),E=$a(this.weatherClock*1.7+17.4),F=$a(this.weatherClock*2.3+41.9),P=Math.exp(-(((h-6.75)/2.2)**2)),Z=Math.exp(-(((h-11.25)/2.6)**2)),X=Math.exp(-(((h-15.75)/2.3)**2));let lt=.25+Z*1.35+L*.65,Q=.22+P*1.45+E*.65,pt=.12+X*.95+Math.max(0,F-.35)*.95,Tt=.08+X*.85+Math.max(0,L+F-1.05)*1.1;const vt=l?1:Bt(2780,2920,c);let At=Tt*(1-vt),Pt=Tt*vt;const Ot=Math.max(.001,lt+Q+pt+At+Pt);v=lt/Ot,g=Q/Ot,d=pt/Ot,M=At/Ot,y=Pt/Ot}const x=r?1-Math.exp(-Math.min(t,.1)*.35):1-Math.exp(-2.2*Math.min(t,.1));this.curClearWeight=Ut(this.curClearWeight,v,x),this.curCloudSeaWeight=Ut(this.curCloudSeaWeight,g,x),this.curFogWeight=Ut(this.curFogWeight,d,x),this.curRainWeight=Ut(this.curRainWeight,M,x),this.curSnowWeight=Ut(this.curSnowWeight,y,x);let _=this.curSnowWeight,S=0,T=ko,C=0;if(l){T=Ut(Cv,Rv,it(this.curRainWeight*1.25,0,1));const L=this.curClearWeight*.88+this.curCloudSeaWeight*.85+this.curFogWeight*.85+this.curRainWeight*.55+this.curSnowWeight*1;S=r?Math.max(.78,L):it(L,.52,1),_=it(this.curSnowWeight+this.curRainWeight*.25,0,1),C=it(.32+this.curFogWeight*.28+this.curSnowWeight*.38,0,.85)}else T=ko,S=it(this.curSnowWeight*.86,0,.9),_=this.curSnowWeight,C=it(this.curSnowWeight*.55,0,.65);const b=1-Math.exp(-Math.min(t,.1)*1.85);this.curSnowAccumulation=Ut(this.curSnowAccumulation,S,b),this.curSnowLineY=Ut(this.curSnowLineY,T,b),this.curFrostBoost=Ut(this.curFrostBoost,C,b);let w="晴朗通透";const R=Math.max(this.curClearWeight,this.curCloudSeaWeight,this.curFogWeight,this.curRainWeight,this.curSnowWeight);l?this.curSnowWeight===R&&this.curSnowWeight>.22?w="暴雪銀白":this.curRainWeight===R&&this.curRainWeight>.22?w="高海拔雨夾雪":this.curFogWeight===R&&this.curFogWeight>.22?w="霧淞濃霧":this.curCloudSeaWeight===R&&this.curCloudSeaWeight>.22?w="雲海殘雪":w="高山晴雪":this.curSnowWeight===R&&this.curSnowWeight>.22?w="高海拔飄雪":this.curRainWeight===R&&this.curRainWeight>.22?w="高山細雨":this.curFogWeight===R&&this.curFogWeight>.22?w="午後濃霧":this.curCloudSeaWeight===R&&this.curCloudSeaWeight>.22?w="雲海山嵐":w="晴朗通透",this.cZenith.copy(p.zenith).lerp(f.zenith,m),this.cMid.copy(p.midSky).lerp(f.midSky,m),this.cHorizon.copy(p.horizon).lerp(f.horizon,m),this.cSun.copy(p.sunColor).lerp(f.sunColor,m),this.cFog.copy(p.fogColor).lerp(f.fogColor,m),this.cSkyCloud.copy(p.skyCloudTint).lerp(f.skyCloudTint,m),this.cHemiSky.copy(p.hemiSky).lerp(f.hemiSky,m),this.cHemiGround.copy(p.hemiGround).lerp(f.hemiGround,m),this.out.cloudTopColor.copy(p.cloudTop).lerp(f.cloudTop,m),this.out.cloudShadowColor.copy(p.cloudShadow).lerp(f.cloudShadow,m);const z=Ci.degToRad(Ut(p.sunElevationDeg,f.sunElevationDeg,m)),k=Ci.degToRad(Ut(p.sunAzimuthDeg,f.sunAzimuthDeg,m)),N=Ut(p.starOpacity,f.starOpacity,m),B=it(Bt(8,-8,Ci.radToDeg(z)),0,1),G=this.curRainWeight,et=this.curFogWeight,H=this.curSnowWeight,at=it(et*.8+G*.92+H*.78,0,.96),K=this.cTaiwanRainSky.clone().lerp(this.cNightFog,B*.88),Y=this.cTaiwanSnowSky.clone().lerp(this.cNightFog,B*.88),mt=this.cTaiwanRainMist.clone().lerp(this.cNightFog,B*.88),xt=this.cTaiwanFogMist.clone().lerp(this.cNightFog,B*.88),V=this.cTaiwanSnowMist.clone().lerp(this.cNightFog,B*.88),st=Math.max(.001,G+et+H),J=K.clone().multiplyScalar((G+et*.65)/st).add(Y.clone().multiplyScalar((H+et*.35)/st)),j=mt.clone().multiplyScalar(G/st).add(xt.clone().multiplyScalar(et/st)).add(V.clone().multiplyScalar(H/st));this.cZenith.lerp(J,at*.88),this.cMid.lerp(j,at*.84),this.cHorizon.lerp(j,at*.9),this.cFog.lerp(j,at*.92),this.cHemiSky.lerp(j,at*.76),this.out.cloudTopColor.lerp(j.clone().multiplyScalar(1.04),at*.85),this.out.cloudShadowColor.lerp(J.clone().multiplyScalar(.78),at*.85);const I=z>-.05?Math.max(.08,z):.62;this.out.sunDir.set(Math.sin(k)*Math.cos(I),Math.sin(I),-Math.cos(k)*Math.cos(I)).normalize(),this.skyMesh.position.copy(s);const $=this.skyUniforms;$.uTime.value=e,$.uZenith.value.copy(this.cZenith),$.uMidSky.value.copy(this.cMid),$.uHorizon.value.copy(this.cHorizon),$.uSunDir.value.set(Math.sin(k)*Math.cos(z),Math.sin(z),-Math.cos(k)*Math.cos(z)),$.uSunColor.value.copy(this.cSun),$.uCloudTint.value.copy(this.cSkyCloud),$.uCloudCover.value=it(.32+this.curCloudSeaWeight*.28+et*.55+G*.65+H*.58,.22,.98),$.uRainFactor.value=G,$.uFogFactor.value=et,$.uSnowFactor.value=H,$.uStarOpacity.value=N*(1-at*.9);const gt=1-G*.44-et*.4-H*.34;this.sunLight.color.copy(this.cSun),this.sunLight.intensity=Ut(p.sunIntensity,f.sunIntensity,m)*Math.max(.42,gt);const Rt=184/Math.max(512,this.sunLight.shadow.mapSize.width),yt=Math.max(.25,Rt*2),St=Math.round(s.x/yt)*yt,U=Math.round(s.y/yt)*yt,Gt=Math.round(s.z/yt)*yt;this.sunLight.target.position.set(St,U,Gt),this.sunLight.position.set(St+this.out.sunDir.x*165,U+this.out.sunDir.y*165,Gt+this.out.sunDir.z*165),this.sunLight.target.updateMatrixWorld(),this.hemiLight.color.copy(this.cHemiSky),this.hemiLight.groundColor.copy(this.cHemiGround),this.hemiLight.intensity=Ut(p.hemiIntensity,f.hemiIntensity,m)*(1+G*.48+et*.44+H*.42+this.curSnowAccumulation*.12);const q=38e-5+this.curCloudSeaWeight*36e-5+G*.00175+et*.0042+H*.00125+B*35e-5;this.fog.color.copy(this.cFog),this.fog.density=q;const dt=s.y-Ut(115,-24,it(G*.85+et*1+H*.65,0,1))-this.curCloudSeaWeight*38,ct=it(.38+this.curCloudSeaWeight*.46+G*.52+et*.62+H*.36,.32,1),Mt=it(.32+this.curCloudSeaWeight*.62+G*.58+et*.62+H*.48,.28,1),ft=this.curSnowAccumulation*(1-at*.65)*(1-B)*.06;return a.toneMappingExposure=Ut(p.exposure,f.exposure,m)*(1-G*.04-et*.02-ft),this.out.sunColor.copy(this.cSun),this.out.skyColor.copy(this.cMid),this.out.groundBounceColor.copy(this.cHemiGround),this.out.horizonFogColor.copy(this.cFog),this.out.fogDensity=q,this.out.mistBaseY=dt,this.out.mistBandStrength=ct,this.out.cloudBandIntensity=Mt,this.out.nightFactor=B,this.out.fogFactor=et,this.out.rainFactor=G,this.out.cloudSeaWeight=this.curCloudSeaWeight,this.out.snowFactor=_>.001||this.curSnowWeight>.001?it(_,0,1):0,this.out.snowAccumulation=this.curSnowAccumulation,this.out.snowLineWorldY=this.curSnowLineY,this.out.frostRoughnessBoost=this.curFrostBoost,this.out.activeWeatherLabel=w,this.out.autoHeadlightsNeeded=B>.44||et>.42||G>.44||H>.45,this.out}dispose(){this.skyMesh.geometry.dispose(),this.skyMaterial.dispose()}}function Lv(o){return{firBoughAlpha:Yc(o,4201,{baseR:32,baseG:54,baseB:28,tipR:58,tipG:82,tipB:42,needleLen:19,count:820}),cypressScaleAlpha:Yc(o,1091,{baseR:30,baseG:50,baseB:26,tipR:54,tipG:78,tipB:38,needleLen:15,count:900}),pineNeedleTuftAlpha:Dv(o,2137),broadleafCanopyAlpha:Us(o,7731,{dark:[28,46,20],mid:[54,78,34],light:[86,106,48],leafW:7.5,leafH:15.5,count:820,accentProb:0}),mapleLeafAlpha:Us(o,3307,{dark:[36,46,22],mid:[68,72,34],light:[106,82,46],leafW:8,leafH:14.5,count:780,accentProb:.24,accentCol:[118,66,42]}),beechGoldenLeafAlpha:Us(o,4423,{dark:[38,52,22],mid:[74,88,38],light:[114,114,52],leafW:7.2,leafH:15,count:800,accentProb:.18,accentCol:[122,114,54]}),rhododendronBloomAlpha:Us(o,5519,{dark:[24,42,20],mid:[44,68,30],light:[72,94,44],leafW:6.8,leafH:15.2,count:880,accentProb:.035,accentCol:[198,194,184],accentRadius:3.5}),fernFrondAlpha:Iv(o,6103),giantAroidLeafAlpha:Fv(o,8821),yushanCaneMatAlpha:$c(o,6683,!1),miscanthusPlumeAlpha:$c(o,9183,!0),alpineWildflowerAlpha:Us(o,7919,{dark:[32,50,22],mid:[58,82,36],light:[92,110,50],leafW:6.2,leafH:13.5,count:760,accentProb:.025,accentCol:[204,204,188],accentRadius:2.8})}}function _s(o){let t=o>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Us(o,t,e){const s=document.createElement("canvas");s.width=256,s.height=256;const a=s.getContext("2d");a.clearRect(0,0,256,256),a.scale(.5,.5);const r=_s(t),l=[{x:256,y:258,rx:148,ry:138},{x:162,y:274,rx:108,ry:98},{x:350,y:268,rx:108,ry:100},{x:214,y:162,rx:104,ry:94},{x:304,y:170,rx:102,ry:92},{x:256,y:344,rx:118,ry:88}];a.strokeStyle="rgba(42, 34, 24, 0.85)",a.lineWidth=5,a.lineCap="round",a.beginPath(),a.moveTo(256,468),a.lineTo(256,175),a.moveTo(256,330),a.lineTo(155,250),a.moveTo(256,315),a.lineTo(356,242),a.stroke();const c=[{frac:.34,col:e.dark,radScale:.82,sizeScale:1.15},{frac:.42,col:e.mid,radScale:.96,sizeScale:1},{frac:.24,col:e.light,radScale:1.04,sizeScale:.88}];for(let h=0;h<c.length;h++){const p=c[h],f=Math.round(e.count*p.frac);for(let u=0;u<f;u++){const m=l[Math.floor(r()*l.length)],v=r()*Math.PI*2,g=Math.pow(r(),.58)*p.radScale,d=m.x+Math.cos(v)*m.rx*g,M=m.y+Math.sin(v)*m.ry*g;if(d<16||d>496||M<16||M>496)continue;const y=.84+r()*.32,x=1.08-M/512*.22,_=h===2&&e.accentCol&&r()<e.accentProb;if(_&&e.accentRadius&&e.accentCol){a.fillStyle=`rgb(${e.accentCol[0]},${e.accentCol[1]},${e.accentCol[2]})`,a.beginPath(),a.arc(d,M,e.accentRadius*(.75+r()*.5),0,Math.PI*2),a.fill();continue}const S=_&&e.accentCol?e.accentCol:p.col,T=Math.min(255,Math.round(S[0]*y*x)),C=Math.min(255,Math.round(S[1]*y*x)),b=Math.min(255,Math.round(S[2]*y*x)),w=e.leafW*p.sizeScale*(.7+r()*.65),R=e.leafH*p.sizeScale*(.72+r()*.62),z=Math.atan2(M-280,d-256)+(r()-.5)*1.5;a.save(),a.translate(d,M),a.rotate(z),a.fillStyle=`rgb(${T},${C},${b})`,a.beginPath(),a.moveTo(0,-R*.55),a.quadraticCurveTo(w*.85,-R*.06,0,R*.55),a.quadraticCurveTo(-w*.85,-R*.06,0,-R*.55),a.fill(),a.restore()}}return o(new Te(s),!0,!1)}function Yc(o,t,e){const s=document.createElement("canvas");s.width=256,s.height=256;const a=s.getContext("2d");a.clearRect(0,0,256,256),a.scale(.5,.5);const r=_s(t),l=[{x:256,y:260,rx:152,ry:122},{x:165,y:280,rx:108,ry:88},{x:348,y:276,rx:108,ry:88},{x:256,y:174,rx:112,ry:86},{x:256,y:340,rx:116,ry:78}];for(let c=0;c<e.count;c++){const h=l[Math.floor(r()*l.length)],p=r()*Math.PI*2,f=Math.pow(r(),.56),u=h.x+Math.cos(p)*h.rx*f,m=h.y+Math.sin(p)*h.ry*f;if(u<20||u>492||m<20||m>492)continue;const v=c/e.count,g=1.08-m/512*.24,d=(.72+v*.42)*g*(.86+r()*.28),M=Math.min(255,Math.round((e.baseR+(e.tipR-e.baseR)*v)*d)),y=Math.min(255,Math.round((e.baseG+(e.tipG-e.baseG)*v)*d)),x=Math.min(255,Math.round((e.baseB+(e.tipB-e.baseB)*v)*d)),_=Math.atan2(m-270,u-256)+(r()-.5)*.9;a.strokeStyle=`rgb(${M},${y},${x})`,a.lineWidth=2.6+r()*1.6,a.lineCap="round";for(let S=-1;S<=1;S++){const T=_+S*.45,C=e.needleLen*(.72+r()*.55);a.beginPath(),a.moveTo(u,m),a.lineTo(u+Math.cos(T)*C,m+Math.sin(T)*C),a.stroke()}}return o(new Te(s),!0,!1)}function Dv(o,t){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.clearRect(0,0,256,256),i.scale(.5,.5);const s=_s(t),a=[{x:256,y:245,r:108},{x:164,y:274,r:88},{x:348,y:268,r:90},{x:215,y:176,r:84},{x:302,y:184,r:82},{x:256,y:325,r:84}];for(let r=0;r<a.length;r++){const l=a[r];for(let c=0;c<95;c++){const h=c/95*Math.PI*2+(s()-.5)*.22,p=s()*l.r*.35,f=l.r*(.48+s()*.52),u=l.x+Math.cos(h)*p,m=l.y+Math.sin(h)*p,v=(.7+c/95*.35)*(.85+s()*.3);i.strokeStyle=`rgb(${Math.round(38*v)},${Math.round(62*v)},${Math.round(30*v)})`,i.lineWidth=2+s()*1.4,i.lineCap="round",i.beginPath(),i.moveTo(u,m),i.lineTo(u+Math.cos(h)*f,m+Math.sin(h)*f),i.stroke()}}return o(new Te(n),!0,!1)}function Iv(o,t){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.clearRect(0,0,256,256),i.scale(.5,.5);const s=_s(t);for(let a=0;a<7;a++){const r=(a/6-.5)*2.15+(s()-.5)*.16,l=290+(1-Math.abs(r)*.32)*135,c=256+r*18,h=492,p=c+Math.sin(r)*l,f=h-Math.cos(r*.72)*l,u=(c+p)*.5+r*22,m=(h+f)*.5-38,v=.74+a%3*.14;i.strokeStyle=`rgb(${Math.round(44*v)},${Math.round(68*v)},${Math.round(28*v)})`,i.lineWidth=3.2,i.beginPath(),i.moveTo(c,h),i.quadraticCurveTo(u,m,p,f),i.stroke();const g=18;for(let d=2;d<g;d++){const M=d/(g-1),y=1-M,x=y*y*c+2*y*M*u+M*M*p,_=y*y*h+2*y*M*m+M*M*f,S=2*y*(u-c)+2*M*(p-u),T=2*y*(m-h)+2*M*(f-m),C=Math.atan2(T,S),b=(1-Math.pow(M,1.35))*56*Math.sin(Math.min(1,M*2.4)*Math.PI*.5)+7;for(const w of[-1,1]){const R=C+w*1.15,z=Math.round((42+M*22)*v),k=Math.round((70+M*28)*v),N=Math.round((28+M*14)*v);i.fillStyle=`rgb(${z},${k},${N})`,i.save(),i.translate(x,_),i.rotate(R),i.beginPath(),i.ellipse(b*.45,0,b*.5,4.8*(1-M*.4),0,0,Math.PI*2),i.fill(),i.restore()}}}return o(new Te(n),!0,!1)}function Fv(o,t){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.clearRect(0,0,256,256),i.scale(.5,.5);const s=_s(t);for(let a=0;a<32;a++){const r=(s()-.5)*1.9,l=120+s()*215,c=256+Math.sin(r)*l*.85,h=468-Math.cos(r*.7)*l,p=r*.85+(s()-.5)*.5,f=22+s()*18,u=44+s()*32,m=.62+a/32*.45,v=Math.round((34+s()*14)*m),g=Math.round((58+s()*22)*m),d=Math.round((26+s()*10)*m);i.strokeStyle=`rgb(${Math.round(v*.8)},${Math.round(g*.8)},${Math.round(d*.8)})`,i.lineWidth=3.5,i.beginPath(),i.moveTo(256+(s()-.5)*35,504),i.quadraticCurveTo((256+c)*.5,(504+h)*.5,c,h),i.stroke(),i.save(),i.translate(c,h),i.rotate(p),i.fillStyle=`rgb(${v},${g},${d})`,i.beginPath(),i.moveTo(0,-u*.55),i.quadraticCurveTo(f*.9,-u*.05,0,u*.55),i.quadraticCurveTo(-f*.9,-u*.05,0,-u*.55),i.fill(),i.restore()}return o(new Te(n),!0,!1)}function $c(o,t,e){const i=document.createElement("canvas");i.width=256,i.height=256;const s=i.getContext("2d");s.clearRect(0,0,256,256),s.scale(.5,.5);const a=_s(t),r=e?125:155;for(let l=0;l<r;l++){const c=256+(a()-.5)*260,h=(a()-.5)*240,p=165+a()*255,f=2.6+a()*3.4,u=.72+a()*.42,m=s.createLinearGradient(c,508,c+h,508-p);m.addColorStop(0,`rgb(${Math.round(36*u)},${Math.round(54*u)},${Math.round(24*u)})`),m.addColorStop(.6,e?`rgb(${Math.round(78*u)},${Math.round(92*u)},${Math.round(48*u)})`:`rgb(${Math.round(62*u)},${Math.round(86*u)},${Math.round(38*u)})`),m.addColorStop(1,e?`rgb(${Math.round(138*u)},${Math.round(136*u)},${Math.round(102*u)})`:`rgb(${Math.round(94*u)},${Math.round(108*u)},${Math.round(56*u)})`),s.strokeStyle=m,s.lineWidth=f,s.lineCap="round",s.beginPath(),s.moveTo(c,510),s.quadraticCurveTo(c+h*.36,510-p*.66,c+h,510-p),s.stroke()}if(e){const l=[{bx:195,tx:148,ty:112},{bx:248,tx:238,ty:68},{bx:294,tx:332,ty:94},{bx:336,tx:386,ty:132}];for(const c of l){s.strokeStyle="#7b7c54",s.lineWidth=2.6,s.beginPath(),s.moveTo(c.bx,508),s.quadraticCurveTo((c.bx+c.tx)*.5,290,c.tx,c.ty+66),s.stroke();for(let h=0;h<30;h++){const p=(a()-.5)*1.1,f=38+a()*54,u=c.ty+64-a()*24,m=c.tx+Math.sin(p)*f,v=u-Math.cos(p)*f*.85,g=Math.round(168+a()*44);s.strokeStyle=`rgba(${g}, ${Math.round(g*.96)}, ${Math.round(g*.84)}, ${.46+a()*.36})`,s.lineWidth=1.5+a()*1.6,s.beginPath(),s.moveTo(c.tx,u),s.quadraticCurveTo(c.tx+Math.sin(p)*f*.5,u-f*.55,m,v),s.stroke()}}}return o(new Te(i),!0,!1)}function Nv(o){const t=[],e=new Map,n=new Map,i=new Map,s=new Map,a=new Map,r=new Map,l=(Q,pt=!0,Tt=!1)=>(Q.colorSpace=pt?nn:Un,Q.anisotropy=Math.min(16,o),Tt&&(Q.wrapS=Ei,Q.wrapT=Ei),Q.needsUpdate=!0,t.push(Q),Q),{roadColor:c,roadRoughness:h,roadBump:p}=Uv(l),f=kv(l),u=Hv(l),m=Wv(l),v=Ov(l),g=Gv(l),d=Zc(l,1),M=Zc(l,-1),y=Xv(l),{color:x,normal:_,roughness:S}=jv(l),T=Qv(l),C=t1(l),b=e1(l),w=$v(l),R=Kv(l),z=Zv(l),k=Jv(l),{firBoughAlpha:N,cypressScaleAlpha:B,pineNeedleTuftAlpha:G,broadleafCanopyAlpha:et,mapleLeafAlpha:H,beechGoldenLeafAlpha:at,rhododendronBloomAlpha:K,fernFrondAlpha:Y,giantAroidLeafAlpha:mt,yushanCaneMatAlpha:xt,miscanthusPlumeAlpha:V,alpineWildflowerAlpha:st}=Lv(l),J=new bf,j="/mountain/",I=(Q,pt)=>{const Tt=J.load(`${j}assets/textures/${Q}`);return Tt.colorSpace=pt?nn:Un,Tt.wrapS=Ei,Tt.wrapT=Ei,Tt.anisotropy=Math.min(16,o),Tt.generateMipmaps=!0,Tt.minFilter=ci,Tt.magFilter=gn,t.push(Tt),Tt},$=Q=>({diff:I(`${Q}_diff.jpg`,!0),nor:I(`${Q}_nor.jpg`,!1),rough:I(`${Q}_rough.jpg`,!1)}),gt=$("cliff_rock"),Rt=$("pale_scree"),yt=$("forest_moss"),St=$("alpine_grass"),U=$("cypress_bark"),Gt=$("hinoki_bark"),q=$("pine_bark"),dt=$("hardwood_bark"),ct=$("asphalt"),Mt=$("concrete_moss");return{roadColor:c,roadRoughness:h,roadBump:p,roadStencil14A:f,terrainDetail:u,retainingWall:m,tunnelLiner:v,tunnelClearanceSign:g,chevronRight:d,chevronLeft:M,goreChevron:y,shotcreteGrid:x,shotcreteGridNormal:_,shotcreteGridRoughness:S,rockfallNet:T,snowShedHazardStripe:C,snowChainSign:b,getWulingArchPlaqueTexture:(Q,pt)=>{const Tt=`arch:${Q}:${pt}`,vt=r.get(Tt);if(vt)return vt;const At=n1(l,Q,pt);return r.set(Tt,At),At},getLodgeSignTexture:(Q,pt)=>{const Tt=`lodge:${Q}:${pt}`,vt=r.get(Tt);if(vt)return vt;const At=i1(l,Q,pt);return r.set(Tt,At),At},getOverlookBoardTexture:(Q,pt)=>{const Tt=`overlook:${Q}:${pt}`,vt=r.get(Tt);if(vt)return vt;const At=s1(l,Q,pt);return r.set(Tt,At),At},cloudPuff:w,mistWispAlpha:R,lightGlow:z,headlightBeam:k,firBoughAlpha:N,cypressScaleAlpha:B,pineNeedleTuftAlpha:G,broadleafCanopyAlpha:et,mapleLeafAlpha:H,beechGoldenLeafAlpha:at,rhododendronBloomAlpha:K,fernFrondAlpha:Y,giantAroidLeafAlpha:mt,yushanCaneMatAlpha:xt,miscanthusPlumeAlpha:V,alpineWildflowerAlpha:st,pbrCliffRock:gt,pbrPaleScree:Rt,pbrForestMoss:yt,pbrAlpineGrass:St,pbrCypressBark:U,pbrHinokiBark:Gt,pbrPineBark:q,pbrHardwoodBark:dt,pbrAsphalt:ct,pbrConcreteMoss:Mt,getKmSignTexture:(Q,pt="台14甲")=>{const Tt=`${pt}:${Q}`,vt=e.get(Tt);if(vt)return vt;const At=Vv(l,Q,pt);return e.set(Tt,At),At},getAltitudeSignTexture:Q=>{const pt=n.get(Q);if(pt)return pt;const Tt=Yv(l,Q);return n.set(Q,Tt),Tt},getBridgePlaqueTexture:Q=>{const pt=i.get(Q);if(pt)return pt;const Tt=zv(l,Q);return i.set(Q,Tt),Tt},getTunnelPlaqueTexture:(Q,pt)=>{const Tt=`${Q}:${Math.round(pt)}`,vt=s.get(Tt);if(vt)return vt;const At=Bv(l,Q,Math.round(pt));return s.set(Tt,At),At},getForkGantryTexture:(Q,pt,Tt,vt,At)=>{const Pt=`${Q}|${pt}|${Tt}|${vt}|${At}`,Ot=a.get(Pt);if(Ot)return Ot;const Nt=qv(l,Q,pt,Tt,vt,At);return a.set(Pt,Nt),Nt},dispose:()=>{for(const Q of t)Q.dispose()}}}function Uv(o){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d"),s=document.createElement("canvas");s.width=512,s.height=512;const a=s.getContext("2d"),r=document.createElement("canvas");r.width=512,r.height=512;const l=r.getContext("2d");i.fillStyle="#6c7278",i.fillRect(0,0,512,512),a.fillStyle="#c8c8c8",a.fillRect(0,0,512,512),l.fillStyle="#808080",l.fillRect(0,0,512,512);const c=i.createLinearGradient(0,0,26,0);c.addColorStop(0,"rgba(98, 92, 82, 0.55)"),c.addColorStop(1,"rgba(98, 92, 82, 0)"),i.fillStyle=c,i.fillRect(0,0,26,512);const h=i.createLinearGradient(512,0,486,0);h.addColorStop(0,"rgba(98, 92, 82, 0.55)"),h.addColorStop(1,"rgba(98, 92, 82, 0)"),i.fillStyle=h,i.fillRect(486,0,26,512);const p=d=>{const M=i.createLinearGradient(d-42,0,d+42,0);M.addColorStop(0,"rgba(20, 22, 26, 0)"),M.addColorStop(.5,"rgba(22, 24, 28, 0.22)"),M.addColorStop(1,"rgba(20, 22, 26, 0)"),i.fillStyle=M,i.fillRect(d-42,0,84,512);const y=a.createLinearGradient(d-38,0,d+38,0);y.addColorStop(0,"rgba(155, 155, 155, 0)"),y.addColorStop(.5,"rgba(140, 140, 140, 0.45)"),y.addColorStop(1,"rgba(155, 155, 155, 0)"),a.fillStyle=y,a.fillRect(d-38,0,76,512)};p(512*.22),p(512*.36),p(512*.64),p(512*.78);let f=1337;const u=()=>(f=f*1664525+1013904223>>>0,f/4294967296),m=i.getImageData(0,0,512,512),v=l.getImageData(0,0,512,512),g=a.getImageData(0,0,512,512);for(let d=0;d<m.data.length;d+=4){const M=(u()-.5)*28,y=(u()-.5)*14;m.data[d]=Math.min(255,Math.max(0,m.data[d]+M)),m.data[d+1]=Math.min(255,Math.max(0,m.data[d+1]+M)),m.data[d+2]=Math.min(255,Math.max(0,m.data[d+2]+M));const x=Math.min(255,Math.max(0,128+M*2.1+y));v.data[d]=x,v.data[d+1]=x,v.data[d+2]=x;const _=Math.min(255,Math.max(95,g.data[d]+M*.9));g.data[d]=_,g.data[d+1]=_,g.data[d+2]=_}i.putImageData(m,0,0),l.putImageData(v,0,0),a.putImageData(g,0,0),i.fillStyle="rgba(232, 235, 232, 0.9)",i.fillRect(24,0,8,512),i.fillRect(480,0,8,512),i.fillStyle="rgba(232, 174, 36, 0.92)",i.fillRect(512*.5-11,0,7,512),i.fillRect(512*.5+4,0,7,512),i.strokeStyle="rgba(34, 37, 40, 0.36)",i.lineWidth=2;for(let d=0;d<6;d++){i.beginPath();let M=u()*512,y=u()*512;i.moveTo(M,y);for(let x=0;x<5;x++)M+=(u()-.5)*48,y+=u()*32,i.lineTo(M,y);i.stroke()}i.fillStyle="rgba(84, 88, 92, 0.32)";for(let d=0;d<240;d++){const M=u()<.5?245+u()*22:u()<.5?24+u()*8:480+u()*8,y=u()*512;i.fillRect(M,y,1+u()*2,1+u()*3)}return a.fillStyle="rgba(130, 130, 130, 0.6)",a.fillRect(24,0,8,512),a.fillRect(480,0,8,512),a.fillRect(512*.5-11,0,7,512),a.fillRect(512*.5+4,0,7,512),{roadColor:o(new Te(n),!0,!0),roadRoughness:o(new Te(s),!1,!0),roadBump:o(new Te(r),!1,!0)}}function kv(o){const t=document.createElement("canvas");t.width=256,t.height=768;const e=t.getContext("2d");e.clearRect(0,0,256,768),e.save(),e.fillStyle="rgba(232, 234, 232, 0.78)",e.strokeStyle="rgba(28, 32, 36, 0.42)",e.lineWidth=5,e.textAlign="center",e.textBaseline="middle";const n=["線","甲","14","台"],i=[110,290,480,660];for(let s=0;s<n.length;s++)e.save(),e.translate(128,i[s]),e.scale(1,1.48),e.font=n[s]==="14"?'700 94px "Barlow Semi Condensed", sans-serif':'700 98px "Noto Sans TC", sans-serif',e.strokeText(n[s],0,0),e.fillText(n[s],0,0),e.restore();return e.restore(),o(new Te(t),!0,!1)}function zv(o,t){const e=document.createElement("canvas");e.width=384,e.height=128;const n=e.getContext("2d");return n.fillStyle="#e7e9e6",n.fillRect(0,0,384,128),n.strokeStyle="#1f5a96",n.lineWidth=10,n.strokeRect(8,8,368,112),n.fillStyle="#1a232b",n.textAlign="center",n.textBaseline="middle",n.font='700 54px "Noto Sans TC", sans-serif',n.fillText(t,192,66),o(new Te(e),!0,!1)}function Ov(o){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");i.fillStyle="#3a3f42",i.fillRect(0,0,512,512);const s=i.createLinearGradient(0,0,0,512);s.addColorStop(0,"rgba(20, 22, 24, 0)"),s.addColorStop(.5,"rgba(16, 18, 20, 0.44)"),s.addColorStop(1,"rgba(20, 22, 24, 0)"),i.fillStyle=s,i.fillRect(0,0,512,512);let a=9187;const r=()=>(a=a*1664525+1013904223>>>0,a/4294967296);for(let c=0;c<160;c++){const h=r()*512,p=r()*512,f=8+r()*26;i.fillStyle=c%2===0?"rgba(24, 28, 30, 0.14)":"rgba(92, 98, 102, 0.1)",i.beginPath(),i.arc(h,p,f,0,Math.PI*2),i.fill()}i.strokeStyle="rgba(20, 23, 25, 0.55)",i.lineWidth=4;for(let c=0;c<512;c+=128)i.beginPath(),i.moveTo(c,0),i.lineTo(c,512),i.stroke();const l=104;i.fillStyle="#c8cec9",i.fillRect(0,0,512,l),i.fillRect(0,512-l,512,l),i.strokeStyle="rgba(96, 104, 102, 0.35)",i.lineWidth=1.5;for(let c=0;c<512;c+=32)i.beginPath(),i.moveTo(c,0),i.lineTo(c,l),i.moveTo(c,512-l),i.lineTo(c,512),i.stroke();for(let c=26;c<l;c+=26)i.beginPath(),i.moveTo(0,c),i.lineTo(512,c),i.moveTo(0,512-c),i.lineTo(512,512-c),i.stroke();return i.fillStyle="#d29c30",i.fillRect(0,l-7,512,7),i.fillRect(0,512-l,512,7),o(new Te(n),!0,!0)}function Bv(o,t,e){const n=document.createElement("canvas");n.width=512,n.height=144;const i=n.getContext("2d");return i.fillStyle="#176643",i.fillRect(0,0,512,144),i.strokeStyle="#eef4f0",i.lineWidth=8,i.strokeRect(8,8,496,128),i.fillStyle="#ffffff",i.textAlign="center",i.textBaseline="middle",i.font='700 54px "Noto Sans TC", sans-serif',i.fillText(t,206,74),i.fillStyle="rgba(255, 255, 255, 0.35)",i.fillRect(358,26,3,92),i.fillStyle="#f6d66b",i.font='700 36px "Barlow Semi Condensed", sans-serif',i.fillText(`${e}M`,432,58),i.fillStyle="#dff2e8",i.font='600 20px "Noto Sans TC", sans-serif',i.fillText("請開頭燈",432,98),o(new Te(n),!0,!1)}function Gv(o){const t=document.createElement("canvas");t.width=256,t.height=144;const e=t.getContext("2d");return e.fillStyle="#f2be22",e.fillRect(0,0,256,144),e.strokeStyle="#1a1d20",e.lineWidth=10,e.strokeRect(8,8,240,128),e.fillStyle="#15181a",e.textAlign="center",e.textBaseline="middle",e.font='700 34px "Noto Sans TC", sans-serif',e.fillText("限高",128,46),e.font='700 52px "Barlow Semi Condensed", sans-serif',e.fillText("4.2 M",128,98),o(new Te(t),!0,!1)}function Hv(o){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),i=n.createImageData(256,256);let s=4201;const a=()=>(s=s*1664525+1013904223>>>0,s/4294967296);for(let l=0;l<256;l++)for(let c=0;c<256;c++){const h=(l*256+c)*4,p=Math.sin(l/256*Math.PI*16+Math.sin(c/256*Math.PI*4)*1.4)*20,f=(a()-.5)*44,u=Math.min(255,Math.max(0,128+p+f));i.data[h]=u,i.data[h+1]=u,i.data[h+2]=u,i.data[h+3]=255}n.putImageData(i,0,0);const r=o(new Te(e),!1,!0);return r.repeat.set(8,8),r}function Wv(o){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.fillStyle="#7e837f",n.fillRect(0,0,256,256);for(let s=0;s<42;s++){const a=s*59%256,r=s*83%256,l=18+s%24;n.fillStyle=s%3===0?"rgba(66, 76, 58, 0.22)":"rgba(92, 95, 90, 0.2)",n.beginPath(),n.arc(a,r,l,0,Math.PI*2),n.fill()}n.strokeStyle="rgba(46, 50, 48, 0.36)",n.lineWidth=3,n.beginPath(),n.moveTo(0,128),n.lineTo(256,128),n.moveTo(128,0),n.lineTo(128,256),n.stroke(),n.fillStyle="rgba(28, 32, 30, 0.65)";for(const[s,a]of[[64,188],[192,188],[64,68],[192,68]])n.beginPath(),n.arc(s,a,5.5,0,Math.PI*2),n.fill();const i=o(new Te(e),!0,!0);return i.repeat.set(2,1),i}function Zc(o,t){const e=document.createElement("canvas");e.width=192,e.height=256;const n=e.getContext("2d");return n.fillStyle="#f2b818",n.fillRect(0,0,192,256),n.strokeStyle="#181a1c",n.lineWidth=8,n.strokeRect(8,8,176,240),n.fillStyle="#151719",n.save(),n.translate(96,128),n.scale(t,1),n.beginPath(),n.moveTo(-42,-88),n.lineTo(10,-88),n.lineTo(60,0),n.lineTo(10,88),n.lineTo(-42,88),n.lineTo(8,0),n.closePath(),n.fill(),n.restore(),o(new Te(e),!0,!1)}function Vv(o,t,e="台14甲"){const n=document.createElement("canvas");n.width=256,n.height=384;const i=n.getContext("2d");i.fillStyle="#eef1ee",i.fillRect(0,0,256,384),i.strokeStyle="#1d6b45",i.lineWidth=14,i.strokeRect(10,10,236,364);const s=e.startsWith("投");i.fillStyle=s?"#2a7b4f":"#1b5da3",i.beginPath(),i.moveTo(56,44),i.lineTo(200,44),i.lineTo(212,74),i.quadraticCurveTo(212,165,128,196),i.quadraticCurveTo(44,165,44,74),i.closePath(),i.fill(),i.strokeStyle="#ffffff",i.lineWidth=5,i.stroke();const a=e.slice(0,1),r=e.slice(1).replace("線","");return i.fillStyle="#ffffff",i.textAlign="center",i.textBaseline="middle",i.font='700 32px "Noto Sans TC", sans-serif',i.fillText(a,128,86),i.font='700 50px "Barlow Semi Condensed", sans-serif',i.fillText(r,128,142),i.fillStyle="#1a2024",i.font='700 78px "Barlow Semi Condensed", sans-serif',i.fillText(`${t}K`,128,286),i.fillStyle="#4e5b61",i.font='600 24px "Noto Sans TC", sans-serif',i.fillText("中央山脈公路",128,342),o(new Te(n),!0,!1)}function Xv(o){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#f2b818",e.fillRect(0,0,256,256),e.strokeStyle="#181a1c",e.lineWidth=10,e.strokeRect(8,8,240,240),e.fillStyle="#16181a";for(let n=32;n<240;n+=64)e.beginPath(),e.moveTo(128,n),e.lineTo(232,n+54),e.lineTo(232,n+82),e.lineTo(128,n+28),e.lineTo(24,n+82),e.lineTo(24,n+54),e.closePath(),e.fill();return o(new Te(t),!0,!1)}function qv(o,t,e,n,i,s){const l=document.createElement("canvas");l.width=1024,l.height=288;const c=l.getContext("2d");c.fillStyle="#146441",c.fillRect(0,0,1024,288),c.strokeStyle="#f2f6f3",c.lineWidth=10,c.strokeRect(10,10,1004,268),c.fillStyle="rgba(255, 255, 255, 0.42)",c.fillRect(1024*.5-2,74,4,190),c.fillStyle="rgba(10, 38, 24, 0.48)",c.fillRect(15,15,994,56),c.fillStyle="#f7d874",c.textAlign="center",c.textBaseline="middle",c.font='700 32px "Noto Sans TC", sans-serif',c.fillText(`前方岔路 · ${t}`,1024*.5,44);const h=(p,f,u,m)=>{c.fillStyle=u.startsWith("投")?"#26784b":"#1b5da3",c.strokeStyle="#ffffff",c.lineWidth=4,c.beginPath(),c.roundRect(p-196,102,136,62,14),c.fill(),c.stroke(),c.fillStyle="#ffffff",c.textAlign="center",c.textBaseline="middle",c.font='700 34px "Noto Sans TC", sans-serif',c.fillText(u,p-128,135),c.textAlign="left",c.font='700 52px "Noto Sans TC", sans-serif',c.fillText(m,p-42,136),c.fillStyle="#ffffff",c.textAlign="center",c.font='700 56px "Noto Sans TC", sans-serif',c.fillText(f,p,224)};return h(1024*.25,"↖ 左線",e,n),h(1024*.75,"右線 ↗",i,s),o(new Te(l),!0,!1)}function Yv(o,t){const e=document.createElement("canvas");e.width=512,e.height=256;const n=e.getContext("2d");n.fillStyle="#252b29",n.fillRect(0,0,512,256),n.strokeStyle="#d4b472",n.lineWidth=8,n.strokeRect(14,14,484,228),n.strokeStyle="#e8a825",n.lineWidth=4,n.beginPath(),n.moveTo(192,68),n.lineTo(232,36),n.lineTo(256,56),n.lineTo(286,32),n.lineTo(320,68),n.stroke(),n.fillStyle="#f2f4f2",n.textAlign="center",n.textBaseline="middle";const i=t>=3250?"武嶺稜線 · 海拔":"台14甲 · 海拔";return n.font='600 32px "Noto Sans TC", sans-serif',n.fillText(i,256,108),n.fillStyle="#f5c242",n.font='700 76px "Barlow Semi Condensed", sans-serif',n.fillText(`${t} M`,256,178),o(new Te(e),!0,!1)}function $v(o){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),i=[{x:128,y:132,r:92,a:.42},{x:92,y:126,r:70,a:.36},{x:168,y:128,r:72,a:.36},{x:126,y:102,r:66,a:.34}];for(const s of i){const a=n.createRadialGradient(s.x,s.y,s.r*.1,s.x,s.y,s.r);a.addColorStop(0,`rgba(255, 255, 255, ${s.a})`),a.addColorStop(.55,`rgba(250, 252, 255, ${s.a*.55})`),a.addColorStop(1,"rgba(255, 255, 255, 0)"),n.fillStyle=a,n.fillRect(0,0,256,256)}return o(new Te(e),!0,!1)}function Zv(o){const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d"),i=n.createRadialGradient(64,64,2,64,64,64);return i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.25,"rgba(255, 248, 232, 0.65)"),i.addColorStop(.6,"rgba(255, 238, 200, 0.18)"),i.addColorStop(1,"rgba(255, 238, 200, 0)"),n.fillStyle=i,n.fillRect(0,0,128,128),o(new Te(e),!0,!1)}function Jv(o){const n=document.createElement("canvas");n.width=256,n.height=512;const i=n.getContext("2d"),s=i.createRadialGradient(256*.5,512*.92,12,256*.5,512*.55,512*.56);return s.addColorStop(0,"rgba(255, 248, 228, 0.95)"),s.addColorStop(.32,"rgba(255, 245, 220, 0.58)"),s.addColorStop(.68,"rgba(240, 236, 224, 0.18)"),s.addColorStop(1,"rgba(240, 236, 224, 0)"),i.save(),i.beginPath(),i.moveTo(256*.42,512),i.lineTo(256*.04,512*.06),i.quadraticCurveTo(256*.5,-512*.04,256*.96,512*.06),i.lineTo(256*.58,512),i.closePath(),i.clip(),i.fillStyle=s,i.fillRect(0,0,256,512),i.restore(),o(new Te(n),!0,!1)}function Kv(o){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.clearRect(0,0,256,256);let i=8821;const s=()=>(i=i*1664525+1013904223>>>0,i/4294967296);for(let a=0;a<22;a++){const r=s()*Math.PI*2,l=s()*58,c=128+Math.cos(r)*l*1.25,h=128+Math.sin(r)*l*.68,p=34+s()*56,f=.09+s()*.14,u=n.createRadialGradient(c,h,p*.08,c,h,p);u.addColorStop(0,`rgba(242, 248, 252, ${f})`),u.addColorStop(.5,`rgba(226, 236, 244, ${f*.48})`),u.addColorStop(1,"rgba(220, 232, 240, 0)"),n.fillStyle=u,n.fillRect(0,0,256,256)}return o(new Te(e),!0,!1)}function jv(o){const i=new Float32Array(262144),s=(m,v)=>{const g=Math.sin(m*127.1+v*311.7)*43758.5453123;return g-Math.floor(g)};for(let m=0;m<512;m++){const v=m%256,g=Math.min(v,256-v);for(let d=0;d<512;d++){const M=d%256,y=Math.min(M,256-M),x=Math.min(y,g);let _=.25;x<24?_=.96:x<35&&(_=.96-(x-24)/11*.71);const S=(s(d*.5,m*.5)-.5)*(x<24?.08:.16),T=(s(Math.floor(d/6),Math.floor(m/6))-.5)*.09;_+=S+T;const C=M-256*.5,b=v-256*.66,w=Math.hypot(C,b);w<10.5&&(_=w<7.5?.02:.65),i[m*512+d]=_}}const a=document.createElement("canvas");a.width=512,a.height=512;const r=a.getContext("2d");r.fillStyle="#5c605a",r.fillRect(0,0,512,512);for(let m=0;m<4200;m++){const v=Math.floor(s(m*1.13,7.7)*512),g=Math.floor(s(m*2.41,13.3)*512),d=2+Math.floor(s(m,3.1)*5),M=70+Math.floor(s(m*3.7,9.2)*48);r.fillStyle=`rgba(${M}, ${M+4}, ${M-2}, 0.28)`,r.fillRect(v,g,d,d)}for(let m=0;m<2;m++)for(let v=0;v<2;v++){const g=v*256,d=m*256,M=r.createLinearGradient(0,d+24,0,d+24+76);M.addColorStop(0,"rgba(28, 36, 26, 0.56)"),M.addColorStop(.45,"rgba(46, 62, 38, 0.36)"),M.addColorStop(1,"rgba(46, 62, 38, 0.0)"),r.fillStyle=M,r.fillRect(g+24,d+24,208,76);for(let S=0;S<7;S++){const T=g+24+18+s(v*19+S,m*31)*172,C=48+s(S*5,v+m*7)*95,b=r.createLinearGradient(0,d+24+2,0,d+24+C);b.addColorStop(0,"rgba(30, 34, 28, 0.32)"),b.addColorStop(1,"rgba(30, 34, 28, 0.0)"),r.fillStyle=b,r.fillRect(T,d+24+2,4+S%3*2,C)}r.strokeStyle="rgba(22, 26, 24, 0.48)",r.lineWidth=8,r.strokeRect(g+24+3,d+24+3,202,202);const y=g+256*.5,x=d+256*.66,_=r.createLinearGradient(0,x,0,x+68);_.addColorStop(0,"rgba(24, 30, 24, 0.58)"),_.addColorStop(1,"rgba(24, 30, 24, 0.0)"),r.fillStyle=_,r.fillRect(y-9,x,18,68),r.fillStyle="#4e5552",r.beginPath(),r.arc(y,x,10.5,0,Math.PI*2),r.fill(),r.fillStyle="#181c1a",r.beginPath(),r.arc(y,x,7.2,0,Math.PI*2),r.fill()}for(let m=0;m<=2;m++){const v=m*256;r.fillStyle="#a4a9a2",r.fillRect(v-24,0,48,512),r.fillRect(0,v-24,512,48),r.fillStyle="rgba(224, 228, 220, 0.34)",r.fillRect(v-24,0,5,512),r.fillRect(0,v-24,512,5),r.fillStyle="rgba(42, 46, 42, 0.38)",r.fillRect(v+24-5,0,5,512),r.fillRect(0,v+24-5,512,5)}for(let m=0;m<1600;m++){const v=Math.floor(s(m*4.3,2.1)*512),g=Math.floor(s(m*1.7,8.9)*512),d=v%256,M=g%256;if(Math.min(d,256-d,M,256-M)>=24)continue;const y=138+Math.floor(s(m*7.1,4.4)*44);r.fillStyle=`rgba(${y}, ${y+2}, ${y-3}, 0.24)`,r.fillRect(v,g,4,4)}for(let m=0;m<=2;m++)for(let v=0;v<=2;v++){const g=v*256,d=m*256;r.fillStyle="#5c605c",r.fillRect(g-12,d-12,24,24),r.strokeStyle="rgba(30, 32, 30, 0.55)",r.lineWidth=2,r.strokeRect(g-12,d-12,24,24),r.fillStyle="#8b8f8c",r.beginPath(),r.arc(g,d,6.2,0,Math.PI*2),r.fill(),r.fillStyle="#343836",r.beginPath(),r.arc(g,d,2.4,0,Math.PI*2),r.fill()}const l=document.createElement("canvas");l.width=512,l.height=512;const c=l.getContext("2d"),h=c.createImageData(512,512),p=5.2;for(let m=0;m<512;m++){const v=(m-1+512)%512,g=(m+1)%512;for(let d=0;d<512;d++){const M=(d-1+512)%512,y=(d+1)%512,x=(i[m*512+y]-i[m*512+M])*p,_=(i[g*512+d]-i[v*512+d])*p,S=1/Math.hypot(-x,_,1),T=(m*512+d)*4;h.data[T]=Math.round((-x*S*.5+.5)*255),h.data[T+1]=Math.round((_*S*.5+.5)*255),h.data[T+2]=Math.round((S*.5+.5)*255),h.data[T+3]=255}}c.putImageData(h,0,0);const f=document.createElement("canvas");f.width=512,f.height=512;const u=f.getContext("2d");u.fillStyle="#e8e8e8",u.fillRect(0,0,512,512);for(let m=0;m<=2;m++){const v=m*256;u.fillStyle="#cccccc",u.fillRect(v-24,0,48,512),u.fillRect(0,v-24,512,48)}for(let m=0;m<2;m++)for(let v=0;v<2;v++)u.fillStyle="rgba(130, 130, 130, 0.55)",u.fillRect(v*256+256*.5-10,m*256+256*.66,20,68);return{color:o(new Te(a),!0,!0),normal:o(new Te(l),!1,!0),roughness:o(new Te(f),!1,!0)}}function Qv(o){const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.clearRect(0,0,512,512);const i=42.6667;for(const s of[{color:"rgba(34, 40, 44, 0.92)",width:7.5},{color:"#8f9ba3",width:4.8},{color:"#cdd6dc",width:1.6}]){n.strokeStyle=s.color,n.lineWidth=s.width,n.lineCap="square";for(let a=-512;a<=512*2;a+=i)n.beginPath(),n.moveTo(a,0),n.lineTo(a+512,512),n.stroke(),n.beginPath(),n.moveTo(a,512),n.lineTo(a+512,0),n.stroke()}for(const s of[64,192,320,448]){n.strokeStyle="#2d353a",n.lineWidth=10,n.beginPath(),n.moveTo(0,s),n.lineTo(512,s),n.stroke(),n.strokeStyle="#737f88",n.lineWidth=6.5,n.beginPath(),n.moveTo(0,s),n.lineTo(512,s),n.stroke(),n.strokeStyle="#c0cad0",n.lineWidth=2,n.beginPath(),n.moveTo(0,s-1.5),n.lineTo(512,s-1.5),n.stroke();for(let a=32;a<512;a+=64)n.fillStyle="#535d64",n.fillRect(a-5,s-7,10,14),n.fillStyle="#b4c0c7",n.fillRect(a-3,s-5,6,4)}return o(new Te(e),!0,!0)}function t1(o){const t=document.createElement("canvas");t.width=256,t.height=128;const e=t.getContext("2d");e.fillStyle="#e6aa24",e.fillRect(0,0,256,128),e.fillStyle="#1b1f22";for(let n=-128;n<384;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n+32,0),e.lineTo(n+32+64,128),e.lineTo(n+64,128),e.closePath(),e.fill();return o(new Te(t),!0,!0)}function e1(o){const t=document.createElement("canvas");t.width=512,t.height=384;const e=t.getContext("2d");e.fillStyle="#e8a825",e.fillRect(0,0,512,384),e.strokeStyle="#14181b",e.lineWidth=18,e.strokeRect(20,20,472,344),e.save(),e.translate(256,86),e.strokeStyle="#14181b",e.lineWidth=7,e.lineCap="round";for(let n=0;n<3;n++)e.save(),e.rotate(n*Math.PI/3),e.beginPath(),e.moveTo(0,-32),e.lineTo(0,32),e.stroke(),e.restore();return e.restore(),e.fillStyle="#14181b",e.textAlign="center",e.textBaseline="middle",e.font='800 58px "Noto Sans TC", sans-serif',e.fillText("加掛雪鏈路段",256,194),e.font='700 40px "Noto Sans TC", sans-serif',e.fillText("路面結冰 · 請減速慢行",256,276),o(new Te(t),!0,!1)}function n1(o,t,e){const n=document.createElement("canvas");n.width=768,n.height=256;const i=n.getContext("2d");return i.fillStyle="#242c2a",i.fillRect(0,0,768,256),i.strokeStyle="#d4a345",i.lineWidth=10,i.strokeRect(14,14,740,228),i.strokeStyle="#e8a825",i.lineWidth=5,i.beginPath(),i.moveTo(294,58),i.lineTo(340,34),i.lineTo(384,56),i.lineTo(426,28),i.lineTo(474,58),i.stroke(),i.fillStyle="#f2f4f2",i.textAlign="center",i.textBaseline="middle",i.font='700 58px "Noto Sans TC", sans-serif',i.fillText(t,384,122),i.fillStyle="#f5c242",i.font='700 50px "Barlow Semi Condensed", sans-serif',i.fillText(`海拔 ${e} M · 台14甲線`,384,192),o(new Te(n),!0,!1)}function i1(o,t,e){const n=document.createElement("canvas");n.width=512,n.height=192;const i=n.getContext("2d");return i.fillStyle="#4b3626",i.fillRect(0,0,512,192),i.strokeStyle="#a8845d",i.lineWidth=10,i.strokeRect(10,10,492,172),i.fillStyle="#f6efe4",i.textAlign="center",i.textBaseline="middle",i.font='700 56px "Noto Sans TC", sans-serif',i.fillText(t,256,82),i.fillStyle="#e8c488",i.font='600 34px "Barlow Semi Condensed", sans-serif',i.fillText(`ELEV. ${e} M`,256,140),o(new Te(n),!0,!1)}function s1(o,t,e){const n=document.createElement("canvas");n.width=512,n.height=320;const i=n.getContext("2d"),s=i.createLinearGradient(0,0,0,320);return s.addColorStop(0,"#1e3346"),s.addColorStop(1,"#142028"),i.fillStyle=s,i.fillRect(0,0,512,320),i.strokeStyle="#a8b4ba",i.lineWidth=8,i.strokeRect(12,12,488,296),i.strokeStyle="#e8a825",i.lineWidth=4,i.beginPath(),i.moveTo(42,200),i.lineTo(135,138),i.lineTo(198,168),i.lineTo(278,92),i.lineTo(356,152),i.lineTo(418,124),i.lineTo(470,200),i.stroke(),i.fillStyle="#f2f4f2",i.textAlign="left",i.font='700 38px "Noto Sans TC", sans-serif',i.fillText(t,38,62),i.fillStyle="#a8b4ba",i.font='600 24px "Barlow Semi Condensed", sans-serif',i.fillText(`中央山脈展望 · 海拔 ${e} M`,38,256),i.fillStyle="#f5c242",i.font='500 20px "Noto Sans TC", sans-serif',i.fillText("合歡主峰 / 奇萊北峰 / 雲海稜線",38,286),o(new Te(n),!0,!1)}const Jc=["#e8ecef","#48525c","#1f364d","#8c2c2c","#2a4a3a","#a89f91","#22262b"];function o1(o,t,e){const n=new pe,i=new pe;n.add(i);const s=[],a=[],r=[],l=C=>(s.push(C),C),c=C=>(a.push(C),C),h=c(new kt({color:"#1b1e21",roughness:.88,metalness:.08})),p=c(new kt({color:"#b4bcc2",roughness:.35,metalness:.72})),f=c(new kt({color:"#18242c",roughness:.14,metalness:.75})),u=c(new kt({color:"#24292e",roughness:.7,metalness:.25})),m=c(new kt({color:"#fff8e8",emissive:"#ffebb8",emissiveIntensity:.35,roughness:.18})),v=c(new kt({color:"#6b1212",emissive:"#ff1f1f",emissiveIntensity:.25,roughness:.28})),g=c(new jo({map:e.lightGlow,color:"#fff2cc",transparent:!0,opacity:0,depthWrite:!1,blending:us})),d=c(new jo({map:e.lightGlow,color:"#ff2b2b",transparent:!0,opacity:0,depthWrite:!1,blending:us})),M=(C,b,w,R,z)=>{const k=new pe;k.position.set(C,b,w);const N=l(new Se(R,R,z,12));N.rotateZ(Math.PI*.5);const B=new ht(N,h),G=l(new Se(R*.54,R*.54,z+.02,8));G.rotateZ(Math.PI*.5);const et=new ht(G,p);k.add(B,et),n.add(k),r.push(k)},y=(C,b,w,R,z,k,N)=>{const B=l(new Ct(k,N,.08)),G=l(new Ct(k*1.15,N*.9,.08));for(const et of[-1,1]){const H=new ht(B,m);H.position.set(et*C,b,w),i.add(H);const at=new ks(g);at.position.set(et*C,b,w-.14),at.scale.set(1.5,1.5,1),i.add(at);const K=new ht(G,v);K.position.set(et*C,R,z),i.add(K);const Y=new ks(d);Y.position.set(et*C,R,z+.14),Y.scale.set(1,1,1),i.add(Y)}};let x=.95,_=2.25,S=.34;if(o==="truck"){x=.88,_=2.15,S=.32;const C=c(new kt({color:"#1b64c4",roughness:.34,metalness:.32})),b=c(new kt({color:"#2c5ca0",roughness:.48,metalness:.42})),w=c(new kt({color:"#d67e28",roughness:.78})),R=c(new kt({color:"#78a852",roughness:.86})),z=c(new kt({color:"#2b5848",roughness:.82})),k=new ht(l(new Ct(1.62,1.38,1.35)),C);k.position.set(0,1.02,-1.25),k.castShadow=!0,i.add(k);const N=new ht(l(new Ct(1.48,.56,.08)),f);N.position.set(0,1.34,-1.91),N.rotation.x=.14,i.add(N);for(const H of[-1,1]){const at=new ht(l(new Ct(.06,.46,.78)),f);at.position.set(H*.8,1.34,-1.28),i.add(at)}const B=new ht(l(new Ct(1.68,.22,2.55)),u);B.position.set(0,.66,.68),i.add(B);const G=new ht(l(new Ct(1.68,.42,2.52)),b);G.position.set(0,.92,.68),G.castShadow=!0,i.add(G);const et=new ht(l(new Ct(1.58,1.05,.08)),u);if(et.position.set(0,1.48,-.52),i.add(et),t%2===0)for(let H=0;H<2;H++)for(let at=-1;at<=1;at+=2){const K=new ht(l(new Ct(.68,.52,.85)),w);K.position.set(at*.38,1.28,.12+H*1.02),i.add(K);const Y=new ht(l(new oa(.28,0)),R);Y.scale.set(1.15,.7,1.25),Y.position.set(at*.38,1.56,.12+H*1.02),i.add(Y)}else{const H=new ht(l(new Ct(1.52,.88,2.25)),z);H.position.set(0,1.42,.68),i.add(H)}M(-.76,S,-1.22,S,.22),M(.76,S,-1.22,S,.22),M(-.76,S,1.18,S,.24),M(.76,S,1.18,S,.24),y(.58,.72,-1.94,.66,1.96,.26,.16)}else if(o==="moto"){x=.5,_=1.15,S=.32;const C=c(new kt({color:t%2===0?"#c93b2b":"#2c689c",roughness:.26,metalness:.58})),b=c(new kt({color:"#242a30",roughness:.75})),w=c(new kt({color:"#e8ecef",roughness:.22,metalness:.3})),R=new ht(l(new Ct(.46,.52,1.55)),C);R.position.set(0,.68,0),R.castShadow=!0,i.add(R);const z=new ht(l(new Ct(.44,.42,.48)),C);z.position.set(0,.92,-.64),z.rotation.x=.45,i.add(z);const k=new ht(l(new Ct(.46,.66,.34)),b);k.position.set(0,1.24,.08),k.rotation.x=-.35,i.add(k);const N=new ht(l(new Di(.18,10,8)),w);N.position.set(0,1.62,-.06),i.add(N),M(0,S,-.74,S,.14),M(0,S,.72,S,.18);const B=new ht(l(new Ct(.24,.14,.08)),m);B.position.set(0,.88,-.9),i.add(B);const G=new ks(g);G.position.set(0,.88,-1.04),G.scale.set(1.4,1.4,1),i.add(G);const et=new ht(l(new Ct(.22,.1,.08)),v);et.position.set(0,.84,.84),i.add(et);const H=new ks(d);H.position.set(0,.84,.94),H.scale.set(.85,.85,1),i.add(H)}else if(o==="bus"){x=1.22,_=4.55,S=.46;const C=c(new kt({color:"#ecefed",roughness:.32,metalness:.25})),b=c(new kt({color:t%2===0?"#1d6b52":"#d48224",roughness:.35,metalness:.35})),w=new ht(l(new Ct(2.38,1.32,8.8)),C);w.position.set(0,1.18,0),w.castShadow=!0,i.add(w);const R=new ht(l(new Ct(2.41,.32,8.82)),b);R.position.set(0,1.45,0),i.add(R);const z=new ht(l(new Ct(2.34,1.15,8.58)),f);z.position.set(0,2.38,0),i.add(z);const k=new ht(l(new Ct(2.34,.26,8.7)),C);k.position.set(0,3.04,0),i.add(k);const N=new ht(l(new Ct(1.5,.28,2.6)),C);N.position.set(0,3.24,-.4),i.add(N),M(-1.12,S,-2.85,S,.3),M(1.12,S,-2.85,S,.3),M(-1.12,S,2.65,S,.34),M(1.12,S,2.65,S,.34),y(.88,.88,-4.42,1.05,4.42,.34,.2)}else{x=.94,_=2.22,S=.34;const C=Jc[Math.abs(t)%Jc.length],b=c(new kt({color:C,roughness:.26,metalness:.48})),w=new ht(l(new Ct(1.84,.64,4.35)),b);w.position.set(0,.66,0),w.castShadow=!0,i.add(w);const R=t%3===0,z=R?2.48:2.02,k=R?.62:.52,N=new ht(l(new Ct(1.58,k,z)),f);N.position.set(0,1+k*.42,R?.36:.16),i.add(N);const B=new ht(l(new Ct(1.54,.08,z-.12)),b);B.position.set(0,1+k*.92,R?.36:.16),i.add(B);const G=new ht(l(new Ct(1.86,.22,.2)),u);G.position.set(0,.42,-2.14),i.add(G),M(-.88,S,-1.32,S,.24),M(.88,S,-1.32,S,.24),M(-.88,S,1.32,S,.24),M(.88,S,1.32,S,.24),y(.68,.76,-2.18,.82,2.18,.34,.14)}return{kind:o,root:n,bodyGroup:i,wheels:r,halfWidth:x,halfLength:_,wheelRadius:S,setLights:(C,b,w)=>{m.emissiveIntensity=C?2.8+w*1.4:.28,g.opacity=C?.52+w*.38:0,v.emissiveIntensity=b?3.8:C?1.35:.22,d.opacity=b?.58+w*.26:C?.22+w*.24:0},dispose:()=>{for(const C of s)C.dispose();for(const C of a)C.dispose()}}}const Kc={off:0,light:6,medium:12,busy:20};class a1{root=new pe;textures;density;agents=[];nextAgentId=1;spawnCooldown=0;tmpSample={edgeId:0,s:0,position:new D,tangent:new D,right:new D,up:new D,heading:0,curvature:0,grade:0,altitudeMeters:2500,cliffSide:1,bankAngle:0,terrainY:0,bridgeFactor:0,bridgeClearance:0,tunnelFactor:0,portalDist:-999,snowShedFactor:0,snowShedCliffSide:0,snowShedPillarSpacing:5.6,turnoutExtraLeft:0,turnoutExtraRight:0,uFactor:0,halfWidth:3.7};tmpEuler=new xn(0,0,0,"YXZ");constructor(t,e="medium"){this.textures=t,this.density=e}setDensity(t){this.density=t;const e=Kc[t];for(;this.agents.length>e;){const n=this.agents.pop();this.root.remove(n.rig.root),n.rig.dispose()}}clearAll(){for(const t of this.agents)this.root.remove(t.rig.root),t.rig.dispose();this.agents=[]}getAgents(){return this.agents}pickVehicleProfile(t){const e=(t*2654435761>>>0)/4294967296;return e<.44?{kind:"sedan",speedKmh:52+t%16}:e<.72?{kind:"truck",speedKmh:40+t%12}:e<.88?{kind:"moto",speedKmh:58+t%16}:{kind:"bus",speedKmh:38+t%10}}spawnTrafficAgent(t,e,n,i,s){let r=t.getEdge(e).id,l;if(s){const v=i===1?75+Math.random()*340:120+Math.random()*380;l=n+v}else i===1?l=Math.random()<.82?n+230+Math.random()*190:n-(120+Math.random()*80):l=n+260+Math.random()*200;const c=t.getEdge(r);if(l>c.length-12){const v=t.getJunction(c.endJunctionId);if(v&&v.expanded){const g=Math.random()<.5?v.leftEdgeId:v.rightEdgeId;if(g!==null)l=Math.max(20,l-c.length),r=g;else return}else return}else if(l<c.minS+10)return;if(r===e&&Math.abs(l-n)<42)return;for(let v=0;v<this.agents.length;v++){const g=this.agents[v];if(g.edgeId===r&&g.direction===i&&Math.abs(g.roadS-l)<38)return}const h=this.nextAgentId++,p=this.pickVehicleProfile(h),f=o1(p.kind,h,this.textures),u=p.speedKmh/3.6,m={id:h,kind:p.kind,edgeId:r,roadS:l,direction:i,lateralOffset:i===1?jn:-jn,baseSpeedMs:u,speedMs:u,wheelSpin:0,bodyRoll:0,braking:!1,position:new D,halfWidth:f.halfWidth,halfLength:f.halfLength,rig:f};this.syncAgentTransform(t,m,!1,0),this.root.add(f.root),this.agents.push(m)}update(t,e,n,i,s,a,r){const l=Math.min(t,.05),c=Kc[this.density];if(c!==0){if(this.spawnCooldown-=l,this.agents.length<c&&this.spawnCooldown<=0){const h=this.agents.length===0,p=h?Math.min(c,8):1;for(let f=0;f<p;f++){const u=(this.nextAgentId+f)%2===0?-1:1;this.spawnTrafficAgent(e,n,i,u,h)}this.spawnCooldown=.55}for(let h=this.agents.length-1;h>=0;h--){const p=this.agents[h],f=e.getEdge(p.edgeId);f.sample(p.roadS,this.tmpSample);const u=it(p.roadS+p.direction*26,f.minS,f.length),m=Math.abs(f.sample(u).curvature),v=Math.max(Math.abs(this.tmpSample.curvature),m);let g=Math.min(p.baseSpeedMs,112/(1+v*46)/3.6);for(let S=0;S<this.agents.length;S++){if(h===S)continue;const T=this.agents[S];if(T.edgeId!==p.edgeId||T.direction!==p.direction)continue;const C=(T.roadS-p.roadS)*p.direction,b=p.halfLength+T.halfLength+16;if(C>0&&C<b+24){const w=Math.max(0,T.speedMs-(C<b?4.5:.8));w<g&&(g=w)}}if(p.edgeId===n&&p.direction===1){const S=i-p.roadS;S>0&&S<p.halfLength+24&&(g=Math.min(g,S<p.halfLength+12?2.5:10))}const d=p.speedMs,M=g>p.speedMs?4.2:9.5;p.speedMs=Ut(p.speedMs,g,1-Math.exp(-M*l)),p.braking=g<d-.8||(p.speedMs-d)/l<-1.4,p.roadS+=p.direction*p.speedMs*l,p.wheelSpin+=p.speedMs/p.rig.wheelRadius*l;const y=this.tmpSample.curvature*p.direction,x=p.kind==="moto"?it(-y*p.speedMs*p.speedMs*.055,-.4,.4):it(y*p.speedMs*p.speedMs*.012,-.075,.075);p.bodyRoll=Ut(p.bodyRoll,x,1-Math.exp(-6.5*l));let _=!1;if(p.direction===1&&p.roadS>=f.length){const S=e.getJunction(f.endJunctionId);if(S&&S.expanded){const T=(p.id%2===0?S.leftEdgeId:S.rightEdgeId)??S.leftEdgeId??S.rightEdgeId;T!==null?(p.roadS-=f.length,p.edgeId=T):_=!0}else _=!0}else if(p.direction===-1&&p.roadS<f.minS)if(f.startJunctionId!==null){const S=e.getJunction(f.startJunctionId);if(S&&S.parentEdgeId!==null){const T=e.getEdge(S.parentEdgeId);p.edgeId=T.id,p.roadS=T.length+(p.roadS-f.minS)}else _=!0}else _=!0;_||(this.syncAgentTransform(e,p,a,r),p.position.distanceToSquared(s)>540*540&&(_=!0)),_&&(this.root.remove(p.rig.root),p.rig.dispose(),this.agents.splice(h,1))}}}syncAgentTransform(t,e,n,i){const s=t.sample(e.edgeId,e.roadS,this.tmpSample);e.position.copy(s.position).addScaledVector(s.right,e.lateralOffset).addScaledVector(s.up,.05),e.rig.root.position.copy(e.position);const a=e.direction===1?s.heading:s.heading+Math.PI,r=Math.atan(s.grade*e.direction),l=s.bankAngle*e.direction;this.tmpEuler.set(r,-a,l,"YXZ"),e.rig.root.quaternion.setFromEuler(this.tmpEuler),e.rig.bodyGroup.rotation.z=e.bodyRoll;for(let h=0;h<e.rig.wheels.length;h++)e.rig.wheels[h].rotation.x=-e.wheelSpin;const c=s.tunnelFactor>.1||s.portalDist>-20&&s.portalDist<0;e.rig.setLights(n||c,e.braking,Math.max(i,c?.9:0))}findLeadVehicle(t,e,n=56){let i=null,s=n;for(let a=0;a<this.agents.length;a++){const r=this.agents[a];if(r.edgeId!==t||r.direction!==1)continue;const l=r.roadS-e-r.halfLength;l>-1.5&&l<s&&(s=l,i=r)}return i?{agent:i,gapMeters:Math.max(0,s)}:null}isLeftLaneClearForOvertake(t,e,n=24,i=155){for(let s=0;s<this.agents.length;s++){const a=this.agents[s];if(a.edgeId!==t)continue;const r=a.roadS-e;if(a.direction===-1&&r>-n&&r<i)return!1}return!0}checkPlayerGraze(t,e,n,i){for(let s=0;s<this.agents.length;s++){const a=this.agents[s],r=t.x-a.position.x,l=t.y-a.position.y,c=t.z-a.position.z;if(Math.abs(l)>3.5)continue;const h=r*r+c*c,p=Math.max(n+a.halfWidth,(i+a.halfLength)*.56);if(h<p*p)return{hit:!0,pushLatSign:r*e.x+c*e.z>=0?1:-1,otherSpeedMs:a.speedMs,sameDir:a.direction===1}}return null}dispose(){this.clearAll()}}function jc(o=1){const t={uTime:{value:0},uColor:{value:new W("#eef4f8")},uShadowColor:{value:new W("#95abbe")},uSunDir:{value:new D(.4,.5,-.6)},uSunColor:{value:new W("#fff2dc")},uOpacity:{value:.42},uFogColor:{value:new W("#bcd0de")},uFogDensity:{value:5e-4},uLayerScale:{value:o}};return{material:new on({transparent:!0,depthWrite:!1,side:ze,uniforms:t,vertexShader:`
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

      ${Tn}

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
    `}),uniforms:t}}function r1(){const o={uTime:{value:0},uWorldOffset:{value:new zt},uSunDir:{value:new D(.4,.5,-.6)},uSunColor:{value:new W("#fff4df")},uColor:{value:new W("#e6eef4")},uShadowColor:{value:new W("#8da2b5")},uOpacity:{value:.34}};return{material:new on({transparent:!0,depthWrite:!1,side:ze,uniforms:o,vertexShader:`
      uniform float uTime;
      uniform vec2 uWorldOffset;
      varying vec2 vWorldXZ;
      varying vec3 vWorldPos;
      varying float vRadial;
      varying float vBillow;

      ${Tn}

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

      ${Tn}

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
    `}),uniforms:o}}function l1(){const o={uTime:{value:0},uWorldOffset:{value:new zt},uSunDir:{value:new D(.4,.5,-.6)},uTopColor:{value:new W("#f7f4ee")},uShadowColor:{value:new W("#7f95ad")},uFogColor:{value:new W("#b6cce0")},uOpacity:{value:.9}};return{material:new on({transparent:!0,depthWrite:!1,uniforms:o,vertexShader:`
      uniform float uTime;
      uniform vec2 uWorldOffset;
      varying vec2 vWorldXZ;
      varying vec3 vWorldPos;
      varying float vDist;
      varying float vBillow;

      ${Tn}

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

      ${Tn}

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
    `}),uniforms:o}}class c1{root=new pe;tectonic;material;rings=[];innerClearRadius=520;constructor(t,e,n=580){this.tectonic=t,this.material=e,this.innerClearRadius=n,this.initRings()}setTectonicField(t){this.tectonic=t;for(const e of this.rings)e.snapX=Number.NaN,e.snapZ=Number.NaN}setInnerClearRadius(t){Math.abs(t-this.innerClearRadius)<10||(this.innerClearRadius=t,this.disposeRings(),this.initRings())}initRings(){const e=[{gridCells:88,cellSize:52,holeHalfCells:Math.max(8,Math.floor((this.innerClearRadius-75)/52)),overlapSinkMeters:3.4},{gridCells:88,cellSize:110,holeHalfCells:20,overlapSinkMeters:5.5},{gridCells:84,cellSize:206,holeHalfCells:22,overlapSinkMeters:9}];for(let n=0;n<e.length;n++){const i=e[n],s=this.createRing(i.gridCells,i.cellSize,i.holeHalfCells,i.overlapSinkMeters,n);this.rings.push(s),this.root.add(s.mesh)}}createRing(t,e,n,i,s){const a=t+1,r=a*a,l=new Float32Array(r*3),c=new Float32Array(r*3),h=new Float32Array(r*3),p=new Float32Array(r*3),f=[],u=t/2,m=u-n,v=u+n;for(let M=0;M<t;M++){const y=M*a,x=(M+1)*a;for(let _=0;_<t;_++){if(_>=m&&_<v&&M>=m&&M<v)continue;const S=y+_,T=y+_+1,C=x+_,b=x+_+1;f.push(S,C,T,T,C,b)}}const g=new Ie;g.setAttribute("position",new ce(l,3)),g.setAttribute("normal",new ce(c,3)),g.setAttribute("aBiome",new ce(h,3)),g.setAttribute("aOcc",new ce(p,3)),g.setIndex(f);const d=new ht(g,this.material);return d.frustumCulled=!1,d.receiveShadow=!1,d.castShadow=!1,d.renderOrder=-s,{gridCells:t,cellSize:e,holeHalfCells:n,overlapSinkMeters:i,snapX:Number.NaN,snapZ:Number.NaN,mesh:d,geometry:g,positions:l,normals:c,biomeData:h,occData:p}}update(t,e=!1){for(let n=0;n<this.rings.length;n++){const i=this.rings[n],s=i.cellSize*2,a=Math.round(t.x/s)*s,r=Math.round(t.z/s)*s;if((a!==i.snapX||r!==i.snapZ)&&(this.rebuildRing(i,a,r),!e))return}}rebuildRing(t,e,n){t.snapX=e,t.snapZ=n;const i=t.gridCells+1,s=t.gridCells/2,a=s*t.cellSize,r=s-t.holeHalfCells,l=s+t.holeHalfCells,c=t.holeHalfCells*t.cellSize,h=t.positions,p=t.normals,f=t.biomeData,u=t.occData,m=new Float32Array(i*i);for(let g=0;g<i;g++){const d=n-a+g*t.cellSize,M=g*i,y=g>r&&g<l;for(let x=0;x<i;x++){const _=M+x,S=e-a+x*t.cellSize;if(x>r&&x<l&&y){h[_*3]=S,h[_*3+1]=-200,h[_*3+2]=d;continue}const C=this.tectonic.sampleFast(S,d);let b=C.y;const w=Math.max(Math.abs(S-e),Math.abs(d-n)),R=1-Bt(c,c+t.cellSize*2.5,w);b-=R*t.overlapSinkMeters,((x===r||x===l)&&g>=r&&g<=l||(g===r||g===l)&&x>=r&&x<=l)&&(b-=t.overlapSinkMeters*1.8),m[_]=b,h[_*3]=S,h[_*3+1]=b,h[_*3+2]=d;const k=dn+C.y;f[_*3]=it((k-2400)/580,0,1.2),f[_*3+1]=C.alpineGrassFactor,f[_*3+2]=C.screeMask}}const v=t.cellSize*2;for(let g=0;g<i;g++){const d=g*i,M=Math.max(0,g-1),y=Math.min(i-1,g+1);for(let x=0;x<i;x++){const _=d+x;if(x>r&&x<l&&g>r&&g<l){p[_*3]=0,p[_*3+1]=1,p[_*3+2]=0;continue}const S=Math.max(0,x-1),T=Math.min(i-1,x+1),C=S>r&&S<l&&g>r&&g<l?m[_]:m[d+S],b=T>r&&T<l&&g>r&&g<l?m[_]:m[d+T],w=x>r&&x<l&&M>r&&M<l?m[_]:m[M*i+x],R=x>r&&x<l&&y>r&&y<l?m[_]:m[y*i+x],z=(b-C)/v,k=(R-w)/v,N=1/Math.sqrt(z*z+1+k*k);p[_*3]=-z*N,p[_*3+1]=N,p[_*3+2]=-k*N;const B=m[_];let G=0,et=0,H=0,at=0;for(let Y=1;Y<=6;Y++){const mt=Y*t.cellSize;if(x+Y<i&&!(x+Y>r&&x+Y<l&&g>r&&g<l)){const xt=(m[d+x+Y]-B)/mt;xt>G&&(G=xt)}if(x-Y>=0&&!(x-Y>r&&x-Y<l&&g>r&&g<l)){const xt=(m[d+x-Y]-B)/mt;xt>et&&(et=xt)}if(g+Y<i&&!(x>r&&x<l&&g+Y>r&&g+Y<l)){const xt=(m[(g+Y)*i+x]-B)/mt;xt>at&&(at=xt)}if(g-Y>=0&&!(x>r&&x<l&&g-Y>r&&g-Y<l)){const xt=(m[(g-Y)*i+x]-B)/mt;xt>H&&(H=xt)}}const K=it(1-(G+et+H+at)*.22,.36,1);u[_*3]=K,u[_*3+1]=it(G,0,1.8),u[_*3+2]=it(et,0,1.8)}}t.geometry.attributes.position.needsUpdate=!0,t.geometry.attributes.normal.needsUpdate=!0,t.geometry.attributes.aBiome.needsUpdate=!0,t.geometry.attributes.aOcc.needsUpdate=!0}disposeRings(){for(const t of this.rings)this.root.remove(t.mesh),t.geometry.dispose();this.rings=[]}dispose(){this.disposeRings()}}const Xs=80,Qc=["合歡溪橋","昆陽溪橋","碧綠溪橋","塔次基里橋","鳶峰溪橋","白楊溪橋","慈恩溪橋"];class h1{key;edgeId;chunkIndex;sStart;sEnd;centerPos;group=new pe;ownedGeometries=[];ownedMaterials=[];slopeGroup=new pe;slopeGeometries=[];hasSlopeSpans=!1;slopeHadExactTerrain=!1;snowChainSigns=[];constructor(t,e,n,i,s,a=!0,r){this.edgeId=t.id,this.chunkIndex=e,this.key=`${t.id}:${e}`,this.sStart=Math.max(t.minS,e*Xs),this.sEnd=Math.min(t.length,(e+1)*Xs);const l=t.sample((this.sStart+this.sEnd)*.5);this.centerPos=l.position.clone(),!(this.sEnd-this.sStart<1)&&(this.group.add(this.slopeGroup),this.buildRoadRibbon(t,n),this.buildTurnoutAprons(t,n),this.buildTunnels(t,n,i),this.buildSnowSheds(t,n,i,a),this.buildSlopeProtections(t,n,s,r),this.buildBarriersAndBridges(t,n,i),this.buildTaiwanRoadProps(t,n,i),this.buildLandmarks(t,n,i))}setSnowSignsVisible(t){for(let e=0;e<this.snowChainSigns.length;e++)this.snowChainSigns[e].visible=t}needsSlopeRefresh(){return this.hasSlopeSpans&&!this.slopeHadExactTerrain}refreshSlopeProtections(t,e,n,i){!this.hasSlopeSpans||this.slopeHadExactTerrain||(this.clearSlopeGroup(),this.buildSlopeProtections(t,e,n,i))}clearSlopeGroup(){for(;this.slopeGroup.children.length>0;)this.slopeGroup.remove(this.slopeGroup.children[0]);for(const t of this.slopeGeometries)t.dispose();this.slopeGeometries=[]}getOpenIntervals(t,e=-1e9,n=.6){const i=Math.max(this.sStart,e);if(this.sEnd-i<1.2)return[];let s=[[i,this.sEnd]];const a=[...t.tunnels,...t.snowSheds];for(const r of a){const l=r.sEnter-n,c=r.sExit+n;if(c<=i||l>=this.sEnd)continue;const h=[];for(const[p,f]of s)c<=p||l>=f?h.push([p,f]):(p<l&&h.push([p,l]),c<f&&h.push([c,f]));s=h}return s.filter(([r,l])=>l-r>=1.4)}buildRoadRibbon(t,e){const n=this.sEnd-this.sStart,i=Math.max(6,Math.ceil(n/2)),s=4,a=(i+1)*s,r=new Float32Array(a*3),l=new Float32Array(a*2),c=new Float32Array(a),h=new Float32Array(a),p=[],f=t.sample(this.sStart);for(let v=0;v<=i;v++){const g=Ut(this.sStart,this.sEnd,v/i);t.sample(g,f);const d=it(Math.max(f.tunnelFactor,f.snowShedFactor*.55),0,1),M=g/16,y=f.halfWidth,x=y+.65,_=t.branchSide==="right"&&g<38?(1-g/38)*.015:0,S=[-x,-y,y,x],T=[-.26+_,.05+_,.05+_,-.26+_],C=[0,.03,.97,1];for(let b=0;b<s;b++){const w=v*s+b,R=S[b],z=T[b];r[w*3]=f.position.x+f.right.x*R+f.up.x*z,r[w*3+1]=f.position.y+f.right.y*R+f.up.y*z,r[w*3+2]=f.position.z+f.right.z*R+f.up.z*z,l[w*2]=C[b],l[w*2+1]=M,c[w]=R,h[w]=d}if(v<i){const b=v*s,w=(v+1)*s;for(let R=0;R<s-1;R++){const z=b+R,k=b+R+1,N=w+R,B=w+R+1;p.push(z,k,N,k,B,N)}}}const u=new Ie;u.setAttribute("position",new ce(r,3)),u.setAttribute("uv",new ce(l,2)),u.setAttribute("aLaneLat",new ce(c,1)),u.setAttribute("aTunnelCover",new ce(h,1)),u.setIndex(p),u.computeVertexNormals(),this.ownedGeometries.push(u);const m=new ht(u,e.roadMaterial);if(m.receiveShadow=!0,this.group.add(m),t.route.code==="台14甲"&&this.chunkIndex>=0&&this.chunkIndex%2===0){const v=this.sStart+Math.min(28,n*.5);v>42&&v<t.length-30&&t.sample(v).tunnelFactor<.1&&this.placeRoadStencil14A(t,v,e)}}buildTurnoutAprons(t,e){const n=t.sample(this.sStart);for(const i of t.turnouts){if(i.sEnd<this.sStart-1||i.sStart>this.sEnd+1)continue;const s=Math.max(this.sStart,i.sStart),a=Math.min(this.sEnd,i.sEnd);if(a-s<1)continue;const r=Math.max(4,Math.ceil((a-s)/2.2)),l=3,c=(r+1)*l,h=new Float32Array(c*3),p=new Float32Array(c*2),f=new Float32Array(c),u=[];for(let x=0;x<=r;x++){const _=Ut(s,a,x/r);t.sample(_,n);const S=i.side<0?n.turnoutExtraLeft:n.turnoutExtraRight,T=i.side*(n.halfWidth-.08),C=i.side*(n.halfWidth+Math.max(.08,S)),b=i.side*(n.halfWidth+Math.max(.08,S)+.55),w=i.side>0?[T,C,b]:[b,C,T],R=i.side>0?[.048,.048,-.26]:[-.26,.048,.048],z=i.side>0?[.16,.34,.38]:[.62,.66,.84],k=_/16;for(let N=0;N<l;N++){const B=x*l+N,G=w[N],et=R[N];h[B*3]=n.position.x+n.right.x*G+n.up.x*et,h[B*3+1]=n.position.y+n.right.y*G+n.up.y*et,h[B*3+2]=n.position.z+n.right.z*G+n.up.z*et,p[B*2]=z[N],p[B*2+1]=k,f[B]=G}if(x<r){const N=x*l,B=(x+1)*l;for(let G=0;G<l-1;G++){const et=N+G,H=N+G+1,at=B+G,K=B+G+1;u.push(et,H,at,H,K,at)}}}const m=new Ie;m.setAttribute("position",new ce(h,3)),m.setAttribute("uv",new ce(p,2)),m.setAttribute("aLaneLat",new ce(f,1)),m.setAttribute("aTunnelCover",new ce(new Float32Array(c),1)),m.setIndex(u),m.computeVertexNormals(),this.ownedGeometries.push(m);const v=new ht(m,e.roadMaterial);v.receiveShadow=!0,this.group.add(v);const g=new Ct(.14,.02,1.55);this.ownedGeometries.push(g);const d=[],M=new qe,y=new D(1,1,1);for(let x=Math.ceil(s/3.4)*3.4;x<=a-.5;x+=3.4){if(t.sample(x,n),(i.side<0?n.turnoutExtraLeft:n.turnoutExtraRight)<.25)continue;const S=x<i.sCoreStart||x>i.sCoreEnd,T=i.side*(n.halfWidth+.04),C=n.position.clone().addScaledVector(n.right,T).addScaledVector(n.up,.068),b=new he().makeBasis(n.right,n.up,n.tangent.clone().negate());if(M.setFromRotationMatrix(b),S){const w=x<i.sCoreStart?-.22*i.side:.22*i.side;M.multiply(new qe().setFromAxisAngle(new D(0,1,0),w))}d.push(new he().compose(C,M,y))}if(d.length>0){const x=new Ze(g,e.turnoutGuideStripeMaterial,d.length);for(let _=0;_<d.length;_++)x.setMatrixAt(_,d[_]);x.instanceMatrix.needsUpdate=!0,this.group.add(x)}}}buildLandmarks(t,e,n){const i=new D(0,1,0);for(const s of t.landmarks){if(s.s<this.sStart||s.s>=this.sEnd)continue;const a=t.sample(s.s),r=a.halfWidth+s.turnoutExtraWidth+(s.kind==="alpine_lodge"?3.9:3.2),l=a.position.clone().addScaledVector(a.right,s.side*r),c=a.right.clone().multiplyScalar(-s.side);c.y=0,c.normalize();const h=c.clone().negate(),p=new D().crossVectors(i,h).normalize(),f=new pe;f.position.set(l.x,a.position.y,l.z),f.quaternion.setFromRotationMatrix(new he().makeBasis(p,i,c)),s.kind==="wuling_arch"?this.buildWulingArchModel(f,s,e,n):s.kind==="alpine_lodge"?this.buildAlpineLodgeModel(f,s,e,n):this.buildScenicOverlookModel(f,s,e,n),this.group.add(f)}}buildWulingArchModel(t,e,n,i){const s=new Ct(12.2,3.6,5.4),a=new Ct(11.6,.28,4.8),r=new Ct(11.6,.88,.28),l=new Ct(.28,.88,4.6),c=new Ct(.76,4.6,.76),h=new Ct(7.8,.82,.92),p=new Ct(8.8,.34,2.05),f=new Ct(4.9,1.56,.14),u=new Se(.08,.1,1.35,8),m=new Ct(.28,.28,.28);this.ownedGeometries.push(s,a,r,l,c,h,p,f,u,m);const v=new ht(s,n.washedAggregateMaterial);v.position.set(0,-1.78,-.35),v.receiveShadow=!0;const g=new ht(a,n.cypressTimberMaterial);g.position.set(0,.12,-.35),g.receiveShadow=!0;const d=new ht(r,n.washedAggregateMaterial);d.position.set(0,.62,-2.65);const M=new ht(l,n.washedAggregateMaterial);M.position.set(-5.65,.62,-.35);const y=new ht(l,n.washedAggregateMaterial);y.position.set(5.65,.62,-.35);const x=new ht(c,n.washedAggregateMaterial);x.position.set(-3.1,2.48,-.2),x.castShadow=!0;const _=new ht(c,n.washedAggregateMaterial);_.position.set(3.1,2.48,-.2),_.castShadow=!0;const S=new ht(h,n.cypressTimberMaterial);S.position.set(0,4.55,-.2),S.castShadow=!0;const T=new ht(p,n.lodgeRoofMaterial);T.position.set(0,5.1,-.2),T.castShadow=!0;const C=i.getWulingArchPlaqueTexture(e.name,e.altitudeMeters),b=new kt({map:C,emissiveMap:C,emissive:new W("#ffe09c"),emissiveIntensity:.22,roughness:.44});this.ownedMaterials.push(b);const w=new ht(f,b);w.position.set(0,3.65,.26);const R=new ht(f,b);R.position.set(0,3.65,-.66),R.rotation.y=Math.PI;for(const z of[-4.6,4.6]){const k=new ht(u,n.overlookDarkMetalMaterial);k.position.set(z,.9,1.55);const N=new ht(m,n.lodgeWindowMaterial);N.position.set(z,1.65,1.55),t.add(k,N)}t.add(v,g,d,M,y,x,_,S,T,w,R)}buildAlpineLodgeModel(t,e,n,i){const s=new Ct(10.8,3.8,6.8),a=new Ct(10.4,.26,1.9),r=new Ct(9.4,3.45,5.2),l=new Ct(10.6,.26,3.85),c=new Ct(1.15,2.2,.14),h=new Ct(1.32,.96,.12),p=new Ct(.18,2.65,.18),f=new Ct(3.4,1.24,.12);this.ownedGeometries.push(s,a,r,l,c,h,p,f);const u=new ht(s,n.washedAggregateMaterial);u.position.set(0,-1.85,-.7);const m=new ht(a,n.cypressTimberMaterial);m.position.set(0,.14,2.05);const v=new ht(r,n.cypressTimberMaterial);v.position.set(0,1.82,-1.1),v.castShadow=!0,v.receiveShadow=!0;const g=new ht(l,n.lodgeRoofMaterial);g.rotation.x=.44,g.position.set(0,4.18,.55),g.castShadow=!0;const d=new ht(l,n.lodgeRoofMaterial);d.rotation.x=-.44,d.position.set(0,4.18,-2.75),d.castShadow=!0;const M=new ht(c,n.overlookDarkMetalMaterial);M.position.set(-1.6,1.25,1.54);for(const S of[.85,2.9]){const T=new ht(h,n.lodgeWindowMaterial);T.position.set(S,2.02,1.54);const C=new ht(h,n.lodgeWindowMaterial);C.position.set(S-2.4,2.02,-3.74),t.add(T,C)}for(const S of[-4.4,-.2,4.4]){const T=new ht(p,n.overlookDarkMetalMaterial);T.position.set(S,1.55,2.75),t.add(T)}const y=i.getLodgeSignTexture(e.name,e.altitudeMeters),x=new kt({map:y,emissiveMap:y,emissive:new W("#ffdca0"),emissiveIntensity:.16,roughness:.5});this.ownedMaterials.push(x);const _=new ht(f,x);_.position.set(1.4,3.32,1.62),t.add(u,m,v,g,d,M,_)}buildScenicOverlookModel(t,e,n,i){const s=new Ct(10.6,.34,4.6),a=new Se(.28,.36,4.6,8),r=new Ct(.14,1.05,.14),l=new Ct(10.6,.12,.16),c=new Ct(.16,.12,4.6),h=new Se(.05,.055,1.45,6),p=new Ct(2.1,1.3,.08),f=new Se(.06,.11,1.25,8),u=new Se(.09,.075,.44,10);this.ownedGeometries.push(s,a,r,l,c,h,p,f,u);const m=new ht(s,n.cypressTimberMaterial);m.position.set(0,.05,-.35),m.receiveShadow=!0,m.castShadow=!0,t.add(m);for(const b of[-4.4,0,4.4]){const w=new ht(a,n.washedAggregateMaterial);w.position.set(b,-2.35,-1.9),t.add(w)}for(let b=-5.1;b<=5.15;b+=2.55){const w=new ht(r,n.cypressTimberMaterial);w.position.set(b,.65,-2.55),t.add(w)}const v=new ht(l,n.cypressTimberMaterial);v.position.set(0,1.15,-2.55);const g=new ht(c,n.cypressTimberMaterial);g.position.set(-5.2,1.15,-.35);const d=new ht(c,n.cypressTimberMaterial);d.position.set(5.2,1.15,-.35);const M=i.getOverlookBoardTexture(e.name,e.altitudeMeters),y=new kt({map:M,roughness:.45});this.ownedMaterials.push(y);const x=new ht(h,n.overlookDarkMetalMaterial);x.position.set(-2.9,.85,-1.65);const _=new ht(h,n.overlookDarkMetalMaterial);_.position.set(-1.3,.85,-1.65);const S=new ht(p,y);S.position.set(-2.1,1.38,-1.62),S.rotation.x=-.36;const T=new ht(f,n.overlookDarkMetalMaterial);T.position.set(2.4,.78,-1.7);const C=new ht(u,n.overlookDarkMetalMaterial);C.rotation.x=Math.PI*.5,C.position.set(2.4,1.46,-1.78),t.add(v,g,d,x,_,S,T,C)}buildTunnels(t,e,n){const i=t.sample(this.sStart),s=[{u:-4.35,y:-.35},{u:-4.35,y:1.25},{u:-4.35,y:2.55}],a=12;for(let l=1;l<a;l++){const c=Math.PI-l/a*Math.PI;s.push({u:Math.cos(c)*4.35,y:2.55+Math.sin(c)*3.45})}s.push({u:4.35,y:2.55},{u:4.35,y:1.25},{u:4.35,y:-.35});const r=s.map(l=>{const c=Math.max(0,l.y-2.55),h=Math.hypot(l.u,c)||1;return{u:l.u+l.u/h*.62,y:l.y<=0?-.55:l.y+c/h*.62}});for(const l of t.tunnels){if(l.sExit<this.sStart-2||l.sEnter>this.sEnd+2)continue;const c=Math.max(this.sStart,l.sEnter-1.2),h=Math.min(this.sEnd,l.sExit+1.2);if(h-c>=1){const p=Math.max(4,Math.ceil((h-c)/3.2));this.buildRangeExtrudedRibbon(t,c,h,p,0,s,e.tunnelLinerMaterial,.085,0,0,!1),this.buildRangeExtrudedRibbon(t,c,h,p,0,r,e.tunnelLightFixtureMaterial,.06,0,0,!1);for(const v of[-1,1])this.buildRangeExtrudedRibbon(t,c,h,p,0,[{u:v*(je+.02),y:-.15},{u:v*(je+.05),y:.34},{u:v*4.38,y:.34},{u:v*4.38,y:-.15}],e.concreteCurbMaterial,.14,0,0,!1);const f=Math.ceil((c+4)/14)*14,u=[],m=[];for(let v=f;v<=h-3;v+=14){t.sample(v,i);const g=i.tangent.clone().negate(),d=new he().makeBasis(i.right,i.up,g),M=i.position.clone().addScaledVector(i.up,5.82);u.push({pos:M,basis:d});for(const y of[-1,1]){const x=i.position.clone().addScaledVector(i.right,y*4.24).addScaledVector(i.up,1.18);m.push(d.clone().setPosition(x))}}if(u.length>0){const v=new Ct(.42,.14,2.35),g=new Ct(.32,.06,2.15);this.ownedGeometries.push(v,g);const d=new Ze(v,e.tunnelLightFixtureMaterial,u.length),M=new Ze(g,e.tunnelLightEmissiveMaterial,u.length);for(let y=0;y<u.length;y++){const x=u[y];d.setMatrixAt(y,x.basis.clone().setPosition(x.pos));const _=x.pos.clone().add(new D(0,-.075,0));M.setMatrixAt(y,x.basis.clone().setPosition(_))}d.instanceMatrix.needsUpdate=!0,M.instanceMatrix.needsUpdate=!0,this.group.add(d,M)}if(m.length>0){const v=new Ct(.06,.28,.72);this.ownedGeometries.push(v);const g=new Ze(v,e.tunnelMarkerMaterial,m.length);for(let d=0;d<m.length;d++)g.setMatrixAt(d,m[d]);g.instanceMatrix.needsUpdate=!0,this.group.add(g)}}l.sEnter>=this.sStart&&l.sEnter<this.sEnd&&this.placeTunnelPortal(t,l.name,l.length,l.sEnter,!0,!!l.shedOnEnter,e,n),l.sExit>=this.sStart&&l.sExit<this.sEnd&&this.placeTunnelPortal(t,l.name,l.length,l.sExit,!1,!!l.shedOnExit,e,n)}}placeTunnelPortal(t,e,n,i,s,a,r,l){const c=t.sample(i),h=new pe;h.position.copy(c.position);const p=s?c.right.clone():c.right.clone().negate(),f=c.up.clone(),u=s?c.tangent.clone().negate():c.tangent.clone(),m=new he().makeBasis(p,f,u);h.quaternion.setFromRotationMatrix(m);const v=new xs;v.moveTo(-13.5,-4.8),v.lineTo(13.5,-4.8),v.lineTo(12.8,6.2),v.lineTo(11.8,10.6),v.lineTo(-11.8,10.6),v.lineTo(-12.8,6.2),v.closePath();const g=new Xr;g.moveTo(-4.24,-4.8),g.lineTo(-4.24,2.55);const d=18;for(let R=1;R<=d;R++){const z=Math.PI-R/d*Math.PI;g.lineTo(Math.cos(z)*4.24,2.55+Math.sin(z)*3.38)}g.lineTo(4.24,-4.8),g.closePath(),v.holes.push(g);const M=new Li(v,{depth:14.5,bevelEnabled:!1,curveSegments:14});M.translate(0,0,-14);const y=M.attributes.uv;for(let R=0;R<y.count;R++)y.setXY(R,y.getX(R)*.14,y.getY(R)*.14);y.needsUpdate=!0,M.computeVertexNormals(),this.ownedGeometries.push(M);const x=new ht(M,r.snowShedInnerMaterial);x.receiveShadow=!1,x.castShadow=!1,h.add(x);const _=new Ct(24.8,2.2,16);this.ownedGeometries.push(_);const S=new ht(_,r.concreteCurbMaterial);S.position.set(0,10.1,-6.8),S.castShadow=!1,S.receiveShadow=!1,h.add(S);const T=new Ct(16,2.2,9.6);this.ownedGeometries.push(T);const C=new ht(T,r.concreteCurbMaterial);if(C.position.set(0,-1.16,3.6),h.add(C),a){const R=new Ct(10.6,1.05,1.8);this.ownedGeometries.push(R);const z=new ht(R,r.concreteCurbMaterial);z.position.set(0,6.42,.72),z.castShadow=!1,z.receiveShadow=!1,h.add(z)}else{const R=new Ct(6.8,10.4,7.6);this.ownedGeometries.push(R);for(const z of[-1,1]){const k=new ht(R,r.snowShedInnerMaterial);k.position.set(z*9.8,3.1,2.2),k.rotation.y=z*-.18,k.castShadow=!1,k.receiveShadow=!1,h.add(k)}}const b=new eo(4.38,.22,8,20,Math.PI);this.ownedGeometries.push(b);const w=new ht(b,r.bridgeConcreteMaterial);if(w.position.set(0,2.55,.26),h.add(w),!a){const R=l.getTunnelPlaqueTexture(e,n),z=new kt({map:R,emissiveMap:R,emissive:new W("#d8f8e4"),emissiveIntensity:.24,roughness:.42});this.ownedMaterials.push(z);const k=new Ct(3.85,1.02,.14);this.ownedGeometries.push(k);const N=new ht(k,z);N.position.set(-.85,7.15,.58),h.add(N);const B=new Ct(1.56,.88,.14);this.ownedGeometries.push(B);const G=new ht(B,r.tunnelClearanceMaterial);G.position.set(2.65,7.15,.58),h.add(G)}this.group.add(h)}buildSnowSheds(t,e,n,i){const s=t.sample(this.sStart);for(const a of t.snowSheds){if(a.sExit<this.sStart-1||a.sEnter>this.sEnd+1)continue;const r=Math.max(this.sStart,a.sEnter),l=Math.min(this.sEnd,a.sExit);if(l-r<.8)continue;const c=Math.max(4,Math.ceil((l-r)/3.4)),h=a.cliffSide,p=-h,f=.58,u=.48;this.buildRangeExtrudedRibbon(t,r,l,c,0,[{u:h*-.4,y:-1.2},{u:h*-.35,y:6.75},{u:h*.65,y:6.75},{u:h*.78,y:-1.2}],e.snowShedInnerMaterial,.14,h,f,!1),this.buildRangeExtrudedRibbon(t,r,l,c,0,[{u:h*-.52,y:-.1},{u:h*-.48,y:.86},{u:h*-.26,y:.94},{u:h*-.26,y:-.1}],e.concreteCurbMaterial,.16,h,f,!1),this.buildRangeExtrudedRibbon(t,r,l,c,0,h<0?[{u:h*-.505,y:.56},{u:h*-.495,y:.8}]:[{u:h*-.495,y:.8},{u:h*-.505,y:.56}],e.snowShedHazardMaterial,.48,h,f,!1),this.buildRangeExtrudedRibbon(t,r,l,c,0,[{u:p*-.2,y:-.55},{u:p*-.16,y:.92},{u:p*.34,y:.92},{u:p*.4,y:-.8}],e.concreteCurbMaterial,.14,p,u,!1),this.buildRangeExtrudedRibbon(t,r,l,c,0,[{u:p*-.32,y:5.18},{u:p*-.32,y:6.08},{u:p*.48,y:6.08},{u:p*.48,y:5.18}],e.bridgeConcreteMaterial,.12,p,u,!1);const m=h*(je+1.25),v=p*(je+1),g=h<0?[{u:m,y:6.32},{u:v,y:5.42},{u:v,y:6.08},{u:m,y:6.92}]:[{u:v,y:5.42},{u:m,y:6.32},{u:m,y:6.92},{u:v,y:6.08}],d=this.buildRangeExtrudedRibbon(t,r,l,c,0,g,e.snowShedInnerMaterial,.12,0,0,!1);d.castShadow=!1;const M=h<0?[{u:m,y:6.96},{u:v,y:6.12}]:[{u:v,y:6.12},{u:m,y:6.96}];this.buildRangeExtrudedRibbon(t,r,l,c,0,M,e.snowShedRoofCapMaterial,.09,0,0,!1);const y=Math.max(0,Math.ceil((r-a.sEnter)/a.pillarSpacing)),x=[],_=[],S=[],T=[],C=new he,b=new qe,w=new qe,R=new D(0,0,1),z=new D,k=new qe,N=new D(1,1,1);for(let B=y;;B++){const G=a.sEnter+1.2+B*a.pillarSpacing;if(G>a.sExit-.8||G>l+.2)break;if(G<r-.2)continue;t.sample(G,s);const et=s.tangent.clone().negate();C.makeBasis(s.right,s.up,et),k.setFromRotationMatrix(C),z.copy(s.position).addScaledVector(s.right,p*(s.halfWidth+.54)).addScaledVector(s.up,2.86),x.push(new he().compose(z,k,N));const H=s.position.clone().addScaledVector(s.right,p*(s.halfWidth+.52)).addScaledVector(s.up,1.18);T.push(new he().compose(H,k,N));const at=s.position.clone().addScaledVector(s.right,p*(s.halfWidth+.14)).addScaledVector(s.up,5.04);b.copy(k).multiply(new qe().setFromAxisAngle(R,p*.72)),_.push(new he().compose(at,b,N));const K=h*(s.halfWidth+.24),Y=p*(s.halfWidth+.52),mt=Y-K,xt=5.42-6.32,V=Math.hypot(mt,xt),st=Math.atan2(xt,mt),J=(K+Y)*.5,j=(6.32+5.42)*.5-.16,I=s.position.clone().addScaledVector(s.right,J).addScaledVector(s.up,j);w.copy(k).multiply(new qe().setFromAxisAngle(R,st)),S.push(new he().compose(I,w,new D(V,1,1)))}if(x.length>0){const B=new Ct(.56,6,.72),G=new Ct(.34,1.28,.5),et=new Ct(1,.34,.52),H=new Ct(.6,.54,.76);this.ownedGeometries.push(B,G,et,H);const at=new Ze(B,e.snowShedInnerMaterial,x.length),K=new Ze(G,e.snowShedInnerMaterial,_.length),Y=new Ze(et,e.snowShedInnerMaterial,S.length),mt=new Ze(H,e.snowShedHazardMaterial,T.length);at.castShadow=!1,at.receiveShadow=!1,K.castShadow=!1,K.receiveShadow=!1,Y.castShadow=!1,Y.receiveShadow=!1,mt.receiveShadow=!1;for(let xt=0;xt<x.length;xt++)at.setMatrixAt(xt,x[xt]),K.setMatrixAt(xt,_[xt]),Y.setMatrixAt(xt,S[xt]),mt.setMatrixAt(xt,T[xt]);at.instanceMatrix.needsUpdate=!0,K.instanceMatrix.needsUpdate=!0,Y.instanceMatrix.needsUpdate=!0,mt.instanceMatrix.needsUpdate=!0,this.group.add(at,K,Y,mt)}if(a.adjacentToTunnel&&a.tunnelName&&a.tunnelLength){const B=a.portalSide==="enter"?a.sEnter:a.sExit,G=a.portalSide==="enter";B>=this.sStart&&B<this.sEnd&&this.placeSnowShedOuterHeader(t,a,B,G,e,n)}}}placeSnowShedOuterHeader(t,e,n,i,s,a){const r=t.sample(n),l=new pe;l.position.copy(r.position);const c=i?r.right.clone():r.right.clone().negate(),h=i?r.tangent.clone().negate():r.tangent.clone();l.quaternion.setFromRotationMatrix(new he().makeBasis(c,r.up.clone(),h));const p=new Ct(je*2+2.4,1.35,.85);this.ownedGeometries.push(p);const f=new ht(p,s.bridgeConcreteMaterial);f.position.set(0,6.28,.08),l.add(f);const u=a.getTunnelPlaqueTexture(e.tunnelName,e.tunnelLength),m=new kt({map:u,emissiveMap:u,emissive:new W("#d8f8e4"),emissiveIntensity:.24,roughness:.42});this.ownedMaterials.push(m);const v=new Ct(3.6,.96,.14),g=new Ct(1.48,.82,.14);this.ownedGeometries.push(v,g);const d=new ht(v,m);d.position.set(-.85,6.32,.56);const M=new ht(g,s.tunnelClearanceMaterial);M.position.set(2.35,6.32,.56),l.add(d,M),this.group.add(l)}buildSlopeProtections(t,e,n,i){let s=!1,a=!0;const r=(l,c,h,p,f)=>{if(i){const _=i(l,c);if(_!==null)return _}a=!1;const u=n.sampleHeight(l,c),m=h-.34,v=f+2.35;if(p<=v)return m;const g=Math.max(0,u-m),d=it(13+Math.max(0,g-5.5)*1.12,13,26),M=p-v,y=Bt(0,d,M);let x=Ut(m,u,Math.pow(y,1.24));if(M>1.2&&g>1){const _=Bt(1.2,4.5,M)*(1-Bt(d*.65,d,M)),S=Math.sin(l*.29+c*.17)*Math.cos(l*.13-c*.31)*.85+Math.sin(l*.67-c*.53)*.42;x+=S*_*Math.min(2.2,g*.18)}return x};for(const l of t.slopeProtections){if(l.sEnd<this.sStart-1||l.sStart>this.sEnd+1)continue;const c=Math.max(this.sStart,l.sStart),h=Math.min(this.sEnd,l.sEnd);if(h-c<2)continue;const p=l.cliffSide;l.kind==="rockfall_net"&&(s=!0,this.buildLowRockfallFence(t,l.sStart,l.sEnd,c,h,p,e,r))}this.hasSlopeSpans=s,this.slopeHadExactTerrain=s?a:!0}buildLowRockfallFence(t,e,n,i,s,a,r,l){const c=t.sample(i),h=Math.max(4,Math.ceil((s-i)/3.2)),p=.12,f=Math.sin(p),u=Math.cos(p),m=2.28,v=.48,g=J=>{t.sample(J,c);const j=c.halfWidth+1.48,I=c.position.x+c.right.x*a*j,$=c.position.z+c.right.z*a*j,gt=l(I,$,c.position.y,j,c.halfWidth),Rt=it(gt,c.position.y-.15,c.position.y+.95);return{x:I,y:Rt,z:$,lat:j}},d=[{u:-a*.21,y:-.45},{u:-a*.19,y:v},{u:a*.18,y:v},{u:a*.24,y:-.45}],M=d.length,y=new Float32Array((h+1)*M*3),x=new Float32Array((h+1)*M*2),_=[],S=new Float32Array((h+1)*2*3),T=new Float32Array((h+1)*2*2),C=[],b=[.06,.78,1.52,m],w=b.map(()=>new Float32Array((h+1)*2*3)),R=b.map(()=>new Float32Array((h+1)*2*2)),z=[];for(let J=0;J<=h;J++){const j=Ut(i,s,J/h),I=g(j);for(let yt=0;yt<M;yt++){const St=J*M+yt,U=d[yt].u;y[St*3]=I.x+c.right.x*U,y[St*3+1]=I.y+d[yt].y,y[St*3+2]=I.z+c.right.z*U,x[St*2]=j*.18,x[St*2+1]=yt/(M-1)}if(J<h){const yt=J*M,St=(J+1)*M;for(let U=0;U<M-1;U++){const Gt=yt+U,q=yt+U+1,dt=St+U,ct=St+U+1;_.push(Gt,q,dt,q,ct,dt)}}const $=J*2,gt=$+1;S[$*3]=I.x,S[$*3+1]=I.y+v,S[$*3+2]=I.z,T[$*2]=j*.56,T[$*2+1]=0;const Rt=a*m*f;S[gt*3]=I.x+c.right.x*Rt,S[gt*3+1]=I.y+v+m*u,S[gt*3+2]=I.z+c.right.z*Rt,T[gt*2]=j*.56,T[gt*2+1]=m*.52,J<h&&C.push($,gt,$+2,gt,gt+2,$+2);for(let yt=0;yt<b.length;yt++){const St=b[yt],U=yt===0||yt===b.length-1?.048:.028,Gt=a*(St*f-.065),q=I.x+c.right.x*Gt,dt=I.y+v+St*u,ct=I.z+c.right.z*Gt,Mt=w[yt],ft=R[yt];Mt[$*3]=q,Mt[$*3+1]=dt-U,Mt[$*3+2]=ct,Mt[gt*3]=q,Mt[gt*3+1]=dt+U,Mt[gt*3+2]=ct,ft[$*2]=j*.4,ft[$*2+1]=0,ft[gt*2]=j*.4,ft[gt*2+1]=1}J<h&&z.push($,gt,$+2,gt,gt+2,$+2)}const k=new Ie;k.setAttribute("position",new ce(y,3)),k.setAttribute("uv",new ce(x,2)),k.setIndex(_),k.computeVertexNormals(),this.slopeGeometries.push(k);const N=new ht(k,r.concreteCurbMaterial);N.receiveShadow=!0,this.slopeGroup.add(N);const B=new Ie;B.setAttribute("position",new ce(S,3)),B.setAttribute("uv",new ce(T,2)),B.setIndex(C),B.computeVertexNormals(),this.slopeGeometries.push(B);const G=new ht(B,r.rockfallNetMaterial);G.receiveShadow=!0,this.slopeGroup.add(G);for(let J=0;J<b.length;J++){const j=new Ie;j.setAttribute("position",new ce(w[J],3)),j.setAttribute("uv",new ce(R[J],2)),j.setIndex(z),j.computeVertexNormals(),this.slopeGeometries.push(j);const I=new ht(j,r.rockfallCableMaterial);I.receiveShadow=!0,this.slopeGroup.add(I)}const et=[],H=[],at=[],K=[],Y=[],mt=new D(0,1,0),xt=new D(1,1,1),V=3.2,st=Math.max(0,Math.ceil((i-e)/V));for(let J=st;;J++){const j=e+J*V;if(j>s+.15||j>n+.15)break;if(j<i-.15)continue;const I=g(j),$=c.tangent.clone().negate(),gt=new qe().setFromRotationMatrix(new he().makeBasis(c.right,c.up,$)),Rt=gt.clone().multiply(new qe().setFromAxisAngle(new D(0,0,1),-a*p)),yt=(m+.12)*.5,St=new D(I.x+c.right.x*a*yt*f,I.y+v+yt*u,I.z+c.right.z*a*yt*f);et.push(new he().compose(St,Rt,xt));for(const Gt of[-1,1]){const q=St.clone().addScaledVector(c.right,Gt*.055*u);H.push(new he().compose(q,Rt,xt))}const U=new D(I.x,I.y+v+.025,I.z);if(at.push(new he().compose(U,gt,xt)),Math.abs(j-e)<1.8||Math.abs(j-n)<3.4){const Gt=new D(I.x+c.right.x*a*.9*f,I.y+v+.9*u,I.z+c.right.z*a*.9*f);Y.push(new he().compose(Gt,Rt,xt))}if(J%2===0){const q=new D(I.x+c.right.x*a*1.62*f,I.y+v+1.62*u,I.z+c.right.z*a*1.62*f),dt=I.lat+1.65,ct=c.position.x+c.right.x*a*dt,Mt=c.position.z+c.right.z*a*dt,ft=l(ct,Mt,c.position.y,dt,c.halfWidth)-.14,E=new D(ct,ft,Mt).clone().sub(q),F=E.length();if(F>.4){const P=q.clone().addScaledVector(E,.5),Z=new qe().setFromUnitVectors(mt,E.normalize());K.push(new he().compose(P,Z,new D(1,F,1)))}}}if(et.length>0){const J=new Ct(.11,m+.12,.036),j=new Ct(.024,m+.12,.11),I=new Ct(.26,.05,.24),$=new Se(.024,.028,1,6);this.slopeGeometries.push(J,j,I,$);const gt=new Ze(J,r.rockfallPostMaterial,et.length),Rt=new Ze(j,r.rockfallPostMaterial,H.length),yt=new Ze(I,r.rockfallPostMaterial,at.length);gt.castShadow=!0,gt.receiveShadow=!0;for(let St=0;St<et.length;St++)gt.setMatrixAt(St,et[St]);for(let St=0;St<H.length;St++)Rt.setMatrixAt(St,H[St]);for(let St=0;St<at.length;St++)yt.setMatrixAt(St,at[St]);if(gt.instanceMatrix.needsUpdate=!0,Rt.instanceMatrix.needsUpdate=!0,yt.instanceMatrix.needsUpdate=!0,this.slopeGroup.add(gt,Rt,yt),K.length>0){const St=new Ze($,r.rockfallCableMaterial,K.length);for(let U=0;U<K.length;U++)St.setMatrixAt(U,K[U]);St.instanceMatrix.needsUpdate=!0,this.slopeGroup.add(St)}if(Y.length>0){const St=new Ct(.14,.56,.13);this.slopeGeometries.push(St);const U=new Ze(St,r.snowShedHazardMaterial,Y.length);for(let Gt=0;Gt<Y.length;Gt++)U.setMatrixAt(Gt,Y[Gt]);U.instanceMatrix.needsUpdate=!0,this.slopeGroup.add(U)}}}placeRoadStencil14A(t,e,n){const l=new Float32Array(42),c=new Float32Array(28),h=[],p=t.sample(e);for(let m=0;m<=6;m++){const v=m/6,g=e-8.4*.5+v*8.4;t.sample(g,p);for(let d=0;d<2;d++){const M=jn+(d===0?-1.12:1.12),y=m*2+d;l[y*3]=p.position.x+p.right.x*M+p.up.x*.075,l[y*3+1]=p.position.y+p.right.y*M+p.up.y*.075,l[y*3+2]=p.position.z+p.right.z*M+p.up.z*.075,c[y*2]=d,c[y*2+1]=v}if(m<6){const d=m*2,M=(m+1)*2;h.push(d,d+1,M,d+1,M+1,M)}}const f=new Ie;f.setAttribute("position",new ce(l,3)),f.setAttribute("uv",new ce(c,2)),f.setIndex(h),f.computeVertexNormals(),this.ownedGeometries.push(f);const u=new ht(f,n.roadStencilMaterial);u.receiveShadow=!0,this.group.add(u)}buildBarriersAndBridges(t,e,n){const s=t.sample((this.sStart+this.sEnd)*.5).cliffSide>=0?1:-1,a=-s,r=t.branchSide==="left"?1:t.branchSide==="right"?-1:0,l=s===r?48:-1e9,c=a===r?48:-1e9,h=this.getOpenIntervals(t,l,.4),p=this.getOpenIntervals(t,c,.4),f=t.sample(this.sStart);let u=-1,m=-1;for(let d=this.sStart;d<=this.sEnd;d+=4)t.sample(d,f),f.bridgeFactor>.35&&f.tunnelFactor<.1&&d>34&&d<t.length-20&&(u<0&&(u=d),m=d);if(u>=0&&m-u>=8){const d=Math.max(4,Math.ceil((m-u)/4));this.buildRangeExtrudedRibbon(t,u,m,d,0,[{u:-4.25,y:-.02},{u:-4.12,y:-1.25},{u:je+.42,y:-1.25},{u:je+.55,y:-.02}],e.bridgeConcreteMaterial);for(const M of[-1,1])this.buildRangeExtrudedRibbon(t,u,m,d,M*(je+.38),[{u:-.16*M,y:-.2},{u:-.14*M,y:.94},{u:.16*M,y:.94},{u:.18*M,y:-.2}],e.bridgeConcreteMaterial);for(let M=u+6;M<m-3;M+=14){t.sample(M,f);const y=it(f.bridgeClearance+3.2,4,9.2),x=new Se(.54,.68,y,10);this.ownedGeometries.push(x);for(const _ of[-1,1]){const S=new ht(x,e.bridgeConcreteMaterial);S.position.copy(f.position).addScaledVector(f.right,_*2.45).addScaledVector(f.up,-y*.5-.6),this.group.add(S)}}if(u>this.sStart+2){const M=Math.abs(Math.floor((t.id*7+u)/120)),y=Qc[M%Qc.length],x=n.getBridgePlaqueTexture(y),_=new kt({map:x,roughness:.45});this.ownedMaterials.push(_),t.sample(u+1.5,f);const S=new pe;S.position.copy(f.position).addScaledVector(f.right,je+.65).addScaledVector(f.up,1.32),S.rotation.y=-f.heading-.12;const T=new Ct(1.18,.42,.06),C=new Se(.04,.04,.6,6);this.ownedGeometries.push(T,C);const b=new ht(T,_),w=new ht(C,e.signPostMaterial);w.position.set(0,-.35,-.04),S.add(b,w),this.group.add(S)}}for(const[d,M]of h){const y=Math.max(2,Math.ceil((M-d)/4.2));this.buildRangeExtrudedRibbon(t,d,M,y,0,[{u:-.22*s,y:-.24},{u:-.2*s,y:.14},{u:.24*s,y:.14},{u:.34*s,y:-.45}],e.concreteCurbMaterial,.14,s,.42),this.buildRangeExtrudedRibbon(t,d,M,y,0,[{u:-.05*s,y:.46},{u:-.05*s,y:.78},{u:.05*s,y:.78},{u:.05*s,y:.46}],e.guardrailSteelMaterial,.14,s,.42)}for(const[d,M]of p){const y=Math.max(2,Math.ceil((M-d)/4.2));this.buildRangeExtrudedRibbon(t,d,M,y,0,[{u:-.22*a,y:-.26},{u:-.18*a,y:.24},{u:.26*a,y:.24},{u:.65*a,y:.1},{u:.95*a,y:.36},{u:1.05*a,y:-.32}],e.concreteCurbMaterial,.14,a,.44)}const g=[];for(let d=this.sStart+2;d<this.sEnd;d+=4){if(d<l||(t.sample(d,f),f.bridgeFactor>.35||f.tunnelFactor>.15||f.snowShedFactor>.02))continue;const M=s>0?f.turnoutExtraRight:f.turnoutExtraLeft,y=(f.halfWidth+M+.42)*s;g.push({pos:f.position.clone().addScaledVector(f.right,y+.06*s),heading:f.heading})}if(g.length>0){const d=new Ct(.1,.92,.1),M=new Se(.062,.062,.032,10);M.rotateX(Math.PI*.5),this.ownedGeometries.push(d,M);const y=new Ze(d,e.guardrailPostMaterial,g.length),x=new Ze(M,e.guardrailDiscMaterial,g.length),_=new he,S=new qe,T=new D(1,1,1),C=new D(0,1,0),b=new D;for(let w=0;w<g.length;w++){const R=g[w];S.setFromAxisAngle(C,-R.heading),b.copy(R.pos).setY(R.pos.y+.38),_.compose(b,S,T),y.setMatrixAt(w,_),b.copy(R.pos).setY(R.pos.y+.91),T.setScalar(w%2===0?1:.001),_.compose(b,S,T),x.setMatrixAt(w,_),T.setScalar(1)}y.instanceMatrix.needsUpdate=!0,x.instanceMatrix.needsUpdate=!0,this.group.add(y,x)}}buildRangeExtrudedRibbon(t,e,n,i,s,a,r,l=.14,c=0,h=0,p=!0){const f=a.length,u=(i+1)*f,m=new Float32Array(u*3),v=new Float32Array(u*2),g=[],d=t.sample(e);for(let x=0;x<=i;x++){const _=Ut(e,n,x/i);t.sample(_,d);const S=c>0?d.turnoutExtraRight:c<0?d.turnoutExtraLeft:0,T=c!==0?(d.halfWidth+S+h)*c:s;for(let C=0;C<f;C++){const b=x*f+C,w=T+a[C].u,R=a[C].y;m[b*3]=d.position.x+d.right.x*w+d.up.x*R,m[b*3+1]=d.position.y+d.right.y*w+d.up.y*R,m[b*3+2]=d.position.z+d.right.z*w+d.up.z*R,v[b*2]=_*l,v[b*2+1]=C/(f-1)}if(x<i){const C=x*f,b=(x+1)*f;for(let w=0;w<f-1;w++){const R=C+w,z=C+w+1,k=b+w,N=b+w+1;g.push(R,z,k,z,N,k)}}}const M=new Ie;M.setAttribute("position",new ce(m,3)),M.setAttribute("uv",new ce(v,2)),M.setIndex(g),M.computeVertexNormals(),this.ownedGeometries.push(M);const y=new ht(M,r);return y.receiveShadow=p,this.group.add(y),y}buildTaiwanRoadProps(t,e,n){const i=t.sample(this.sStart),s=new he,a=new qe,r=new D,l=new D(1,1,1),c=new D(0,1,0),h=10,p=[];for(let d=this.sStart+5;d<this.sEnd;d+=h)t.branchSide!=="root"&&d<22||p.push(d);if(p.length>0){const d=new Ze(e.catEyeGeometry,e.catEyeAmberMaterial,p.length),M=new Ze(e.catEyeGeometry,e.catEyeWhiteMaterial,p.length*2);for(let y=0;y<p.length;y++)t.sample(p[y],i),a.setFromAxisAngle(c,-i.heading),r.copy(i.position).addScaledVector(i.up,.068),s.compose(r,a,l),d.setMatrixAt(y,s),r.copy(i.position).addScaledVector(i.right,-3.45).addScaledVector(i.up,.068),s.compose(r,a,l),M.setMatrixAt(y*2,s),r.copy(i.position).addScaledVector(i.right,je-.25).addScaledVector(i.up,.068),s.compose(r,a,l),M.setMatrixAt(y*2+1,s);d.instanceMatrix.needsUpdate=!0,M.instanceMatrix.needsUpdate=!0,this.group.add(d,M)}const f=t.branchSide==="left"?1:t.branchSide==="right"?-1:0;let u=!1;for(let d=this.sStart+10;d<this.sEnd;d+=18){if(d<42||d>t.length-36||(t.sample(d,i),i.tunnelFactor>.1||i.snowShedFactor>.02||Math.abs(i.portalDist)<6))continue;const M=Math.abs(i.curvature);if(M>.011){const y=i.curvature>0?-1:1;if(d<56&&y===f)continue;const x=i.position.clone().addScaledVector(i.right,y*(i.halfWidth+.78)),_=new pe;_.position.copy(x),_.rotation.y=-i.heading+y*.14;const S=new Se(.036,.036,1.85,6),T=new Ct(.62,.82,.045);this.ownedGeometries.push(S,T);const C=new ht(S,e.signPostMaterial);C.position.set(0,.92,-.045);const b=new ht(T,i.curvature>0?e.chevronRightMaterial:e.chevronLeftMaterial);b.position.set(0,1.62,0),_.add(C,b),this.group.add(_),!u&&M>.022&&(u=!0,this.placeConvexMirror(i,y,e))}}if(this.chunkIndex>=0&&this.chunkIndex%4===1){const d=this.sStart+Math.min(36,(this.sEnd-this.sStart)*.5);if(d>48&&d<t.length-45&&(t.sample(d,i),i.bridgeFactor<.3&&i.tunnelFactor<.1&&i.snowShedFactor<.02&&Math.abs(i.portalDist)>8)){const M=12+(t.id*5+this.chunkIndex)%88;this.placeKmSign(i,M,t.route.code,e,n)}}const m=t.sample(this.sStart),v=t.sample(this.sEnd),g=[2600,2700,2800,2900,3e3,3100,3200,3275];for(const d of g)if(m.altitudeMeters<d&&v.altitudeMeters>=d||m.altitudeMeters>d&&v.altitudeMeters<=d){const M=it((d-m.altitudeMeters)/(v.altitudeMeters-m.altitudeMeters||1),.15,.85),y=Ut(this.sStart,this.sEnd,M);y>45&&y<t.length-45&&(t.sample(y,i),i.bridgeFactor<.3&&i.tunnelFactor<.1&&i.snowShedFactor<.02&&Math.abs(i.portalDist)>10&&this.placeAltitudeMilestoneSign(i,d,e,n));break}if(this.chunkIndex>=0&&this.chunkIndex%5===2){const d=this.sStart+Math.min(24,(this.sEnd-this.sStart)*.5);d>46&&d<t.length-46&&(t.sample(d,i),i.altitudeMeters>=2750&&i.bridgeFactor<.2&&i.tunnelFactor<.05&&i.snowShedFactor<.02&&Math.abs(i.portalDist)>10&&this.placeSnowChainWarningSign(i,e))}}placeSnowChainWarningSign(t,e){const n=new pe;n.visible=!1,n.position.copy(t.position).addScaledVector(t.right,t.halfWidth+.98),n.rotation.y=-t.heading-.16;const i=new Se(.045,.05,2.35,6),s=new Ct(1.48,1.12,.06);this.ownedGeometries.push(i,s);const a=new ht(i,e.signPostMaterial);a.position.set(-.48,1.18,-.05);const r=new ht(i,e.signPostMaterial);r.position.set(.48,1.18,-.05);const l=new ht(s,e.snowChainSignMaterial);l.position.set(0,2.15,0),n.add(a,r,l),this.snowChainSigns.push(n),this.group.add(n)}placeConvexMirror(t,e,n){const i=new pe;i.position.copy(t.position).addScaledVector(t.right,e*(je+.92)),i.rotation.y=-t.heading+e*.42;const s=new Se(.05,.055,3.1,8),a=new Di(.46,14,10,0,Math.PI*2,0,Math.PI*.56),r=new Di(.42,14,10,0,Math.PI*2,0,Math.PI*.45);this.ownedGeometries.push(s,a,r);const l=new ht(s,n.signPostMaterial);l.position.y=1.55;const c=new ht(a,n.mirrorHoodMaterial);c.rotation.x=Math.PI*.5,c.position.set(0,2.75,.02);const h=new ht(r,n.mirrorGlassMaterial);h.rotation.x=Math.PI*.5,h.position.set(0,2.75,.06),i.add(l,c,h),this.group.add(i)}placeKmSign(t,e,n,i,s){const a=new pe;a.position.copy(t.position).addScaledVector(t.right,je+.85),a.rotation.y=-t.heading-.12;const r=new Se(.04,.04,1.9,6),l=new Ct(.68,1.02,.05);this.ownedGeometries.push(r,l);const c=new kt({map:s.getKmSignTexture(e,n),roughness:.48,metalness:.08});this.ownedMaterials.push(c);const h=new ht(r,i.signPostMaterial);h.position.set(0,.95,-.055);const p=new ht(l,c);p.position.set(0,1.72,0),a.add(h,p),this.group.add(a)}placeAltitudeMilestoneSign(t,e,n,i){const s=t.cliffSide>=0?-1:1,a=new pe;a.position.copy(t.position).addScaledVector(t.right,s*(je+1.05)),a.rotation.y=-t.heading+s*.18;const r=new Se(.06,.065,2.5,6),l=new Ct(2.15,1.08,.09);this.ownedGeometries.push(r,l);const c=new kt({map:i.getAltitudeSignTexture(e),roughness:.55,metalness:.08});this.ownedMaterials.push(c);const h=new ht(r,n.signPostMaterial);h.position.set(-.78,1.25,-.06);const p=new ht(r,n.signPostMaterial);p.position.set(.78,1.25,-.06);const f=new ht(l,c);f.position.set(0,2.25,0),a.add(h,p,f),this.group.add(a)}dispose(){this.clearSlopeGroup();for(const t of this.ownedGeometries)t.dispose();for(const t of this.ownedMaterials)t.dispose()}}let th="",zo=null;function u1(o){return zo&&th===o||(th=o,zo=new Yh(o)),zo}function d1(o){const t=[];let e=0;for(let n=-o;n<=o;n++)for(let i=-o;i<=o;i++){const s=Math.sqrt(i*i+n*n);if(s<=o){const a=Math.max(.01,1-s/(o+.15));t.push({dx:i,dz:n,w:a}),e+=a}}for(const n of t)n.w/=e;return t}const eh=d1(2);function Zr(o){const{tx:t,tz:e,tileSize:n,gridVerts:i,padCells:s,droplets:a,thermalIterations:r,seed:l,roadSegments:c,tunnelPortals:h}=o,p=u1(l),f=n/(i-1),u=i+s*2,m=u*u,v=t*n-s*f,g=e*n-s*f,d=new Float32Array(m),M=new Float32Array(m),y=new Float32Array(m),x=new Float32Array(m),_=new Float32Array(m),S=new Float32Array(m),T=new Float32Array(m),C=new Float32Array(m),b=new Float32Array(m),w=new Float32Array(m),R=new Float32Array(m);for(let Yt=0;Yt<u;Yt++){const se=g+Yt*f,ue=Yt*u;for(let re=0;re<u;re++){const de=v+re*f,jt=p.sampleFast(de,se),A=ue+re;R[A]=jt.y,y[A]=jt.streamMask,x[A]=jt.waterfallMask,_[A]=jt.alluvialFloorMask,S[A]=jt.alpineGrassFactor,T[A]=jt.gorgeFactor,C[A]=jt.screeMask}}const z=3,k=2*z*f;for(let Yt=0;Yt<u;Yt++){const se=g+Yt*f,ue=Yt*u,re=Math.max(0,Yt-z),de=Math.min(u-1,Yt+z),jt=Math.max(1,de-re)*f;for(let A=0;A<u;A++){const O=v+A*f,nt=Math.max(0,A-z),rt=Math.min(u-1,A+z),tt=Math.max(1,rt-nt)*f,ut=ue+A,Dt=(R[ue+rt]-R[ue+nt])/(tt||k),It=(R[de*u+A]-R[re*u+A])/(jt||k),Ft=p.evalDendriticGully(O,se,Dt,It,_[ut],y[ut]),qt=R[ut]-Ft.depth+Ft.fineMicro;d[ut]=qt,M[ut]=qt,b[ut]=Ft.gullyMask*.95}}const N=la(`${l}:${t}:${e}:erosion3`),B=ca(N),G=44,et=.14,H=3.6,at=.03,K=.21,Y=.26,mt=.024,xt=4.2,V=2.8;for(let Yt=0;Yt<a;Yt++){let se=3+B()*(u-7),ue=3+B()*(u-7),re=0,de=0,jt=1,A=1,O=0;for(let nt=0;nt<G;nt++){const rt=Math.floor(se),tt=Math.floor(ue);if(rt<2||rt>=u-3||tt<2||tt>=u-3)break;const ut=se-rt,Dt=ue-tt,It=tt*u+rt,Ft=d[It],qt=d[It+1],Zt=d[It+u],wt=d[It+u+1],bt=(qt-Ft)*(1-Dt)+(wt-Zt)*Dt,Kt=(Zt-Ft)*(1-ut)+(wt-qt)*ut,Qt=Ft*(1-ut)*(1-Dt)+qt*ut*(1-Dt)+Zt*(1-ut)*Dt+wt*ut*Dt;re=re*et-bt*(1-et),de=de*et-Kt*(1-et);const Et=Math.sqrt(re*re+de*de);if(Et<1e-5){const xe=B()*Math.PI*2;re=Math.cos(xe),de=Math.sin(xe)}else re/=Et,de/=Et;const oe=se+re,Wt=ue+de,le=Math.floor(oe),ne=Math.floor(Wt);if(le<2||le>=u-3||ne<2||ne>=u-3)break;const ge=oe-le,Re=Wt-ne,ve=ne*u+le,me=d[ve]*(1-ge)*(1-Re)+d[ve+1]*ge*(1-Re)+d[ve+u]*(1-ge)*Re+d[ve+u+1]*ge*Re-Qt,Ee=Math.max(-me*jt*A*H,at);if(O>Ee||me>0){const xe=me>0?Math.min(me,O):(O-Ee)*Y;O-=xe;const _e=(1-ut)*(1-Dt),Ae=ut*(1-Dt),Je=(1-ut)*Dt,Ke=ut*Dt;d[It]+=xe*_e,d[It+1]+=xe*Ae,d[It+u]+=xe*Je,d[It+u+1]+=xe*Ke,w[It]+=xe*_e,w[It+1]+=xe*Ae,w[It+u]+=xe*Je,w[It+u+1]+=xe*Ke}else{const xe=1-_[It]*.72,_e=Math.min((Ee-O)*K,-me*.8,V)*xe;for(let Ae=0;Ae<eh.length;Ae++){const Je=eh[Ae],Ke=(tt+Je.dz)*u+(rt+Je.dx),Ui=_e*Je.w;d[Ke]-=Ui,b[Ke]+=Ui}O+=_e}jt=Math.sqrt(Math.max(.05,jt*jt+Math.max(-2.5,-me)*xt)),A*=1-mt,se=oe,ue=Wt}}const st=f*1.38,J=.28,j=new Float32Array(m);for(let Yt=0;Yt<r;Yt++){j.set(d);for(let se=2;se<u-2;se++){const ue=se*u;for(let re=2;re<u-2;re++){const de=ue+re,jt=d[de];let A=0,O=0;const nt=de-1,rt=de+1,tt=de-u,ut=de+u,Dt=jt-d[nt],It=jt-d[rt],Ft=jt-d[tt],qt=jt-d[ut];if(Dt>st&&(O+=Dt-st,Dt>A&&(A=Dt)),It>st&&(O+=It-st,It>A&&(A=It)),Ft>st&&(O+=Ft-st,Ft>A&&(A=Ft)),qt>st&&(O+=qt-st,qt>A&&(A=qt)),O>.001){const Zt=J*(A-st);if(j[de]-=Zt,b[de]+=Zt*.42,Dt>st){const wt=Zt*((Dt-st)/O);j[nt]+=wt,w[nt]+=wt*.48}if(It>st){const wt=Zt*((It-st)/O);j[rt]+=wt,w[rt]+=wt*.48}if(Ft>st){const wt=Zt*((Ft-st)/O);j[tt]+=wt,w[tt]+=wt*.48}if(qt>st){const wt=Zt*((qt-st)/O);j[ut]+=wt,w[ut]+=wt*.48}}}}d.set(j)}const I=8;for(let Yt=0;Yt<i;Yt++){const se=Math.min(Yt,i-1-Yt),ue=Bt(0,I,se),de=(Yt+s)*u;for(let jt=0;jt<i;jt++){const A=Math.min(jt,i-1-jt),O=ue*Bt(0,I,A);if(O<.999){const nt=de+(jt+s);d[nt]=Ut(M[nt],d[nt],O)}}}const $=new Float32Array(m),gt=new Int32Array(m).fill(-1),Rt=new Float32Array(m),yt=new Float32Array(m),St=new Float32Array(m);$.fill(1);const U=new Int32Array(m);for(let Yt=0;Yt<m;Yt++)U[Yt]=Yt;U.sort((Yt,se)=>d[se]-d[Yt]);const Gt=[-1,0,1,-1,1,-1,0,1],q=[-1,-1,-1,0,0,1,1,1],dt=[1.4142,1,1.4142,1,1,1.4142,1,1.4142];for(let Yt=0;Yt<m;Yt++){const se=U[Yt],ue=Math.floor(se/u),re=se-ue*u;if(re===0||re===u-1||ue===0||ue===u-1)continue;const de=d[se];let jt=0,A=-1,O=0,nt=-1;for(let rt=0;rt<8;rt++){const tt=(ue+q[rt])*u+(re+Gt[rt]),ut=de-d[tt];if(ut>0){const Dt=ut/dt[rt];Dt>jt&&(jt=Dt,A=tt,O=Gt[rt]/dt[rt],nt=q[rt]/dt[rt])}}A!==-1?(gt[se]=A,$[A]+=$[se]+y[se]*2.2,yt[se]=O,St[se]=nt):(yt[se]=0,St[se]=-1)}for(let Yt=1;Yt<i-1;Yt++){const se=Math.min(Yt,i-1-Yt),ue=Bt(0,6,se),de=(Yt+s)*u;for(let jt=1;jt<i-1;jt++){const A=Math.min(jt,i-1-jt),O=ue*Bt(0,6,A),nt=de+(jt+s),rt=$[nt];if(rt>=34){const tt=it((rt-34)/140*1.15+.35,.35,1.55)*O;d[nt]-=tt,b[nt]+=tt*.55}}}const ct=new Float32Array(m),Mt=new Uint8Array(m),ft=new Uint8Array(m);if(c.length>0)for(let ue=1;ue<u-1;ue++){const re=g+ue*f,de=ue*u;for(let jt=1;jt<u-1;jt++){const A=v+jt*f,O=de+jt;let nt=!1;if(h.length>0){for(let Qt=0;Qt<h.length;Qt++){const Et=h[Qt],oe=A-Et.x,Wt=re-Et.z;if(oe*oe+Wt*Wt>324)continue;const le=oe*Et.dirX+Wt*Et.dirZ,ne=Math.abs(oe*Et.rightX+Wt*Et.rightZ);if(le>=-1.8&&le<=6.8&&ne<=Et.halfWidth+1.05){Mt[O]=1,d[O]=Math.max(d[O],Et.y+7.6),ft[O]=1,nt=!0;break}}if(!nt)for(let Qt=0;Qt<h.length;Qt++){const Et=h[Qt],oe=A-Et.x,Wt=re-Et.z;if(oe*oe+Wt*Wt>1156)continue;const le=oe*Et.dirX+Wt*Et.dirZ,ne=Math.abs(oe*Et.rightX+Wt*Et.rightZ);if(le>5.8&&le<=24&&ne<=Et.halfWidth+12.5){const ge=d[O],Re=Bt(5.8,22,le),ve=Bt(Et.halfWidth+1.8,Et.halfWidth+12.5,ne),Fe=Math.max(Re,ve),me=Math.min(Et.y+8.6,Math.max(ge,Et.y+7.6));d[O]=Ut(me,Math.max(ge,Et.y+7.4),Fe),ft[O]=1,nt=!0;break}if(le>=-6&&le<=7.2&&ne>Et.halfWidth+1.05&&ne<=Et.halfWidth+12.5){const ge=d[O],Re=Bt(Et.halfWidth+1.05,Et.halfWidth+11.8,ne),ve=Bt(-5.5,5.5,le),Fe=Math.min(ge+1.4,Ut(Et.y-.25,Et.y+8.2,ve));d[O]=Ut(Math.max(Fe,Et.y-.35),ge,Re),ct[O]=Math.max(ct[O],(1-Re)*.72),ft[O]=1,nt=!0;break}}}if(nt)continue;let rt=1156,tt=0,ut=0,Dt=0,It=-999,Ft=3.7,qt=0,Zt=0,wt=0,bt=0,Kt=0;for(let Qt=0;Qt<c.length;Qt++){const Et=c[Qt],Wt=34+Math.max(Et.extraLeft0??0,Et.extraLeft1??0,Et.extraRight0??0,Et.extraRight1??0,Et.padLeft??0,Et.padRight??0),le=Math.min(Et.x0,Et.x1)-Wt,ne=Math.max(Et.x0,Et.x1)+Wt;if(A<le||A>ne)continue;const ge=Math.min(Et.z0,Et.z1)-Wt,Re=Math.max(Et.z0,Et.z1)+Wt;if(re<ge||re>Re)continue;const ve=Et.x1-Et.x0,Fe=Et.z1-Et.z0,me=ve*ve+Fe*Fe||1,Ee=it(((A-Et.x0)*ve+(re-Et.z0)*Fe)/me,0,1),xe=Et.x0+ve*Ee,_e=Et.z0+Fe*Ee,Ae=(A-xe)*(A-xe)+(re-_e)*(re-_e);Ae<rt&&(rt=Ae,tt=Ut(Et.y0,Et.y1,Ee),ut=Ut(Et.isBridge0,Et.isBridge1,Ee),Dt=Ut(Et.isTunnel0,Et.isTunnel1,Ee),It=Ut(Et.portalDist0,Et.portalDist1,Ee),Ft=Et.halfWidth,qt=Ut(Et.extraLeft0??0,Et.extraLeft1??0,Ee),Zt=Ut(Et.extraRight0??0,Et.extraRight1??0,Ee),wt=Et.padLeft??0,bt=Et.padRight??0,Kt=(A-xe)*-Fe+(re-_e)*ve)}if(rt<1156){const Qt=Math.sqrt(rt),Et=d[O],oe=Kt<0?qt+wt:Kt>0?Zt+bt:0,Wt=Ft+oe;if(Dt>.85&&It>=4){if(Qt<Ft+6.2&&Et<tt+8.2){const ge=Bt(Ft+1.6,Ft+6.2,Qt);d[O]=Ut(tt+8.2,Et,ge),ft[O]=1}continue}if(Dt>.05&&It<4&&Qt<=Ft+2.2){d[O]=tt-.36,ft[O]=1;continue}if(ut>.35&&Et<tt-1.5)continue;const le=Et>tt-.15,ne=le?Wt+2.35:Wt+1.65;if(Qt<=Wt+9.5&&ut<.35&&(ft[O]=1),Qt<=ne){const ge=tt-.34,Re=Math.max(0,Et-ge);d[O]=ut>.35?Math.min(Et,ge):ge,ct[O]=it(Re*.32,0,1),ut<.35&&(ft[O]=1)}else{const ge=Qt-ne,Re=tt-.34,ve=Math.max(0,Et-Re),Fe=Math.max(8,34-Math.max(0,ne-8)),me=le?it(13+Math.max(0,ve-5.5)*1.12,13,Fe):14.5,Ee=Bt(0,me,ge),xe=le?Math.pow(Ee,1.24):Math.pow(Ee,.86);let _e=Ut(Re,Et,xe);if(le&&ge>1.2&&ve>1){const Ae=Bt(1.2,4.5,ge)*(1-Bt(me*.65,me,ge)),Je=Math.sin(A*.29+re*.17)*Math.cos(A*.13-re*.31)*.85+Math.sin(A*.67-re*.53)*.42;_e+=Je*Ae*Math.min(2.2,ve*.18)}d[O]=ut>.35?Math.min(Et,_e):_e,le&&Et-_e>.25&&(ct[O]=it((1-Ee*.88)*Bt(.35,3.8,ve),0,1),ct[O]>.12&&ut<.35&&(ft[O]=1))}}}}const L=36,E=Math.max(2,s-3),F=Math.min(u-3,s+i+2),P=t*n,Z=P+n,X=e*n,lt=X+n,Q=new Uint8Array(m),pt=new Uint16Array(m);for(let Yt=E;Yt<=F;Yt++){const se=Yt*u;for(let ue=E;ue<=F;ue++){const re=se+ue;ft[re]||Mt[re]||$[re]>=L&&(Q[re]=1)}}for(let Yt=E;Yt<=F;Yt++){const se=Yt*u;for(let ue=E;ue<=F;ue++){const re=se+ue;if(!Q[re])continue;const de=gt[re];de!==-1&&Q[de]&&pt[de]++}}const Tt=(Yt,se)=>{const ue=it((Yt-v)/f,1,u-2.001),re=it((se-g)/f,1,u-2.001),de=Math.floor(ue),jt=Math.floor(re),A=ue-de,O=re-jt,nt=jt*u+de;return d[nt]*(1-A)*(1-O)+d[nt+1]*A*(1-O)+d[nt+u]*(1-A)*O+d[nt+u+1]*A*O},vt=new Uint8Array(m),At=[],Pt=[],Ot=[],Nt=[],ee=[];let ae=0;const fe=[];for(let Yt=0;Yt<m;Yt++){const se=U[Yt];Q[se]&&pt[se]===0&&fe.push(se)}const ot=Yt=>{const se=[];let ue=Yt,re=!1,de=!1;for(;ue!==-1&&se.length<180;){const wt=Math.floor(ue/u),bt=ue-wt*u;if(bt<E||bt>F||wt<E||wt>F||ft[ue]||Mt[ue])break;const Kt=v+bt*f,Qt=g+wt*f;if(Kt>=P-4&&Kt<=Z+4&&Qt>=X-4&&Qt<=lt+4&&(de=!0),se.push({x:Kt,z:Qt,acc:$[ue],idx:ue}),vt[ue]){re=!0;break}vt[ue]=1;const Et=gt[ue];if(Et===-1||!Q[Et])break;ue=Et}if(!de||se.length<5)return;for(let wt=0;wt<se.length;wt++){const bt=se[wt].idx,Kt=it(80+Math.sqrt(se[wt].acc)*14,90,260);Rt[bt]=Math.max(Rt[bt],Kt);const Qt=Math.floor(bt/u),Et=bt-Qt*u;Et>1&&Et<u-2&&Qt>1&&Qt<u-2&&(Rt[bt-1]=Math.max(Rt[bt-1],Kt*.52),Rt[bt+1]=Math.max(Rt[bt+1],Kt*.52),Rt[bt-u]=Math.max(Rt[bt-u],Kt*.52),Rt[bt+u]=Math.max(Rt[bt+u],Kt*.52))}const jt=se.length,A=new Float64Array(jt),O=new Float64Array(jt),nt=new Float64Array(jt);for(let wt=0;wt<jt;wt++)A[wt]=se[wt].x,O[wt]=se[wt].z,nt[wt]=se[wt].acc;const rt=new Float64Array(jt),tt=new Float64Array(jt);for(let wt=0;wt<3;wt++){rt[0]=A[0],tt[0]=O[0],rt[jt-1]=A[jt-1],tt[jt-1]=O[jt-1];for(let bt=1;bt<jt-1;bt++)rt[bt]=A[bt-1]*.25+A[bt]*.5+A[bt+1]*.25,tt[bt]=O[bt-1]*.25+O[bt]*.5+O[bt+1]*.25;A.set(rt),O.set(tt)}const ut=[];let Dt=0;for(let wt=0;wt<jt;wt++){const bt=A[wt],Kt=O[wt];if(ut.length>0){const Qt=ut[ut.length-1];Dt+=Math.hypot(bt-Qt.x,Kt-Qt.z)}if(ut.push({x:bt,y:Tt(bt,Kt),z:Kt,acc:nt[wt],dist:Dt,slope:0,halfW:1.8}),wt<jt-1){const Qt=(A[wt]+A[wt+1])*.5,Et=(O[wt]+O[wt+1])*.5,oe=(nt[wt]+nt[wt+1])*.5;Dt+=Math.hypot(Qt-bt,Et-Kt),ut.push({x:Qt,y:Tt(Qt,Et),z:Et,acc:oe,dist:Dt,slope:0,halfW:1.8})}}const It=Math.max(1,ut[ut.length-1].dist);for(let wt=0;wt<ut.length;wt++){const bt=ut[wt];if(wt>0){bt.y=Math.min(bt.y,ut[wt-1].y-.01);const Qt=Math.max(.5,bt.dist-ut[wt-1].dist);bt.slope=it((ut[wt-1].y-bt.y)/Qt,0,1.2)}const Kt=it(1.35+Math.sqrt(bt.acc)*.13,1.45,4.3);bt.halfW=Kt*Ut(1,.56,Bt(.18,.65,bt.slope))}ut.length>1&&(ut[0].slope=ut[1].slope);for(let wt=0;wt<2;wt++)for(let bt=1;bt<ut.length-1;bt++)ut[bt].slope=ut[bt-1].slope*.25+ut[bt].slope*.5+ut[bt+1].slope*.25;const Ft=ut[0].x>P+4&&ut[0].x<Z-4&&ut[0].z>X+4&&ut[0].z<lt-4,qt=!re&&ut[ut.length-1].x>P+4&&ut[ut.length-1].x<Z-4&&ut[ut.length-1].z>X+4&&ut[ut.length-1].z<lt-4,Zt=ae;for(let wt=0;wt<ut.length;wt++){const bt=ut[wt],Kt=ut[Math.max(0,wt-1)],Qt=ut[Math.min(ut.length-1,wt+1)];let Et=Qt.x-Kt.x,oe=Qt.z-Kt.z;const Wt=Math.hypot(Et,oe)||1;Et/=Wt,oe/=Wt;const le=-oe,ne=Et,ge=Tt(bt.x-le*bt.halfW,bt.z-ne*bt.halfW),Re=Tt(bt.x+le*bt.halfW,bt.z+ne*bt.halfW),ve=Math.abs(ge-Re),Fe=ve>2.2?bt.halfW*it(2.2/ve,.45,1):bt.halfW,me=Math.min(bt.y+.28,Math.min(ge,Re)+.48),Ee=me-.16,xe=it(bt.slope*.85,0,.72),_e=Math.sqrt(Math.max(.2,1-xe*xe)),Ae=Et*xe,Je=oe*xe,Ke=it((bt.acc-L)/220,.12,1),Ui=Ft?Bt(0,Math.min(10,It*.35),bt.dist):1,ua=qt?Bt(It,It-Math.min(10,It*.35),bt.dist):1,ki=Ui*ua;At.push(bt.x-le*Fe,Ee,bt.z-ne*Fe),Pt.push(Ae,_e,Je),Ot.push(0,bt.dist),Nt.push(bt.slope,Ke,ki),At.push(bt.x,me+.04,bt.z),Pt.push(Ae,_e,Je),Ot.push(.5,bt.dist),Nt.push(bt.slope,Ke,ki),At.push(bt.x+le*Fe,Ee,bt.z+ne*Fe),Pt.push(Ae,_e,Je),Ot.push(1,bt.dist),Nt.push(bt.slope,Ke,ki),ae+=3}for(let wt=0;wt<ut.length-1;wt++){const bt=Zt+wt*3,Kt=bt+3;ee.push(bt,Kt,bt+1,bt+1,Kt,Kt+1),ee.push(bt+1,Kt+1,bt+2,bt+2,Kt+1,Kt+2)}};for(let Yt=0;Yt<fe.length;Yt++)vt[fe[Yt]]||ot(fe[Yt]);for(let Yt=0;Yt<m;Yt++){const se=U[Yt];Q[se]&&!vt[se]&&ot(se)}const Ht=new Float32Array(At),_t=new Float32Array(Pt),Lt=new Float32Array(Ot),Xt=new Float32Array(Nt),Vt=new Uint32Array(ee),ie=i*i,Le=new Float32Array(ie),Oe=new Float32Array(ie*3),Jt=new Float32Array(ie),Be=new Float32Array(ie),He=new Float32Array(ie),Ye=new Float32Array(ie),En=new Float32Array(ie),fn=new Float32Array(ie),An=new Float32Array(ie),pi=new Float32Array(ie),Hn=new Float32Array(ie),Cn=new Float32Array(ie),wn=new Float32Array(ie),Wn=new Uint8Array(ie),Vn=new Float32Array(ie*3),mi=f*2;for(let Yt=0;Yt<i;Yt++){const se=Yt+s,ue=se*u,re=Yt*i,de=g+se*f;for(let jt=0;jt<i;jt++){const A=jt+s,O=ue+A,nt=re+jt,rt=d[O],tt=v+A*f;Le[nt]=rt,Jt[nt]=b[O],Be[nt]=w[O],He[nt]=Rt[O],Ye[nt]=yt[O],En[nt]=St[O],fn[nt]=ct[O],An[nt]=_[O],pi[nt]=S[O],Hn[nt]=T[O],Cn[nt]=C[O],wn[nt]=x[O],Wn[nt]=Mt[O];const ut=(d[O+1]-d[O-1])/mi,Dt=(d[O+u]-d[O-u])/mi,It=1/Math.sqrt(ut*ut+1+Dt*Dt);Oe[nt*3]=-ut*It,Oe[nt*3+1]=It,Oe[nt*3+2]=-Dt*It;let Ft=0,qt=0,Zt=0,wt=0;for(let le=2;le<=10;le+=2){const ne=le*f,ge=(d[O+le]-rt)/ne,Re=(d[O-le]-rt)/ne,ve=(d[O+le*u]-rt)/ne,Fe=(d[O-le*u]-rt)/ne;ge>Ft&&(Ft=ge),Re>qt&&(qt=Re),ve>wt&&(wt=ve),Fe>Zt&&(Zt=Fe)}const bt=(p.sampleHeight(tt+135,de-45)-rt)/142,Kt=(p.sampleHeight(tt+290,de-95)-rt)/305,Qt=(p.sampleHeight(tt-135,de-45)-rt)/142,Et=(p.sampleHeight(tt-290,de-95)-rt)/305;bt>Ft&&(Ft=bt),Kt>Ft&&(Ft=Kt),Qt>qt&&(qt=Qt),Et>qt&&(qt=Et);const oe=(Ft+qt+Zt+wt)*.25,Wt=it(1-oe*.68-ct[O]*.14,.38,1);Vn[nt*3]=Wt,Vn[nt*3+1]=it(Ft,0,1.8),Vn[nt*3+2]=it(qt,0,1.8)}}return{jobId:o.jobId,tx:t,tz:e,gridVerts:i,heights:Le,normals:Oe,erosion:Jt,sediment:Be,flow:He,flowDirX:Ye,flowDirZ:En,roadCut:fn,alluvialFloor:An,alpineGrass:pi,gorgeMask:Hn,screeMask:Cn,waterfall:wn,tunnelHole:Wn,terrainOcc:Vn,streamPos:Ht,streamNorm:_t,streamUv:Lt,streamData:Xt,streamIdx:Vt}}typeof self<"u"&&typeof self.postMessage=="function"&&(self.onmessage=o=>{const t=Zr(o.data);self.postMessage(t,[t.heights.buffer,t.normals.buffer,t.erosion.buffer,t.sediment.buffer,t.flow.buffer,t.flowDirX.buffer,t.flowDirZ.buffer,t.roadCut.buffer,t.alluvialFloor.buffer,t.alpineGrass.buffer,t.gorgeMask.buffer,t.screeMask.buffer,t.waterfall.buffer,t.tunnelHole.buffer,t.terrainOcc.buffer,t.streamPos.buffer,t.streamNorm.buffer,t.streamUv.buffer,t.streamData.buffer,t.streamIdx.buffer])});const ke=256,_n=73,f1=11,nh=74,p1=new W("#2d3330"),m1=new W("#4a4e46"),Oo=new W("#7a7f7a"),g1=new W("#5a5442"),ih=new W("#234020"),Za=new W("#2a4e26"),Ja=new W("#223c24"),Ka=new W("#6a4c28"),ja=new W("#283c2a"),v1=new W("#3f582c"),Qa=new W("#5c7232"),x1=new W("#8a7e3e"),M1=new W("#46602e"),y1=new W("#636862"),w1=new W("#32393a"),sh=["redCypress","hinokiCypress","taiwanFir","taiwanHemlock","taiwanPine","taiwanSpruce","redMaple","taiwanBeech","alpineOak","taiwanAlder","treeFern","yushanJuniper","alpineRhododendron","ravineFern","giantAroid","yushanCane","alpineMiscanthus","alpineWildflower"],S1=new Set(["yushanJuniper","alpineRhododendron","ravineFern","giantAroid","yushanCane","alpineMiscanthus","alpineWildflower"]);class _1{root=new pe;assets;network;seed;quality;tiles=new Map;inflightKeys=new Set;pendingQueue=[];workers=[];workerBusy=[];useSyncFallback=!1;jobCounter=1;generationEpoch=1;tileMountVersion=0;lastCenterTx=Number.NaN;lastCenterTz=Number.NaN;constructor(t,e,n,i){this.seed=t,this.network=e,this.assets=n,this.quality=i,this.initWorkers()}initWorkers(){if(typeof Worker>"u"){this.useSyncFallback=!0;return}const t=2;for(let e=0;e<t;e++)try{const n=new Worker(new URL("/mountain/assets/ErosionWorker-C_1gINUJ.js",import.meta.url),{type:"module"});n.onmessage=i=>{this.workerBusy[e]=!1,this.handleWorkerResponse(i.data),this.pumpWorkerQueue()},n.onerror=()=>{this.workerBusy[e]=!1,this.useSyncFallback=!0;try{n.terminate()}catch{}this.workers=[],this.workerBusy=[],this.pumpWorkerQueue()},this.workers.push(n),this.workerBusy.push(!1)}catch{this.useSyncFallback=!0;break}this.workers.length===0&&(this.useSyncFallback=!0)}getDropletCount(){return this.quality.id==="ultra"?7500:this.quality.id==="low"?3200:5200}getTileRadius(){return this.quality.id==="ultra"?3:2}updateTileLOD(t){const e=this.quality.id==="low"?185:this.quality.id==="ultra"?320:225,n=this.quality.id==="low"?195:this.quality.id==="ultra"?350:235,i=this.quality.id==="low"?360:this.quality.id==="ultra"?680:450,s=e*e,a=n*n,r=i*i;for(const l of this.tiles.values()){const c=l.centerX-t.x,h=l.centerZ-t.z,p=c*c+h*h;l.understoryGroup.visible=p<=s,l.trunkGroup.visible=p<=a,l.canopyGroup.visible=p<=r}}getCoverageRadiusMeters(){return(this.getTileRadius()+.5)*ke}resetWorld(t,e){this.generationEpoch++,this.seed=t,this.network=e,this.clearAllTiles(),this.pendingQueue=[],this.inflightKeys.clear(),this.lastCenterTx=Number.NaN,this.lastCenterTz=Number.NaN}setQuality(t,e){const n=t.id!==this.quality.id&&(t.treeMultiplier!==this.quality.treeMultiplier||t.grassMultiplier!==this.quality.grassMultiplier||t.shadowsEnabled!==this.quality.shadowsEnabled);this.quality=t,n&&(this.generationEpoch++,this.clearAllTiles(),this.pendingQueue=[],this.inflightKeys.clear(),this.lastCenterTx=Number.NaN,this.lastCenterTz=Number.NaN),this.updateStreaming(e,!1)}primeAround(t){const e=Math.floor(t.x/ke),n=Math.floor(t.z/ke),i=`${e},${n}`;if(!this.tiles.has(i)){const s=this.createTileRequest(e,n,Math.min(this.getDropletCount(),4200)),a=Zr(s);this.mountTileFromResponse(a)}this.lastCenterTx=Number.NaN,this.updateStreaming(t,!1)}updateStreaming(t,e=!1){const n=Math.floor(t.x/ke),i=Math.floor(t.z/ke);if(!e&&n===this.lastCenterTx&&i===this.lastCenterTz)return;this.lastCenterTx=n,this.lastCenterTz=i;const s=this.getTileRadius(),a=s+1;for(const[r,l]of this.tiles.entries())(Math.abs(l.tx-n)>a||Math.abs(l.tz-i)>a)&&(this.disposeTile(l),this.tiles.delete(r));this.pendingQueue=this.pendingQueue.filter(r=>{const l=Math.abs(r.request.tx-n)<=s&&Math.abs(r.request.tz-i)<=s;return l||this.inflightKeys.delete(r.key),l});for(let r=-s;r<=s;r++)for(let l=-s;l<=s;l++){const c=n+l,h=i+r,p=`${c},${h}`;if(this.tiles.has(p)||this.inflightKeys.has(p))continue;this.inflightKeys.add(p);const f=this.createTileRequest(c,h,this.getDropletCount()),u=l*l+r*r;this.pendingQueue.push({key:p,request:f,distSq:u})}this.pendingQueue.sort((r,l)=>r.distSq-l.distSq),this.pumpWorkerQueue()}createTileRequest(t,e,n){const i=t*ke,s=i+ke,a=e*ke,r=a+ke,l=this.network.getSegmentsForTileBounds(i,s,a,r,78),c=this.network.getTunnelPortalsForTileBounds(i,s,a,r,78);return{jobId:this.generationEpoch<<20|this.jobCounter++&1048575,tx:t,tz:e,tileSize:ke,gridVerts:_n,padCells:f1,droplets:n,thermalIterations:4,seed:this.seed,roadSegments:l,tunnelPortals:c}}pumpWorkerQueue(){if(this.useSyncFallback||this.workers.length===0){const t=this.pendingQueue.shift();if(!t)return;if(this.inflightKeys.delete(t.key),!this.tiles.has(t.key)){const e=Zr({...t.request,droplets:Math.min(t.request.droplets,2400)});this.mountTileFromResponse(e)}this.pendingQueue.length>0&&window.setTimeout(()=>this.pumpWorkerQueue(),16);return}for(let t=0;t<this.workers.length;t++){if(this.workerBusy[t])continue;const e=this.pendingQueue.shift();if(!e)return;this.workerBusy[t]=!0;try{this.workers[t].postMessage(e.request)}catch{this.workerBusy[t]=!1,this.useSyncFallback=!0,this.pendingQueue.unshift(e),this.pumpWorkerQueue();return}}}handleWorkerResponse(t){const e=t.jobId>>>20,n=`${t.tx},${t.tz}`;this.inflightKeys.delete(n),e===this.generationEpoch&&(this.tiles.has(n)||this.mountTileFromResponse(t))}getTileMountVersion(){return this.tileMountVersion}sampleExactHeight(t,e){const n=Math.floor(t/ke),i=Math.floor(e/ke),s=this.tiles.get(`${n},${i}`);if(!s)return null;const a=ke/(_n-1),r=(t-n*ke)/a,l=(e-i*ke)/a,c=it(Math.floor(r),0,_n-2),h=it(Math.floor(l),0,_n-2),p=it(r-c,0,1),f=it(l-h,0,1),u=s.heights,m=h*_n,v=(h+1)*_n,g=u[m+c],d=u[m+c+1],M=u[v+c],y=u[v+c+1];return p+f<=1?g*(1-p-f)+d*p+M*f:d*(1-f)+M*(1-p)+y*(p+f-1)}sampleNearbyWaterIntensity(t,e){const n=Math.floor(t/ke),i=Math.floor(e/ke),s=this.tiles.get(`${n},${i}`);if(!s)return 0;const a=ke/(_n-1),r=it(Math.round((t-n*ke)/a),0,_n-1),l=it(Math.round((e-i*ke)/a),0,_n-1);let c=0;for(let h=-20;h<=20;h+=5){const p=it(l+h,0,_n-1);for(let f=-20;f<=20;f+=5){const u=it(r+f,0,_n-1),m=s.flow[p*_n+u];m>c&&(c=m)}}return Bt(nh,250,c)}mountTileFromResponse(t){const{tx:e,tz:n,gridVerts:i,heights:s,normals:a,erosion:r,sediment:l,flow:c,roadCut:h,alluvialFloor:p,alpineGrass:f,gorgeMask:u,screeMask:m,waterfall:v,tunnelHole:g,terrainOcc:d,streamPos:M,streamNorm:y,streamUv:x,streamData:_,streamIdx:S}=t,T=`${e},${n}`,C=new pe,b=new pe,w=new pe,R=new pe;C.add(b,w,R);const z=[],k=ke/(i-1),N=e*ke,B=n*ke,G=ca(la(`${this.seed}:${e}:${n}:flora18`)),et=i*i,H=new Float32Array(et*3),at=new Float32Array(et*2),K=[];for(let I=0;I<i;I++){const $=B+I*k,gt=I*i;for(let Rt=0;Rt<i;Rt++){const yt=gt+Rt,St=N+Rt*k;H[yt*3]=St,H[yt*3+1]=s[yt],H[yt*3+2]=$,at[yt*2]=Rt/(i-1),at[yt*2+1]=I/(i-1)}}for(let I=0;I<i-1;I++){const $=I*i,gt=(I+1)*i;for(let Rt=0;Rt<i-1;Rt++){const yt=$+Rt,St=$+Rt+1,U=gt+Rt,Gt=gt+Rt+1;g[yt]||g[St]||g[U]||g[Gt]||K.push(yt,U,St,St,U,Gt)}}const Y=new Ie;Y.setAttribute("position",new ce(H,3)),Y.setAttribute("normal",new ce(a,3)),Y.setAttribute("uv",new ce(at,2)),Y.setAttribute("aTerrainOcc",new ce(d,3)),Y.setIndex(K);const mt=Y.attributes.normal,xt=new Float32Array(et*3),V=new W,st=new W;for(let I=0;I<et;I++){const $=s[I],gt=mt.getY(I),Rt=1-it(gt,0,1),yt=dn+$,St=r[I],U=l[I],Gt=c[I],q=h[I],dt=p[I],ct=f[I],Mt=u[I],ft=m[I],L=N+I%i*k,E=B+Math.floor(I/i)*k,P=this.network.tectonic.sampleEcosystem(L,E,yt+ct*90-Mt*60).weights;if(V.setRGB(Za.r*P.subtropical+Ja.r*P.cypress+Ka.r*P.autumn+ja.r*P.fir+Qa.r*P.bamboo+Oo.r*P.scree,Za.g*P.subtropical+Ja.g*P.cypress+Ka.g*P.autumn+ja.g*P.fir+Qa.g*P.bamboo+Oo.g*P.scree,Za.b*P.subtropical+Ja.b*P.cypress+Ka.b*P.autumn+ja.b*P.fir+Qa.b*P.bamboo+Oo.b*P.scree),P.bamboo>.25&&V.lerp(x1,it((P.bamboo-.2)*.72,0,.65)),P.fir>.2&&P.cypress>.15&&V.lerp(v1,.18),dt>.05){V.lerp(M1,dt*.68);const pt=dt*Bt(28,95,Gt+U*35);V.lerp(y1,pt*.62)}const Z=it(Bt(.18,1.15,U)*.44+Bt(.32,.9,St)*.34,0,.68);V.lerp(ih,Z);const X=it(Bt(.34-Mt*.04,.64,Rt)*.78+Bt(1.4,3.4,St)*.24+q*.45+ft*.48,0,.88);st.copy(p1).lerp(m1,it(.25+(1-q)*.35,0,.72));const lt=Bt(1.3,3.4,St)*Bt(.22,.5,Rt);st.lerp(g1,lt*.35),ft>.16&&yt>2760&&st.lerp(Oo,it(ft*.65,0,.65)),q>.08&&st.lerp(ih,it(.32+gt*.55,.25,.65)),V.lerp(st,X);const Q=Bt(55,130,Gt);V.lerp(w1,Q*.85),xt[I*3]=V.r,xt[I*3+1]=V.g,xt[I*3+2]=V.b}Y.setAttribute("color",new ce(xt,3)),z.push(Y);const J=new ht(Y,this.assets.terrainMaterial);if(J.castShadow=this.quality.shadowsEnabled,J.receiveShadow=!0,C.add(J),S.length>0){const I=new Ie;I.setAttribute("position",new ce(M,3)),I.setAttribute("normal",new ce(y,3)),I.setAttribute("uv",new ce(x,2)),I.setAttribute("aStreamData",new ce(_,3)),I.setIndex(new ce(S,1)),I.computeBoundingSphere(),z.push(I);const $=new ht(I,this.assets.streamMaterial);$.renderOrder=1,C.add($)}const j=this.network.getSegmentsForTileBounds(N,N+ke,B,B+ke,18);this.scatterRichTaiwanEcology(C,b,w,R,N,B,k,i,s,r,c,h,p,f,u,m,v,mt,j,G),this.root.add(C),this.tiles.set(T,{key:T,tx:e,tz:n,centerX:N+ke*.5,centerZ:B+ke*.5,group:C,canopyGroup:b,trunkGroup:w,understoryGroup:R,heights:s,flow:c,geometries:z}),this.tileMountVersion++}scatterRichTaiwanEcology(t,e,n,i,s,a,r,l,c,h,p,f,u,m,v,g,d,M,y,x){const _=new Map;for(const K of sh)_.set(K,[]);const S=(K,Y)=>{_.get(K).push(Y)},T=[],C=[],b=[],w=[],R=(K,Y)=>{const mt=it(Math.floor(K),0,l-2),xt=it(Math.floor(Y),0,l-2),V=K-mt,st=Y-xt,J=xt*l+mt,j=J+1,I=J+l,$=I+1,gt=c[J]*(1-V)*(1-st)+c[j]*V*(1-st)+c[I]*(1-V)*st+c[$]*V*st,Rt=Math.min(c[J],c[j],c[I],c[$]),yt=M.getY(J)*(1-V)*(1-st)+M.getY(j)*V*(1-st)+M.getY(I)*(1-V)*st+M.getY($)*V*st,St=Math.max(h[J],h[j],h[I],h[$]),U=Math.max(p[J],p[j],p[I],p[$]),Gt=Math.max(f[J],f[j],f[I],f[$]),q=Math.max(u[J],u[j],u[I],u[$]),dt=Math.max(m[J],m[j],m[I],m[$]),ct=Math.max(v[J],v[j],v[I],v[$]),Mt=Math.max(g[J],g[j],g[I],g[$]),ft=Math.max(d[J],d[j],d[I],d[$]);return{h:gt,minH:Rt,slope:1-it(yt,0,1),er:St,fl:U,cut:Gt,alluvial:q,grassP:dt,gorgeP:ct,scree:Mt,wf:ft}},z=(K,Y,mt)=>{for(let xt=0;xt<y.length;xt++){const V=y[xt],st=Math.max(mt,V.halfWidth+mt-3.7),J=Math.min(V.x0,V.x1)-st-4,j=Math.max(V.x0,V.x1)+st+4;if(K<J||K>j)continue;const I=Math.min(V.z0,V.z1)-st-4,$=Math.max(V.z0,V.z1)+st+4;if(Y<I||Y>$)continue;const gt=V.x1-V.x0,Rt=V.z1-V.z0,yt=gt*gt+Rt*Rt||1,St=it(((K-V.x0)*gt+(Y-V.z0)*Rt)/yt,0,1),U=Ut(V.isTunnel0,V.isTunnel1,St),Gt=Ut(V.portalDist0,V.portalDist1,St);if(U>.5&&Gt>16)continue;const q=V.x0+gt*St,dt=V.z0+Rt*St,ct=U>.5?st+6.5:st;if((K-q)*(K-q)+(Y-dt)*(Y-dt)<ct*ct)return!0}return!1},k=Math.round(3950*this.quality.treeMultiplier),N=y.length>0?Math.round(950*this.quality.treeMultiplier):0,B=k+N;for(let K=0;K<B;K++){let Y,mt;const xt=K>=k;if(xt){const ee=y[Math.floor(x()*y.length)],ae=x(),fe=x()*Math.PI*2,ot=14+x()*58,Ht=Ut(ee.x0,ee.x1,ae)+Math.cos(fe)*ot,_t=Ut(ee.z0,ee.z1,ae)+Math.sin(fe)*ot;if(Y=(Ht-s)/r,mt=(_t-a)/r,Y<1||Y>l-3||mt<1||mt>l-3)continue}else Y=1+x()*(l-3),mt=1+x()*(l-3);const V=s+Y*r,st=a+mt*r;if(z(V,st,11.8))continue;const J=R(Y,mt);if(J.fl>88||J.slope>.65||J.cut>.65||J.alluvial>.58&&x()<.58)continue;const j=dn+J.h;if(J.scree>.65&&j>2820&&x()>.25)continue;const I=this.network.tectonic.sampleEcosystem(V,st,j),$=I.weights,gt=Ut(3180,2960,J.grassP+$.scree*.45),Rt=(1-Bt(gt-150,gt+95,j))*(1-$.scree*.72);if(x()>Rt)continue;const yt=Bt(2580,2920,j),St=it(Bt(18,78,J.fl)+J.wf*.8+I.moisture*.35,0,1),U=$.cypress*1.9+$.subtropical*.4,Gt=$.cypress*2.1+$.fir*.5,q=$.fir*2.8+$.bamboo*.4,dt=$.fir*2+$.cypress*.8+Bt(.18,.52,J.slope)*.6,ct=$.autumn*.9+$.bamboo*.85+$.scree*1.1+Bt(.16,.48,J.scree)*.8,Mt=$.fir*1.4+$.cypress*.8*St,ft=$.subtropical*2.4+$.cypress*1.2+(xt?.5:0),L=$.autumn*3.8+$.cypress*.22,E=$.autumn*3.2+$.subtropical*.16,F=$.subtropical*1.4+(J.cut>.12?.85:.15),P=$.subtropical*2.2*(.5+St*.7),Z=U+Gt+q+dt+ct+Mt+ft+L+E+F+P;let X=x()*Z,lt="alpineOak";(X-=U)<=0?lt="redCypress":(X-=Gt)<=0?lt="hinokiCypress":(X-=q)<=0?lt="taiwanFir":(X-=dt)<=0?lt="taiwanHemlock":(X-=ct)<=0?lt="taiwanPine":(X-=Mt)<=0?lt="taiwanSpruce":(X-=ft)<=0?lt="alpineOak":(X-=L)<=0?lt="taiwanBeech":(X-=E)<=0?lt="redMaple":(X-=F)<=0?lt="taiwanAlder":lt="treeFern",lt==="redCypress"&&z(V,st,15)&&(lt="alpineOak");const Q=Ut(1.18,.78,Bt(2420,2980,j)),pt=(.78+x()*.56)*Q,Tt=.84+x()*.26,vt=(x()-.5)*.08;let At=pt*(.94+x()*.28),Pt=pt*(.88+x()*.34),Ot=.95;const Nt=new W(Tt*(.96+vt),Tt*1,Tt*(.94-vt*.5));switch(lt==="taiwanBeech"&&$.autumn>.15?Nt.setRGB(Tt*(1.16+x()*.12),Tt*(.92+x()*.12),Tt*.46):lt==="redMaple"&&$.autumn>.12?Nt.setRGB(Tt*(1.2+x()*.15),Tt*(.52+x()*.18),Tt*.34):lt==="taiwanFir"||lt==="taiwanSpruce"?Nt.setRGB(Tt*.84,Tt*.96,Tt*.94):lt==="treeFern"&&Nt.setRGB(Tt*.92,Tt*1.12,Tt*.82),lt){case"redCypress":At=pt*(.88+x()*.36),Pt=pt*(.88+x()*.38),Ot=1.2;break;case"taiwanHemlock":case"taiwanPine":At=pt*(.98+x()*.32),Pt=pt*(.85+x()*.28);break;case"taiwanSpruce":At=pt*(.88+x()*.24),Pt=pt*(.94+x()*.32);break;case"alpineOak":At=pt*(1.02+x()*.36),Pt=pt*(.86+x()*.32);break;case"treeFern":At=(.78+x()*.46)*Ut(1.08,.78,yt),Pt=(.76+x()*.48)*Ut(1.08,.78,yt),Ot=.55;break}S(lt,{pos:new D(V,J.minH-Ot,st),rotY:x()*Math.PI*2,sx:At,sy:Pt,tint:Nt})}const G=Math.round(3150*this.quality.grassMultiplier);for(let K=0;K<G;K++){let Y,mt;const xt=y.length>0&&K<G*.34;if(xt){const ct=y[Math.floor(x()*y.length)],Mt=x(),ft=x()*Math.PI*2,L=9+x()*55,E=Ut(ct.x0,ct.x1,Mt)+Math.cos(ft)*L,F=Ut(ct.z0,ct.z1,Mt)+Math.sin(ft)*L;if(Y=(E-s)/r,mt=(F-a)/r,Y<1||Y>l-3||mt<1||mt>l-3)continue}else Y=1+x()*(l-3),mt=1+x()*(l-3);const V=s+Y*r,st=a+mt*r;if(z(V,st,7.2))continue;const J=R(Y,mt);if(J.fl>98||J.slope>.78)continue;const j=dn+J.h,I=Bt(2640,2920,j),$=it(1-I*.65+J.wf*.9+Bt(15,78,J.fl)*.6,.25,1.4),gt=1.05+I*1.15,Rt=1.65+(xt?.65:0),yt=$*(1.55+(J.cut>.12?1.15:0)),St=$*(1-I*.6)*.85,U=gt+Rt+yt+St;let Gt=x()*U;const q=.85+x()*.25,dt=new W(q*.96,q*1,q*.94);if((Gt-=gt)<=0){const ct=.72+x()*.92;S("yushanJuniper",{pos:new D(V,J.minH-.45,st),rotY:x()*Math.PI*2,sx:ct*(.92+x()*.36),sy:ct*(.76+x()*.36),tint:dt})}else if((Gt-=Rt)<=0){const ct=.78+x()*.96;S("alpineRhododendron",{pos:new D(V,J.minH-.45,st),rotY:x()*Math.PI*2,sx:ct*(.95+x()*.38),sy:ct*(.82+x()*.36),tint:dt})}else if((Gt-=yt)<=0){const ct=.76+x()*1.02;S("ravineFern",{pos:new D(V,J.minH-.25,st),rotY:x()*Math.PI*2,sx:ct*(.92+x()*.36),sy:ct*(.8+x()*.38),tint:dt})}else{const ct=.72+x()*.88;S("giantAroid",{pos:new D(V,J.minH-.26,st),rotY:x()*Math.PI*2,sx:ct*(.9+x()*.34),sy:ct*(.84+x()*.34),tint:dt})}}const et=Math.round(3100*this.quality.grassMultiplier);for(let K=0;K<et;K++){let Y,mt;if(y.length>0&&K<et*.26){const dt=y[Math.floor(x()*y.length)],ct=x(),Mt=x()*Math.PI*2,ft=7+x()*52,L=Ut(dt.x0,dt.x1,ct)+Math.cos(Mt)*ft,E=Ut(dt.z0,dt.z1,ct)+Math.sin(Mt)*ft;if(Y=(L-s)/r,mt=(E-a)/r,Y<1||Y>l-3||mt<1||mt>l-3)continue}else Y=1+x()*(l-3),mt=1+x()*(l-3);const V=s+Y*r,st=a+mt*r;if(z(V,st,5.2))continue;const J=R(Y,mt);if(J.fl>88||J.slope>.78)continue;const j=dn+J.h,$=this.network.tectonic.sampleEcosystem(V,st,j).weights,gt=it($.bamboo*1.2+$.scree*.85+J.grassP*.35,0,1),Rt=.88+x()*.24,yt=new W(Rt*Ut(.96,1.08,$.autumn),Rt*Ut(1,.94,$.autumn),Rt*Ut(.92,.72,$.autumn)),St=1.2+gt*2.4+$.bamboo*2.2,U=.9+gt*1.6+$.autumn*1.5,Gt=.35+$.bamboo*1.1+$.scree*.8+$.subtropical*.4;let q=x()*(St+U+Gt);if((q-=St)<=0){const dt=.76+x()*.86;S("yushanCane",{pos:new D(V,J.minH-.22,st),rotY:x()*Math.PI*2,sx:dt*(.95+x()*.42),sy:dt*(.72+x()*.36),tint:yt})}else if((q-=U)<=0){const dt=.74+x()*.82;S("alpineMiscanthus",{pos:new D(V,J.minH-.2,st),rotY:x()*Math.PI*2,sx:dt*(.92+x()*.38),sy:dt*(.76+x()*.36),tint:yt})}else{const dt=.7+x()*.72;S("alpineWildflower",{pos:new D(V,J.minH-.22,st),rotY:x()*Math.PI*2,sx:dt*(.92+x()*.34),sy:dt*(.74+x()*.32),tint:yt})}}const H=Math.round(125*this.quality.treeMultiplier);for(let K=0;K<H;K++){const Y=1+x()*(l-3),mt=1+x()*(l-3),xt=s+Y*r,V=a+mt*r;if(z(xt,V,6.2))continue;const st=R(Y,mt);if(st.er<.35&&st.gorgeP<.42&&st.scree<.25||st.slope>.46)continue;const J=.55+x()*1.4,j=st.scree>.25?.94+x()*.26:.74+x()*.32;T.push({pos:new D(xt,st.minH-J*.42,V),rotY:x()*Math.PI*2,sx:J*(.85+x()*.48),sy:J*(.58+x()*.42),tint:new W(j*1.02,j,j*.98)})}let at=0;for(let K=2;K<l-2;K+=2)for(let Y=2;Y<l-2;Y+=2){const mt=K*l+Y,xt=p[mt],V=d[mt],st=1-it(M.getY(mt),0,1);if(V>.32&&st>.24&&at<14&&x()<.25){const St=s+Y*r,U=a+K*r;z(St,U,8)||(at++,w.push({pos:new D(St,c[mt]+4.5,U),rotY:x()*Math.PI*2,sx:.75+x()*.95,sy:.75+x()*.95,tint:new W(1,1,1)}))}if(xt<nh||x()>.34)continue;const J=Y+(x()-.5),j=K+(x()-.5),I=s+J*r,$=a+j*r;if(z(I,$,6.5))continue;const gt=R(J,j);if(gt.slope>.36)continue;const Rt=.55+x()*1.15,yt=.8+x()*.28;C.push({pos:new D(I,gt.minH-Rt*.38,$),rotY:x()*Math.PI*2,sx:Rt*(.85+x()*.45),sy:Rt*(.52+x()*.36),tint:new W(yt,yt*1.02,yt*1.05)})}if(x()<.16)for(let K=0;K<18;K++){const Y=6+x()*(l-12),mt=6+x()*(l-12),xt=s+Y*r,V=a+mt*r;if(z(xt,V,22))continue;const st=R(Y,mt);if(dn+st.h>2740&&st.slope<.16&&st.fl<35&&st.scree<.25){b.push({pos:new D(xt,st.minH+.1,V),rotY:x()*Math.PI*2,sx:1,sy:1,tint:new W(1,1,1)});break}}for(const K of sh){const Y=_.get(K);if(Y.length===0)continue;const mt=this.assets.floraCatalog[K],xt=S1.has(K)?i:e;mt.trunkGeo&&mt.trunkMat&&this.addInstanced(n,mt.trunkGeo,mt.trunkMat,Y,this.quality.shadowsEnabled,!1),this.addInstanced(xt,mt.foliageGeo,mt.foliageMat,Y,!1,mt.useFoliageTint)}if(this.addInstanced(i,this.assets.boulderGeometry,this.assets.boulderMaterial,T,this.quality.shadowsEnabled,!0),this.addInstanced(i,this.assets.riverBoulderGeometry,this.assets.riverBoulderMaterial,C,!1,!0),this.addInstanced(t,this.assets.cabinGeometry,this.assets.cabinMaterial,b,this.quality.shadowsEnabled,!1),w.length>0){const K=this.addInstanced(i,this.assets.waterfallSprayGeometry,this.assets.waterfallSprayMaterial,w,!1,!1);K&&(K.renderOrder=3)}}addInstanced(t,e,n,i,s,a){if(i.length===0)return null;const r=new Ze(e,n,i.length),l=new he,c=new qe,h=new D,p=new D(0,1,0);for(let f=0;f<i.length;f++){const u=i[f];c.setFromAxisAngle(p,u.rotY),h.set(u.sx,u.sy,u.sx),l.compose(u.pos,c,h),r.setMatrixAt(f,l),a&&r.setColorAt(f,u.tint)}return r.instanceMatrix.needsUpdate=!0,a&&r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere(),r.frustumCulled=!0,r.castShadow=s,r.receiveShadow=!1,t.add(r),r}disposeTile(t){this.root.remove(t.group);for(const e of t.geometries)e.dispose()}clearAllTiles(){for(const t of this.tiles.values())this.disposeTile(t);this.tiles.clear()}dispose(){this.clearAllTiles();for(const t of this.workers)t.terminate();this.workers=[]}}function b1(){const o={uTime:{value:0},uSunDir:{value:new D(.4,.55,-.6)},uSunColor:{value:new W("#ffd8a2")},uSkyColor:{value:new W("#649cd2")},uGroundBounce:{value:new W("#1e2c22")},uFogColor:{value:new W("#b6cde0")},uFogDensity:{value:18e-5},uMistBaseY:{value:360},uMistBandStrength:{value:.12},uRainFactor:{value:0},uNightFactor:{value:0},uCloudBandY:{value:490},uCloudBandIntensity:{value:.15},uCloudTopColor:{value:new W("#fff2de")},uSnowAccumulation:{value:0},uSnowLineY:{value:530}};return{material:new on({uniforms:o,side:ei,depthWrite:!0,vertexShader:`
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

      ${Tn}
      ${ha}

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
    `}),uniforms:o}}function T1(o,t,e){const n=`wuling-foliage-v7-lightshadow-${e.swayStrength.toFixed(3)}-${e.swayHeightScale.toFixed(2)}-${e.sssStrength.toFixed(3)}`;o.customProgramCacheKey=()=>n,o.onBeforeCompile=i=>{i.uniforms.uTime=t.uTime,i.uniforms.uRainFactor=t.uRainFactor,i.uniforms.uFogFactor=t.uFogFactor,i.uniforms.uSunDir=t.uSunDir,i.uniforms.uSunColor=t.uSunColor,i.uniforms.uMistBaseY=t.uMistBaseY,i.uniforms.uMistBandStrength=t.uMistBandStrength,i.uniforms.uMistColor=t.uMistColor,i.uniforms.uFogDensity=t.uFogDensity,i.uniforms.uSnowAccumulation=t.uSnowAccumulation,i.uniforms.uSnowLineY=t.uSnowLineY;const s=e.swayStrength.toFixed(4),a=(1/Math.max(.25,e.swayHeightScale)).toFixed(4),r=e.sssStrength.toFixed(4);i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
         ${Tn}
         ${ha}`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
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
         #endif`)}}function E1(o){const t={uTime:{value:0},uSunDir:{value:new D(.85,.25,-.45)},uRainFactor:{value:0},uFogFactor:{value:0},uMistBaseY:{value:320},uMistBandStrength:{value:.12},uMistColor:{value:new W("#b6cde0")},uFogDensity:{value:18e-5},uSnowAccumulation:{value:0},uSnowLineY:{value:530},uCliffDiff:{value:o.pbrCliffRock.diff},uCliffNor:{value:o.pbrCliffRock.nor},uMossDiff:{value:o.pbrForestMoss.diff},uMossNor:{value:o.pbrForestMoss.nor},uGrassDiff:{value:o.pbrAlpineGrass.diff},uGrassNor:{value:o.pbrAlpineGrass.nor},uPaleScreeDiff:{value:o.pbrPaleScree.diff}},e=new kt({vertexColors:!0,roughness:.97,metalness:0,flatShading:!1});return e.customProgramCacheKey=()=>"wuling-terrain-v6-lightshadow",e.onBeforeCompile=n=>{n.uniforms.uTime=t.uTime,n.uniforms.uSunDir=t.uSunDir,n.uniforms.uRainFactor=t.uRainFactor,n.uniforms.uFogFactor=t.uFogFactor,n.uniforms.uMistBaseY=t.uMistBaseY,n.uniforms.uMistBandStrength=t.uMistBandStrength,n.uniforms.uMistColor=t.uMistColor,n.uniforms.uFogDensity=t.uFogDensity,n.uniforms.uSnowAccumulation=t.uSnowAccumulation,n.uniforms.uSnowLineY=t.uSnowLineY,n.uniforms.uCliffDiff=t.uCliffDiff,n.uniforms.uCliffNor=t.uCliffNor,n.uniforms.uMossDiff=t.uMossDiff,n.uniforms.uMossNor=t.uMossNor,n.uniforms.uGrassDiff=t.uGrassDiff,n.uniforms.uGrassNor=t.uGrassNor,n.uniforms.uPaleScreeDiff=t.uPaleScreeDiff,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
         ${Tn}
         ${ha}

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
         #endif`)},{material:e,uniforms:t}}function A1(){const o={uTime:{value:0},uSunDir:{value:new D(.4,.6,-.6)},uSunColor:{value:new W("#ffe4be")},uSkyColor:{value:new W("#6ca2d4")},uFogColor:{value:new W("#b8cee0")},uFogDensity:{value:18e-5},uMistBaseY:{value:360},uMistBandStrength:{value:.12},uRainFactor:{value:0}};return{material:new on({transparent:!0,depthWrite:!1,side:ze,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:o,vertexShader:`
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

      ${Tn}
      ${ha}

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
    `}),uniforms:o}}function C1(o){const t={uTime:{value:0},uRainFactor:{value:0},uFogFactor:{value:0},uSkyColor:{value:new W("#7ca6c8")},uSunDir:{value:new D(.4,.5,-.6)},uSunColor:{value:new W("#fff2dc")},uHeadlightPos:{value:new D},uHeadlightDir:{value:new D(0,0,-1)},uHeadlightOn:{value:0},uAsphaltMicro:{value:o.pbrAsphalt.diff},uSnowAccumulation:{value:0},uSnowLineY:{value:530},uFrostRoughnessBoost:{value:0},uReflMap:{value:o.roadColor},uReflTextureMatrix:{value:new he},uReflStrength:{value:0},uReflPlaneOrigin:{value:new D},uReflPlaneNormal:{value:new D(0,1,0)},uReflTexelSize:{value:new zt(.0015625,.002777777777777778)}},e=new kt({map:o.roadColor,roughnessMap:o.roadRoughness,bumpMap:o.roadBump,bumpScale:.032,roughness:.9,metalness:.02});return e.customProgramCacheKey=()=>"wuling-wet-asphalt-v6-tunnel-cover",e.onBeforeCompile=n=>{n.uniforms.uTime=t.uTime,n.uniforms.uRainFactor=t.uRainFactor,n.uniforms.uFogFactor=t.uFogFactor,n.uniforms.uSkyColor=t.uSkyColor,n.uniforms.uSunDir=t.uSunDir,n.uniforms.uSunColor=t.uSunColor,n.uniforms.uHeadlightPos=t.uHeadlightPos,n.uniforms.uHeadlightDir=t.uHeadlightDir,n.uniforms.uHeadlightOn=t.uHeadlightOn,n.uniforms.uAsphaltMicro=t.uAsphaltMicro,n.uniforms.uSnowAccumulation=t.uSnowAccumulation,n.uniforms.uSnowLineY=t.uSnowLineY,n.uniforms.uFrostRoughnessBoost=t.uFrostRoughnessBoost,n.uniforms.uReflMap=t.uReflMap,n.uniforms.uReflTextureMatrix=t.uReflTextureMatrix,n.uniforms.uReflStrength=t.uReflStrength,n.uniforms.uReflPlaneOrigin=t.uReflPlaneOrigin,n.uniforms.uReflPlaneNormal=t.uReflPlaneNormal,n.uniforms.uReflTexelSize=t.uReflTexelSize,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
         attribute float aLaneLat;
         attribute float aTunnelCover;
         uniform mat4 uReflTextureMatrix;
         varying vec3 vRoadWorldPos;
         varying vec3 vRoadWorldNormal;
         varying float vLaneLat;
         varying float vTunnelCover;
         varying vec4 vReflUv;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
         vec4 roadWp4 = modelMatrix * vec4(transformed, 1.0);
         vRoadWorldPos = roadWp4.xyz;
         vRoadWorldNormal = normalize(mat3(modelMatrix) * objectNormal);
         vLaneLat = aLaneLat;
         vTunnelCover = aTunnelCover;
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
         varying vec4 vReflUv;
         ${Tn}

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
           float rutBias = (1.0 - smoothstep(0.35, 1.05, abs(abs(laneLat) - 1.75))) * 0.22;
           float pool = nLarge * 0.65 + nMed * 0.35 + rutBias;
           return smoothstep(0.38, 0.68, pool) * rainF;
         }`).replace("#include <color_fragment>",`#include <color_fragment>
         // Crisp CC0 weathered aggregate tarmac grain over road markings
         vec3 microGrain = texture2D(uAsphaltMicro, vRoadWorldPos.xz * 0.17).rgb;
         float grainLuma = dot(microGrain, vec3(0.333));
         diffuseColor.rgb *= mix(0.86, 1.14, grainLuma);

         float roadWet = clamp(uRainFactor * 0.98 + uFogFactor * 0.20, 0.0, 1.0);
         float puddleMask = computePuddleMask(vRoadWorldPos.xz, vLaneLat, uRainFactor);

         if (roadWet > 0.01) {
           // Darken soaked asphalt realistically so mirror puddles, markings & lights pop with photographic contrast
           diffuseColor.rgb *= mix(1.0, 0.34, roadWet);
           diffuseColor.rgb *= mix(1.0, 0.72, puddleMask);
           if (uReflStrength <= 0.01) {
             vec3 viewDirW = normalize(cameraPosition - vRoadWorldPos);
             float fresnel = pow(1.0 - max(dot(normalize(vRoadWorldNormal), viewDirW), 0.0), 4.0);
             float rip = puddleMask > 0.05 ? puddleRipplesFast(vRoadWorldPos.xz, uTime) : 0.0;
             vec3 skyRefl = uSkyColor * (0.28 + 0.16 * clamp(rip * 2.0 + 0.5, 0.0, 1.1));
             diffuseColor.rgb = mix(diffuseColor.rgb, skyRefl, clamp(fresnel * (roadWet * 0.18 + puddleMask * 0.24), 0.0, 0.30));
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
         float roadRough = clamp(mix(max(roughnessFactor, 0.84), mix(0.28, 0.04, pMask2), rWet2), 0.04, 0.96);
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
         float roadSpecGate = mix(0.20, 0.82, uRainFactor) * rCloudShadow;
         reflectedLight.directSpecular *= roadSpecGate;
         reflectedLight.indirectSpecular *= roadSpecGate;

         // Suppress harsh directional sunlight shadow stripes inside enclosed tunnels & half-open snow sheds!
         if (vTunnelCover > 0.01) {
           float cov = clamp(vTunnelCover, 0.0, 1.0);
           reflectedLight.directDiffuse *= (1.0 - cov);
           reflectedLight.directSpecular *= (1.0 - cov);
           vec3 tunnelBounce = diffuseColor.rgb * mix(vec3(0.46, 0.44, 0.40), vec3(0.32, 0.30, 0.27), cov);
           reflectedLight.indirectDiffuse = mix(reflectedLight.indirectDiffuse, max(reflectedLight.indirectDiffuse, tunnelBounce), cov);
         }

         // REAL-TIME PLANAR MIRROR REFLECTION IN RAIN (reflects sky, peaks, trees, vehicles, taillights & shed lights!)
         if (uReflStrength > 0.01 && vReflUv.w > 0.05) {
           float pMaskR = computePuddleMask(vRoadWorldPos.xz, vLaneLat, uRainFactor);
           float camDistR = length(cameraPosition - vRoadWorldPos);
           float planeDev = abs(dot(vRoadWorldPos - uReflPlaneOrigin, uReflPlaneNormal));
           float distFade = 1.0 - smoothstep(85.0, 210.0, camDistR);
           float planeFade = 1.0 - smoothstep(1.3, 6.0, planeDev);

           vec2 projUv = vReflUv.xy / max(vReflUv.w, 0.0001);
           float ripC = puddleRipplesFast(vRoadWorldPos.xz, uTime);
           float ripX = puddleRipplesFast(vRoadWorldPos.xz + vec2(0.08, 0.0), uTime) - ripC;
           float ripZ = puddleRipplesFast(vRoadWorldPos.xz + vec2(0.0, 0.08), uTime) - ripC;
           float grainPert = (dot(texture2D(uAsphaltMicro, vRoadWorldPos.xz * 0.22).rgb, vec3(0.333)) - 0.5);

           // Sharp mirror inside rain puddles; softly rippled & slightly blurred on damp textured asphalt
           float roughAmt = mix(1.0, 0.06, pMaskR);
           vec2 jitter = vec2(ripX, ripZ) * (0.042 * mix(0.35, 1.0, pMaskR)) + vec2(grainPert, -grainPert * 0.7) * (0.014 * roughAmt);
           vec2 uv0 = clamp(projUv + jitter, vec2(0.002), vec2(0.998));

           vec3 rCenter = texture2D(uReflMap, uv0).rgb;
           vec3 planarCol = rCenter;
           if (roughAmt > 0.15) {
             vec2 blurStep = uReflTexelSize * (2.4 * roughAmt);
             vec3 rBlur = (
               rCenter * 0.36 +
               texture2D(uReflMap, clamp(uv0 + vec2(blurStep.x, 0.0), vec2(0.002), vec2(0.998))).rgb * 0.16 +
               texture2D(uReflMap, clamp(uv0 - vec2(blurStep.x, 0.0), vec2(0.002), vec2(0.998))).rgb * 0.16 +
               texture2D(uReflMap, clamp(uv0 + vec2(0.0, blurStep.y * 1.4), vec2(0.002), vec2(0.998))).rgb * 0.16 +
               texture2D(uReflMap, clamp(uv0 - vec2(0.0, blurStep.y * 1.4), vec2(0.002), vec2(0.998))).rgb * 0.16
             );
             planarCol = rBlur;
           }
           // Guard against any extreme HDR spike while preserving crisp glowing taillights/headlights!
           planarCol = min(planarCol, vec3(5.0));

           vec3 viewDirR = normalize(cameraPosition - vRoadWorldPos);
           float ndv = clamp(dot(normalize(vRoadWorldNormal), viewDirR), 0.0, 1.0);
           float fresnelR = 0.08 + 0.92 * pow(1.0 - ndv, 3.6);
           // Guarantee crisp visible reflection in puddles & wet wheel ruts even from steep chase-cam angles!
           float wetnessBoost = mix(0.30 + fresnelR * 0.56, 0.56 + fresnelR * 0.42, pMaskR);
           float snowMaskSuppress = uSnowAccumulation > 0.01
             ? clamp(smoothstep(2.65, 3.65, abs(vLaneLat)) * smoothstep(uSnowLineY - 75.0, uSnowLineY + 115.0, vRoadWorldPos.y) * uSnowAccumulation, 0.0, 0.85)
             : 0.0;
           float reflWeight = clamp(uReflStrength * wetnessBoost * distFade * planeFade * (1.0 - snowMaskSuppress), 0.0, 0.88);

           vec3 fallbackSky = uSkyColor * (0.28 + 0.22 * fresnelR);
           float fallbackW = clamp(uReflStrength * mix(0.18, 0.42, pMaskR) * (1.0 - distFade * planeFade) * fresnelR * (1.0 - snowMaskSuppress), 0.0, 0.36);

           // Energy-conserving mirror blend: dim underlying diffuse as mirror takes over so reflections feel truly liquid!
           float diffuseAtten = 1.0 - reflWeight * 0.62;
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
             totalEmissiveRadiance += vec3(1.0, 0.92, 0.75) * beam * wetGlint * uRainFactor * 0.13;
           }
         }`)},{material:e,uniforms:t}}function R1(o){const{material:t,uniforms:e}=C1(o),{material:n,uniforms:i}=E1(o),{material:s,uniforms:a}=b1(),{material:r,uniforms:l}=A1(),c={uTime:{value:0},uRainFactor:{value:0},uFogFactor:{value:0},uSunDir:{value:new D(.4,.6,-.6)},uSunColor:{value:new W("#fff4df")},uMistBaseY:{value:360},uMistBandStrength:{value:.45},uMistColor:{value:new W("#9ab2c2")},uFogDensity:{value:8e-4},uSnowAccumulation:{value:0},uSnowLineY:{value:530}},h=[],p=[],f=Jt=>(h.push(Jt),Jt),u=Jt=>(p.push(Jt),Jt),m=u(new kt({map:o.roadStencil14A,transparent:!0,roughness:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),v=u(new kt({color:new W("#a4a8a4"),map:o.pbrConcreteMoss.diff,normalMap:o.pbrConcreteMoss.nor,normalScale:new zt(.45,.45),roughnessMap:o.pbrConcreteMoss.rough,roughness:.9,metalness:.02,side:ze})),g=u(new kt({color:new W("#a89e89"),map:o.pbrConcreteMoss.diff,normalMap:o.pbrConcreteMoss.nor,normalScale:new zt(.45,.45),roughnessMap:o.pbrConcreteMoss.rough,roughness:.9,metalness:.02,side:ze})),d=u(new kt({map:o.tunnelLiner,roughness:.84,metalness:.04,side:ze})),M=u(new kt({color:new W("#9ea59d"),map:o.pbrConcreteMoss.diff,normalMap:o.pbrConcreteMoss.nor,normalScale:new zt(.85,.85),roughnessMap:o.pbrConcreteMoss.rough,roughness:.92,metalness:.02,side:ze})),y=u(new kt({color:"#282e32",roughness:.55,metalness:.5})),x=u(new kt({color:"#fff5dc",emissive:"#ffda8c",emissiveIntensity:3.2,roughness:.2})),_=u(new kt({color:"#d2f4e2",emissive:"#34d399",emissiveIntensity:1.5,roughness:.25})),S=u(new kt({map:o.tunnelClearanceSign,emissiveMap:o.tunnelClearanceSign,emissive:"#ffe082",emissiveIntensity:.28,roughness:.42})),T=u(new kt({color:"#c2cacf",roughness:.36,metalness:.64,side:ze})),C=u(new kt({color:"#70787e",roughness:.6,metalness:.5})),b=u(new kt({color:"#f59e1d",emissive:"#ffaa1e",emissiveIntensity:.25,roughness:.25,metalness:.15})),w=(Jt,Be)=>u(new kt({map:Jt.diff,normalMap:Jt.nor,normalScale:new zt(1,1),roughnessMap:Jt.rough,color:new W(Be),roughness:.94,metalness:0})),R=w(o.pbrCypressBark,"#9c8372"),z=w(o.pbrHinokiBark,"#a68d76"),k=w(o.pbrPineBark,"#8f7562"),N=w(o.pbrHardwoodBark,"#9a9086"),B=w(o.pbrCypressBark,"#524438"),G=(Jt,Be,He,Ye,En,fn="#ffffff")=>{const An=u(new kt({map:Jt,color:new W(fn),vertexColors:!0,alphaTest:Be,side:ze,roughness:.9,metalness:0}));return T1(An,c,{swayStrength:He,swayHeightScale:Ye,sssStrength:En}),An},et=G(o.cypressScaleAlpha,.36,.14,14,.18),H=G(o.firBoughAlpha,.36,.13,12,.18),at=G(o.firBoughAlpha,.36,.12,14,.16,"#dbe8dc"),K=G(o.pineNeedleTuftAlpha,.34,.15,11,.2),Y=G(o.broadleafCanopyAlpha,.36,.16,9.5,.22),mt=G(o.broadleafCanopyAlpha,.36,.18,8.5,.24,"#e2ebd2"),xt=G(o.mapleLeafAlpha,.36,.17,9,.24),V=G(o.beechGoldenLeafAlpha,.36,.16,9.5,.24),st=G(o.rhododendronBloomAlpha,.36,.1,2.4,.2),J=G(o.fernFrondAlpha,.34,.12,1.8,.28),j=G(o.giantAroidLeafAlpha,.34,.11,1.6,.24),I=G(o.yushanCaneMatAlpha,.32,.18,1.4,.28),$=G(o.miscanthusPlumeAlpha,.3,.22,1.9,.3),gt=G(o.alpineWildflowerAlpha,.34,.12,1.4,.22),Rt=G(o.cypressScaleAlpha,.36,.08,2.2,.18,"#dce6d4"),yt={redCypress:{id:"redCypress",trunkGeo:f(P1()),trunkMat:R,foliageGeo:f(L1()),foliageMat:et,castShadow:!0,useFoliageTint:!0},hinokiCypress:{id:"hinokiCypress",trunkGeo:f(D1()),trunkMat:z,foliageGeo:f(I1()),foliageMat:et,castShadow:!0,useFoliageTint:!0},taiwanFir:{id:"taiwanFir",trunkGeo:f(F1()),trunkMat:z,foliageGeo:f(N1()),foliageMat:H,castShadow:!0,useFoliageTint:!0},taiwanHemlock:{id:"taiwanHemlock",trunkGeo:f(U1()),trunkMat:k,foliageGeo:f(k1()),foliageMat:H,castShadow:!0,useFoliageTint:!0},taiwanPine:{id:"taiwanPine",trunkGeo:f(z1()),trunkMat:k,foliageGeo:f(O1()),foliageMat:K,castShadow:!0,useFoliageTint:!0},taiwanSpruce:{id:"taiwanSpruce",trunkGeo:f(B1()),trunkMat:z,foliageGeo:f(G1()),foliageMat:at,castShadow:!0,useFoliageTint:!0},redMaple:{id:"redMaple",trunkGeo:f(tr(5,.24)),trunkMat:N,foliageGeo:f(Bo(4.4,5.4)),foliageMat:xt,castShadow:!1,useFoliageTint:!0},taiwanBeech:{id:"taiwanBeech",trunkGeo:f(tr(5.6,.28)),trunkMat:N,foliageGeo:f(Bo(4.9,6.2)),foliageMat:V,castShadow:!1,useFoliageTint:!0},alpineOak:{id:"alpineOak",trunkGeo:f(tr(5.8,.34)),trunkMat:N,foliageGeo:f(Bo(5.2,6.4)),foliageMat:Y,castShadow:!0,useFoliageTint:!0},taiwanAlder:{id:"taiwanAlder",trunkGeo:f(H1()),trunkMat:N,foliageGeo:f(Bo(3.8,5.8)),foliageMat:mt,castShadow:!1,useFoliageTint:!0},treeFern:{id:"treeFern",trunkGeo:f(W1()),trunkMat:B,foliageGeo:f(V1()),foliageMat:J,castShadow:!1,useFoliageTint:!0},yushanJuniper:{id:"yushanJuniper",trunkGeo:null,trunkMat:null,foliageGeo:f(X1()),foliageMat:Rt,castShadow:!1,useFoliageTint:!0},alpineRhododendron:{id:"alpineRhododendron",trunkGeo:null,trunkMat:null,foliageGeo:f(q1()),foliageMat:st,castShadow:!1,useFoliageTint:!0},ravineFern:{id:"ravineFern",trunkGeo:null,trunkMat:null,foliageGeo:f(Y1()),foliageMat:J,castShadow:!1,useFoliageTint:!0},giantAroid:{id:"giantAroid",trunkGeo:null,trunkMat:null,foliageGeo:f($1()),foliageMat:j,castShadow:!1,useFoliageTint:!0},yushanCane:{id:"yushanCane",trunkGeo:null,trunkMat:null,foliageGeo:f(er(1.75,1.32)),foliageMat:I,castShadow:!1,useFoliageTint:!0},alpineMiscanthus:{id:"alpineMiscanthus",trunkGeo:null,trunkMat:null,foliageGeo:f(er(1.85,1.88)),foliageMat:$,castShadow:!1,useFoliageTint:!0},alpineWildflower:{id:"alpineWildflower",trunkGeo:null,trunkMat:null,foliageGeo:f(er(1.25,1.02)),foliageMat:gt,castShadow:!1,useFoliageTint:!0}},St=f(Z1()),U=u(new kt({vertexColors:!0,map:o.pbrPaleScree.diff,normalMap:o.pbrPaleScree.nor,normalScale:new zt(.85,.85),roughness:.9,metalness:.05,flatShading:!0})),Gt=f(J1()),q=u(new kt({vertexColors:!0,map:o.pbrCliffRock.diff,roughness:.36,metalness:.12,flatShading:!1})),dt=f(K1()),ct=u(new kt({vertexColors:!0,roughness:.84,metalness:.12})),Mt=f(new Ge(18,16)),ft=u(new Ni({map:o.mistWispAlpha,color:new W("#dfebf2"),transparent:!0,opacity:.42,depthWrite:!1,side:ze})),L=f(new Ct(.16,.045,.18)),E=u(new kt({color:"#f4b420",emissive:"#ffaa14",emissiveIntensity:.15,roughness:.3,metalness:.2})),F=u(new kt({color:"#eef2f0",emissive:"#e6f2ff",emissiveIntensity:.12,roughness:.3,metalness:.2})),P=u(new kt({map:o.chevronRight,emissiveMap:o.chevronRight,emissive:"#ffd044",emissiveIntensity:.08,roughness:.45,metalness:.1})),Z=u(new kt({map:o.chevronLeft,emissiveMap:o.chevronLeft,emissive:"#ffd044",emissiveIntensity:.08,roughness:.45,metalness:.1})),X=u(new kt({map:o.goreChevron,emissiveMap:o.goreChevron,emissive:"#ffd044",emissiveIntensity:.14,roughness:.4,metalness:.1})),lt=u(new kt({color:"#8c9498",roughness:.55,metalness:.55})),Q=u(new kt({color:"#e65d1e",emissive:"#ff7226",emissiveIntensity:.1,roughness:.4})),pt=u(new kt({color:"#e85f1c",roughness:.45,metalness:.12})),Tt=u(new kt({color:"#c8d4dc",roughness:.08,metalness:.92})),vt=u(new kt({color:new W("#d8dad2"),map:o.shotcreteGrid,normalMap:o.shotcreteGridNormal,normalScale:new zt(1.45,1.45),roughnessMap:o.shotcreteGridRoughness,roughness:.94,metalness:.02,side:ze,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),At=u(new kt({map:o.rockfallNet,alphaTest:.22,roughness:.36,metalness:.72,side:ze})),Pt=u(new kt({color:new W("#747e86"),roughness:.48,metalness:.68})),Ot=u(new kt({color:new W("#9aa4ac"),roughness:.34,metalness:.82})),Nt=u(new kt({color:new W("#a89f8b"),map:o.pbrConcreteMoss.diff,normalMap:o.pbrConcreteMoss.nor,normalScale:new zt(.45,.45),roughnessMap:o.pbrConcreteMoss.rough,roughness:.9,metalness:.02,emissive:new W("#6a604a"),emissiveIntensity:.14,side:ze})),ee=u(new kt({map:o.snowShedHazardStripe,emissiveMap:o.snowShedHazardStripe,emissive:new W("#ffd044"),emissiveIntensity:.14,roughness:.4,metalness:.08})),ae=u(new kt({map:o.snowChainSign,emissiveMap:o.snowChainSign,emissive:"#ffd260",emissiveIntensity:.08,roughness:.4,metalness:.1})),fe={uSnowAccumulation:{value:0},uSnowLineY:{value:530}},ot=u(new kt({color:new W("#868d89"),map:o.pbrConcreteMoss.diff,roughness:.9,metalness:.02,side:ze}));ot.customProgramCacheKey=()=>"wuling-snow-roof-cap-v1",ot.onBeforeCompile=Jt=>{Jt.uniforms.uSnowAccumulation=fe.uSnowAccumulation,Jt.uniforms.uSnowLineY=fe.uSnowLineY,Jt.vertexShader=Jt.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCapWorldPos;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vCapWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),Jt.fragmentShader=Jt.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSnowAccumulation;
uniform float uSnowLineY;
varying vec3 vCapWorldPos;`).replace("#include <color_fragment>",`#include <color_fragment>
         if (uSnowAccumulation > 0.01) {
           float capAlt = smoothstep(uSnowLineY - 75.0, uSnowLineY + 115.0, vCapWorldPos.y);
           float capAmt = clamp(capAlt * uSnowAccumulation * 0.95, 0.0, 0.94);
           diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.76, 0.83, 0.90), capAmt);
         }`)};const Ht=u(new kt({color:new W("#c2c4be"),map:o.pbrConcreteMoss.diff,roughness:.9,metalness:.02,side:ze})),_t=u(new kt({color:new W("#8e6442"),map:o.pbrHinokiBark.diff,roughness:.85,metalness:.02})),Lt=u(new kt({color:new W("#273b44"),roughness:.56,metalness:.32,side:ze}));Lt.customProgramCacheKey=()=>"wuling-lodge-roof-snow-v1",Lt.onBeforeCompile=Jt=>{Jt.uniforms.uSnowAccumulation=fe.uSnowAccumulation,Jt.uniforms.uSnowLineY=fe.uSnowLineY,Jt.vertexShader=Jt.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRoofWorldPos;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vRoofWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),Jt.fragmentShader=Jt.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSnowAccumulation;
uniform float uSnowLineY;
varying vec3 vRoofWorldPos;`).replace("#include <color_fragment>",`#include <color_fragment>
         if (uSnowAccumulation > 0.01) {
           float rAlt = smoothstep(uSnowLineY - 75.0, uSnowLineY + 115.0, vRoofWorldPos.y);
           diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.76, 0.83, 0.90), clamp(rAlt * uSnowAccumulation * 0.9, 0.0, 0.9));
         }`)};const Xt=u(new kt({color:new W("#34424c"),emissive:new W("#ffc470"),emissiveIntensity:.14,roughness:.25,metalness:.2})),Vt=u(new kt({color:new W("#343c42"),roughness:.44,metalness:.65})),ie=u(new kt({color:new W("#e8edf0"),roughness:.72,metalness:.02,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),Le=[R,z,k,N,B];return{roadMaterial:t,wetAsphaltUniforms:e,roadStencilMaterial:m,terrainMaterial:n,terrainUniforms:i,distantMountainMaterial:s,distantMountainUniforms:a,concreteCurbMaterial:v,bridgeConcreteMaterial:g,tunnelLinerMaterial:d,tunnelPortalMaterial:M,tunnelLightFixtureMaterial:y,tunnelLightEmissiveMaterial:x,tunnelMarkerMaterial:_,tunnelClearanceMaterial:S,guardrailSteelMaterial:T,guardrailPostMaterial:C,guardrailDiscMaterial:b,streamMaterial:r,streamUniforms:l,floraCatalog:yt,boulderGeometry:St,boulderMaterial:U,riverBoulderGeometry:Gt,riverBoulderMaterial:q,cabinGeometry:dt,cabinMaterial:ct,waterfallSprayGeometry:Mt,waterfallSprayMaterial:ft,catEyeAmberMaterial:E,catEyeWhiteMaterial:F,catEyeGeometry:L,chevronRightMaterial:P,chevronLeftMaterial:Z,goreChevronMaterial:X,signPostMaterial:lt,delineatorMaterial:Q,mirrorHoodMaterial:pt,mirrorGlassMaterial:Tt,shotcreteGridMaterial:vt,rockfallNetMaterial:At,rockfallPostMaterial:Pt,rockfallCableMaterial:Ot,snowShedInnerMaterial:Nt,snowShedHazardMaterial:ee,snowChainSignMaterial:ae,snowShedRoofCapMaterial:ot,washedAggregateMaterial:Ht,cypressTimberMaterial:_t,lodgeRoofMaterial:Lt,lodgeWindowMaterial:Xt,overlookDarkMetalMaterial:Vt,turnoutGuideStripeMaterial:ie,snowRoofUniforms:fe,foliageUniforms:c,setReflectorGlow:(Jt,Be,He)=>{const Ye=Math.max(Jt,Be*.65,He*.52);E.emissiveIntensity=.14+Ye*2.5,F.emissiveIntensity=.12+Ye*2,b.emissiveIntensity=.22+Ye*2.2,P.emissiveIntensity=.08+Ye*.78,Z.emissiveIntensity=.08+Ye*.78,X.emissiveIntensity=.14+Ye*.9,Q.emissiveIntensity=.08+Ye*.9,ae.emissiveIntensity=.08+Ye*.55,ee.emissiveIntensity=.14+Ye*.85,Nt.emissiveIntensity=.04+(1-Jt)*.14,Nt.roughness=.84-He*.26,Xt.emissiveIntensity=.12+Math.max(Jt*2.2,Be*.9,He*.65),M.roughness=.92-He*.36,U.roughness=.9-He*.44;for(const En of Le)En.roughness=.94-He*.34},dispose:()=>{t.dispose(),n.dispose(),s.dispose(),r.dispose();for(const Jt of h)Jt.dispose();for(const Jt of p)Jt.dispose()}}}function Gn(o){let t=0;const e=o.map(l=>{const c=l.index?l.toNonIndexed():l.clone();if(!c.attributes.uv){const h=c.attributes.position.count;c.setAttribute("uv",new ce(new Float32Array(h*2),2))}return c.computeVertexNormals(),t+=c.attributes.position.count,l.dispose(),c}),n=new Float32Array(t*3),i=new Float32Array(t*3),s=new Float32Array(t*2);let a=0;for(const l of e){const c=l.attributes.position,h=l.attributes.normal,p=l.attributes.uv;for(let f=0;f<c.count;f++){const u=(a+f)*3,m=(a+f)*2;n[u]=c.getX(f),n[u+1]=c.getY(f),n[u+2]=c.getZ(f),i[u]=h.getX(f),i[u+1]=h.getY(f),i[u+2]=h.getZ(f),s[m]=p.getX(f),s[m+1]=p.getY(f)}a+=c.count,l.dispose()}const r=new Ie;return r.setAttribute("position",new ce(n,3)),r.setAttribute("normal",new ce(i,3)),r.setAttribute("uv",new ce(s,2)),r}function yl(o){let t=0;const e=o.map(({geo:c,color:h})=>{const p=c.index?c.toNonIndexed():c.clone();return t+=p.attributes.position.count,c.dispose(),{g:p,color:h}}),n=new Float32Array(t*3),i=new Float32Array(t*3),s=new Float32Array(t*3),a=new Float32Array(t*2);let r=0;for(const{g:c,color:h}of e){c.computeVertexNormals();const p=c.attributes.position,f=c.attributes.normal,u=c.attributes.uv;for(let m=0;m<p.count;m++){const v=(r+m)*3,g=(r+m)*2,d=p.getY(m),M=f.getY(m);n[v]=p.getX(m),n[v+1]=d,n[v+2]=p.getZ(m),i[v]=f.getX(m),i[v+1]=M,i[v+2]=f.getZ(m),u&&(a[g]=u.getX(m),a[g+1]=u.getY(m));const y=.84+Math.max(0,M)*.16+Math.min(.14,Math.max(0,d*.012));s[v]=Math.min(1,h.r*y),s[v+1]=Math.min(1,h.g*y),s[v+2]=Math.min(1,h.b*y)}r+=p.count,c.dispose()}const l=new Ie;return l.setAttribute("position",new ce(n,3)),l.setAttribute("normal",new ce(i,3)),l.setAttribute("color",new ce(s,3)),l.setAttribute("uv",new ce(a,2)),l}function yn(o,t,e,n=.56,i=.44){const s=Gn(o),a=s.attributes.position,r=s.attributes.normal,l=new Float32Array(a.count*3),c=1/Math.max(.5,e);for(let h=0;h<a.count;h++){const p=a.getX(h),f=a.getY(h),u=a.getZ(h),m=p,v=(f-t)*.85,g=u;let d=m,M=v+e*i,y=g;const x=Math.hypot(d,M,y)||1;d/=x,M/=x,y/=x,r.setXYZ(h,d,M,y);const _=Math.min(1,Math.hypot(m,v,g)*c),S=Math.min(1,Math.max(0,(f-(t-e*.9))/(e*1.85))),T=Math.min(1.06,n+(1-n)*(_*.55+S*.45));l[h*3]=T,l[h*3+1]=T,l[h*3+2]=T}return s.setAttribute("color",new ce(l,3)),s}function Mn(o,t,e,n,i,s,a){const r=i*1.16,l=s*1.12;for(let c=0;c<2;c++){const h=new Ge(r,l);h.rotateX(c===0?.22:-.22),h.rotateY(a+c*1.57),h.translate(t,e,n),o.push(h)}}function P1(){const o=[],t=new Se(.55,1.15,10.5,6);t.translate(0,3.6,0),o.push(t);const e=new Se(.2,.55,8.2,5);return e.rotateZ(.03),e.translate(.12,12.2,.04),o.push(e),Gn(o)}function L1(){const o=[];return[{x:0,y:7.6,z:0,w:6.8,h:5.4},{x:2.3,y:9.2,z:1.5,w:5.4,h:4.5},{x:-2.2,y:9.6,z:1.2,w:5.4,h:4.5},{x:.2,y:11.4,z:-2.2,w:5.4,h:4.5},{x:.1,y:14.8,z:.1,w:5.8,h:5}].forEach((e,n)=>Mn(o,e.x,e.y,e.z,e.w,e.h,n*1.17)),yn(o,11,6.2,.54,.48)}function D1(){const o=new Se(.1,.36,11.5,5);return o.translate(0,4.4,0),Gn([o])}function I1(){const o=[];return[{x:0,y:4.4,z:0,w:5.8,h:5},{x:1.2,y:6,z:.8,w:4.5,h:4.2},{x:-1.1,y:6.4,z:-.8,w:4.5,h:4.2},{x:0,y:8.8,z:0,w:4.4,h:4.4},{x:0,y:12.2,z:0,w:3.1,h:3.6}].forEach((e,n)=>Mn(o,e.x,e.y,e.z,e.w,e.h,n*.93)),yn(o,8,5.2,.54,.5)}function F1(){const o=new Se(.08,.3,10.2,5);return o.translate(0,3.8,0),Gn([o])}function N1(){const o=[];return[{x:0,y:3.8,z:0,w:5.6,h:4.4},{x:1.2,y:5.4,z:-.9,w:4.2,h:3.8},{x:-1.2,y:5.8,z:.9,w:4.2,h:3.8},{x:0,y:8.2,z:0,w:4.2,h:3.8},{x:0,y:10.8,z:0,w:2.9,h:3.2}].forEach((e,n)=>Mn(o,e.x,e.y,e.z,e.w,e.h,n*1.29)),yn(o,7.2,4.6,.54,.48)}function U1(){const o=[],t=new Se(.24,.44,5.4,6);t.rotateZ(.16),t.translate(.32,1.6,0),o.push(t);const e=new Se(.14,.24,4.8,6);return e.rotateZ(-.14),e.rotateX(.08),e.translate(.55,6.2,.2),o.push(e),Gn(o)}function k1(){const o=[];return[{x:1.9,y:6.2,z:.9,w:4.6,h:3.4},{x:-1.5,y:7,z:1.3,w:4.4,h:3.4},{x:.3,y:7.4,z:-1.8,w:4.6,h:3.4},{x:.4,y:8.8,z:.2,w:5.4,h:3.8}].forEach((e,n)=>Mn(o,e.x,e.y,e.z,e.w,e.h,n*1.41)),yn(o,7.4,4.2,.56,.52)}function z1(){const o=[],t=new Se(.22,.38,6,6);t.rotateZ(-.13),t.translate(-.28,2,0),o.push(t);const e=new Se(.1,.22,4.8,6);return e.rotateZ(.2),e.translate(-.1,6.8,.1),o.push(e),Gn(o)}function O1(){const o=[];return[{x:1.7,y:6.8,z:1.2,w:4.4,h:3.4},{x:-1.8,y:7.4,z:.7,w:4.4,h:3.4},{x:.2,y:8.2,z:-1.7,w:4.4,h:3.4},{x:.1,y:9.4,z:.1,w:5,h:3.8}].forEach((e,n)=>Mn(o,e.x,e.y,e.z,e.w,e.h,n*1.07)),yn(o,8,4,.58,.5)}function B1(){const o=new Se(.06,.28,12.2,6);return o.translate(0,4.8,0),Gn([o])}function G1(){const o=[];return[{x:0,y:3.2,z:0,w:4.4,h:4},{x:.8,y:5.6,z:.5,w:3.8,h:3.6},{x:-.7,y:6,z:-.6,w:3.8,h:3.6},{x:0,y:8.6,z:0,w:3.4,h:3.4},{x:0,y:11,z:0,w:2.6,h:3},{x:0,y:13,z:0,w:1.9,h:2.6}].forEach((e,n)=>Mn(o,e.x,e.y,e.z,e.w,e.h,n*.87)),yn(o,7.6,4.8,.54,.48)}function tr(o,t){const e=[],n=o*.72,i=new Se(t*.48,t,n,6);i.translate(0,n*.5-1.1,0),e.push(i);for(let s=0;s<3;s++){const a=s/3*Math.PI*2+.5,r=new Se(t*.22,t*.44,n*.56,5);r.translate(0,n*.28,0),r.rotateX(.58),r.rotateY(a),r.translate(0,n*.62-.5,0),e.push(r)}return Gn(e)}function H1(){const o=[];for(let t=0;t<2;t++){const e=new Se(.08,.17,6.2,5);e.rotateZ(t===0?.08:-.1),e.translate(t===0?.22:-.24,2.1,0),o.push(e)}return Gn(o)}function Bo(o,t){const e=[],n=t*.78,i=o*1.28;return[{x:0,y:n,z:0,w:i,h:i*.92},{x:i*.34,y:n-.85,z:i*.22,w:i*.86,h:i*.8},{x:-i*.34,y:n-.8,z:-i*.2,w:i*.86,h:i*.8},{x:-.1,y:n+1.35,z:.1,w:i*.84,h:i*.78}].forEach((a,r)=>Mn(e,a.x,a.y,a.z,a.w,a.h,r*1.13)),yn(e,n+.1,i*.68,.56,.46)}function W1(){const o=new Se(.13,.24,4.4,6);return o.rotateZ(.06),o.translate(.1,1.4,0),Gn([o])}function V1(){const o=[];return Mn(o,.2,3.65,0,4.2,2.35,.2),Mn(o,.2,4.05,0,3.6,2,1.3),yn(o,3.7,2.2,.62,.55)}function X1(){const o=[];return Mn(o,0,1.15,0,3.25,2.45,.2),Mn(o,.85,.9,.45,2.55,1.95,1.25),yn(o,1,1.9,.58,.5)}function q1(){const o=[];return Mn(o,0,1.35,0,3.55,2.85,.15),Mn(o,.9,1.08,.5,2.75,2.3,1.1),yn(o,1.2,2.05,.58,.48)}function Y1(){const o=[];for(let t=0;t<2;t++){const e=new Ge(2.35,1.75);e.translate(0,.74,0),e.rotateX(.16),e.rotateY(t*1.57+.2),o.push(e)}return yn(o,.75,1.35,.66,.65)}function $1(){const o=[];for(let t=0;t<2;t++){const e=new Ge(2.25,1.95);e.translate(0,.84,0),e.rotateX(.14),e.rotateY(t*1.57+.4),o.push(e)}return yn(o,.85,1.35,.62,.6)}function er(o,t){const e=[],n=o*1.24,i=t*1.1;for(let s=0;s<2;s++){const a=new Ge(n,i,1,1);a.translate(0,i*.46,0),a.rotateY(s*1.57+.18),e.push(a)}return yn(e,i*.45,Math.max(n,i)*.62,.68,.85)}function Z1(){const o=[],t=new oa(1,1);t.scale(1.28,.76,1.05);const e=t.attributes.position;for(let n=0;n<e.count;n++){const i=e.getX(n),s=e.getY(n),a=e.getZ(n),r=.85+.3*Math.sin(i*5.2+a*3.8+s*4.1);e.setXYZ(n,i*r,s*(.9+.16*Math.cos(i*4)),a*r)}return t.computeVertexNormals(),o.push({geo:t,color:new W("#8e918c")}),yl(o)}function J1(){const o=[],t=new fl(1,1);return t.scale(1.25,.56,1.04),o.push({geo:t,color:new W("#3a4246")}),yl(o)}function K1(){const o=[],t=new W("#8c7450"),e=new W("#52422d"),n=new W("#28443c"),i=new W("#6b706d"),s=new Ct(8.6,2.6,6.2);s.translate(0,-.5,0),o.push({geo:s,color:i});const a=new Ct(8.2,3.1,5.8);a.translate(0,2.2,0),o.push({geo:a,color:t});const r=new Ct(9.2,.24,3.8);r.rotateX(.32),r.translate(0,4.2,-1.65),o.push({geo:r,color:n});const l=new Ct(9.2,.24,3.8);l.rotateX(-.32),l.translate(0,4.2,1.65),o.push({geo:l,color:n});const c=new Ct(1.2,2.1,.15);c.translate(-1.4,1.75,2.95),o.push({geo:c,color:e});for(const h of[1.2,2.8]){const p=new Ct(1.05,.88,.14);p.translate(h,2.3,2.95),o.push({geo:p,color:new W("#263238")})}return yl(o)}class j1{root=new pe;network;assets;tileManager;distantLOD;textures;quality;roadChunks=new Map;junctionVisuals=new Map;lastStreamX=Number.NaN;lastStreamZ=Number.NaN;lastStreamGraphVer=-1;lastTileMountVersion=-1;lastSnowSignsVisible=!1;cloudSeaMesh;cloudSeaMaterial;cloudSeaUniforms;valleyMistMesh=null;valleyMistMat;valleyMistUniforms;valleyMistSeeds=[];forestMistMesh=null;forestMistMat;forestMistUniforms;forestMistSeeds=[];mistStrataMesh;mistStrataMat;mistStrataUniforms;rainSystem;snowSystem;tunnelLightNear;tunnelLightAhead;planarReflRT=null;reflVirtualCamera=new hn;reflTextureMatrix=new he;reflPlane=new li;reflPlanePoint=new D;reflPlaneNormal=new D(0,1,0);reflCamPos=new D;reflView=new D;reflTarget=new D;reflLookAt=new D;reflRotMat=new he;reflClipPlane=new Pe;reflQ=new Pe;reflSize=new zt;reflViewport=new Pe;tmpMat=new he;tmpQuat=new qe;tmpPos=new D;tmpScale=new D;yAxis=new D(0,1,0);constructor(t,e,n){this.textures=e,this.quality=n,this.network=new Vc(t),this.assets=R1(e),this.tileManager=new _1(t,this.network,this.assets,n),this.root.add(this.tileManager.root),this.distantLOD=new c1(this.network.tectonic,this.assets.distantMountainMaterial,this.tileManager.getCoverageRadiusMeters()),this.root.add(this.distantLOD.root);const{mesh:i,material:s,uniforms:a}=this.createCloudSeaBlanket();this.cloudSeaMesh=i,this.cloudSeaMaterial=s,this.cloudSeaUniforms=a,this.root.add(this.cloudSeaMesh);const r=jc(1);this.valleyMistMat=r.material,this.valleyMistUniforms=r.uniforms;const l=jc(1.35);this.forestMistMat=l.material,this.forestMistUniforms=l.uniforms;const c=r1();this.mistStrataMat=c.material,this.mistStrataUniforms=c.uniforms;const h=new Ge(6200,6200,40,40);h.rotateX(-Math.PI*.5),this.mistStrataMesh=new ht(h,this.mistStrataMat),this.mistStrataMesh.renderOrder=3,this.root.add(this.mistStrataMesh),this.rebuildMistSystems(n.cloudPuffs);const p=n.id==="low"?1400:n.id==="ultra"?3600:2600;this.rainSystem=vv(p),this.root.add(this.rainSystem.mesh),this.snowSystem=Uc(n.snowFlakes),this.root.add(this.snowSystem.mesh),this.tunnelLightNear=new cc(16767126,0,56,1.18),this.tunnelLightAhead=new cc(16767126,0,64,1.18),this.root.add(this.tunnelLightNear,this.tunnelLightAhead);const f=this.network.sample(this.network.rootEdgeId,0).position;this.tileManager.primeAround(f),this.distantLOD.update(f,!0),this.updateStreaming(this.network.rootEdgeId,0,f,!0)}resetSeed(t){this.clearAllRoadChunks(),this.clearAllJunctionVisuals(),this.network=new Vc(t),this.lastStreamX=Number.NaN,this.lastStreamZ=Number.NaN,this.lastStreamGraphVer=-1,this.lastTileMountVersion=-1,this.tileManager.resetWorld(t,this.network),this.distantLOD.setTectonicField(this.network.tectonic);const e=this.network.sample(this.network.rootEdgeId,0).position;this.tileManager.primeAround(e),this.distantLOD.update(e,!0),this.updateStreaming(this.network.rootEdgeId,0,e,!0)}teleportPrime(t,e,n){this.network.ensureExpandedAround(n,t,2e3,1),this.tileManager.primeAround(n),this.distantLOD.update(n,!0),this.updateStreaming(t,e,n,!0)}setQuality(t,e,n,i){const s=t.cloudPuffs!==this.quality.cloudPuffs,a=t.snowFlakes!==this.quality.snowFlakes,r=t.snowShedShadows!==this.quality.snowShedShadows;this.quality=t,s&&this.rebuildMistSystems(t.cloudPuffs),a&&(this.root.remove(this.snowSystem.mesh),this.snowSystem.dispose(),this.snowSystem=Uc(t.snowFlakes),this.root.add(this.snowSystem.mesh)),r&&this.clearAllRoadChunks(),this.tileManager.setQuality(t,i),this.distantLOD.setInnerClearRadius(this.tileManager.getCoverageRadiusMeters()),this.distantLOD.update(i,!0),this.updateStreaming(e,n,i,!0)}updateStreaming(t,e,n,i=!1){this.network.ensureExpandedAround(n,t,2e3,1),this.tileManager.updateStreaming(n,i),this.tileManager.updateTileLOD(n),this.distantLOD.update(n,!1);const s=this.tileManager.getTileMountVersion();if(s!==this.lastTileMountVersion){this.lastTileMountVersion=s;const f=(u,m)=>this.tileManager.sampleExactHeight(u,m);for(const u of this.roadChunks.values())if(u.needsSlopeRefresh()){const m=this.network.edges.get(u.edgeId);m&&u.refreshSlopeProtections(m,this.assets,this.network.tectonic,f)}}const a=this.network.getGraphVersion();if(!i&&a===this.lastStreamGraphVer){const f=n.x-this.lastStreamX,u=n.z-this.lastStreamZ;if(f*f+u*u<576)return}this.lastStreamX=n.x,this.lastStreamZ=n.z,this.lastStreamGraphVer=a;const r=this.quality.id==="ultra"?620:this.quality.id==="low"?380:460,l=r+140,c=r*r,h=l*l;for(const[f,u]of this.roadChunks.entries()){const m=u.centerPos.x-n.x,v=u.centerPos.z-n.z;m*m+v*v>h&&(this.root.remove(u.group),u.dispose(),this.roadChunks.delete(f))}const p=this.network.sample(t,0);for(const f of this.network.edges.values()){if(n.x<f.minX-r||n.x>f.maxX+r||n.z<f.minZ-r||n.z>f.maxZ+r)continue;const u=Math.floor(f.minS/Xs),m=Math.ceil(f.length/Xs)-1;for(let v=u;v<=m;v++){const g=`${f.id}:${v}`;if(this.roadChunks.has(g))continue;const d=Math.min(f.length,Math.max(f.minS,(v+.5)*Xs));f.sample(d,p);const M=p.position.x-n.x,y=p.position.z-n.z;if(M*M+y*y<=c){const x=new h1(f,v,this.assets,this.textures,this.network.tectonic,this.quality.snowShedShadows,(_,S)=>this.tileManager.sampleExactHeight(_,S));x.setSnowSignsVisible(this.lastSnowSignsVisible),this.roadChunks.set(g,x),this.root.add(x.group)}}}for(const[f,u]of this.junctionVisuals.entries()){const m=this.network.getJunction(f);(!m||(m.x-n.x)**2+(m.z-n.z)**2>h)&&(this.disposeJunctionVisual(u),this.junctionVisuals.delete(f))}for(const f of this.network.junctions.values())if(!(!f.expanded||this.junctionVisuals.has(f.id))&&(f.x-n.x)**2+(f.z-n.z)**2<=c){const u=this.buildJunctionVisual(f);u&&(this.junctionVisuals.set(f.id,u),this.root.add(u.group))}}buildJunctionVisual(t){if(t.parentEdgeId===null||t.leftEdgeId===null||t.rightEdgeId===null)return null;const e=this.network.edges.get(t.parentEdgeId),n=this.network.edges.get(t.leftEdgeId),i=this.network.edges.get(t.rightEdgeId);if(!e||!n||!i)return null;const s=new pe,a=[],r=[],l=Math.max(20,e.length-64),c=e.sample(l);if(c.tunnelFactor<.1){const T=new pe;T.position.copy(c.position);const C=new he().makeBasis(c.right,c.up,c.tangent.clone().negate());T.quaternion.setFromRotationMatrix(C);const b=c.halfWidth+1.1,w=new Se(.14,.17,7.8,8),R=new Ct(b*2+.6,.28,.28),z=new Ct(6.6,1.88,.14);a.push(w,R,z);const k=new ht(w,this.assets.signPostMaterial);k.position.set(-b,3.4,0);const N=new ht(w,this.assets.signPostMaterial);N.position.set(b,3.4,0);const B=new ht(R,this.assets.signPostMaterial);B.position.set(0,6.55,0);const G=this.textures.getForkGantryTexture(t.name,n.route.code,n.destinationName,i.route.code,i.destinationName),et=new kt({map:G,emissiveMap:G,emissive:new W("#d8f8e8"),emissiveIntensity:.28,roughness:.42});r.push(et);const H=new ht(z,et);H.position.set(0,6.55,.18),T.add(k,N,B,H),s.add(T)}const h=n.sample(36),p=i.sample(36),f=h.position.clone().lerp(p.position,.5),u=h.tangent.clone().add(p.tangent).normalize(),m=new D().crossVectors(u,new D(0,1,0)).normalize(),v=new D().crossVectors(m,u).normalize(),g=new pe;g.position.copy(f),g.quaternion.setFromRotationMatrix(new he().makeBasis(m,v,u.clone().negate()));const d=new Se(.55,.95,.44,6),M=new Se(.055,.06,2.25,8),y=new Ct(.98,.98,.08);a.push(d,M,y);const x=new ht(d,this.assets.concreteCurbMaterial);x.position.set(0,.12,0);const _=new ht(M,this.assets.signPostMaterial);_.position.set(0,1.1,-.05);const S=new ht(y,this.assets.goreChevronMaterial);return S.position.set(0,1.98,.02),g.add(x,_,S),s.add(g),{junctionId:t.id,group:s,geometries:a,materials:r}}getWaterAudioIntensity(t,e){const n=this.tileManager.sampleNearbyWaterIntensity(t.x,t.z);return Math.min(1,Math.max(n,e*.72))}updateEnvironment(t,e,n,i,s,a,r,l,c,h,p,f,u=0){const m=it(Math.max(r,u),0,1),v=s.rainFactor*(1-m*.92),g=s.snowFactor*(1-m*.92);this.assets.setReflectorGlow(Math.max(s.nightFactor,r*.85),s.fogFactor,v);const d=r>.02;if(this.tunnelLightNear.visible=d,this.tunnelLightAhead.visible=d,d){const et=this.network.sample(l,c+5),H=this.network.sample(l,c+28);this.tunnelLightNear.position.copy(et.position).addScaledVector(et.up,5.1),this.tunnelLightAhead.position.copy(H.position).addScaledVector(H.up,5.1),this.tunnelLightNear.intensity=r*36,this.tunnelLightAhead.intensity=r*30}const M=this.assets.terrainUniforms;M.uTime.value=e,M.uSunDir.value.copy(s.sunDir),M.uRainFactor.value=s.rainFactor,M.uFogFactor.value=s.fogFactor,M.uMistBaseY.value=s.mistBaseY,M.uMistBandStrength.value=s.mistBandStrength,M.uMistColor.value.copy(s.horizonFogColor),M.uFogDensity.value=s.fogDensity,M.uSnowAccumulation.value=s.snowAccumulation,M.uSnowLineY.value=s.snowLineWorldY;const y=this.assets.distantMountainUniforms;y.uTime.value=e,y.uSunDir.value.copy(s.sunDir),y.uSunColor.value.copy(s.sunColor),y.uSkyColor.value.copy(s.skyColor),y.uGroundBounce.value.copy(s.groundBounceColor),y.uFogColor.value.copy(s.horizonFogColor),y.uFogDensity.value=s.fogDensity,y.uMistBaseY.value=s.mistBaseY,y.uMistBandStrength.value=s.mistBandStrength,y.uRainFactor.value=s.rainFactor,y.uNightFactor.value=s.nightFactor,y.uCloudBandY.value=n.y-Ut(68,-22,it(s.rainFactor+s.fogFactor+s.snowFactor*.65,0,1)),y.uCloudBandIntensity.value=s.cloudBandIntensity,y.uCloudTopColor.value.copy(s.cloudTopColor),y.uSnowAccumulation.value=s.snowAccumulation,y.uSnowLineY.value=s.snowLineWorldY;const x=this.assets.wetAsphaltUniforms;x.uTime.value=e,x.uRainFactor.value=Math.max(v,s.rainFactor*(1-r*.88)*.72),x.uFogFactor.value=s.fogFactor*(1-m*.9),x.uSkyColor.value.copy(s.skyColor),x.uSunDir.value.copy(s.sunDir),x.uSunColor.value.copy(s.sunColor),x.uHeadlightPos.value.copy(h),x.uHeadlightDir.value.copy(p),x.uHeadlightOn.value=f?1:0,x.uSnowAccumulation.value=s.snowAccumulation*(1-m*.78),x.uSnowLineY.value=s.snowLineWorldY,x.uFrostRoughnessBoost.value=s.frostRoughnessBoost*(1-m*.8);const _=this.assets.streamUniforms;_.uTime.value=e,_.uSunDir.value.copy(s.sunDir),_.uSunColor.value.copy(s.sunColor),_.uSkyColor.value.copy(s.skyColor),_.uFogColor.value.copy(s.horizonFogColor),_.uFogDensity.value=s.fogDensity,_.uMistBaseY.value=s.mistBaseY,_.uMistBandStrength.value=s.mistBandStrength,_.uRainFactor.value=s.rainFactor;const S=this.assets.foliageUniforms;S.uTime.value=e,S.uRainFactor.value=s.rainFactor,S.uFogFactor.value=s.fogFactor,S.uSunDir.value.copy(s.sunDir),S.uSunColor.value.copy(s.sunColor),S.uMistBaseY.value=s.mistBaseY,S.uMistBandStrength.value=s.mistBandStrength,S.uMistColor.value.copy(s.horizonFogColor),S.uFogDensity.value=s.fogDensity,S.uSnowAccumulation.value=s.snowAccumulation,S.uSnowLineY.value=s.snowLineWorldY,this.assets.snowRoofUniforms.uSnowAccumulation.value=s.snowAccumulation,this.assets.snowRoofUniforms.uSnowLineY.value=s.snowLineWorldY;const T=s.snowAccumulation>.25;if(T!==this.lastSnowSignsVisible){this.lastSnowSignsVisible=T;for(const et of this.roadChunks.values())et.setSnowSignsVisible(T)}this.assets.waterfallSprayMaterial.color.copy(s.cloudTopColor),this.assets.waterfallSprayMaterial.opacity=.34+s.rainFactor*.24+s.fogFactor*.14;const C=it(s.cloudSeaWeight*.9+s.fogFactor*.82+s.rainFactor*.7+s.snowFactor*.62,0,.92);if(this.cloudSeaMesh.visible=C>.015,this.cloudSeaMesh.visible){const et=Math.max(.001,s.cloudSeaWeight+s.fogFactor+s.rainFactor+s.snowFactor),H=(s.cloudSeaWeight*88+s.fogFactor*34+s.rainFactor*62+s.snowFactor*72)/et,at=n.y-H;this.cloudSeaMesh.position.set(n.x,Ci.lerp(this.cloudSeaMesh.position.y,at,Math.min(1,t*1.4)),n.z);const K=this.cloudSeaUniforms;K.uTime.value=e,K.uWorldOffset.value.set(n.x,n.z),K.uSunDir.value.copy(s.sunDir),K.uTopColor.value.copy(s.cloudTopColor),K.uShadowColor.value.copy(s.cloudShadowColor),K.uFogColor.value.copy(s.horizonFogColor),K.uOpacity.value=C}const w=.22*(1-s.nightFactor*.55)+s.rainFactor*.42+s.fogFactor*.5+s.cloudSeaWeight*.36+s.snowFactor*.3,R=it(w,0,.66)*(1-m*.85),z=Math.max(.001,.25+s.rainFactor+s.fogFactor+s.cloudSeaWeight+s.snowFactor),k=(.25*48+s.rainFactor*20+s.fogFactor*6+s.cloudSeaWeight*85+s.snowFactor*46)/z;this.updateMistLayer(this.valleyMistMesh,this.valleyMistUniforms,this.valleyMistSeeds,e,n,i,s,R,1150,n.y-k);const N=.14*(1-s.nightFactor*.55)+s.rainFactor*.34+s.fogFactor*.42+s.cloudSeaWeight*.14+s.snowFactor*.22,B=it(N,0,.52)*(1-m*.9);this.updateMistLayer(this.forestMistMesh,this.forestMistUniforms,this.forestMistSeeds,e,n,i,s,B,390,n.y+4);const G=it(.24*(1-s.nightFactor*.6)+s.cloudSeaWeight*.32+s.fogFactor*.36+s.rainFactor*.28+s.snowFactor*.22,0,.62)*(1-m*.85);if(this.mistStrataMesh.visible=G>.015,this.mistStrataMesh.visible){const et=n.y-Ut(34,8,it(s.fogFactor+s.rainFactor*.65,0,1));this.mistStrataMesh.position.set(n.x,Ci.lerp(this.mistStrataMesh.position.y,et,Math.min(1,t*1.4)),n.z);const H=this.mistStrataUniforms;H.uTime.value=e,H.uWorldOffset.value.set(n.x,n.z),H.uSunDir.value.copy(s.sunDir),H.uSunColor.value.copy(s.sunColor),H.uColor.value.copy(s.cloudTopColor),H.uShadowColor.value.copy(s.cloudShadowColor),H.uOpacity.value=G}if(this.rainSystem.mesh.visible=v>.02,this.rainSystem.mesh.visible){this.rainSystem.mesh.position.copy(i),this.rainSystem.uniforms.uTime.value=e,this.rainSystem.uniforms.uOpacity.value=v*.54,this.rainSystem.uniforms.uColor.value.copy(s.cloudTopColor).lerp(new W("#dbe9f4"),.4);const et=Math.sin(e*.38)*3.8-5.2;this.rainSystem.uniforms.uWindVec.value.set(et,-38,-3.2)}if(this.snowSystem.mesh.visible=g>.02,this.snowSystem.mesh.visible){this.snowSystem.mesh.position.copy(i),this.snowSystem.uniforms.uTime.value=e,this.snowSystem.uniforms.uOpacity.value=it(g*.88,0,.92),this.snowSystem.uniforms.uColor.value.copy(s.cloudTopColor).lerp(new W("#f4f9ff"),.65);const et=Math.sin(e*.26)*1.4-1.6,H=Math.cos(e*.21)*.9-.5;this.snowSystem.uniforms.uWindVec.value.set(et,-4,H)}}updateMistLayer(t,e,n,i,s,a,r,l,c,h){if(t&&(t.visible=l>.015,!!t.visible)){e.uTime.value=i,e.uColor.value.copy(r.cloudTopColor),e.uShadowColor.value.copy(r.cloudShadowColor),e.uSunDir.value.copy(r.sunDir),e.uSunColor.value.copy(r.sunColor),e.uOpacity.value=l,e.uFogColor.value.copy(r.horizonFogColor),e.uFogDensity.value=r.fogDensity;for(let p=0;p<n.length;p++){const f=n[p],u=f.x+i*f.speedX,m=f.z+i*f.speedZ,v=u+Math.round((s.x-u)/c)*c,g=m+Math.round((s.z-m)/c)*c,d=Math.sin(i*f.liftSpeed+f.phase)*12,M=h+f.y+d;this.tmpPos.set(v,M,g);const y=Math.atan2(a.x-v,a.z-g);this.tmpQuat.setFromAxisAngle(this.yAxis,y),this.tmpScale.set(f.scaleX,f.scaleY,1),this.tmpMat.compose(this.tmpPos,this.tmpQuat,this.tmpScale),t.setMatrixAt(p,this.tmpMat)}t.instanceMatrix.needsUpdate=!0}}createCloudSeaBlanket(){const t=new Ge(12800,12800,40,40);t.rotateX(-Math.PI*.5);const{material:e,uniforms:n}=l1(),i=new ht(t,e);return i.position.y=320,i.renderOrder=2,{mesh:i,material:e,uniforms:n}}rebuildMistSystems(t){this.valleyMistMesh&&(this.root.remove(this.valleyMistMesh),this.valleyMistMesh.geometry.dispose(),this.valleyMistMesh=null),this.forestMistMesh&&(this.root.remove(this.forestMistMesh),this.forestMistMesh.geometry.dispose(),this.forestMistMesh=null);const e=Math.max(16,Math.round(t*.82)),n=Math.max(10,Math.round(t*.45)),i=new Ge(1,1),s=new Float32Array(e);this.valleyMistSeeds=[];for(let l=0;l<e;l++)s[l]=Math.random(),this.valleyMistSeeds.push({x:(Math.random()-.5)*1150,y:(Math.random()-.45)*130,z:(Math.random()-.5)*1150,scaleX:190+Math.random()*260,scaleY:72+Math.random()*96,speedX:3.5+Math.random()*6.5,speedZ:1.5+Math.random()*4.5,liftSpeed:.14+Math.random()*.16,phase:Math.random()*Math.PI*2,rotY:Math.random()*Math.PI*2});i.setAttribute("aMistSeed",new Qo(s,1)),this.valleyMistMesh=new Ze(i,this.valleyMistMat,e),this.valleyMistMesh.frustumCulled=!1,this.valleyMistMesh.renderOrder=4,this.root.add(this.valleyMistMesh);const a=new Ge(1,1),r=new Float32Array(n);this.forestMistSeeds=[];for(let l=0;l<n;l++)r[l]=Math.random(),this.forestMistSeeds.push({x:(Math.random()-.5)*360,y:(Math.random()-.35)*44,z:(Math.random()-.5)*360,scaleX:62+Math.random()*78,scaleY:26+Math.random()*34,speedX:4.5+Math.random()*7.5,speedZ:2+Math.random()*5,liftSpeed:.22+Math.random()*.2,phase:Math.random()*Math.PI*2,rotY:Math.random()*Math.PI*2});a.setAttribute("aMistSeed",new Qo(r,1)),this.forestMistMesh=new Ze(a,this.forestMistMat,n),this.forestMistMesh.frustumCulled=!1,this.forestMistMesh.renderOrder=5,this.root.add(this.forestMistMesh)}clearAllRoadChunks(){for(const t of this.roadChunks.values())this.root.remove(t.group),t.dispose();this.roadChunks.clear()}disposeJunctionVisual(t){this.root.remove(t.group);for(const e of t.geometries)e.dispose();for(const e of t.materials)e.dispose()}clearAllJunctionVisuals(){for(const t of this.junctionVisuals.values())this.disposeJunctionVisual(t);this.junctionVisuals.clear()}renderPlanarReflection(t,e,n,i,s,a,r){const l=this.assets.wetAsphaltUniforms,c=it(a*1.15*(1-r*.78),0,1);if(l.uReflStrength.value=c,c<=.015)return;t.getDrawingBufferSize(this.reflSize);const h=this.quality.id==="ultra"?.6:this.quality.id==="low"?.36:.5,p=it(Math.round(this.reflSize.x*h),320,960),f=it(Math.round(this.reflSize.y*h),180,540);if(this.planarReflRT)(this.planarReflRT.width!==p||this.planarReflRT.height!==f)&&this.planarReflRT.setSize(p,f);else{const C=t.capabilities.isWebGL2&&(t.extensions.has("EXT_color_buffer_float")||t.extensions.has("EXT_color_buffer_half_float"))?ys:On;this.planarReflRT=new di(p,f,{minFilter:gn,magFilter:gn,type:C,depthBuffer:!0,stencilBuffer:!1,samples:0})}const u=this.network.sample(i,s+5);if(this.reflPlanePoint.copy(u.position).addScaledVector(u.up,.055),this.reflPlaneNormal.copy(u.up).lerp(this.yAxis,.14).normalize(),this.reflCamPos.setFromMatrixPosition(n.matrixWorld),this.reflView.subVectors(this.reflPlanePoint,this.reflCamPos),this.reflView.dot(this.reflPlaneNormal)>0)return;this.reflView.reflect(this.reflPlaneNormal).negate().add(this.reflPlanePoint),this.reflRotMat.extractRotation(n.matrixWorld),this.reflLookAt.set(0,0,-1).applyMatrix4(this.reflRotMat).add(this.reflCamPos),this.reflTarget.subVectors(this.reflPlanePoint,this.reflLookAt),this.reflTarget.reflect(this.reflPlaneNormal).negate().add(this.reflPlanePoint);const m=this.reflVirtualCamera;m.position.copy(this.reflView),m.up.set(0,1,0).applyMatrix4(this.reflRotMat).reflect(this.reflPlaneNormal),m.lookAt(this.reflTarget),m.fov=n.fov,m.aspect=n.aspect,m.near=n.near,m.far=n.far,m.updateMatrixWorld(),m.projectionMatrix.copy(n.projectionMatrix),this.reflTextureMatrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.reflTextureMatrix.multiply(m.projectionMatrix),this.reflTextureMatrix.multiply(m.matrixWorldInverse),this.reflPlane.setFromNormalAndCoplanarPoint(this.reflPlaneNormal,this.reflPlanePoint),this.reflPlane.applyMatrix4(m.matrixWorldInverse),this.reflClipPlane.set(this.reflPlane.normal.x,this.reflPlane.normal.y,this.reflPlane.normal.z,this.reflPlane.constant);const v=m.projectionMatrix.elements;this.reflQ.x=(Math.sign(this.reflClipPlane.x)+v[8])/v[0],this.reflQ.y=(Math.sign(this.reflClipPlane.y)+v[9])/v[5],this.reflQ.z=-1,this.reflQ.w=(1+v[10])/v[14],this.reflClipPlane.multiplyScalar(2/this.reflClipPlane.dot(this.reflQ));const g=.003;v[2]=this.reflClipPlane.x,v[6]=this.reflClipPlane.y,v[10]=this.reflClipPlane.z+1-g,v[14]=this.reflClipPlane.w;const d=t.getRenderTarget(),M=t.xr.enabled,y=t.shadowMap.autoUpdate,x=this.assets.roadMaterial.visible,_=this.assets.roadStencilMaterial.visible,S=this.rainSystem.mesh.visible;this.assets.roadMaterial.visible=!1,this.assets.roadStencilMaterial.visible=!1,this.rainSystem.mesh.visible=!1,t.xr.enabled=!1,t.shadowMap.autoUpdate=!1,t.getCurrentViewport(this.reflViewport),t.setRenderTarget(this.planarReflRT),t.state.buffers.depth.setMask(!0),t.clear(),t.render(e,m),t.setRenderTarget(d),t.state.viewport(this.reflViewport),t.xr.enabled=M,t.shadowMap.autoUpdate=y,this.assets.roadMaterial.visible=x,this.assets.roadStencilMaterial.visible=_,this.rainSystem.mesh.visible=S,l.uReflMap.value=this.planarReflRT.texture,l.uReflTextureMatrix.value.copy(this.reflTextureMatrix),l.uReflPlaneOrigin.value.copy(this.reflPlanePoint),l.uReflPlaneNormal.value.copy(this.reflPlaneNormal),l.uReflTexelSize.value.set(1/p,1/f)}dispose(){this.planarReflRT&&(this.planarReflRT.dispose(),this.planarReflRT=null),this.clearAllRoadChunks(),this.clearAllJunctionVisuals(),this.tileManager.dispose(),this.distantLOD.dispose(),this.assets.dispose(),this.cloudSeaMesh.geometry.dispose(),this.cloudSeaMaterial.dispose(),this.valleyMistMesh&&this.valleyMistMesh.geometry.dispose(),this.valleyMistMat.dispose(),this.forestMistMesh&&this.forestMistMesh.geometry.dispose(),this.forestMistMat.dispose(),this.mistStrataMesh.geometry.dispose(),this.mistStrataMat.dispose(),this.rainSystem.dispose(),this.snowSystem.dispose()}}const ye=(o,t=18)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${o}</svg>`,te={brandCrest:(o=20)=>ye('<path d="M2.5 18.5L9.2 7.5L13.5 13.8L16.8 9.2L21.5 18.5"/><path d="M2 18.5H22" stroke-opacity="0.45"/>',o),scene:()=>ye('<path d="M3 18l5.5-8 4.2 5.2 2.8-3.7L21 18H3z"/><circle cx="17.5" cy="6.5" r="2.2"/>'),vehicle:()=>ye('<path d="M3.5 14.5l1.6-4.8A2 2 0 0 1 7 8.3h10a2 2 0 0 1 1.9 1.4l1.6 4.8"/><path d="M2.5 14.5h19v3.2a1 1 0 0 1-1 1h-1.2a1.5 1.5 0 0 1-3 0H7.7a1.5 1.5 0 0 1-3 0H3.5a1 1 0 0 1-1-1v-3.2z"/>'),moto:()=>ye('<circle cx="5.5" cy="16.5" r="3"/><circle cx="18.5" cy="16.5" r="3"/><path d="M8.5 16.5h4.2l3.3-6.5h-4l-2.5 3.2H6.8"/><path d="M14.5 7.5h3.2l1.8 3.5"/>'),coach:()=>ye('<rect x="3" y="6" width="18" height="11" rx="2"/><path d="M3 12.5h18"/><circle cx="7" cy="18.2" r="1.4"/><circle cx="17" cy="18.2" r="1.4"/>'),camera:()=>ye('<path d="M3 9a2 2 0 0 1 2-2h2.2l1.5-2h6.6l1.5 2H19a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z"/><circle cx="12" cy="13" r="3.2"/>'),audio:()=>ye('<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 6a8.5 8.5 0 0 1 0 12"/>'),audioMuted:()=>ye('<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M16 9l5 6"/><path d="M21 9l-5 6"/>'),settings:()=>ye('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'),eyeOff:()=>ye('<path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-10-8-10-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="M1 1l22 22"/>'),eye:()=>ye('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>'),help:()=>ye('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.8.8c0 1.6-2.3 2.1-2.3 3.4"/><circle cx="12" cy="17.2" r="0.6" fill="currentColor"/>'),headlight:(o=16)=>ye('<path d="M9 6a6 6 0 0 0 0 12h2V6H9z"/><path d="M14.5 7.5l5-1"/><path d="M14.5 12h5.5"/><path d="M14.5 16.5l5 1"/>',o),shuffle:(o=16)=>ye('<path d="M16 3h5v5"/><path d="M4 20L21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/>',o),reset:(o=16)=>ye('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',o),close:(o=18)=>ye('<path d="M18 6L6 18"/><path d="M6 6l12 12"/>',o),sunrise:(o=16)=>ye('<path d="M12 3v3"/><path d="M4.9 10.9l2.1 2.1"/><path d="M19.1 10.9l-2.1 2.1"/><path d="M2 18h20"/><path d="M7 18a5 5 0 0 1 10 0"/>',o),sun:(o=16)=>ye('<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M4.9 4.9l1.4 1.4"/><path d="M17.7 17.7l1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M4.9 19.1l1.4-1.4"/><path d="M17.7 6.3l1.4-1.4"/>',o),sunset:(o=16)=>ye('<path d="M12 10V4"/><path d="M2 18h20"/><path d="M6 18a6 6 0 0 1 12 0"/><path d="M4 21h16" stroke-opacity="0.5"/>',o),twilight:(o=16)=>ye('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',o),stars:(o=16)=>ye('<path d="M12 3l1.4 3.6L17 8l-3.6 1.4L12 13l-1.4-3.6L7 8l3.6-1.4L12 3z"/><path d="M18.5 14l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z"/><circle cx="6" cy="17" r="1" fill="currentColor"/>',o),cloudSea:(o=16)=>ye('<path d="M6.5 16h11a4 4 0 0 0 .5-7.95A5.5 5.5 0 0 0 7.2 6.8 3.8 3.8 0 0 0 6.5 16z"/><path d="M3 19.5h18" stroke-opacity="0.6"/>',o),fog:(o=16)=>ye('<path d="M3 9h18"/><path d="M5 13.5h14"/><path d="M3 18h16"/>',o),rain:(o=16)=>ye('<path d="M6 14h12a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 8.5 6 3.5 3.5 0 0 0 6 14z"/><path d="M8 17l-1 3"/><path d="M12 17l-1 3"/><path d="M16 17l-1 3"/>',o),snow:(o=16)=>ye('<path d="M12 2v20"/><path d="M2 12h20"/><path d="M4.9 4.9l14.2 14.2"/><path d="M19.1 4.9L4.9 19.1"/><path d="M9.5 4.5L12 7l2.5-2.5"/><path d="M9.5 19.5L12 17l2.5 2.5"/>',o),music:(o=16)=>ye('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',o),minus:(o=14)=>ye('<path d="M5 12h14"/>',o),plus:(o=14)=>ye('<path d="M12 5v14"/><path d="M5 12h14"/>',o),chevronLeft:(o=20)=>ye('<path d="M15 18l-6-6 6-6"/>',o),chevronRight:(o=20)=>ye('<path d="M9 18l6-6-6-6"/>',o),map:(o=18)=>ye('<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5V6.5z"/><path d="M9 4v13.5"/><path d="M15 6.5V20"/>',o),forkLeft:(o=16)=>ye('<path d="M16 19v-6.5a4 4 0 0 0-1.2-2.8L9 4"/><path d="M9 9.5V4h5.5"/>',o),forkRight:(o=16)=>ye('<path d="M8 19v-6.5a4 4 0 0 1 1.2-2.8L15 4"/><path d="M15 9.5V4H9.5"/>',o),locate:(o=16)=>ye('<circle cx="12" cy="12" r="3"/><path d="M12 2v3"/><path d="M12 19v3"/><path d="M2 12h3"/><path d="M19 12h3"/>',o),teleport:(o=15)=>ye('<path d="M12 21s-6-5.3-6-10.5a6 6 0 1 1 12 0C18 15.7 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.2"/>',o),navRoute:(o=15)=>ye('<path d="M3 11l19-8-8 19-2.8-8.2L3 11z"/>',o),menu:(o=18)=>ye('<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>',o),download:(o=17)=>ye('<path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M4 19h16"/>',o),bolt:(o=17)=>ye('<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',o),drift:(o=17)=>ye('<path d="M4 18c2-5 6-8 12-9"/><path d="M9 19c1.5-3.5 4.5-6 9-6.8"/><path d="M15 5l4 3-3.5 3.5"/>',o)},oh={chase:"追尾視角",cockpit:"第一人稱座艙",hood:"車頭視角",orbit:"自由環繞"};class Q1{root;actions;settings;activeDrawer=null;toastTimer=null;entryCueDismissed=!1;pwaInstallReady=!1;pwaInstalled=!1;elAltVal;elGradeVal;elZoneDot;elZoneName;elLandmarkHint;elOdoVal;elOdoUnit;elSpeedVal;elSpeedUnit;elAvgVal;elCurvePath;elAutosteerBtn;elCruiseDown;elCruiseUp;elHeadlightChip;elCameraChip;elBrandSeed;elMuteBtn;elInstallDockBtn;elEntryCue;elToast;elDrawerAnchor;elTouchLayer;elMlSpeed;elMlUnit;elMobileMenuBtn;elTimeSliderVal=null;elTimeSliderInput=null;elWeatherStateVal=null;elFpsVal=null;tLeft=!1;tRight=!1;tGas=!1;tBrake=!1;constructor(t,e,n){this.root=t,this.settings={...e},this.actions=n,this.pwaInstalled=window.matchMedia("(display-mode: standalone)").matches||!!window.navigator.standalone,this.mountSkeleton(),this.syncSettingsUI(e),window.setTimeout(()=>this.dismissEntryCue(),7e3)}setPwaInstallState(t,e=!1){this.pwaInstallReady=t,this.pwaInstalled=e||this.pwaInstalled,this.elInstallDockBtn.classList.toggle("pwa-ready",t&&!this.pwaInstalled),this.elInstallDockBtn.classList.toggle("hidden-pwa",this.pwaInstalled),(this.activeDrawer==="menu"||this.activeDrawer==="settings")&&this.renderDrawer()}mountSkeleton(){this.root.innerHTML=`
      <div class="hud-scrim"></div>

      <div class="hud-entry-cue" id="hud-entry-cue">
        <div class="entry-title-row">
          <span class="entry-route-shield">台14甲</span>
          <span class="entry-name">雲嶺 3275</span>
        </div>
        <div class="entry-hint">自動巡航中 · WASD / 方向鍵手動駕駛 · M 地形地圖 · C 切換鏡頭</div>
      </div>

      <div class="hud-toast" id="hud-toast" role="status"></div>

      <!-- Mobile Landscape Minimal Top Bar: Menu Button + Map Button + Compact Speed Pill -->
      <div class="mobile-landscape-bar" id="mobile-landscape-bar">
        <div class="ml-left-actions">
          <button type="button" class="ml-menu-btn" id="btn-mobile-menu" aria-label="展開選單" aria-expanded="false">
            ${te.menu(18)}
            <span>選單</span>
          </button>
          <button type="button" class="ml-menu-btn ml-map-btn" id="btn-mobile-map" aria-label="開啟地形地圖">
            ${te.map(18)}
            <span>地圖</span>
          </button>
        </div>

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
          <button type="button" class="touch-btn touch-steer-btn" id="touch-left" aria-label="左轉">${te.chevronLeft(38)}</button>
          <button type="button" class="touch-btn touch-steer-btn" id="touch-right" aria-label="右轉">${te.chevronRight(38)}</button>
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
    `,this.elAltVal=this.root.querySelector("#hud-alt"),this.elGradeVal=this.root.querySelector("#hud-grade"),this.elZoneDot=this.root.querySelector("#hud-zone-dot"),this.elZoneName=this.root.querySelector("#hud-zone-name"),this.elLandmarkHint=this.root.querySelector("#hud-landmark-hint"),this.elOdoVal=this.root.querySelector("#hud-odo"),this.elOdoUnit=this.root.querySelector("#hud-odo-unit"),this.elSpeedVal=this.root.querySelector("#hud-speed"),this.elSpeedUnit=this.root.querySelector("#hud-speed-unit"),this.elAvgVal=this.root.querySelector("#hud-avg"),this.elCurvePath=this.root.querySelector("#hud-curve-path"),this.elAutosteerBtn=this.root.querySelector("#btn-autosteer"),this.elCruiseDown=this.root.querySelector("#btn-cruise-down"),this.elCruiseUp=this.root.querySelector("#btn-cruise-up"),this.elHeadlightChip=this.root.querySelector("#chip-headlight"),this.elCameraChip=this.root.querySelector("#chip-camera"),this.elBrandSeed=this.root.querySelector("#hud-brand-seed"),this.elMuteBtn=this.root.querySelector("#btn-mute"),this.elInstallDockBtn=this.root.querySelector("#btn-install-pwa"),this.elEntryCue=this.root.querySelector("#hud-entry-cue"),this.elToast=this.root.querySelector("#hud-toast"),this.elDrawerAnchor=this.root.querySelector("#hud-drawer-anchor"),this.elTouchLayer=this.root.querySelector("#touch-layer"),this.elMlSpeed=this.root.querySelector("#ml-speed"),this.elMlUnit=this.root.querySelector("#ml-speed-unit"),this.elMobileMenuBtn=this.root.querySelector("#btn-mobile-menu"),this.bindStaticHandlers(),this.bindTouchHandlers()}bindStaticHandlers(){this.elMobileMenuBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.activeDrawer?this.closeDrawer():this.toggleDrawer("menu")}),this.root.querySelector("#btn-mobile-map")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.closeDrawer(),this.actions.onToggleMap()}),this.elAutosteerBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleAutosteer()}),this.elCruiseDown.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onAdjustCruise(-5)}),this.elCruiseUp.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onAdjustCruise(5)}),this.elHeadlightChip.addEventListener("click",()=>{this.actions.onUserInteraction();const t=["auto","on","off"],e=t[(t.indexOf(this.settings.headlightMode)+1)%t.length];this.actions.onSelectHeadlightMode(e)}),this.elCameraChip.addEventListener("click",()=>{this.actions.onUserInteraction();const t=["chase","cockpit","hood","orbit"],e=t[(t.indexOf(this.settings.cameraMode)+1)%t.length];this.actions.onSelectCamera(e)}),this.root.querySelectorAll(".dock-tab-btn").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction();const e=t.dataset.tab;this.toggleDrawer(e)})}),this.elInstallDockBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onInstallApp()}),this.root.querySelector("#btn-open-map").addEventListener("click",()=>{this.actions.onUserInteraction(),this.closeDrawer(),this.actions.onToggleMap()}),this.elMuteBtn.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMute()}),this.root.querySelector("#btn-hide-hud").addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleHudHidden()}),this.root.querySelector("#btn-restore-hud").addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleHudHidden()}),this.root.querySelector("#btn-help").addEventListener("click",()=>{this.actions.onUserInteraction(),this.toggleDrawer("help")}),document.getElementById("scene-canvas")?.addEventListener("pointerdown",()=>{this.activeDrawer&&this.closeDrawer()})}bindTouchHandlers(){const t=()=>{const n=(this.tRight?1:0)-(this.tLeft?1:0);this.actions.onTouchInput(n,this.tGas?1:0,this.tBrake?1:0,!1)},e=(n,i)=>{const s=this.root.querySelector(n);if(!s)return;const a=r=>{r&&this.actions.onUserInteraction(),s.classList.toggle("pressed",r),i(r),t()};s.addEventListener("pointerdown",r=>{r.preventDefault();try{s.setPointerCapture(r.pointerId)}catch{}a(!0)}),s.addEventListener("pointerup",()=>a(!1)),s.addEventListener("pointercancel",()=>a(!1))};e("#touch-left",n=>this.tLeft=n),e("#touch-right",n=>this.tRight=n),e("#touch-gas",n=>this.tGas=n),e("#touch-brake",n=>this.tBrake=n)}dismissEntryCue(){this.entryCueDismissed||(this.entryCueDismissed=!0,this.elEntryCue.classList.add("faded"))}showToast(t){this.elToast.textContent=t,this.elToast.classList.add("visible"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.elToast.classList.remove("visible"),this.toastTimer=null},2200)}toggleDrawer(t){this.activeDrawer===t?this.closeDrawer():(this.activeDrawer=t,this.renderDrawer())}closeDrawer(){this.activeDrawer&&(this.activeDrawer=null,this.elDrawerAnchor.classList.remove("open"),this.updateDockTabHighlights())}updateDockTabHighlights(){this.root.querySelectorAll(".dock-tab-btn").forEach(n=>{const i=n.dataset.tab===this.activeDrawer;n.setAttribute("aria-expanded",i?"true":"false")}),this.root.querySelector("#btn-help")?.classList.toggle("active",this.activeDrawer==="help");const e=this.activeDrawer!==null;this.elMobileMenuBtn.setAttribute("aria-expanded",e?"true":"false"),this.elMobileMenuBtn.classList.toggle("active",e)}syncSettingsUI(t){this.settings={...t},this.root.classList.toggle("hud-hidden",t.hudHidden),this.elTouchLayer.classList.toggle("hidden",!t.touchControlsVisible||t.hudHidden),this.elBrandSeed.textContent=t.seed,this.elAutosteerBtn.classList.toggle("active",t.autosteer),this.elAutosteerBtn.setAttribute("aria-pressed",t.autosteer?"true":"false"),this.elAutosteerBtn.textContent=t.autosteer?`AUTOSTEER · ${Math.round(t.cruiseTargetKmh)}`:"MANUAL DRIVE",this.elCruiseDown.classList.toggle("hidden-nudge",!t.autosteer),this.elCruiseUp.classList.toggle("hidden-nudge",!t.autosteer),this.elMuteBtn.innerHTML=t.audioMuted?te.audioMuted():te.audio(),this.elMuteBtn.classList.toggle("active",t.audioMuted);const e=this.elCameraChip.querySelector("span");e&&(e.textContent=oh[t.cameraMode]);const n=t.speedUnit==="mph"?"MPH":"KM/H";this.elSpeedUnit.textContent=n,this.elMlUnit.textContent=n,this.elOdoUnit.textContent=t.speedUnit==="mph"?"MI":"KM",this.activeDrawer&&this.renderDrawer()}updateTelemetry(t,e){const i=this.settings.speedUnit==="mph"?.621371:1,s=t.speedKmh*i;this.elAltVal.textContent=Math.round(t.altitudeMeters).toLocaleString("en-US");const a=t.gradePercent>=0?"+":"";this.elGradeVal.textContent=`${a}${t.gradePercent.toFixed(1)}%`,this.elZoneDot.dataset.zone!==t.zoneId&&(this.elZoneDot.dataset.zone=t.zoneId,this.elZoneName.textContent=t.zoneName),t.nearbyLandmarkName?(this.elLandmarkHint.textContent!==t.nearbyLandmarkName&&(this.elLandmarkHint.textContent=t.nearbyLandmarkName),this.elLandmarkHint.classList.remove("hidden")):this.elLandmarkHint.classList.add("hidden"),this.elOdoVal.textContent=(t.odometerKm*i).toFixed(1),this.elSpeedVal.textContent=s.toFixed(1),this.elMlSpeed.textContent=String(Math.round(s)),this.elAvgVal.textContent=(t.avg5kmKmh*i).toFixed(1),this.elHeadlightChip.classList.toggle("lit",t.headlightsActive);const r=this.elHeadlightChip.querySelector("span");if(r){const l=this.settings.headlightMode==="auto"?t.headlightsActive?"頭燈已啟":"自動頭燈":this.settings.headlightMode==="on"?"頭燈常亮":"頭燈關閉";r.textContent=l}if(t.upcomingCurvePoints.length>1){let l="";for(let c=0;c<t.upcomingCurvePoints.length;c++){const h=t.upcomingCurvePoints[c],p=(h.x*42).toFixed(1),f=(-h.y*52).toFixed(1);l+=c===0?`M ${p} ${f}`:` L ${p} ${f}`}this.elCurvePath.setAttribute("d",l)}if(this.activeDrawer==="scene"&&this.settings.autoTimeCycle&&this.elTimeSliderVal&&this.elTimeSliderInput&&(this.elTimeSliderVal.textContent=nr(e),this.elTimeSliderInput.value=e.toFixed(2)),this.activeDrawer==="scene"&&this.settings.autoWeatherCycle&&this.elWeatherStateVal){const l=`微氣候演變中 · ${t.resolvedWeatherName}`;this.elWeatherStateVal.textContent!==l&&(this.elWeatherStateVal.textContent=l)}this.activeDrawer==="settings"&&this.elFpsVal&&(this.elFpsVal.textContent=`${Math.round(t.fps)} FPS`)}renderDrawer(){this.elTimeSliderVal=null,this.elTimeSliderInput=null,this.elWeatherStateVal=null,this.elFpsVal=null,this.updateDockTabHighlights();let t="",e="";if(this.activeDrawer==="menu"){t="雲嶺 3275 · 駕駛選單";const i=this.settings.headlightMode==="auto"?"車燈：自動":this.settings.headlightMode==="on"?"車燈：常亮":"車燈：關閉";e=`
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
              <span>${oh[this.settings.cameraMode]}</span>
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
            <span class="control-val-mono" id="drawer-time-val">${nr(this.settings.timeOfDay)}</span>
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
            <input type="text" class="seed-input" id="seed-input" value="${tx(this.settings.seed)}" maxlength="20" aria-label="山路種子碼" />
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
            ${to.map(a=>`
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
                <span>${rs[a].label}</span>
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
    `,this.elDrawerAnchor.classList.add("open"),this.bindDrawerEvents()}bindDrawerEvents(){if(this.elDrawerAnchor.querySelector("#drawer-close")?.addEventListener("click",()=>this.closeDrawer()),this.elDrawerAnchor.querySelector("#drawer-back-menu")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.activeDrawer="menu",this.renderDrawer()}),this.activeDrawer==="menu")this.elDrawerAnchor.querySelector("#menu-autosteer")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleAutosteer()}),this.elDrawerAnchor.querySelector("#menu-open-map")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.closeDrawer(),this.actions.onToggleMap()}),this.elDrawerAnchor.querySelector("#menu-cycle-cam")?.addEventListener("click",()=>{this.actions.onUserInteraction();const t=["chase","cockpit","hood","orbit"],e=t[(t.indexOf(this.settings.cameraMode)+1)%t.length];this.actions.onSelectCamera(e)}),this.elDrawerAnchor.querySelector("#menu-cycle-hl")?.addEventListener("click",()=>{this.actions.onUserInteraction();const t=["auto","on","off"],e=t[(t.indexOf(this.settings.headlightMode)+1)%t.length];this.actions.onSelectHeadlightMode(e)}),this.elDrawerAnchor.querySelector("#menu-toggle-mute")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMute()}),this.elDrawerAnchor.querySelector("#menu-reset-road")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onResetRoad(),this.closeDrawer()}),this.elDrawerAnchor.querySelector("#menu-install-pwa")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onInstallApp()}),this.elDrawerAnchor.querySelectorAll("[data-menu-nav]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.activeDrawer=t.dataset.menuNav,this.renderDrawer()})});else if(this.activeDrawer==="scene")this.elDrawerAnchor.querySelectorAll("[data-lighting]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectLightingPreset(t.dataset.lighting)})}),this.elTimeSliderVal=this.elDrawerAnchor.querySelector("#drawer-time-val"),this.elTimeSliderInput=this.elDrawerAnchor.querySelector("#drawer-time-slider"),this.elTimeSliderInput?.addEventListener("input",()=>{const t=Number(this.elTimeSliderInput.value);this.elTimeSliderVal&&(this.elTimeSliderVal.textContent=nr(t)),this.actions.onSetTimeOfDay(t)}),this.elDrawerAnchor.querySelector("#switch-autotime")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleAutoTimeCycle()}),this.elWeatherStateVal=this.elDrawerAnchor.querySelector("#drawer-weather-state"),this.elDrawerAnchor.querySelectorAll("[data-weather]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectWeatherPreset(t.dataset.weather)})}),this.elDrawerAnchor.querySelector("#switch-snowscenery")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleSnowScenery()}),this.elDrawerAnchor.querySelector("#switch-autoweather")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleAutoWeatherCycle()}),this.elDrawerAnchor.querySelectorAll("[data-traffic]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectTrafficDensity(t.dataset.traffic)})}),this.elDrawerAnchor.querySelector("#seed-form")?.addEventListener("submit",t=>{t.preventDefault();const n=this.elDrawerAnchor.querySelector("#seed-input")?.value.trim().toUpperCase();n&&this.actions.onApplySeed(n)}),this.elDrawerAnchor.querySelector("#btn-random-seed")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onRandomizeSeed()});else if(this.activeDrawer==="vehicle")this.elDrawerAnchor.querySelectorAll("[data-vehicle]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectVehicle(t.dataset.vehicle)})}),this.elDrawerAnchor.querySelectorAll("[data-paint]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectPaint(t.dataset.paint)})}),this.elDrawerAnchor.querySelectorAll("[data-hl]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectHeadlightMode(t.dataset.hl)})}),this.elDrawerAnchor.querySelector("#btn-reset-road")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onResetRoad()});else if(this.activeDrawer==="camera"){this.elDrawerAnchor.querySelectorAll("[data-cam]").forEach(n=>{n.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectCamera(n.dataset.cam)})});const t=this.elDrawerAnchor.querySelector("#drawer-fov-slider"),e=this.elDrawerAnchor.querySelector("#drawer-fov-val");t?.addEventListener("input",()=>{const n=Number(t.value);e&&(e.textContent=`${n}°`),this.actions.onSetFov(n)})}else if(this.activeDrawer==="audio"){this.elDrawerAnchor.querySelector("#switch-sound-on")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMute()}),this.elDrawerAnchor.querySelector("#switch-music-on")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleMusic()});const t=this.elDrawerAnchor.querySelector("#vol-master"),e=this.elDrawerAnchor.querySelector("#vol-ambient"),n=this.elDrawerAnchor.querySelector("#vol-music"),i=this.elDrawerAnchor.querySelector("#vol-master-val"),s=this.elDrawerAnchor.querySelector("#vol-ambient-val"),a=this.elDrawerAnchor.querySelector("#vol-music-val"),r=()=>{this.actions.onUserInteraction();const l=Number(t?.value??this.settings.masterVolume),c=Number(e?.value??this.settings.ambientVolume),h=Number(n?.value??this.settings.musicVolume);i&&(i.textContent=`${Math.round(l*100)}%`),s&&(s.textContent=`${Math.round(c*100)}%`),a&&(a.textContent=`${Math.round(h*100)}%`),this.actions.onSetVolumes(l,c,h)};t?.addEventListener("input",r),e?.addEventListener("input",r),n?.addEventListener("input",r)}else this.activeDrawer==="settings"&&(this.elFpsVal=this.elDrawerAnchor.querySelector("#drawer-fps-val"),this.elDrawerAnchor.querySelectorAll("[data-quality]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectQuality(t.dataset.quality)})}),this.elDrawerAnchor.querySelectorAll("[data-unit]").forEach(t=>{t.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onSelectSpeedUnit(t.dataset.unit)})}),this.elDrawerAnchor.querySelector("#switch-touch")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onToggleTouchControls()}),this.elDrawerAnchor.querySelector("#settings-install-pwa")?.addEventListener("click",()=>{this.actions.onUserInteraction(),this.actions.onInstallApp()}))}}function nr(o){const t=(o%24+24)%24,e=Math.floor(t),n=Math.floor((t-e)*60);return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function tx(o){return o.replace(/[&<>"']/g,t=>{switch(t){case"&":return"&amp;";case"<":return"&lt;";case">":return"&gt;";case'"':return"&quot;";default:return"&#39;"}})}function ir(o){let t="dawn",e=1/0;for(const[n,i]of Object.entries($h)){const s=Math.min(Math.abs(o-i),24-Math.abs(o-i));s<e&&(e=s,t=n)}return t}const Fn=1024,Jn=96;class ex{host;callbacks;network;isOpen=!1;reliefCache=new Map;maxCacheTiles=84;trail=[];minimapWrap;minimapCanvas;minimapCtx;elMiniRouteBadge;elMiniDestText;modalOverlay;fullCanvas;fullCtx;elFullMeta;elScaleLabel;elScaleBar;elClearNavBtn;elPopup;viewCenterX=0;viewCenterZ=0;zoomPxPerMeter=.085;isPanning=!1;panMoved=!1;panStartX=0;panStartY=0;panOriginWorldX=0;panOriginWorldZ=0;selectedJunctionId=null;hoveredJunctionId=null;selectedLandmarkId=null;hoveredLandmarkId=null;vehX=0;vehZ=0;vehHeading=0;activeEdgeId=0;navPlan=null;constructor(t,e,n){this.host=t,this.network=e,this.callbacks=n,this.mountDOM(),this.bindEvents()}resetNetwork(t){this.network=t,this.reliefCache.clear(),this.trail=[],this.selectedJunctionId=null,this.hoveredJunctionId=null,this.selectedLandmarkId=null,this.hoveredLandmarkId=null,this.navPlan=null,this.hidePopup()}setHudHidden(t){this.minimapWrap.classList.toggle("hidden-for-photo",t),t&&this.isOpen&&this.close()}open(){this.isOpen||(this.isOpen=!0,this.viewCenterX=this.vehX,this.viewCenterZ=this.vehZ,this.selectedJunctionId=null,this.hidePopup(),this.modalOverlay.classList.add("open"),this.resizeFullCanvas(),this.renderFullMap(4))}close(){this.isOpen&&(this.isOpen=!1,this.isPanning=!1,this.selectedJunctionId=null,this.hidePopup(),this.modalOverlay.classList.remove("open"))}toggle(){this.isOpen?this.close():this.open()}mountDOM(){const t=document.createElement("div");t.className="map-system-root",t.innerHTML=`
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
                ${$o.map(e=>`<span class="map-legend-chip"><i style="background:${e.mapColor}"></i>${e.code}</span>`).join("")}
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
    `,this.host.appendChild(t),this.minimapWrap=t.querySelector("#minimap-card"),this.minimapCanvas=t.querySelector("#minimap-canvas"),this.minimapCtx=this.minimapCanvas.getContext("2d"),this.elMiniRouteBadge=t.querySelector("#mini-route-badge"),this.elMiniDestText=t.querySelector("#mini-dest-text"),this.modalOverlay=t.querySelector("#map-modal-overlay"),this.fullCanvas=t.querySelector("#map-full-canvas"),this.fullCtx=this.fullCanvas.getContext("2d"),this.elFullMeta=t.querySelector("#map-full-meta"),this.elScaleLabel=t.querySelector("#map-scale-label"),this.elScaleBar=t.querySelector("#map-scale-bar"),this.elClearNavBtn=t.querySelector("#btn-map-clear-nav"),this.elPopup=t.querySelector("#map-junction-popup")}bindEvents(){this.minimapWrap.addEventListener("click",()=>{this.callbacks.onUserInteraction(),this.open()}),this.minimapWrap.addEventListener("keydown",t=>{(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),this.open())}),this.modalOverlay.querySelector("#btn-map-close").addEventListener("click",()=>this.close()),this.modalOverlay.addEventListener("click",t=>{t.target===this.modalOverlay&&this.close()}),this.modalOverlay.querySelector("#btn-map-recenter").addEventListener("click",()=>{this.viewCenterX=this.vehX,this.viewCenterZ=this.vehZ,this.renderFullMap(4)}),this.elClearNavBtn.addEventListener("click",()=>{this.callbacks.onClearNavTarget(),this.hidePopup()}),this.modalOverlay.querySelector("#btn-map-zoom-in").addEventListener("click",()=>{this.zoomPxPerMeter=it(this.zoomPxPerMeter*1.32,.032,1.15),this.renderFullMap(3)}),this.modalOverlay.querySelector("#btn-map-zoom-out").addEventListener("click",()=>{this.zoomPxPerMeter=it(this.zoomPxPerMeter/1.32,.032,1.15),this.renderFullMap(3)}),this.fullCanvas.addEventListener("pointerdown",t=>{t.button===0&&(this.fullCanvas.setPointerCapture(t.pointerId),this.isPanning=!0,this.panMoved=!1,this.panStartX=t.clientX,this.panStartY=t.clientY,this.panOriginWorldX=this.viewCenterX,this.panOriginWorldZ=this.viewCenterZ)}),this.fullCanvas.addEventListener("pointermove",t=>{const e=this.fullCanvas.getBoundingClientRect(),n=t.clientX-e.left,i=t.clientY-e.top;if(this.isPanning){const s=t.clientX-this.panStartX,a=t.clientY-this.panStartY;Math.hypot(s,a)>4&&(this.panMoved=!0,this.hidePopup()),this.viewCenterX=this.panOriginWorldX-s/this.zoomPxPerMeter,this.viewCenterZ=this.panOriginWorldZ-a/this.zoomPxPerMeter,this.renderFullMap(2)}else{const s=this.hitTestJunction(n,i),a=s?null:this.hitTestLandmark(n,i),r=s?s.id:null,l=a?a.id:null;(r!==this.hoveredJunctionId||l!==this.hoveredLandmarkId)&&(this.hoveredJunctionId=r,this.hoveredLandmarkId=l,this.fullCanvas.style.cursor=s||a?"pointer":"grab")}}),this.fullCanvas.addEventListener("pointerup",t=>{if(this.isPanning&&(this.isPanning=!1,!this.panMoved)){const e=this.fullCanvas.getBoundingClientRect(),n=t.clientX-e.left,i=t.clientY-e.top,s=this.hitTestJunction(n,i);if(s)this.showJunctionPopup(s,n,i);else{const a=this.hitTestLandmark(n,i);a?this.showLandmarkPopup(a,n,i):this.hidePopup()}}}),this.fullCanvas.addEventListener("wheel",t=>{t.preventDefault();const e=t.deltaY<0?1.18:1/1.18;this.zoomPxPerMeter=it(this.zoomPxPerMeter*e,.032,1.15),this.hidePopup(),this.renderFullMap(3)},{passive:!1}),window.addEventListener("resize",()=>{this.isOpen&&(this.resizeFullCanvas(),this.renderFullMap(2))})}resizeFullCanvas(){const t=this.fullCanvas.parentElement;if(!t)return;const e=Math.min(window.devicePixelRatio||1,2),n=Math.max(320,t.clientWidth),i=Math.max(240,t.clientHeight);this.fullCanvas.width=Math.round(n*e),this.fullCanvas.height=Math.round(i*e),this.fullCtx.setTransform(e,0,0,e,0,0)}worldToScreenFull(t,e){const n=this.fullCanvas.clientWidth||800,i=this.fullCanvas.clientHeight||540;return{sx:n*.5+(t-this.viewCenterX)*this.zoomPxPerMeter,sy:i*.5+(e-this.viewCenterZ)*this.zoomPxPerMeter}}hitTestJunction(t,e){let n=null,i=20;for(const s of this.network.junctions.values()){const a=this.worldToScreenFull(s.x,s.z),r=Math.hypot(a.sx-t,a.sy-e);r<i&&(i=r,n=s)}return n}hitTestLandmark(t,e){let n=null,i=20;for(const s of this.network.getAllLandmarks()){const a=this.worldToScreenFull(s.worldX,s.worldZ),r=Math.hypot(a.sx-t,a.sy-e);r<i&&(i=r,n=s)}return n}hidePopup(){this.selectedJunctionId=null,this.selectedLandmarkId=null,this.elPopup.classList.add("hidden")}showLandmarkPopup(t,e,n){this.selectedJunctionId=null,this.selectedLandmarkId=t.id;const i=this.fullCanvas.clientWidth||800,s=this.fullCanvas.clientHeight||540,a=(Math.hypot(t.worldX-this.vehX,t.worldZ-this.vehZ)/1e3).toFixed(2),r=t.kind==="wuling_arch"?"經典牌樓":t.kind==="alpine_lodge"?"高山山莊":"景觀觀景台",l=this.network.findNavigationPlanToLandmark(this.activeEdgeId,t.id)!==null;this.elPopup.innerHTML=`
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
    `;const c=it(e+16,14,Math.max(14,i-246)),h=it(n-36,14,Math.max(14,s-140));this.elPopup.style.left=`${c}px`,this.elPopup.style.top=`${h}px`,this.elPopup.classList.remove("hidden"),this.elPopup.querySelector("#popup-lm-nav")?.addEventListener("click",()=>{this.callbacks.onSelectLandmarkNavTarget(t.id),this.hidePopup()}),this.elPopup.querySelector("#popup-lm-tp")?.addEventListener("click",()=>{this.callbacks.onTeleportToLandmark(t),this.close()})}showJunctionPopup(t,e,n){this.selectedJunctionId=t.id;const i=this.fullCanvas.clientWidth||800,s=this.fullCanvas.clientHeight||540;t.expanded||this.network.expandJunction(t.id);const a=t.leftEdgeId!==null?this.network.edges.get(t.leftEdgeId):null,r=t.rightEdgeId!==null?this.network.edges.get(t.rightEdgeId):null,l=(Math.hypot(t.x-this.vehX,t.z-this.vehZ)/1e3).toFixed(2),c=this.network.findNavigationPlan(this.activeEdgeId,t.id)!==null;this.elPopup.innerHTML=`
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
    `;const h=it(e+16,14,Math.max(14,i-236)),p=it(n-36,14,Math.max(14,s-140));this.elPopup.style.left=`${h}px`,this.elPopup.style.top=`${p}px`,this.elPopup.classList.remove("hidden"),this.elPopup.querySelector("#popup-nav-btn")?.addEventListener("click",()=>{this.callbacks.onSelectNavTarget(t.id),this.hidePopup()}),this.elPopup.querySelector("#popup-tp-btn")?.addEventListener("click",()=>{if(t.parentEdgeId!==null){const f=this.network.getEdge(t.parentEdgeId);this.callbacks.onTeleportToEdge(f.id,Math.max(0,f.length-68),t.name)}else t.leftEdgeId!==null&&this.callbacks.onTeleportToEdge(t.leftEdgeId,12,t.name);this.close()})}getOrBuildReliefTile(t,e,n){const i=`${t},${e}`,s=this.reliefCache.get(i);if(s)return s;if(n.remaining<=0)return null;if(n.remaining--,this.reliefCache.size>=this.maxCacheTiles){const w=this.reliefCache.keys().next().value;w&&this.reliefCache.delete(w)}const a=document.createElement("canvas");a.width=Jn,a.height=Jn;const r=a.getContext("2d"),l=r.createImageData(Jn,Jn),c=l.data,h=t*Fn,p=e*Fn,f=Fn/Jn,u=Jn+2,m=new Float32Array(u*u),v=new Float32Array(u*u),g=new Float32Array(u*u),d=new Float32Array(u*u),M=this.network.tectonic;for(let w=0;w<u;w++){const R=p+(w-1)*f,z=w*u;for(let k=0;k<u;k++){const N=h+(k-1)*f,B=M.sampleFast(N,R);m[z+k]=B.y,v[z+k]=B.streamMask,g[z+k]=B.alluvialFloorMask,d[z+k]=B.screeMask}}const y=-.62,x=.72,_=-.52,S=Math.hypot(y,x,_),T=y/S,C=x/S,b=_/S;for(let w=0;w<Jn;w++){const R=(w+1)*u;for(let z=0;z<Jn;z++){const k=R+(z+1),N=m[k],B=(m[k+1]-m[k-1])/(f*2),G=(m[k+u]-m[k-u])/(f*2),et=2.35,H=-B*et,at=1,K=-G*et,Y=Math.hypot(H,at,K),mt=it((H*T+at*C+K*b)/Y*1.18,.3,1.28),xt=dn+N,V=it((xt-2420)/560,0,1);let st=46+V*56,J=88+V*58,j=56+V*42;const I=g[k];I>.08&&(st+=I*18,J+=I*24,j+=I*12);const $=d[k];if($>.14){const U=it(($-.14)/.65,0,.88);st=st*(1-U)+196*U,J=J*(1-U)+199*U,j=j*(1-U)+192*U}st*=mt,J*=mt,j*=mt;const gt=Math.abs((xt%30+30)%30-15);Math.abs((xt%120+120)%120-60)>57.2?(st*=.82,J*=.84,j*=.82):gt>13.7&&(st*=.92,J*=.93,j*=.92);const yt=v[k];if(yt>.22){const U=it((yt-.22)/.55,0,1);st=st*(1-U)+84*U,J=J*(1-U)+174*U,j=j*(1-U)+224*U}const St=(w*Jn+z)*4;c[St]=it(Math.round(st),0,255),c[St+1]=it(Math.round(J),0,255),c[St+2]=it(Math.round(j),0,255),c[St+3]=255}}return r.putImageData(l,0,0),this.reliefCache.set(i,a),a}update(t,e,n,i,s){this.vehX=t,this.vehZ=e,this.vehHeading=n,this.activeEdgeId=i,this.navPlan=s;const a=this.trail[this.trail.length-1];(!a||Math.hypot(t-a.x,e-a.z)>=14)&&(this.trail.push({x:t,z:e}),this.trail.length>900&&this.trail.shift());const r=this.network.getEdge(i);this.elMiniRouteBadge.textContent=r.route.code,this.elMiniRouteBadge.style.backgroundColor=r.route.shieldColor,this.elMiniDestText.textContent=s?`導航 → ${s.targetName}`:`往 ${r.destinationName}`,this.elClearNavBtn.classList.toggle("hidden",!s),this.renderMinimap(),this.isOpen&&this.renderFullMap(2)}renderMinimap(){const t=this.minimapCtx,e=this.minimapCanvas.width,n=e*.5,i=.22;t.clearRect(0,0,e,e),t.fillStyle="#2e4138",t.fillRect(0,0,e,e);const s={remaining:1},a=n/i;if(this.drawReliefTiles(t,e,e,this.vehX,this.vehZ,i,s),this.drawRoadGraph(t,e,e,this.vehX,this.vehZ,i,!1),this.trail.length>1){t.save(),t.strokeStyle="rgba(255, 255, 255, 0.45)",t.lineWidth=2.4,t.setLineDash([4,4]),t.beginPath();let r=!1;for(const l of this.trail){if(Math.abs(l.x-this.vehX)>a*1.1||Math.abs(l.z-this.vehZ)>a*1.1)continue;const c=n+(l.x-this.vehX)*i,h=n+(l.z-this.vehZ)*i;r?t.lineTo(c,h):(t.moveTo(c,h),r=!0)}t.stroke(),t.restore()}for(const r of this.network.junctions.values()){const l=n+(r.x-this.vehX)*i,c=n+(r.z-this.vehZ)*i;if(l<-12||l>e+12||c<-12||c>e+12)continue;const h=this.navPlan?.targetJunctionId===r.id;t.fillStyle=h?"#fbbf24":"#f8fafc",t.strokeStyle="#0f172a",t.lineWidth=2.2,t.beginPath(),t.arc(l,c,h?6.5:4.5,0,Math.PI*2),t.fill(),t.stroke()}for(const r of this.network.getAllLandmarks()){const l=n+(r.worldX-this.vehX)*i,c=n+(r.worldZ-this.vehZ)*i;l<-12||l>e+12||c<-12||c>e+12||(t.fillStyle="#e8a825",t.strokeStyle="#11161a",t.lineWidth=1.6,t.beginPath(),t.moveTo(l,c-4.5),t.lineTo(l+4.5,c),t.lineTo(l,c+4.5),t.lineTo(l-4.5,c),t.closePath(),t.fill(),t.stroke())}this.drawVehicleArrow(t,n,n,this.vehHeading,1)}renderFullMap(t){const e=this.fullCanvas.clientWidth,n=this.fullCanvas.clientHeight;if(e<10||n<10)return;const i=this.fullCtx,s=this.zoomPxPerMeter;i.clearRect(0,0,e,n),i.fillStyle="#293a32",i.fillRect(0,0,e,n);const a={remaining:t};this.drawReliefTiles(i,e,n,this.viewCenterX,this.viewCenterZ,s,a);const r=e*.5/s,l=n*.5/s,c=this.network.tectonic.getPeaksInBounds(this.viewCenterX-r-120,this.viewCenterX+r+120,this.viewCenterZ-l-120,this.viewCenterZ+l+120);i.save(),i.textAlign="center";for(const v of c){const g=e*.5+(v.x-this.viewCenterX)*s,d=n*.5+(v.z-this.viewCenterZ)*s;g<-40||g>e+40||d<-30||d>n+30||(i.fillStyle="#1f2d26",i.strokeStyle="rgba(240, 248, 242, 0.85)",i.lineWidth=1.4,i.beginPath(),i.moveTo(g,d-6.5),i.lineTo(g-5.5,d+4.5),i.lineTo(g+5.5,d+4.5),i.closePath(),i.fill(),i.stroke(),s>=.13&&(i.font='600 11.5px "Noto Sans TC", sans-serif',i.lineWidth=3,i.strokeStyle="rgba(15, 24, 20, 0.82)",i.strokeText(`${v.name}`,g,d+18),i.fillStyle="#e7f2ea",i.fillText(`${v.name}`,g,d+18),i.font='600 10px "Barlow Semi Condensed", sans-serif',i.strokeText(`${v.altitudeMeters}M`,g,d+30),i.fillStyle="#b9d4c4",i.fillText(`${v.altitudeMeters}M`,g,d+30)))}if(i.restore(),this.drawRoadGraph(i,e,n,this.viewCenterX,this.viewCenterZ,s,!0),this.trail.length>1){i.save(),i.strokeStyle="rgba(255, 255, 255, 0.55)",i.lineWidth=2.2,i.setLineDash([5,5]),i.beginPath();for(let v=0;v<this.trail.length;v++){const g=e*.5+(this.trail[v].x-this.viewCenterX)*s,d=n*.5+(this.trail[v].z-this.viewCenterZ)*s;v===0?i.moveTo(g,d):i.lineTo(g,d)}i.stroke(),i.restore()}i.save();for(const v of this.network.junctions.values()){const g=e*.5+(v.x-this.viewCenterX)*s,d=n*.5+(v.z-this.viewCenterZ)*s;if(g<-60||g>e+60||d<-40||d>n+40)continue;const M=this.selectedJunctionId===v.id,y=this.hoveredJunctionId===v.id,x=this.navPlan?.targetJunctionId===v.id,_=x||M?7.5:y?6.5:v.expanded?5.2:4.2;(x||M)&&(i.fillStyle="rgba(245, 178, 42, 0.28)",i.beginPath(),i.arc(g,d,_+6,0,Math.PI*2),i.fill()),i.fillStyle=x?"#fbbf24":M?"#38bdf8":v.expanded?"#ffffff":"#cbd5e1",i.strokeStyle="#0f172a",i.lineWidth=2.2,i.beginPath(),i.arc(g,d,_,0,Math.PI*2),i.fill(),i.stroke(),(s>=.12||x||M||y)&&(i.font='700 12px "Noto Sans TC", sans-serif',i.textAlign="left",i.textBaseline="middle",i.lineWidth=3.2,i.strokeStyle="rgba(12, 18, 22, 0.9)",i.strokeText(v.name,g+10,d),i.fillStyle=x?"#fde68a":"#ffffff",i.fillText(v.name,g+10,d))}i.restore(),i.save();for(const v of this.network.getAllLandmarks()){const g=e*.5+(v.worldX-this.viewCenterX)*s,d=n*.5+(v.worldZ-this.viewCenterZ)*s;if(g<-60||g>e+60||d<-40||d>n+40)continue;const M=this.selectedLandmarkId===v.id,y=this.hoveredLandmarkId===v.id,x=this.navPlan?.targetLandmarkId===v.id;(M||y||x)&&(i.fillStyle="rgba(232, 168, 37, 0.28)",i.beginPath(),i.arc(g,d,12,0,Math.PI*2),i.fill()),i.strokeStyle="#11161a",i.lineWidth=2,i.fillStyle=x?"#f5c242":v.kind==="wuling_arch"?"#e8a825":"#f2f4f2",v.kind==="wuling_arch"?(i.beginPath(),i.moveTo(g,d-8),i.lineTo(g+8,d),i.lineTo(g,d+8),i.lineTo(g-8,d),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#11161a",i.beginPath(),i.moveTo(g,d-3),i.lineTo(g+3,d+2.5),i.lineTo(g-3,d+2.5),i.closePath(),i.fill()):v.kind==="alpine_lodge"?(i.beginPath(),i.moveTo(g,d-7.5),i.lineTo(g+7.5,d+1),i.lineTo(g+5,d+1),i.lineTo(g+5,d+7),i.lineTo(g-5,d+7),i.lineTo(g-5,d+1),i.lineTo(g-7.5,d+1),i.closePath(),i.fill(),i.stroke()):(i.beginPath(),i.moveTo(g,d+6),i.arc(g,d+6,11,-Math.PI*.78,-Math.PI*.22),i.closePath(),i.fill(),i.stroke()),(s>=.08||M||y||x)&&(i.font='600 11.5px "Noto Sans TC", sans-serif',i.textAlign="left",i.textBaseline="middle",i.lineWidth=3,i.strokeStyle="rgba(12, 18, 22, 0.9)",i.strokeText(v.name,g+12,d),i.fillStyle="#f5c242",i.fillText(v.name,g+12,d))}i.restore();const h=this.worldToScreenFull(this.vehX,this.vehZ);h.sx>-20&&h.sx<e+20&&h.sy>-20&&h.sy<n+20&&this.drawVehicleArrow(i,h.sx,h.sy,this.vehHeading,1.15);const p=s>.55?200:s>.25?500:s>.13?1e3:2e3;this.elScaleLabel.textContent=p>=1e3?`${p/1e3} KM`:`${p} M`,this.elScaleBar.style.width=`${Math.round(p*s)}px`;const f=this.network.edges.size,u=this.network.junctions.size,m=this.navPlan?` · 導航中：前往 ${this.navPlan.targetName}`:"";this.elFullMeta.textContent=`已探勘 ${f} 條山道、${u} 處岔路口${m}（點擊節點可導航或傳送）`}drawReliefTiles(t,e,n,i,s,a,r){const l=e*.5/a,c=n*.5/a,h=Math.floor((i-l)/Fn),p=Math.floor((i+l)/Fn),f=Math.floor((s-c)/Fn),u=Math.floor((s+c)/Fn),m=Fn*a+.8;t.imageSmoothingEnabled=!0;for(let v=f;v<=u;v++)for(let g=h;g<=p;g++){const d=this.getOrBuildReliefTile(g,v,r);if(!d)continue;const M=e*.5+(g*Fn-i)*a,y=n*.5+(v*Fn-s)*a;t.drawImage(d,M,y,m,m)}}drawRoadGraph(t,e,n,i,s,a,r){const l=e*.5/a+120,c=n*.5/a+120,h=i-l,p=i+l,f=s-c,u=s+c,m=[];for(const d of this.network.edges.values())d.maxX<h||d.minX>p||d.maxZ<f||d.minZ>u||m.push(d);t.save(),t.lineCap="round",t.lineJoin="round";const v=(d,M,y,x=!1)=>{t.strokeStyle=y,t.lineWidth=M,t.setLineDash(x?[6,5]:[]),t.beginPath();for(let S=0;S<d.nodes.length;S+=2){const T=d.nodes[S],C=e*.5+(T.x-i)*a,b=n*.5+(T.z-s)*a;S===0?t.moveTo(C,b):t.lineTo(C,b)}const _=d.nodes[d.nodes.length-1];t.lineTo(e*.5+(_.x-i)*a,n*.5+(_.z-s)*a),t.stroke()},g=r?it(a*16,3,6.2):4.2;for(const d of m)v(d,g+2.6,"rgba(12, 18, 22, 0.85)");for(const d of m){const M=this.navPlan?.edgeIds.has(d.id)??!1,y=d.id===this.activeEdgeId;v(d,M||y?g+1:g,M?"#fbbf24":d.route.mapColor);for(const x of d.tunnels){t.strokeStyle="#0f172a",t.lineWidth=Math.max(2,g-1.4),t.setLineDash([4,4]),t.beginPath();const _=Math.max(4,Math.ceil(x.length/18));for(let S=0;S<=_;S++){const T=x.sEnter+S/_*x.length,C=d.sample(T).position,b=e*.5+(C.x-i)*a,w=n*.5+(C.z-s)*a;S===0?t.moveTo(b,w):t.lineTo(b,w)}t.stroke()}}if(t.setLineDash([]),r&&a>=.14){t.textAlign="center",t.textBaseline="middle";for(const d of m){const M=d.sample(d.length*.5).position,y=e*.5+(M.x-i)*a,x=n*.5+(M.z-s)*a;if(!(y<24||y>e-24||x<24||x>n-24)&&(t.fillStyle=d.route.shieldColor,t.strokeStyle="#ffffff",t.lineWidth=1.6,t.beginPath(),t.roundRect(y-22,x-9.5,44,19,6),t.fill(),t.stroke(),t.fillStyle="#ffffff",t.font='700 10.5px "Noto Sans TC", sans-serif',t.fillText(d.route.code,y,x+.5),a>=.24))for(const _ of d.tunnels){const S=d.sample((_.sEnter+_.sExit)*.5).position,T=e*.5+(S.x-i)*a,C=n*.5+(S.z-s)*a-13;t.font='600 10px "Noto Sans TC", sans-serif',t.lineWidth=2.6,t.strokeStyle="rgba(12, 18, 22, 0.88)",t.strokeText(_.name,T,C),t.fillStyle="#d1fae5",t.fillText(_.name,T,C)}}}t.restore()}drawVehicleArrow(t,e,n,i,s){t.save(),t.translate(e,n),t.rotate(i),t.scale(s,s),t.fillStyle="rgba(245, 178, 42, 0.28)",t.beginPath(),t.arc(0,0,14,0,Math.PI*2),t.fill(),t.fillStyle="#fbbf24",t.strokeStyle="#0b1014",t.lineWidth=2.2,t.beginPath(),t.moveTo(0,-10.5),t.lineTo(7.5,8),t.lineTo(0,4.5),t.lineTo(-7.5,8),t.closePath(),t.fill(),t.stroke(),t.restore()}}const nx={dawn:"晨曦雲海",noon:"晴朗高山",sunset:"金紅夕陽",twilight:"紫暮藍調",night:"暗空星空"},ix={clear:"晴朗通透",cloudsea:"雲海山嵐",fog:"午後濃霧",rain:"高山細雨",snow:"高山降雪"},sx={off:"關閉",light:"稀疏",medium:"適中",busy:"繁忙"},ox={coupe:"雲嶺 GT 雙門跑車",moto:"稜線流線重機",coach:"合歡觀光巴士"},ah={chase:"追尾視角",cockpit:"第一人稱座艙",hood:"車頭視角",orbit:"自由環繞"};function Jr(o,t){o.innerHTML=`
    <div style="position:fixed;inset:0;display:grid;place-items:center;background:#101518;color:#eef2ef;padding:24px;z-index:9999;font-family:sans-serif;">
      <div style="max-width:380px;text-align:center;line-height:1.6;">
        <h2 style="margin:0 0 8px;font-size:20px;">雲嶺 3275 啟動失敗</h2>
        <p style="margin:0 0 16px;font-size:13px;opacity:0.8;">${t}</p>
        <button type="button" onclick="location.reload()" style="padding:10px 20px;border-radius:999px;border:1px solid #e8a825;background:rgba(232,168,37,0.2);color:#ffd97d;font-size:14px;">重新載入</button>
      </div>
    </div>
  `}function ax(){const o=document.getElementById("scene-canvas"),t=document.getElementById("hud-root");if(!o||!t)return;const e="ontouchstart"in window||navigator.maxTouchPoints>0||window.matchMedia?.("(pointer: coarse)").matches===!0,n=()=>({w:Math.max(1,Math.round(window.visualViewport?.width||window.innerWidth||document.documentElement.clientWidth||1280)),h:Math.max(1,Math.round(window.visualViewport?.height||window.innerHeight||document.documentElement.clientHeight||720))}),i={seed:"HEHUAN-3069",lightingPreset:ir(15),weatherPreset:"clear",autoWeatherCycle:!1,snowScenery:!1,timeOfDay:15,autoTimeCycle:!1,vehicleType:"coupe",vehiclePaintId:to[0].id,headlightMode:"auto",cameraMode:"chase",cameraFov:62,autosteer:!0,cruiseTargetKmh:72,trafficDensity:"light",quality:e?"low":"balanced",speedUnit:"kmh",hudHidden:!1,touchControlsVisible:e,audioMuted:!1,musicEnabled:!0,masterVolume:.72,ambientVolume:.75,musicVolume:.48};Ce.enabled=!0;let s;try{s=new Nc({canvas:o,antialias:!e,powerPreference:e?"default":"high-performance"})}catch{try{s=new Nc({canvas:o,antialias:!1,powerPreference:"default"})}catch{Jr(t,"目前瀏覽器不支援 WebGL，或硬體加速已停用。請改用新版 Safari / Chrome 開啟。");return}}o.addEventListener("webglcontextlost",I=>{I.preventDefault(),Jr(t,"圖形渲染環境暫時中斷（WebGL Context Lost），請點擊重新載入。")}),s.outputColorSpace=nn,s.toneMapping=lh,s.toneMappingExposure=1.16,s.shadowMap.enabled=rs[i.quality].shadowsEnabled,s.shadowMap.type=jr;let a=1,r=0;const l=()=>{const{w:I,h:$}=n(),gt=rs[i.quality],Rt=it(Math.min(window.devicePixelRatio||1,gt.maxDpr)*a,.75,gt.maxDpr);s.setPixelRatio(Rt),s.setSize(I,$,!1)};l();const c=new Ph,h=n(),p=new hn(i.cameraFov,h.w/h.h,.14,12e3),f=Nv(s.capabilities.getMaxAnisotropy()),u=new j1(i.seed,f,rs[i.quality]);c.add(u.root);const m=new a1(f,i.trafficDensity);c.add(m.root);const v=new Pv(c,rs[i.quality]),g=xv(),d=new mv;d.setVolumes(i.audioMuted,i.musicEnabled,i.masterVolume,i.ambientVolume,i.musicVolume);const M=new Ev(u.network,i.vehicleType);let y=kc(i.vehicleType,i.vehiclePaintId,f);c.add(y.root);const x=new Mv;x.baseFov=i.cameraFov,x.setMode(i.cameraMode,y);let _=null;if(!0&&"serviceWorker"in navigator){const I="/mountain/";window.addEventListener("load",()=>{navigator.serviceWorker.register(`${I}sw.js`,{scope:I}).catch(()=>{})})}let T=null;const C=I=>{I!==i.vehicleType&&(i.vehicleType=I,c.remove(y.root),y.dispose(),y=kc(I,i.vehiclePaintId,f),c.add(y.root),M.setVehicleType(I),d.setVehicleType(I),x.setMode(i.cameraMode,y),N.syncSettingsUI(i),N.showToast(`已切換載具：${ox[I]}`))},b=()=>{N.dismissEntryCue(),d.unlock()},w=I=>{i.lightingPreset=I,i.timeOfDay=$h[I],i.autoTimeCycle=!1,N.syncSettingsUI(i),N.showToast(`天色：${nx[I]}`)},R=I=>{i.weatherPreset=I,i.autoWeatherCycle=!1,N.syncSettingsUI(i),N.showToast(`氣候：${ix[I]}`)},z=I=>{i.trafficDensity=I,m.setDensity(I),N.syncSettingsUI(i),N.showToast(`山道車流：${sx[I]}`)},k=I=>{i.seed=I,T=null,m.clearAll(),u.resetSeed(I),M.resetToRoad(u.network,!0),B.resetNetwork(u.network),x.snapToTarget(),N.syncSettingsUI(i),N.showToast(`已生成全新中央山脈路網：${I}`)},N=new Q1(t,i,{onSelectLightingPreset:w,onSelectWeatherPreset:R,onToggleAutoWeatherCycle:()=>{i.autoWeatherCycle=!i.autoWeatherCycle,N.syncSettingsUI(i),N.showToast(i.autoWeatherCycle?"動態天氣演變：開啟":"動態天氣演變：關閉")},onToggleSnowScenery:()=>{i.snowScenery=!i.snowScenery,N.syncSettingsUI(i),N.showToast(i.snowScenery?"冬雪地景：開啟（滿山積雪與霧淞）":"冬雪地景：關閉")},onSelectTrafficDensity:z,onSetTimeOfDay:I=>{i.timeOfDay=I,i.autoTimeCycle=!1,i.lightingPreset=ir(I)},onToggleAutoTimeCycle:()=>{i.autoTimeCycle=!i.autoTimeCycle,N.syncSettingsUI(i),N.showToast(i.autoTimeCycle?"動態時間流逝：開啟":"動態時間流逝：暫停")},onApplySeed:k,onRandomizeSeed:()=>k(pv()),onSelectVehicle:C,onSelectPaint:I=>{const $=to.find(gt=>gt.id===I);$&&(i.vehiclePaintId=I,y.setPaint($),N.syncSettingsUI(i))},onSelectHeadlightMode:I=>{i.headlightMode=I,N.syncSettingsUI(i);const $=I==="auto"?"自動感應":I==="on"?"常亮":"關閉";N.showToast(`車燈：${$}`)},onResetRoad:()=>{M.resetToRoad(u.network,!1),x.snapToTarget(),N.showToast("已回正至右側車道")},onSelectCamera:I=>{i.cameraMode=I,x.setMode(I,y),N.syncSettingsUI(i),N.showToast(`鏡頭：${ah[I]}`)},onSetFov:I=>{i.cameraFov=I,x.baseFov=I},onToggleAutosteer:()=>{i.autosteer=!i.autosteer,N.syncSettingsUI(i),N.showToast(i.autosteer?`自動巡航已啟用（${i.cruiseTargetKmh} KM/H）`:"已切換為手動駕駛")},onAdjustCruise:I=>{i.cruiseTargetKmh=it(i.cruiseTargetKmh+I,35,125),N.syncSettingsUI(i)},onToggleMap:()=>{N.closeDrawer(),B.toggle()},onToggleHudHidden:()=>{i.hudHidden=!i.hudHidden,i.hudHidden&&N.closeDrawer(),B.setHudHidden(i.hudHidden),N.syncSettingsUI(i)},onToggleMute:()=>{i.audioMuted=!i.audioMuted,d.setVolumes(i.audioMuted,i.musicEnabled,i.masterVolume,i.ambientVolume,i.musicVolume),N.syncSettingsUI(i),N.showToast(i.audioMuted?"聲景已靜音":"聲景已開啟")},onToggleMusic:()=>{i.musicEnabled=!i.musicEnabled,d.setVolumes(i.audioMuted,i.musicEnabled,i.masterVolume,i.ambientVolume,i.musicVolume),N.syncSettingsUI(i)},onSetVolumes:(I,$,gt)=>{i.masterVolume=I,i.ambientVolume=$,i.musicVolume=gt,d.setVolumes(i.audioMuted,i.musicEnabled,I,$,gt)},onSelectQuality:I=>{i.quality=I;const $=rs[I];s.shadowMap.enabled=$.shadowsEnabled,a=1,l(),v.applyQuality($),u.setQuality($,M.state.edgeId,M.state.roadS,M.state.position),N.syncSettingsUI(i),N.showToast(`畫質預設：${$.label}`)},onSelectSpeedUnit:I=>{i.speedUnit=I,N.syncSettingsUI(i)},onToggleTouchControls:()=>{i.touchControlsVisible=!i.touchControlsVisible,N.syncSettingsUI(i)},onTouchInput:(I,$,gt,Rt)=>{et.touchSteer=I,et.touchThrottle=$,et.touchBrake=gt},onTriggerNitro:()=>{et.triggerTouchNitro()},onInstallApp:()=>{if(_){const I=_;_=null,I.prompt().then(async()=>{(await I.userChoice).outcome==="accepted"?(N.setPwaInstallState(!1,!0),N.showToast("正在安裝「雲嶺 3275」至裝置！")):N.setPwaInstallState(!1,!1)})}else{const I=/iphone|ipad|ipod/i.test(navigator.userAgent);N.showToast(I?"請點擊 Safari 下方「分享」→「加入主畫面」安裝 App":"請點擊瀏覽器網址列或選單的「安裝應用程式 / 加入主畫面」")}},onUserInteraction:b});window.addEventListener("beforeinstallprompt",I=>{I.preventDefault(),_=I,N.setPwaInstallState(!0,!1)}),window.addEventListener("appinstalled",()=>{_=null,N.setPwaInstallState(!1,!0),N.showToast("已成功安裝「雲嶺 3275」App！")});const B=new ex(t,u.network,{onSelectNavTarget:I=>{const $=u.network.findNavigationPlan(M.state.edgeId,I);$?(T=$,N.showToast(`導航已設定：前往 ${$.targetName}`)):N.showToast("此路口位於已過路段，請直接點擊「傳送至此」")},onSelectLandmarkNavTarget:I=>{const $=u.network.findNavigationPlanToLandmark(M.state.edgeId,I);$?(T=$,N.showToast(`導航已設定：前往地標「${$.targetName}」`)):N.showToast("此地標位於已過路段，請直接點擊「傳送至此停靠點」")},onClearNavTarget:()=>{T=null,N.showToast("已取消導航路線")},onTeleportToEdge:(I,$,gt)=>{T=null,m.clearAll(),M.teleportTo(u.network,I,$),u.teleportPrime(I,$,M.state.position),x.snapToTarget(),N.showToast(`已傳送至：${gt}`)},onTeleportToLandmark:I=>{T=null,m.clearAll(),i.autosteer=!1;const $=I.turnoutSide*(3.7+Math.min(2.6,I.turnoutExtraWidth*.65));M.teleportTo(u.network,I.edgeId,Math.max(0,I.s-8),{lateralOffset:$,stop:!0}),u.teleportPrime(I.edgeId,M.state.roadS,M.state.position),x.snapToTarget(),N.syncSettingsUI(i),N.showToast(`已停靠於「${I.name}」避車彎（按 W 出發）`)},onUserInteraction:b}),G=["dawn","noon","sunset","twilight","night"],et=new gv(o,{onToggleAutosteer:()=>{i.autosteer=!i.autosteer,N.syncSettingsUI(i),N.showToast(i.autosteer?`自動巡航已啟用（${i.cruiseTargetKmh} KM/H）`:"已切換為手動駕駛")},onCycleCamera:()=>{const I=x.cycleMode(y);i.cameraMode=I,N.syncSettingsUI(i),N.showToast(`鏡頭：${ah[I]}`)},onCycleHeadlights:()=>{const I=["auto","on","off"],$=I[(I.indexOf(i.headlightMode)+1)%I.length];i.headlightMode=$,N.syncSettingsUI(i);const gt=$==="auto"?"自動感應":$==="on"?"常亮":"關閉";N.showToast(`車燈：${gt}`)},onToggleHud:()=>{i.hudHidden=!i.hudHidden,i.hudHidden&&N.closeDrawer(),B.setHudHidden(i.hudHidden),N.syncSettingsUI(i)},onResetRoad:()=>{M.resetToRoad(u.network,!1),x.snapToTarget(),N.showToast("已回正至右側車道")},onAdjustCruise:I=>{i.cruiseTargetKmh=it(i.cruiseTargetKmh+I,35,125),N.syncSettingsUI(i)},onToggleMap:()=>{N.closeDrawer(),B.toggle()},onToggleMute:()=>{i.audioMuted=!i.audioMuted,d.setVolumes(i.audioMuted,i.musicEnabled,i.masterVolume,i.ambientVolume,i.musicVolume),N.syncSettingsUI(i),N.showToast(i.audioMuted?"聲景已靜音":"聲景已開啟")},onToggleHelp:()=>{B.isOpen&&B.close(),N.toggleDrawer("help")},onCloseDrawer:()=>{B.isOpen&&B.close(),N.closeDrawer()},onQuickLightingPreset:I=>{I>=0&&I<G.length&&w(G[I])},onPointerDrag:(I,$)=>x.onPointerDrag(I,$),onPointerUp:()=>x.onPointerUp(),onWheel:I=>x.onWheel(I),onFirstInteraction:b}),H=()=>{const{w:I,h:$}=n();p.aspect=I/$,p.updateProjectionMatrix(),l()};window.addEventListener("resize",H),window.addEventListener("orientationchange",()=>window.setTimeout(H,120)),window.addEventListener("pageshow",H),window.visualViewport?.addEventListener("resize",H);let at=performance.now(),K=0,Y=60,mt=0,xt=0,V=0,st=-1;const J={speedKmh:62,avg5kmKmh:62,odometerKm:0,altitudeMeters:2640,gradePercent:0,zoneName:"紅檜扁柏神木霧林帶",zoneId:"cypress",autosteer:i.autosteer,cruiseTargetKmh:i.cruiseTargetKmh,headlightsActive:!1,cameraMode:i.cameraMode,steeringAngle:0,throttle:0,brake:0,upcomingCurvePoints:[],roadS:0,routeCode:"台14甲",routeDest:"大禹嶺",upcomingFork:null,navTargetName:null,nearbyLandmarkName:null,inTurnout:!1,snowShedFactor:0,resolvedWeatherName:"晴朗通透",fps:60,isDrifting:!1,driftTier:0,nitroCharge:.35,nitroCount:1,nitroActive:!1,miniBoostActive:!1,cwwBoostActive:!1},j=I=>{requestAnimationFrame(j);const $=(I-at)*.001;at=I;const gt=Math.min(Math.max($,.001),.05);K+=gt,$>.001&&(Y=Y*.92+1/$*.08),r+=gt,r>1.6&&(r=0,Y<47&&a>.76?(a=Math.max(.75,a-.12),l()):Y>57&&a<1&&(a=Math.min(1,a+.08),l())),i.autoTimeCycle&&(i.timeOfDay=(i.timeOfDay+gt*.22)%24,i.lightingPreset=ir(i.timeOfDay));const Rt=B.isOpen?{throttle:0,brake:0,steer:0,handbrake:!1,drift:!1,nitro:!1}:et.getDrivingInput(),{disengagedAutosteer:yt,enteredEdge:St,arrivedAtTarget:U,collidedWithTraffic:Gt}=M.update(gt,u.network,Rt,i.autosteer,i.cruiseTargetKmh,T,m);yt&&(i.autosteer=!1,N.syncSettingsUI(i),N.showToast("已切換為手動駕駛")),Gt&&d.playHorn(),U&&T?(N.showToast(`已抵達導航點：${T.targetName}`),T=null):St&&(N.showToast(`駛入 ${St.route.code} · 往 ${St.destinationName}`),T&&!T.edgeIds.has(St.id)&&(T=u.network.findNavigationPlan(St.id,T.targetJunctionId)));const q=M.state,dt=u.network.getEdge(q.edgeId),ct=q.roadSample.tunnelFactor>.25?1:0;if(xt=Ci.lerp(xt,ct,1-Math.exp(-6.5*gt)),V=Ci.lerp(V,q.roadSample.snowShedFactor,1-Math.exp(-6.5*gt)),ct>.5){for(const Pt of dt.tunnels)if(q.roadS>=Pt.sEnter-2&&q.roadS<=Pt.sExit&&Pt.id!==st){st=Pt.id,N.showToast(`進入 ${Pt.name}（${Math.round(Pt.length)}M）`);break}}u.updateStreaming(q.edgeId,q.roadS,q.position);const Mt=v.update(gt,K,i.timeOfDay,i.weatherPreset,q.position,s,i.autoWeatherCycle,i.snowScenery,q.roadSample.altitudeMeters);y.root.position.copy(q.position),y.root.quaternion.copy(q.quaternion),y.bodyGroup.rotation.set(q.bodyPitch,0,q.bodyRoll);const ft=-q.steerAngle*.42;for(const Pt of y.frontWheelPivots)Pt.rotation.y=ft;for(const Pt of y.spinningWheels)Pt.rotation.x=-q.wheelSpin;y.steeringWheel&&(y.steeringWheel.rotation.z=-q.steerAngle*1.45);const L=xt>.08||q.roadSample.portalDist>-24&&q.roadSample.portalDist<0,E=i.headlightMode==="on"||i.headlightMode==="auto"&&(Mt.autoHeadlightsNeeded||L);y.setLights(E,q.brakingApplied,Math.max(Mt.nightFactor,xt*.92));const F=Math.abs(q.speedMs)*3.6;i.cameraMode==="cockpit"&&y.updateDashboard(F,q.roadSample.altitudeMeters,i.autosteer,q.throttleApplied,E),x.update(gt,K,p,y,q);const P=Math.max(Mt.nightFactor,Mt.fogFactor*.85,Mt.rainFactor*.72);m.update(gt,u.network,q.edgeId,q.roadS,q.position,Mt.autoHeadlightsNeeded,P),u.updateEnvironment(gt,K,q.position,p.position,Mt,i.weatherPreset,xt,q.edgeId,q.roadS,q.position,q.forward,E,V);const Z=u.getWaterAudioIntensity(q.position,q.roadSample.bridgeFactor),X=q.cwwBoostActive?1.35:q.nitroTimer>.01?1:q.miniBoostTimer>.01?.62:0;d.update(gt,F,q.throttleApplied,q.roadSample.altitudeMeters,Mt.rainFactor,Z,xt,q.driftIntensity,X,V,Mt.snowAccumulation,q.roadSample.snowShedPillarSpacing),u.renderPlanarReflection(s,c,p,q.edgeId,q.roadS,Mt.rainFactor,xt),s.render(c,p);const Q=1-Math.max(xt,V)*.95,pt=i.cameraMode==="cockpit"||i.cameraMode==="hood",Tt=Mt.rainFactor*Q*(i.cameraMode==="cockpit"?1:.48),vt=Mt.snowFactor*Q*(i.cameraMode==="cockpit"?1:.52),At=Math.max(Mt.fogFactor,Mt.rainFactor*.65,Mt.snowFactor*.45)*Q;if(pt&&i.quality!=="low"&&(Tt>.03||vt>.03||At>.12)){const Pt=g.uniforms;Pt.uTime.value=K,Pt.uRainIntensity.value=Tt,Pt.uSnowIntensity.value=vt,Pt.uMistIntensity.value=At,Pt.uSpeedFactor.value=it(F/90,0,1.2),Pt.uAspect.value=window.innerWidth/Math.max(1,window.innerHeight),Pt.uFogTint.value.copy(Mt.horizonFogColor),Pt.uHeadlightGlow.value=E?1:0,s.autoClear=!1,s.clearDepth(),s.render(g.scene,g.camera),s.autoClear=!0}if(mt++,mt%3===0){const Pt=u.network.tectonic.sampleEcosystem(q.position.x,q.position.z,q.roadSample.altitudeMeters);J.speedKmh=F,J.avg5kmKmh=q.avg5kmKmh,J.odometerKm=q.odometerMeters/1e3,J.altitudeMeters=q.roadSample.altitudeMeters,J.gradePercent=q.roadSample.grade*100,J.zoneName=Pt.name,J.zoneId=Pt.id,J.autosteer=i.autosteer,J.cruiseTargetKmh=i.cruiseTargetKmh,J.headlightsActive=E,J.cameraMode=i.cameraMode,J.steeringAngle=q.steerAngle,J.throttle=q.throttleApplied,J.brake=q.brakingApplied?1:0,J.upcomingCurvePoints=u.network.getUpcomingCurve(q.edgeId,q.roadS,q.selectedBranch,240,18),J.roadS=q.roadS,J.routeCode=dt.route.code,J.routeDest=dt.destinationName;let Ot=null,Nt=120;for(const ee of dt.landmarks){const ae=Math.abs(ee.s-q.roadS);ae<=Nt&&(Nt=ae,Ot=`${ee.name} · ${ee.altitudeMeters}M`)}J.nearbyLandmarkName=Ot,J.inTurnout=q.roadSample.turnoutExtraLeft>.25||q.roadSample.turnoutExtraRight>.25,J.upcomingFork=null,J.navTargetName=T?.targetName??null,J.snowShedFactor=V,J.resolvedWeatherName=Mt.activeWeatherLabel,J.fps=Y,J.isDrifting=q.isDrifting,J.driftTier=q.driftTier,J.nitroCharge=q.nitroCharge,J.nitroCount=q.nitroCount,J.nitroActive=q.nitroTimer>.01,J.miniBoostActive=q.miniBoostTimer>.01,J.cwwBoostActive=q.cwwBoostActive,N.updateTelemetry(J,i.timeOfDay),(mt%6===0||B.isOpen)&&B.update(q.position.x,q.position.z,q.roadSample.heading+q.headingOffset,q.edgeId,T)}};requestAnimationFrame(j)}try{ax()}catch(o){const t=document.getElementById("hud-root");if(t){const e=o instanceof Error?o.message:String(o);Jr(t,`啟動時發生錯誤：${e}`)}}
