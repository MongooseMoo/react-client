var h0=Object.defineProperty;var u0=(n,t,e)=>t in n?h0(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var li=(n,t,e)=>u0(n,typeof t!="symbol"?t+"":t,e);import{aT as Ii,aU as Rn,aV as Ro,aW as f0,aX as d0,aY as p0,aZ as m0,a_ as g0,a$ as uh,b0 as _0,b1 as x0,b2 as wf,b3 as Tf,b4 as ml,b5 as Af,b6 as Co,b7 as fh,b8 as v0,b9 as Rf,ba as gl,bb as As,bc as ji,bd as Cf,be as M0,bf as S0,bg as Po,bh as Pf,bi as Qa,bj as dh,bk as Df,bl as ph,bm as y0,bn as E0,bo as Is,bp as b0,bq as w0,br as T0,bs as A0,bt as R0,bu as C0,bv as P0,bw as D0,bx as L0,A as Zn,d as I0,aL as mh,_ as N0,h as Ir,by as Gi,bz as U0,bA as ra,bB as gh,bC as _h,u as xh,bD as F0,bE as O0,bF as z0}from"./index-CJN25gCk.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _l="187",Rs={ROTATE:0,DOLLY:1,PAN:2},ws={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},B0=0,vh=1,k0=2,ar=1,G0=2,js=3,es=0,xn=1,Gn=2,mn=0,cr=1,Mh=2,Sh=3,yh=4,Lf=5,ti=100,H0=101,V0=102,W0=103,X0=104,tr=200,Y0=201,q0=202,Z0=203,If=204,Nf=205,ja=206,K0=207,tc=208,$0=209,J0=210,Q0=211,j0=212,tp=213,ep=214,ec=0,nc=1,ic=2,gr=3,sc=4,rc=5,oc=6,ac=7,Uf=0,np=1,ip=2,Si=0,xl=1,vl=2,Ml=3,Sl=4,yl=5,qo=6,El=7,Ff=300,Ns=301,_r=302,oa=303,aa=304,Ui=1e3,_i=1001,cc=1002,Ve=1003,sp=1004,Nr=1005,Ke=1006,ca=1007,xi=1008,_n=1009,Of=1010,zf=1011,xr=1012,bl=1013,ii=1014,In=1015,fn=1016,wl=1017,Tl=1018,ns=1020,Bf=35902,kf=35899,Gf=1021,Hf=1022,Pn=1023,Fi=1026,vi=1027,Vf=1028,Al=1029,is=1030,Rl=1031,Cl=1033,_o=33776,xo=33777,vo=33778,Mo=33779,lc=35840,hc=35841,uc=35842,fc=35843,dc=36196,pc=37492,mc=37496,gc=37488,_c=37489,Do=37490,xc=37491,vc=37808,Mc=37809,Sc=37810,yc=37811,Ec=37812,bc=37813,wc=37814,Tc=37815,Ac=37816,Rc=37817,Cc=37818,Pc=37819,Dc=37820,Lc=37821,Ic=36492,Nc=36494,Uc=36495,Fc=36283,Oc=36284,Lo=36285,zc=36286,rp=3200,Io=0,op=1,gi="",Cn="srgb",Us="srgb-linear",No="linear",Re="srgb",la=7680,ap=519,cp=512,lp=513,hp=514,Wf=515,up=516,fp=517,Xf=518,Yf=519,dp=35044,Eh="300 es",Wn=2e3,vr=2001;function pp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Uo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mp(){const n=Uo("canvas");return n.style.display="block",n}const bh={};function wh(...n){const t="THREE."+n.shift();console.log(t,...n)}function qf(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ie(...n){n=qf(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ye(...n){n=qf(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Cs(...n){const t=n.join(" ");t in bh||(bh[t]=!0,ie(...n))}function gp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const _p={[ec]:ec,[ic]:oc,[sc]:sc,[gr]:rc,[nc]:nc,[oc]:ic,[ac]:ac,[rc]:gr};class zi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Th=1234567;const lr=Math.PI/180,Fs=180/Math.PI;function cs(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function me(n,t,e){return Math.max(t,Math.min(e,n))}function Pl(n,t){return(n%t+t)%t}function xp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function vp(n,t,e){return n!==t?(e-n)/(t-n):0}function hr(n,t,e){return(1-e)*n+e*t}function Mp(n,t,e,i){return hr(n,t,1-Math.exp(-e*i))}function Sp(n,t=1){return t-Math.abs(Pl(n,t*2)-t)}function yp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Ep(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function bp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function wp(n,t){return n+Math.random()*(t-n)}function Tp(n){return n*(.5-Math.random())}function Ap(n){n!==void 0&&(Th=n);let t=Th+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Rp(n){return n*lr}function Cp(n){return n*Fs}function Pp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Dp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Zf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Lp(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),u=o((t-i)/2),f=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*d,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*f,a*h,a*c);break;default:ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Dl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kf(n,t){if(t.constructor===Float32Array)return n;const e=Dl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function $f(n,t){if(t.constructor===Float32Array)return n;const e=Dl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}const Bc={DEG2RAD:lr,RAD2DEG:Fs,generateUUID:cs,clamp:me,euclideanModulo:Pl,mapLinear:xp,inverseLerp:vp,lerp:hr,damp:Mp,pingpong:Sp,smoothstep:yp,smootherstep:Ep,randInt:bp,randFloat:wp,randFloatSpread:Tp,seededRandom:Ap,degToRad:Rp,radToDeg:Cp,isPowerOfTwo:Pp,ceilPowerOfTwo:Dp,floorPowerOfTwo:Zf,setQuaternionFromProperEuler:Lp,normalize:$f,denormalize:Kf},oh=class oh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};oh.prototype.isVector2=!0;let ut=oh;class Ne{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],p=r[o+2],g=r[o+3];if(d!==g||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*g;m<0&&(u=-u,f=-f,p=-p,g=-g,m=-m);let _=1-a;if(m<.9995){const x=Math.acos(m),S=Math.sin(x);_=Math.sin(_*x)/S,a=Math.sin(a*x)/S,l=l*_+u*a,c=c*_+f*a,h=h*_+p*a,d=d*_+g*a}else{l=l*_+u*a,c=c*_+f*a,h=h*_+p*a,d=d*_+g*a;const x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),u=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){const f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const ah=class ah{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ah.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ah.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ha.copy(this).projectOnVector(t),this.sub(ha)}reflect(t){return this.sub(ha.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ah.prototype.isVector3=!0;let b=ah;const ha=new b,Ah=new Ne,ch=class ch{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],g=s[0],m=s[3],_=s[6],x=s[1],S=s[4],v=s[7],w=s[2],T=s[5],M=s[8];return r[0]=o*g+a*x+l*w,r[3]=o*m+a*S+l*T,r[6]=o*_+a*v+l*M,r[1]=c*g+h*x+d*w,r[4]=c*m+h*S+d*T,r[7]=c*_+h*v+d*M,r[2]=u*g+f*x+p*w,r[5]=u*m+f*S+p*T,r[8]=u*_+f*v+p*M,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/p;return t[0]=d*g,t[1]=(s*c-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=u*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=f*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Cs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ua.makeScale(t,e)),this}rotate(t){return Cs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ua.makeRotation(-t)),this}translate(t,e){return Cs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ua.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ch.prototype.isMatrix3=!0;let ee=ch;const ua=new ee,Rh=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ch=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ip(){const n={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Re&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Re&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?No:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Us]:{primaries:t,whitePoint:i,transfer:No,toXYZ:Rh,fromXYZ:Ch,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:t,whitePoint:i,transfer:Re,toXYZ:Rh,fromXYZ:Ch,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),n}const Me=Ip();function yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ps(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let hs;class Np{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{hs===void 0&&(hs=Uo("canvas")),hs.width=t.width,hs.height=t.height;const s=hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=hs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Uo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=yi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(yi(e[i]/255)*255):e[i]=yi(e[i]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Up=0;class Ll{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fa(s[o].image)):r.push(fa(s[o]))}else r=fa(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function fa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Np.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}let Fp=0;const da=new b;class vn extends zi{constructor(t=vn.DEFAULT_IMAGE,e=vn.DEFAULT_MAPPING,i=_i,s=_i,r=Ke,o=xi,a=Pn,l=_n,c=vn.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=cs(),this.name="",this.source=new Ll(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(da).x}get height(){return this.source.getSize(da).y}get depth(){return this.source.getSize(da).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ff)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ui:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case cc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ui:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case cc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Ff;vn.DEFAULT_ANISOTROPY=1;const lh=class lh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],g=l[2],m=l[6],_=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,v=(f+1)/2,w=(_+1)/2,T=(h+u)/4,M=(d+g)/4,E=(p+m)/4;return S>v&&S>w?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=T/i,r=M/i):v>w?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=E/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=M/r,s=E/r),this.set(i,s,r,e),this}let x=Math.sqrt((m-p)*(m-p)+(d-g)*(d-g)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(d-g)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lh.prototype.isVector4=!0;let Be=lh;class Op extends zi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ll(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class un extends Op{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Jf extends vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Il extends vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class zp extends un{constructor(t=1,e=1,i=1,s={}){super(t,e,s),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new Il(null,t,e,i),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}}const Yo=class Yo{constructor(t,e,i,s,r,o,a,l,c,h,d,u,f,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,d,u,f,p,g,m)}set(t,e,i,s,r,o,a,l,c,h,d,u,f,p,g,m){const _=this.elements;return _[0]=t,_[4]=e,_[8]=i,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=d,_[14]=u,_[3]=f,_[7]=p,_[11]=g,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yo().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/us.setFromMatrixColumn(t,0).length(),r=1/us.setFromMatrixColumn(t,1).length(),o=1/us.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,f=o*d,p=a*h,g=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-g*c,e[9]=-a*l,e[2]=g-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,p=c*h,g=c*d;e[0]=u+g*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=g+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,p=c*h,g=c*d;e[0]=u-g*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=g-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,f=o*d,p=a*h,g=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+g,e[1]=l*d,e[5]=g*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,f=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=g-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-g*d}else if(t.order==="XZY"){const u=o*l,f=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+g,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=g*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bp,t,kp)}lookAt(t,e,i){const s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ti.crossVectors(i,Tn),Ti.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ti.crossVectors(i,Tn)),Ti.normalize(),Ur.crossVectors(Tn,Ti),s[0]=Ti.x,s[4]=Ur.x,s[8]=Tn.x,s[1]=Ti.y,s[5]=Ur.y,s[9]=Tn.y,s[2]=Ti.z,s[6]=Ur.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],g=i[6],m=i[10],_=i[14],x=i[3],S=i[7],v=i[11],w=i[15],T=s[0],M=s[4],E=s[8],P=s[12],R=s[1],N=s[5],F=s[9],U=s[13],I=s[2],G=s[6],K=s[10],H=s[14],L=s[3],z=s[7],Y=s[11],X=s[15];return r[0]=o*T+a*R+l*I+c*L,r[4]=o*M+a*N+l*G+c*z,r[8]=o*E+a*F+l*K+c*Y,r[12]=o*P+a*U+l*H+c*X,r[1]=h*T+d*R+u*I+f*L,r[5]=h*M+d*N+u*G+f*z,r[9]=h*E+d*F+u*K+f*Y,r[13]=h*P+d*U+u*H+f*X,r[2]=p*T+g*R+m*I+_*L,r[6]=p*M+g*N+m*G+_*z,r[10]=p*E+g*F+m*K+_*Y,r[14]=p*P+g*U+m*H+_*X,r[3]=x*T+S*R+v*I+w*L,r[7]=x*M+S*N+v*G+w*z,r[11]=x*E+S*F+v*K+w*Y,r[15]=x*P+S*U+v*H+w*X,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],g=t[7],m=t[11],_=t[15],x=l*f-c*u,S=a*f-c*d,v=a*u-l*d,w=o*f-c*h,T=o*u-l*h,M=o*d-a*h;return e*(g*x-m*S+_*v)-i*(p*x-m*w+_*T)+s*(p*S-g*w+_*M)-r*(p*v-g*T+m*M)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],g=t[13],m=t[14],_=t[15],x=e*a-i*o,S=e*l-s*o,v=e*c-r*o,w=i*l-s*a,T=i*c-r*a,M=s*c-r*l,E=h*g-d*p,P=h*m-u*p,R=h*_-f*p,N=d*m-u*g,F=d*_-f*g,U=u*_-f*m,I=x*U-S*F+v*N+w*R-T*P+M*E;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/I;return t[0]=(a*U-l*F+c*N)*G,t[1]=(s*F-i*U-r*N)*G,t[2]=(g*M-m*T+_*w)*G,t[3]=(u*T-d*M-f*w)*G,t[4]=(l*R-o*U-c*P)*G,t[5]=(e*U-s*R+r*P)*G,t[6]=(m*v-p*M-_*S)*G,t[7]=(h*M-u*v+f*S)*G,t[8]=(o*F-a*R+c*E)*G,t[9]=(i*R-e*F-r*E)*G,t[10]=(p*T-g*v+_*x)*G,t[11]=(d*v-h*T-f*x)*G,t[12]=(a*P-o*N-l*E)*G,t[13]=(e*N-i*P+s*E)*G,t[14]=(g*S-p*w-m*x)*G,t[15]=(h*w-d*S+u*x)*G,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,g=o*h,m=o*d,_=a*d,x=l*c,S=l*h,v=l*d,w=i.x,T=i.y,M=i.z;return s[0]=(1-(g+_))*w,s[1]=(f+v)*w,s[2]=(p-S)*w,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(u+_))*T,s[6]=(m+x)*T,s[7]=0,s[8]=(p+S)*M,s[9]=(m-x)*M,s[10]=(1-(u+g))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=us.set(s[0],s[1],s[2]).length();const a=us.set(s[4],s[5],s[6]).length(),l=us.set(s[8],s[9],s[10]).length();r<0&&(o=-o),On.copy(this);const c=1/o,h=1/a,d=1/l;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=d,On.elements[9]*=d,On.elements[10]*=d,e.setFromRotationMatrix(On),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Wn,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s);let p,g;if(l)p=r/(o-r),g=o*r/(o-r);else if(a===Wn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===vr)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Wn,l=!1){const c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s);let p,g;if(l)p=1/(o-r),g=o/(o-r);else if(a===Wn)p=-2/(o-r),g=-(o+r)/(o-r);else if(a===vr)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Yo.prototype.isMatrix4=!0;let Jt=Yo;const us=new b,On=new Jt,Bp=new b(0,0,0),kp=new b(1,1,1),Ti=new b,Ur=new b,Tn=new b,Ph=new Jt,Dh=new Ne;class Xe{constructor(t=0,e=0,i=0,s=Xe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ph.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ph,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dh.setFromEuler(this),this.setFromQuaternion(Dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xe.DEFAULT_ORDER="XYZ";class Nl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Gp=0;const Lh=new b,fs=new Ne,hi=new Jt,Fr=new b,Ws=new b,Hp=new b,Vp=new Ne,Ih=new b(1,0,0),Nh=new b(0,1,0),Uh=new b(0,0,1),Fh={type:"added"},Wp={type:"removed"},ds={type:"childadded",child:null},pa={type:"childremoved",child:null};class Ge extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ge.DEFAULT_UP.clone();const t=new b,e=new Xe,i=new Ne,s=new b(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new ee}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=Ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(Ih,t)}rotateY(t){return this.rotateOnAxis(Nh,t)}rotateZ(t){return this.rotateOnAxis(Uh,t)}translateOnAxis(t,e){return Lh.copy(t).applyQuaternion(this.quaternion),this.position.add(Lh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ih,t)}translateY(t){return this.translateOnAxis(Nh,t)}translateZ(t){return this.translateOnAxis(Uh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Fr.copy(t):Fr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Ws,Fr,this.up):hi.lookAt(Fr,Ws,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(hi),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ye("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fh),ds.child=t,this.dispatchEvent(ds),ds.child=null):ye("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wp),pa.child=t,this.dispatchEvent(pa),pa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fh),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,Hp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,Vp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ge.DEFAULT_UP=new b(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Xn extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xp={type:"move"};class ma{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,i),_=this._getHandJoint(c,g);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Xn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Or={h:0,s:0,l:0};function ga(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class jt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=i,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Me.workingColorSpace){if(t=Pl(t,1),e=me(e,0,1),i=me(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ga(o,r,t+1/3),this.g=ga(o,r,t),this.b=ga(o,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=Cn){function i(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Cn){const i=Qf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Cn){return Me.workingToColorSpace(hn.copy(this),t),Math.round(me(hn.r*255,0,255))*65536+Math.round(me(hn.g*255,0,255))*256+Math.round(me(hn.b*255,0,255))}getHexString(t=Cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(hn.copy(this),e);const i=hn.r,s=hn.g,r=hn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=Cn){Me.workingToColorSpace(hn.copy(this),t);const e=hn.r,i=hn.g,s=hn.b;return t!==Cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(Or);const i=hr(Ai.h,Or.h,e),s=hr(Ai.s,Or.s,e),r=hr(Ai.l,Or.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hn=new jt;jt.NAMES=Qf;class jf extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xe,this.environmentIntensity=1,this.environmentRotation=new Xe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const zn=new b,ui=new b,_a=new b,fi=new b,ps=new b,ms=new b,Oh=new b,xa=new b,va=new b,Ma=new b,Sa=new Be,ya=new Be,Ea=new Be;class Ln{constructor(t=new b,e=new b,i=new b){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),zn.subVectors(t,e),s.cross(zn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){zn.subVectors(s,e),ui.subVectors(i,e),_a.subVectors(t,e);const o=zn.dot(zn),a=zn.dot(ui),l=zn.dot(_a),c=ui.dot(ui),h=ui.dot(_a),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(o,fi.y),l.addScaledVector(a,fi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Sa.setScalar(0),ya.setScalar(0),Ea.setScalar(0),Sa.fromBufferAttribute(t,e),ya.fromBufferAttribute(t,i),Ea.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Sa,r.x),o.addScaledVector(ya,r.y),o.addScaledVector(Ea,r.z),o}static isFrontFacing(t,e,i,s){return zn.subVectors(i,e),ui.subVectors(t,e),zn.cross(ui).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),zn.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Ln.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;ps.subVectors(s,i),ms.subVectors(r,i),xa.subVectors(t,i);const l=ps.dot(xa),c=ms.dot(xa);if(l<=0&&c<=0)return e.copy(i);va.subVectors(t,s);const h=ps.dot(va),d=ms.dot(va);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(ps,o);Ma.subVectors(t,r);const f=ps.dot(Ma),p=ms.dot(Ma);if(p>=0&&f<=p)return e.copy(r);const g=f*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(ms,a);const m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Oh.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Oh,a);const _=1/(m+g+u);return o=g*_,a=u*_,e.copy(i).addScaledVector(ps,o).addScaledVector(ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class $e{constructor(t=new b(1/0,1/0,1/0),e=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zr.copy(i.boundingBox)),zr.applyMatrix4(t.matrixWorld),this.union(zr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xs),Br.subVectors(this.max,Xs),gs.subVectors(t.a,Xs),_s.subVectors(t.b,Xs),xs.subVectors(t.c,Xs),Ri.subVectors(_s,gs),Ci.subVectors(xs,_s),Hi.subVectors(gs,xs);let e=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-Hi.z,Hi.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,Hi.z,0,-Hi.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-Hi.y,Hi.x,0];return!ba(e,gs,_s,xs,Br)||(e=[1,0,0,0,1,0,0,0,1],!ba(e,gs,_s,xs,Br))?!1:(kr.crossVectors(Ri,Ci),e=[kr.x,kr.y,kr.z],ba(e,gs,_s,xs,Br))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const di=[new b,new b,new b,new b,new b,new b,new b,new b],Bn=new b,zr=new $e,gs=new b,_s=new b,xs=new b,Ri=new b,Ci=new b,Hi=new b,Xs=new b,Br=new b,kr=new b,Vi=new b;function ba(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Vi.fromArray(n,r);const a=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),l=t.dot(Vi),c=e.dot(Vi),h=i.dot(Vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const We=new b,Gr=new ut;let Yp=0;class Nn extends zi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=dp,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=t!==void 0?Dl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Gr.fromBufferAttribute(this,e),Gr.applyMatrix3(t),this.setXY(e,Gr.x,Gr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kf(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):$f(t,this.array)}}class td extends Nn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class ed extends Nn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class he extends Nn{constructor(t,e,i){super(new Float32Array(t),e,i)}}const qp=new $e,Ys=new b,wa=new b;class ks{constructor(t=new b,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):qp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ys.subVectors(t,this.center);const e=Ys.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ys,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ys.copy(t.center).add(wa)),this.expandByPoint(Ys.copy(t.center).sub(wa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Zp=0;const Dn=new Jt,Ta=new Ge,vs=new b,An=new $e,qs=new $e,en=new b;class De extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pp(t)?ed:td)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,i){return Dn.makeTranslation(t,e,i),this.applyMatrix4(Dn),this}scale(t,e,i){return Dn.makeScale(t,e,i),this.applyMatrix4(Dn),this}lookAt(t){return Ta.lookAt(t),Ta.updateMatrix(),this.applyMatrix4(Ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new he(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $e);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(t){const i=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];qs.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(An.min,qs.min),An.expandByPoint(en),en.addVectors(An.max,qs.max),An.expandByPoint(en)):(An.expandByPoint(qs.min),An.expandByPoint(qs.max))}An.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)en.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(en));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)en.fromBufferAttribute(a,c),l&&(vs.fromBufferAttribute(t,c),en.add(vs)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Nn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new b,l[P]=new b;const h=new b,d=new b,u=new b,f=new ut,p=new ut,g=new ut,m=new b,_=new b;function x(P,R,N){c[P]=c[R]=c[N]=1,h.fromBufferAttribute(i,P),d.fromBufferAttribute(i,R),u.fromBufferAttribute(i,N),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),g.fromBufferAttribute(r,N),d.sub(h),u.sub(h),p.sub(f),g.sub(f);const F=1/(p.x*g.y-g.x*p.y);isFinite(F)&&(m.copy(d).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(F),_.copy(u).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(F),a[P].add(m),a[R].add(m),a[N].add(m),l[P].add(_),l[R].add(_),l[N].add(_))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,R=S.length;P<R;++P){const N=S[P],F=N.start,U=N.count;for(let I=F,G=F+U;I<G;I+=3)x(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const v=new b,w=new b,T=new b,M=new b;function E(P){T.fromBufferAttribute(s,P),M.copy(T);const R=a[P];v.copy(R),v.sub(T.multiplyScalar(T.dot(R))).normalize(),w.crossVectors(M,R);const F=w.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,F)}for(let P=0,R=i.count;P<R;++P)c[P]&&E(P);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Nn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new b,r=new b,o=new b,a=new b,l=new b,c=new b,h=new b,d=new b;if(t)for(let u=0,f=t.count;u<f;u+=3){const p=t.getX(u+0),g=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,p=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let _=0;_<h;_++)u[p++]=c[f++]}return new Nn(u,h,d)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new De,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Aa=new b,Kp=new b,$p=new ee;class Qn{constructor(t=new b(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Aa.subVectors(i,e).cross(Kp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(Aa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||$p.getNormalMatrix(t),s=this.coplanarPoint(Aa).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Jp=0;class ls extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=cr,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=If,this.blendDst=Nf,this.blendEquation=ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ap,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=la,this.stencilZFail=la,this.stencilZPass=la,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Qn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ut().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const pi=new b,Ra=new b,Hr=new b,Vr=new b;class Tr{constructor(t=new b,e=new b(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ra.copy(t).add(e).multiplyScalar(.5),Hr.copy(e).sub(t).normalize(),Vr.copy(this.origin).sub(Ra);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Hr),a=Vr.dot(this.direction),l=-Vr.dot(Hr),c=Vr.lengthSq(),h=Math.abs(1-o*o);let d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){const g=1/h;d*=g,u*=g,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ra).addScaledVector(Hr,u),f}intersectSphere(t,e){if(t.radius<0)return null;pi.subVectors(t.center,this.origin);const i=pi.dot(this.direction),s=pi.dot(pi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,i,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,g=e.y-o.y,m=e.z-o.z,_=i.x-o.x,x=i.y-o.y,S=i.z-o.z,v=Math.abs(l),w=Math.abs(c),T=Math.abs(h);let M,E,P,R,N,F,U,I,G,K,H,L;if(v>=w&&v>=T?(P=l,F=d,G=p,L=_,l>=0?(M=c,E=h,R=u,N=f,U=g,I=m,K=x,H=S):(M=h,E=c,R=f,N=u,U=m,I=g,K=S,H=x)):w>=T?(P=c,F=u,G=g,L=x,c>=0?(M=h,E=l,R=f,N=d,U=m,I=p,K=S,H=_):(M=l,E=h,R=d,N=f,U=p,I=m,K=_,H=S)):(P=h,F=f,G=m,L=S,h>=0?(M=l,E=c,R=d,N=u,U=p,I=g,K=_,H=x):(M=c,E=l,R=u,N=d,U=g,I=p,K=x,H=_)),P===0)return null;const z=M/P,Y=E/P,X=1/P,ot=R-z*F,Et=N-Y*F,W=U-z*G,rt=I-Y*G,mt=K-z*L,At=H-Y*L,St=mt*rt-At*W,pt=ot*At-Et*mt,te=W*Et-rt*ot;if(s){if(St<0||pt<0||te<0)return null}else if((St<0||pt<0||te<0)&&(St>0||pt>0||te>0))return null;const Ht=St+pt+te;if(Ht===0)return null;const Ft=X*(St*F+pt*G+te*L);return(Ht>0?Ft<0:Ft>0)?null:this.at(Ft/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zo extends ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.combine=Uf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const zh=new Jt,Wi=new Tr,Wr=new ks,Bh=new b,Xr=new b,Yr=new b,qr=new b,Ca=new b,Zr=new b,kh=new b,Kr=new b;let we=class extends Ge{constructor(t=new De,e=new Zo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Zr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],d=r[l];h!==0&&(Ca.fromBufferAttribute(d,t),o?Zr.addScaledVector(Ca,h):Zr.addScaledVector(Ca.sub(e),h))}e.add(Zr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wr.copy(i.boundingSphere),Wr.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(Wr.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Wr,Bh)===null||Wi.origin.distanceToSquared(Bh)>(t.far-t.near)**2))&&(zh.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(zh),!(i.boundingBox!==null&&Wi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=u.length;p<g;p++){const m=u[p],_=o[m.materialIndex],x=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,w=S;v<w;v+=3){const T=a.getX(v),M=a.getX(v+1),E=a.getX(v+2);s=$r(this,_,t,i,c,h,d,T,M,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=p,_=g;m<_;m+=3){const x=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);s=$r(this,o,t,i,c,h,d,x,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=u.length;p<g;p++){const m=u[p],_=o[m.materialIndex],x=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,w=S;v<w;v+=3){const T=v,M=v+1,E=v+2;s=$r(this,_,t,i,c,h,d,T,M,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=p,_=g;m<_;m+=3){const x=m,S=m+1,v=m+2;s=$r(this,o,t,i,c,h,d,x,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Qp(n,t,e,i,s,r,o,a){let l;if(t.side===xn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===es,a),l===null)return null;Kr.copy(a),Kr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Kr);return c<e.near||c>e.far?null:{distance:c,point:Kr.clone(),object:n}}function $r(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Xr),n.getVertexPosition(l,Yr),n.getVertexPosition(c,qr);const h=Qp(n,t,e,i,Xr,Yr,qr,kh);if(h){const d=new b;Ln.getBarycoord(kh,Xr,Yr,qr,d),s&&(h.uv=Ln.getInterpolatedAttribute(s,a,l,c,d,new ut)),r&&(h.uv1=Ln.getInterpolatedAttribute(r,a,l,c,d,new ut)),o&&(h.normal=Ln.getInterpolatedAttribute(o,a,l,c,d,new b),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new b,materialIndex:0};Ln.getNormal(Xr,Yr,qr,u.normal),h.face=u,h.barycoord=d}return h}class Ko extends vn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ve,h=Ve,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Xi=new ks,jp=new ut(.5,.5),Jr=new b;class Mr{constructor(t=new Qn,e=new Qn,i=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wn,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],g=r[9],m=r[10],_=r[11],x=r[12],S=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,_-p,w-x).normalize(),s[1].setComponents(c+o,f+h,_+p,w+x).normalize(),s[2].setComponents(c+a,f+d,_+g,w+S).normalize(),s[3].setComponents(c-a,f-d,_-g,w-S).normalize(),i)s[4].setComponents(l,u,m,v).normalize(),s[5].setComponents(c-l,f-u,_-m,w-v).normalize();else if(s[4].setComponents(c-l,f-u,_-m,w-v).normalize(),e===Wn)s[5].setComponents(c+l,f+u,_+m,w+v).normalize();else if(e===vr)s[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){Xi.center.set(0,0,0);const e=jp.distanceTo(t.center);return Xi.radius=.7071067811865476+e,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Jr.x=s.normal.x>0?t.max.x:t.min.x,Jr.y=s.normal.y>0?t.max.y:t.min.y,Jr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Gh=new Jt;class Ul{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Gh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Mr),i[s].setFromProjectionMatrix(Gh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Mr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new Ul().copy(this)}}class Fl extends ls{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Fo=new b,Oo=new b,Hh=new Jt,Zs=new Tr,Qr=new ks,Pa=new b,Vh=new b;class tm extends Ge{constructor(t=new De,e=new Fl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Fo.fromBufferAttribute(e,s-1),Oo.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Fo.distanceTo(Oo);t.setAttribute("lineDistance",new he(i,1))}else ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qr.copy(i.boundingSphere),Qr.applyMatrix4(s),Qr.radius+=r,t.ray.intersectsSphere(Qr)===!1)return;Hh.copy(s).invert(),Zs.copy(t.ray).applyMatrix4(Hh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=f,m=p-1;g<m;g+=c){const _=h.getX(g),x=h.getX(g+1),S=jr(this,t,Zs,l,_,x,g);S&&e.push(S)}if(this.isLineLoop){const g=h.getX(p-1),m=h.getX(f),_=jr(this,t,Zs,l,g,m,p-1);_&&e.push(_)}}else{const f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,m=p-1;g<m;g+=c){const _=jr(this,t,Zs,l,g,g+1,g);_&&e.push(_)}if(this.isLineLoop){const g=jr(this,t,Zs,l,p-1,f,p-1);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function jr(n,t,e,i,s,r,o){const a=n.geometry.attributes.position;if(Fo.fromBufferAttribute(a,s),Oo.fromBufferAttribute(a,r),e.distanceSqToSegment(Fo,Oo,Pa,Vh)>i)return;Pa.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Pa);if(!(c<t.near||c>t.far))return{distance:c,point:Vh.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Wh=new b,Xh=new b;class $o extends tm{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Wh.fromBufferAttribute(e,s),Xh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Wh.distanceTo(Xh);t.setAttribute("lineDistance",new he(i,1))}else ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class nd extends vn{constructor(t=[],e=Ns,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ss extends vn{constructor(t,e,i=ii,s,r,o,a=Ve,l=Ve,c,h=Fi,d=1){if(h!==Fi&&h!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ll(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class id extends ss{constructor(t,e=ii,i=Ns,s,r,o=Ve,a=Ve,l,c=Fi){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class sd extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class bi extends De{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(d,2));function p(g,m,_,x,S,v,w,T,M,E,P){const R=v/M,N=w/E,F=v/2,U=w/2,I=T/2,G=M+1,K=E+1;let H=0,L=0;const z=new b;for(let Y=0;Y<K;Y++){const X=Y*N-U;for(let ot=0;ot<G;ot++){const Et=ot*R-F;z[g]=Et*x,z[m]=X*S,z[_]=I,c.push(z.x,z.y,z.z),z[g]=0,z[m]=0,z[_]=T>0?1:-1,h.push(z.x,z.y,z.z),d.push(ot/M),d.push(1-Y/E),H+=1}}for(let Y=0;Y<E;Y++)for(let X=0;X<M;X++){const ot=u+X+G*Y,Et=u+X+G*(Y+1),W=u+(X+1)+G*(Y+1),rt=u+(X+1)+G*Y;l.push(ot,Et,rt),l.push(Et,W,rt),L+=6}a.addGroup(f,L,P),f+=L,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Ol extends De{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,p=i*2+r,g=s+1,m=new b,_=new b;for(let x=0;x<=p;x++){let S=0,v=0,w=0,T=0;if(x<=i){const P=x/i,R=P*Math.PI/2;v=-h-t*Math.cos(R),w=t*Math.sin(R),T=-t*Math.cos(R),S=P*d}else if(x<=i+r){const P=(x-i)/r;v=-h+P*e,w=t,T=0,S=d+P*u}else{const P=(x-i-r)/i,R=P*Math.PI/2;v=h+t*Math.sin(R),w=t*Math.cos(R),T=t*Math.sin(R),S=d+u+P*d}const M=Math.max(0,Math.min(1,S/f));let E=0;x===0?E=.5/s:x===p&&(E=-.5/s);for(let P=0;P<=s;P++){const R=P/s,N=R*Math.PI*2,F=Math.sin(N),U=Math.cos(N);_.x=-w*U,_.y=v,_.z=w*F,a.push(_.x,_.y,_.z),m.set(-w*U,T,w*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+E,M)}if(x>0){const P=(x-1)*g;for(let R=0;R<s;R++){const N=P+R,F=P+R+1,U=x*g+R,I=x*g+R+1;o.push(N,F,U),o.push(F,I,U)}}}this.setIndex(o),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ol(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class ei extends De{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let p=0;const g=[],m=i/2;let _=0;x(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(f,2));function x(){const v=new b,w=new b;let T=0;const M=(e-t)/i;for(let E=0;E<=r;E++){const P=[],R=E/r,N=R*(e-t)+t;for(let F=0;F<=s;F++){const U=F/s,I=U*l+a,G=Math.sin(I),K=Math.cos(I);w.x=N*G,w.y=-R*i+m,w.z=N*K,d.push(w.x,w.y,w.z),v.set(G,M,K).normalize(),u.push(v.x,v.y,v.z),f.push(U,1-R),P.push(p++)}g.push(P)}for(let E=0;E<s;E++)for(let P=0;P<r;P++){const R=g[P][E],N=g[P+1][E],F=g[P+1][E+1],U=g[P][E+1];(t>0||P!==0)&&(h.push(R,N,U),T+=3),(e>0||P!==r-1)&&(h.push(N,F,U),T+=3)}c.addGroup(_,T,0),_+=T}function S(v){const w=p,T=new ut,M=new b;let E=0;const P=v===!0?t:e,R=v===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,m*R,0),u.push(0,R,0),f.push(.5,.5),p++;const N=p;for(let F=0;F<=s;F++){const I=F/s*l+a,G=Math.cos(I),K=Math.sin(I);M.x=P*K,M.y=m*R,M.z=P*G,d.push(M.x,M.y,M.z),u.push(0,R,0),T.x=G*.5+.5,T.y=K*.5*R+.5,f.push(T.x,T.y),p++}for(let F=0;F<s;F++){const U=w+F,I=N+F;v===!0?h.push(I,I+1,U):h.push(I+1,I,U),E+=3}c.addGroup(_,E,v===!0?1:2),_+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ei(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ni extends ei{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ni(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ar extends De{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const S=new b,v=new b,w=new b;for(let T=0;T<e.length;T+=3)f(e[T+0],S),f(e[T+1],v),f(e[T+2],w),l(S,v,w,x)}function l(x,S,v,w){const T=w+1,M=[];for(let E=0;E<=T;E++){M[E]=[];const P=x.clone().lerp(v,E/T),R=S.clone().lerp(v,E/T),N=T-E;for(let F=0;F<=N;F++)F===0&&E===T?M[E][F]=P:M[E][F]=P.clone().lerp(R,F/N)}for(let E=0;E<T;E++)for(let P=0;P<2*(T-E)-1;P++){const R=Math.floor(P/2);P%2===0?(u(M[E][R+1]),u(M[E+1][R]),u(M[E][R])):(u(M[E][R+1]),u(M[E+1][R+1]),u(M[E+1][R]))}}function c(x){const S=new b;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(x),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){const x=new b;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];const v=m(x)/2/Math.PI+.5,w=_(x)/Math.PI+.5;o.push(v,1-w)}p(),d()}function d(){for(let x=0;x<o.length;x+=6){const S=o[x+0],v=o[x+2],w=o[x+4],T=Math.max(S,v,w),M=Math.min(S,v,w);T>.9&&M<.1&&(S<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,S){const v=x*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function p(){const x=new b,S=new b,v=new b,w=new b,T=new ut,M=new ut,E=new ut;for(let P=0,R=0;P<r.length;P+=9,R+=6){x.set(r[P+0],r[P+1],r[P+2]),S.set(r[P+3],r[P+4],r[P+5]),v.set(r[P+6],r[P+7],r[P+8]),T.set(o[R+0],o[R+1]),M.set(o[R+2],o[R+3]),E.set(o[R+4],o[R+5]),w.copy(x).add(S).add(v).divideScalar(3);const N=m(w);g(T,R+0,x,N),g(M,R+2,S,N),g(E,R+4,v,N)}}function g(x,S,v,w){w<0&&x.x===1&&(o[S]=x.x-1),v.x===0&&v.z===0&&(o[S]=w/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function _(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ar(t.vertices,t.indices,t.radius,t.detail)}}class si{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],u=i[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ut:new b);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new b,s=[],r=[],o=[],a=new b,l=new Jt;for(let f=0;f<=t;f++){const p=f/t;s[f]=this.getTangentAt(p,new b)}r[0]=new b,o[0]=new b;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(me(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(me(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class zl extends si{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ut){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class em extends zl{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Bl(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const Yh=new b,qh=new b,Da=new Bl,La=new Bl,Ia=new Bl;class kl extends si{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new b){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(qh.subVectors(s[0],s[1]).add(s[0]),c=qh);const d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Yh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yh),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),Da.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,g,m),La.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,g,m),Ia.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(Da.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),La.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Ia.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Da.calc(l),La.calc(l),Ia.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new b().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Zh(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function nm(n,t){const e=1-n;return e*e*t}function im(n,t){return 2*(1-n)*n*t}function sm(n,t){return n*n*t}function ur(n,t,e,i){return nm(n,t)+im(n,e)+sm(n,i)}function rm(n,t){const e=1-n;return e*e*e*t}function om(n,t){const e=1-n;return 3*e*e*n*t}function am(n,t){return 3*(1-n)*n*n*t}function cm(n,t){return n*n*n*t}function fr(n,t,e,i,s){return rm(n,t)+om(n,e)+am(n,i)+cm(n,s)}class rd extends si{constructor(t=new ut,e=new ut,i=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ut){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(fr(t,s.x,r.x,o.x,a.x),fr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class lm extends si{constructor(t=new b,e=new b,i=new b,s=new b){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new b){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(fr(t,s.x,r.x,o.x,a.x),fr(t,s.y,r.y,o.y,a.y),fr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class od extends si{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hm extends si{constructor(t=new b,e=new b){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new b){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new b){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ad extends si{constructor(t=new ut,e=new ut,i=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ut){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ur(t,s.x,r.x,o.x),ur(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class um extends si{constructor(t=new b,e=new b,i=new b){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new b){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ur(t,s.x,r.x,o.x),ur(t,s.y,r.y,o.y),ur(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cd extends si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(Zh(a,l.x,c.x,h.x,d.x),Zh(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ut().fromArray(s))}return this}}var kc=Object.freeze({__proto__:null,ArcCurve:em,CatmullRomCurve3:kl,CubicBezierCurve:rd,CubicBezierCurve3:lm,EllipseCurve:zl,LineCurve:od,LineCurve3:hm,QuadraticBezierCurve:ad,QuadraticBezierCurve3:um,SplineCurve:cd});class fm extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kc[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new kc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Kh extends fm{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new od(this.currentPoint.clone(),new ut(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new ad(this.currentPoint.clone(),new ut(t,e),new ut(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new rd(this.currentPoint.clone(),new ut(t,e),new ut(i,s),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new cd(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const c=new zl(t,e,i,s,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ld extends Kh{constructor(t){super(t),this.uuid=cs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Kh().fromJSON(s))}return this}}function dm(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=hd(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=xm(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,d=l;for(let u=e;u<s;u+=e){const f=n[u],p=n[u+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Sr(r,o,e,a,l,c,0),o}function hd(n,t,e,i,s){let r;if(s===Cm(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=$h(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=$h(o/i|0,n[o],n[o+1],r);return r&&Os(r,r.next)&&(Er(r),r=r.next),r}function rs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Os(e,e.next)||ke(e.prev,e,e.next)===0)){if(Er(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Sr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Em(n,i,s,r);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?mm(n,i,s,r):pm(n)){t.push(l.i,n.i,c.i),Er(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=gm(rs(n),t),Sr(n,t,e,i,s,r,2)):o===2&&_m(n,t,e,i,s,r):Sr(rs(n),t,e,i,s,r,1);break}}}function pm(n){const t=n.prev,e=n,i=n.next;if(ke(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c);let p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&er(s,a,r,l,o,c,p.x,p.y)&&ke(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function mm(n,t,e,i){const s=n.prev,r=n,o=n.next;if(ke(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),p=Math.min(h,d,u),g=Math.max(a,l,c),m=Math.max(h,d,u),_=Gc(f,p,t,e,i),x=Gc(g,m,t,e,i);let S=n.prevZ,v=n.nextZ;for(;S&&S.z>=_&&v&&v.z<=x;){if(S.x>=f&&S.x<=g&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&er(a,h,l,d,c,u,S.x,S.y)&&ke(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=f&&v.x<=g&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&er(a,h,l,d,c,u,v.x,v.y)&&ke(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=_;){if(S.x>=f&&S.x<=g&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&er(a,h,l,d,c,u,S.x,S.y)&&ke(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=x;){if(v.x>=f&&v.x<=g&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&er(a,h,l,d,c,u,v.x,v.y)&&ke(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function gm(n,t){let e=n;do{const i=e.prev,s=e.next.next;!Os(i,s)&&fd(i,e,e.next,s)&&yr(i,s)&&yr(s,i)&&(t.push(i.i,e.i,s.i),Er(e),Er(e.next),e=n=s),e=e.next}while(e!==n);return rs(e)}function _m(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Tm(o,a)){let l=dd(o,a);o=rs(o,o.next),l=rs(l,l.next),Sr(o,t,e,i,s,r,0),Sr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function xm(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=hd(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(wm(c))}s.sort(vm);for(let r=0;r<s.length;r++)e=Mm(s[r],e);return e}function vm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Mm(n,t){const e=Sm(n,t);if(!e)return t;const i=dd(e,n);return rs(i,i.next),rs(e,e.next)}function Sm(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(Os(n,e))return e;do{if(Os(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&ud(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){const d=Math.abs(s-e.y)/(i-e.x);yr(e,n)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&ym(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function ym(n,t){return ke(n.prev,n,t.prev)<0&&ke(t.next,n,n.next)<0}function Em(n,t,e,i){let s=n;do s.z===0&&(s.z=Gc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,bm(s)}function bm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Gc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function wm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ud(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function er(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&ud(n,t,e,i,s,r,o,a)}function Tm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Am(n,t)&&(yr(n,t)&&yr(t,n)&&Rm(n,t)&&(ke(n.prev,n,t.prev)||ke(n,t.prev,t))||Os(n,t)&&ke(n.prev,n,n.next)>0&&ke(t.prev,t,t.next)>0)}function ke(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Os(n,t){return n.x===t.x&&n.y===t.y}function fd(n,t,e,i){const s=eo(ke(n,t,e)),r=eo(ke(n,t,i)),o=eo(ke(e,i,n)),a=eo(ke(e,i,t));return!!(s!==r&&o!==a||s===0&&to(n,e,t)||r===0&&to(n,i,t)||o===0&&to(e,n,i)||a===0&&to(e,t,i))}function to(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function eo(n){return n>0?1:n<0?-1:0}function Am(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&fd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function yr(n,t){return ke(n.prev,n,n.next)<0?ke(n,t,n.next)>=0&&ke(n,n.prev,t)>=0:ke(n,t,n.prev)<0||ke(n,n.next,t)<0}function Rm(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function dd(n,t){const e=Hc(n.i,n.x,n.y),i=Hc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function $h(n,t,e,i){const s=Hc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Er(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Hc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cm(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class Pm{static triangulate(t,e,i=2){return dm(t,e,i)}}class Mi{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Mi.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Jh(t),Qh(i,t);let o=t.length;e.forEach(Jh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Qh(i,e[l]);const a=Pm.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Jh(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Qh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Gl extends De{constructor(t=new ld([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const _=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Dm;let S,v=!1,w,T,M,E;if(_){S=_.getSpacedPoints(h),v=!0,u=!1;const $=_.isCatmullRomCurve3?_.closed:!1;w=_.computeFrenetFrames(h,$),T=new b,M=new b,E=new b}u||(m=0,f=0,p=0,g=0);const P=a.extractPoints(c);let R=P.shape;const N=P.holes;if(!Mi.isClockWise(R)){R=R.reverse();for(let $=0,Mt=N.length;$<Mt;$++){const ft=N[$];Mi.isClockWise(ft)&&(N[$]=ft.reverse())}}function U($){const ft=10000000000000001e-36;let Rt=$[0];for(let gt=1;gt<=$.length;gt++){const Zt=gt%$.length,Ot=$[Zt],se=Ot.x-Rt.x,ae=Ot.y-Rt.y,xe=se*se+ae*ae,D=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(Rt.x),Math.abs(Rt.y)),ht=ft*D*D;if(xe<=ht){$.splice(Zt,1),gt--;continue}Rt=Ot}}U(R),N.forEach(U);const I=N.length,G=R;for(let $=0;$<I;$++){const Mt=N[$];R=R.concat(Mt)}function K($,Mt,ft){return Mt||ye("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(Mt,ft)}const H=R.length;function L($,Mt,ft){let Rt,gt,Zt;const Ot=$.x-Mt.x,se=$.y-Mt.y,ae=ft.x-$.x,xe=ft.y-$.y,D=Ot*Ot+se*se,ht=Ot*xe-se*ae;if(Math.abs(ht)>Number.EPSILON){const yt=Math.sqrt(D),qt=Math.sqrt(ae*ae+xe*xe),at=Mt.x-se/yt,$t=Mt.y+Ot/yt,Ct=ft.x-xe/qt,Pt=ft.y+ae/qt,C=((Ct-at)*xe-(Pt-$t)*ae)/(Ot*xe-se*ae);Rt=at+Ot*C-$.x,gt=$t+se*C-$.y;const y=Rt*Rt+gt*gt;if(y<=2)return new ut(Rt,gt);Zt=Math.sqrt(y/2)}else{let yt=!1;Ot>Number.EPSILON?ae>Number.EPSILON&&(yt=!0):Ot<-Number.EPSILON?ae<-Number.EPSILON&&(yt=!0):Math.sign(se)===Math.sign(xe)&&(yt=!0),yt?(Rt=-se,gt=Ot,Zt=Math.sqrt(D)):(Rt=Ot,gt=se,Zt=Math.sqrt(D/2))}return new ut(Rt/Zt,gt/Zt)}const z=[];for(let $=0,Mt=G.length,ft=Mt-1,Rt=$+1;$<Mt;$++,ft++,Rt++)ft===Mt&&(ft=0),Rt===Mt&&(Rt=0),z[$]=L(G[$],G[ft],G[Rt]);const Y=[];let X,ot=z.concat();for(let $=0,Mt=I;$<Mt;$++){const ft=N[$];X=[];for(let Rt=0,gt=ft.length,Zt=gt-1,Ot=Rt+1;Rt<gt;Rt++,Zt++,Ot++)Zt===gt&&(Zt=0),Ot===gt&&(Ot=0),X[Rt]=L(ft[Rt],ft[Zt],ft[Ot]);Y.push(X),ot=ot.concat(X)}let Et;if(m===0)Et=Mi.triangulateShape(G,N);else{const $=[],Mt=[];for(let ft=0;ft<m;ft++){const Rt=ft/m,gt=f*Math.cos(Rt*Math.PI/2),Zt=p*Math.sin(Rt*Math.PI/2)+g;for(let Ot=0,se=G.length;Ot<se;Ot++){const ae=K(G[Ot],z[Ot],Zt);pt(ae.x,ae.y,-gt),Rt===0&&$.push(ae)}for(let Ot=0,se=I;Ot<se;Ot++){const ae=N[Ot];X=Y[Ot];const xe=[];for(let D=0,ht=ae.length;D<ht;D++){const yt=K(ae[D],X[D],Zt);pt(yt.x,yt.y,-gt),Rt===0&&xe.push(yt)}Rt===0&&Mt.push(xe)}}Et=Mi.triangulateShape($,Mt)}const W=Et.length,rt=p+g;for(let $=0;$<H;$++){const Mt=u?K(R[$],ot[$],rt):R[$];v?(M.copy(w.normals[0]).multiplyScalar(Mt.x),T.copy(w.binormals[0]).multiplyScalar(Mt.y),E.copy(S[0]).add(M).add(T),pt(E.x,E.y,E.z)):pt(Mt.x,Mt.y,0)}for(let $=1;$<=h;$++)for(let Mt=0;Mt<H;Mt++){const ft=u?K(R[Mt],ot[Mt],rt):R[Mt];v?(M.copy(w.normals[$]).multiplyScalar(ft.x),T.copy(w.binormals[$]).multiplyScalar(ft.y),E.copy(S[$]).add(M).add(T),pt(E.x,E.y,E.z)):pt(ft.x,ft.y,d/h*$)}for(let $=m-1;$>=0;$--){const Mt=$/m,ft=f*Math.cos(Mt*Math.PI/2),Rt=p*Math.sin(Mt*Math.PI/2)+g;for(let gt=0,Zt=G.length;gt<Zt;gt++){const Ot=K(G[gt],z[gt],Rt);pt(Ot.x,Ot.y,d+ft)}for(let gt=0,Zt=N.length;gt<Zt;gt++){const Ot=N[gt];X=Y[gt];for(let se=0,ae=Ot.length;se<ae;se++){const xe=K(Ot[se],X[se],Rt);v?pt(xe.x,xe.y+S[h-1].y,S[h-1].x+ft):pt(xe.x,xe.y,d+ft)}}}mt(),At();function mt(){const $=s.length/3;if(u){let Mt=0,ft=H*Mt;for(let Rt=0;Rt<W;Rt++){const gt=Et[Rt];te(gt[2]+ft,gt[1]+ft,gt[0]+ft)}Mt=h+m*2,ft=H*Mt;for(let Rt=0;Rt<W;Rt++){const gt=Et[Rt];te(gt[0]+ft,gt[1]+ft,gt[2]+ft)}}else{for(let Mt=0;Mt<W;Mt++){const ft=Et[Mt];te(ft[2],ft[1],ft[0])}for(let Mt=0;Mt<W;Mt++){const ft=Et[Mt];te(ft[0]+H*h,ft[1]+H*h,ft[2]+H*h)}}i.addGroup($,s.length/3-$,0)}function At(){const $=s.length/3;let Mt=0;St(G,Mt),Mt+=G.length;for(let ft=0,Rt=N.length;ft<Rt;ft++){const gt=N[ft];St(gt,Mt),Mt+=gt.length}i.addGroup($,s.length/3-$,1)}function St($,Mt){let ft=$.length;for(;--ft>=0;){const Rt=ft;let gt=ft-1;gt<0&&(gt=$.length-1);for(let Zt=0,Ot=h+m*2;Zt<Ot;Zt++){const se=H*Zt,ae=H*(Zt+1),xe=Mt+Rt+se,D=Mt+gt+se,ht=Mt+gt+ae,yt=Mt+Rt+ae;Ht(xe,D,ht,yt)}}}function pt($,Mt,ft){l.push($),l.push(Mt),l.push(ft)}function te($,Mt,ft){Ft($),Ft(Mt),Ft(ft);const Rt=s.length/3,gt=x.generateTopUV(i,s,Rt-3,Rt-2,Rt-1);wt(gt[0]),wt(gt[1]),wt(gt[2])}function Ht($,Mt,ft,Rt){Ft($),Ft(Mt),Ft(Rt),Ft(Mt),Ft(ft),Ft(Rt);const gt=s.length/3,Zt=x.generateSideWallUV(i,s,gt-6,gt-3,gt-2,gt-1);wt(Zt[0]),wt(Zt[1]),wt(Zt[3]),wt(Zt[1]),wt(Zt[2]),wt(Zt[3])}function Ft($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function wt($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Lm(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new kc[s.type]().fromJSON(s)),new Gl(i,t.options)}}const Dm={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ut(r,o),new ut(a,l),new ut(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],g=t[r*3],m=t[r*3+1],_=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ut(o,1-l),new ut(c,1-d),new ut(u,1-p),new ut(g,1-_)]:[new ut(a,1-l),new ut(h,1-d),new ut(f,1-p),new ut(m,1-_)]}};function Lm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Hl extends Ar{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Hl(t.radius,t.detail)}}class Jo extends De{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=me(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,d=new b,u=new ut,f=new b,p=new b,g=new b;let m=0,_=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,_=t[x+1].y-t[x].y,f.x=_*1,f.y=-m,f.z=_*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:m=t[x+1].x-t[x].x,_=t[x+1].y-t[x].y,f.x=_*1,f.y=-m,f.z=_*0,p.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(p)}for(let x=0;x<=e;x++){const S=i+x*h*s,v=Math.sin(S),w=Math.cos(S);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*v,d.y=t[T].y,d.z=t[T].x*w,o.push(d.x,d.y,d.z),u.x=x/e,u.y=T/(t.length-1),a.push(u.x,u.y);const M=l[3*T+0]*v,E=l[3*T+1],P=l[3*T+0]*w;c.push(M,E,P)}}for(let x=0;x<e;x++)for(let S=0;S<t.length-1;S++){const v=S+x*t.length,w=v,T=v+t.length,M=v+t.length+1,E=v+1;r.push(w,T,E),r.push(M,E,T)}this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("uv",new he(a,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jo(t.points,t.segments,t.phiStart,t.phiLength)}}class Vl extends Ar{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vl(t.radius,t.detail)}}class Rr extends De{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],g=[],m=[];for(let _=0;_<h;_++){const x=_*u-o;for(let S=0;S<c;S++){const v=S*d-r;p.push(v,-x,0),g.push(0,0,1),m.push(S/a),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let x=0;x<a;x++){const S=x+c*_,v=x+c*(_+1),w=x+1+c*(_+1),T=x+1+c*_;f.push(S,v,T),f.push(v,w,T)}this.setIndex(f),this.setAttribute("position",new he(p,3)),this.setAttribute("normal",new he(g,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rr(t.width,t.height,t.widthSegments,t.heightSegments)}}class Wl extends De{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let d=t;const u=(e-t)/s,f=new b,p=new ut;for(let g=0;g<=s;g++){for(let m=0;m<=i;m++){const _=r+m/i*o;f.x=d*Math.cos(_),f.y=d*Math.sin(_),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let g=0;g<s;g++){const m=g*(i+1);for(let _=0;_<i;_++){const x=_+m,S=x,v=x+i+1,w=x+i+2,T=x+1;a.push(S,v,T),a.push(v,w,T)}}this.setIndex(a),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class bn extends De{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new b,u=new b,f=[],p=[],g=[],m=[];for(let _=0;_<=i;_++){const x=[],S=_/i,v=o+S*a,w=t*Math.cos(v),T=Math.sqrt(t*t-w*w);let M=0;_===0&&o===0?M=.5/e:_===i&&l===Math.PI&&(M=-.5/e);for(let E=0;E<=e;E++){const P=E/e,R=s+P*r;d.x=-T*Math.cos(R),d.y=w,d.z=T*Math.sin(R),p.push(d.x,d.y,d.z),u.copy(d).normalize(),g.push(u.x,u.y,u.z),m.push(P+M,1-S),x.push(c++)}h.push(x)}for(let _=0;_<i;_++)for(let x=0;x<e;x++){const S=h[_][x+1],v=h[_][x],w=h[_+1][x],T=h[_+1][x+1];(_!==0||o>0)&&f.push(S,v,T),(_!==i-1||l<Math.PI)&&f.push(v,w,T)}this.setIndex(f),this.setAttribute("position",new he(p,3)),this.setAttribute("normal",new he(g,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Xl extends Ar{constructor(t=1,e=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xl(t.radius,t.detail)}}class Yn extends De{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],h=[],d=[],u=new b,f=new b,p=new b;for(let g=0;g<=i;g++){const m=o+g/i*a;for(let _=0;_<=s;_++){const x=_/s*r;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(_/s),d.push(g/i)}}for(let g=1;g<=i;g++)for(let m=1;m<=s;m++){const _=(s+1)*g+m-1,x=(s+1)*(g-1)+m-1,S=(s+1)*(g-1)+m,v=(s+1)*g+m;l.push(_,x,v),l.push(x,S,v)}this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function zs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(jh(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(jh(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function pn(n){const t={};for(let e=0;e<n.length;e++){const i=zs(n[e]);for(const s in i)t[s]=i[s]}return t}function jh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Im(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function pd(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}const Li={clone:zs,merge:pn};var Nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class on extends ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nm,this.fragmentShader=Um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=Im(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new jt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[i].value=new b().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Jt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class md extends on{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ds extends ls{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Io,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class gd extends Ds{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return me(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Cs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Cs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Fm extends ls{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Io,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class Om extends ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class zm extends ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Gs extends Ge{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class tu extends Gs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Na=new Jt,eu=new b,nu=new b;class Yl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;eu.setFromMatrixPosition(t.matrixWorld),e.position.copy(eu),nu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Na.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Na,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===vr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Na)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const no=new b,io=new Ne,Kn=new b;class _d extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(no,io,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,Kn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(no,io,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,Kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Pi=new b,iu=new ut,su=new ut;class En extends _d{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Fs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,iu,su),e.subVectors(su,iu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(lr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Bm extends Yl{constructor(){super(new En(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=Fs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class ql extends Gs{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Bm}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class km extends Yl{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0}}class Gm extends Gs{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new km}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Qo extends _d{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Hm extends Yl{constructor(){super(new Qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xd extends Gs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new Hm}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Ms=-90,Ss=1;class zo extends Ge{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new En(Ms,Ss,t,e);s.layers=this.layers,this.add(s);const r=new En(Ms,Ss,t,e);r.layers=this.layers,this.add(r);const o=new En(Ms,Ss,t,e);o.layers=this.layers,this.add(o);const a=new En(Ms,Ss,t,e);a.layers=this.layers,this.add(a);const l=new En(Ms,Ss,t,e);l.layers=this.layers,this.add(l);const c=new En(Ms,Ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Wn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=g,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class Vm extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class Wm{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Xm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Xm(){this._document.hidden===!1&&this.reset()}const ru=new Jt;class Bo{constructor(t,e,i=0,s=1/0){this.ray=new Tr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Nl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ye("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ru.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ru),this}intersectObject(t,e=!0,i=[]){return Vc(t,this,i,e),i.sort(ou),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Vc(t[s],this,i,e);return i.sort(ou),i}}function ou(n,t){return n.distance-t.distance}function Vc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Vc(r[o],t,e,!0)}}class au{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=me(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(me(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Ym extends zi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function cu(n,t,e,i){const s=qm(i);switch(e){case Gf:return n*t;case Vf:return n*t/s.components*s.byteLength;case Al:return n*t/s.components*s.byteLength;case is:return n*t*2/s.components*s.byteLength;case Rl:return n*t*2/s.components*s.byteLength;case Hf:return n*t*3/s.components*s.byteLength;case Pn:return n*t*4/s.components*s.byteLength;case Cl:return n*t*4/s.components*s.byteLength;case _o:case xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case vo:case Mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hc:case fc:return Math.max(n,16)*Math.max(t,8)/4;case lc:case uc:return Math.max(n,8)*Math.max(t,8)/2;case dc:case pc:case gc:case _c:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case mc:case Do:case xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case yc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case bc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case wc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ic:case Nc:case Uc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Fc:case Oc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Lo:case zc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qm(n){switch(n){case _n:case Of:return{byteLength:1,components:1};case xr:case zf:case fn:return{byteLength:2,components:1};case wl:case Tl:return{byteLength:2,components:4};case ii:case bl:case In:return{byteLength:4,components:1};case Bf:case kf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_l}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_l);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function vd(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Zm(n){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){const p=d[u],g=d[f];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++u,d[u]=g)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){const g=d[f];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$m=`#ifdef USE_ALPHAHASH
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
#endif`,Jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e1=`#ifdef USE_AOMAP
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
#endif`,n1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i1=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,s1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,a1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c1=`#ifdef USE_IRIDESCENCE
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
#endif`,l1=`#ifdef USE_BUMPMAP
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
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,m1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,g1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,x1=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,v1=`vec3 transformedNormal = objectNormal;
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
#endif`,M1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b1="gl_FragColor = linearToOutputTexel( gl_FragColor );",w1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,A1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,R1=`#ifdef USE_ENVMAP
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
#endif`,C1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,D1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U1=`#ifdef USE_GRADIENTMAP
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
}`,F1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B1=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,k1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,G1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Y1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,q1=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Z1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,K1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,J1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sg=`#if defined( USE_POINTS_UV )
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
#endif`,rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`#ifdef USE_MORPHTARGETS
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
#endif`,ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_g=`#ifdef USE_NORMALMAP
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
#endif`,xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Ig=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hg=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kg=`uniform sampler2D t2D;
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t_=`#include <common>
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
}`,e_=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,n_=`#define DISTANCE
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
}`,i_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`uniform float scale;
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
}`,a_=`uniform vec3 diffuse;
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
}`,c_=`#include <common>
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
}`,l_=`uniform vec3 diffuse;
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
}`,h_=`#define LAMBERT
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
}`,u_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,f_=`#define MATCAP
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
}`,d_=`#define MATCAP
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
}`,p_=`#define NORMAL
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
}`,m_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,g_=`#define PHONG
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
}`,__=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,x_=`#define STANDARD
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
}`,v_=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,M_=`#define TOON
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
}`,S_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,y_=`uniform float size;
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
}`,E_=`uniform vec3 diffuse;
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
}`,b_=`#include <common>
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
}`,w_=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,T_=`uniform float rotation;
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
}`,A_=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:Km,alphahash_pars_fragment:$m,alphamap_fragment:Jm,alphamap_pars_fragment:Qm,alphatest_fragment:jm,alphatest_pars_fragment:t1,aomap_fragment:e1,aomap_pars_fragment:n1,batching_pars_vertex:i1,batching_vertex:s1,begin_vertex:r1,beginnormal_vertex:o1,bsdfs:a1,iridescence_fragment:c1,bumpmap_pars_fragment:l1,clipping_planes_fragment:h1,clipping_planes_pars_fragment:u1,clipping_planes_pars_vertex:f1,clipping_planes_vertex:d1,color_fragment:p1,color_pars_fragment:m1,color_pars_vertex:g1,color_vertex:_1,common:x1,defaultnormal_vertex:v1,displacementmap_pars_vertex:M1,displacementmap_vertex:S1,emissivemap_fragment:y1,emissivemap_pars_fragment:E1,colorspace_fragment:b1,colorspace_pars_fragment:w1,envmap_fragment:T1,envmap_common_pars_fragment:A1,envmap_pars_fragment:R1,envmap_pars_vertex:C1,envmap_physical_pars_fragment:k1,envmap_vertex:P1,fog_vertex:D1,fog_pars_vertex:L1,fog_fragment:I1,fog_pars_fragment:N1,gradientmap_pars_fragment:U1,lightmap_pars_fragment:F1,lights_lambert_fragment:O1,lights_lambert_pars_fragment:z1,lights_pars_begin:B1,lights_toon_fragment:G1,lights_toon_pars_fragment:H1,lights_phong_fragment:V1,lights_phong_pars_fragment:W1,lights_physical_fragment:X1,lights_physical_pars_fragment:Y1,lights_fragment_begin:q1,lights_fragment_maps:Z1,lights_fragment_end:K1,lightprobes_pars_fragment:$1,logdepthbuf_fragment:J1,logdepthbuf_pars_fragment:Q1,logdepthbuf_pars_vertex:j1,logdepthbuf_vertex:tg,map_fragment:eg,map_pars_fragment:ng,map_particle_fragment:ig,map_particle_pars_fragment:sg,metalnessmap_fragment:rg,metalnessmap_pars_fragment:og,morphinstance_vertex:ag,morphcolor_vertex:cg,morphnormal_vertex:lg,morphtarget_pars_vertex:hg,morphtarget_vertex:ug,normal_fragment_begin:fg,normal_fragment_maps:dg,normal_pars_fragment:pg,normal_pars_vertex:mg,normal_vertex:gg,normalmap_pars_fragment:_g,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:vg,clearcoat_pars_fragment:Mg,iridescence_pars_fragment:Sg,opaque_fragment:yg,packing:Eg,premultiplied_alpha_fragment:bg,project_vertex:wg,dithering_fragment:Tg,dithering_pars_fragment:Ag,roughnessmap_fragment:Rg,roughnessmap_pars_fragment:Cg,shadowmap_pars_fragment:Pg,shadowmap_pars_vertex:Dg,shadowmap_vertex:Lg,shadowmask_pars_fragment:Ig,skinbase_vertex:Ng,skinning_pars_vertex:Ug,skinning_vertex:Fg,skinnormal_vertex:Og,specularmap_fragment:zg,specularmap_pars_fragment:Bg,tonemapping_fragment:kg,tonemapping_pars_fragment:Gg,transmission_fragment:Hg,transmission_pars_fragment:Vg,uv_pars_fragment:Wg,uv_pars_vertex:Xg,uv_vertex:Yg,worldpos_vertex:qg,background_vert:Zg,background_frag:Kg,backgroundCube_vert:$g,backgroundCube_frag:Jg,cube_vert:Qg,cube_frag:jg,depth_vert:t_,depth_frag:e_,distance_vert:n_,distance_frag:i_,equirect_vert:s_,equirect_frag:r_,linedashed_vert:o_,linedashed_frag:a_,meshbasic_vert:c_,meshbasic_frag:l_,meshlambert_vert:h_,meshlambert_frag:u_,meshmatcap_vert:f_,meshmatcap_frag:d_,meshnormal_vert:p_,meshnormal_frag:m_,meshphong_vert:g_,meshphong_frag:__,meshphysical_vert:x_,meshphysical_frag:v_,meshtoon_vert:M_,meshtoon_frag:S_,points_vert:y_,points_frag:E_,shadow_vert:b_,shadow_frag:w_,sprite_vert:T_,sprite_frag:A_},Bt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},jn={basic:{uniforms:pn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:pn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:pn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:pn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:pn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new jt(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:pn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:pn([Bt.points,Bt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:pn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:pn([Bt.common,Bt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:pn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:pn([Bt.sprite,Bt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:pn([Bt.common,Bt.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:pn([Bt.lights,Bt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};jn.physical={uniforms:pn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};const so={r:0,b:0,g:0},R_=new Jt,Md=new ee;Md.set(-1,0,0,0,1,0,0,0,1);function C_(n,t,e,i,s,r){const o=new jt(0);let a=s===!0?0:1,l,c,h=null,d=0,u=null;function f(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){const v=x.backgroundBlurriness>0;S=t.get(S,v)}return S}function p(x){let S=!1;const v=f(x);v===null?m(o,a):v&&v.isColor&&(m(v,1),S=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,S){const v=f(S);v&&v.isCubeTexture?(c===void 0&&(c=new we(new bi(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:zs(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(R_.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Md),c.material.toneMapped=Me.getTransfer(v.colorSpace)!==Re,(h!==v||d!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new we(new Rr(2,2),new on({name:"BackgroundMaterial",uniforms:zs(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Me.getTransfer(v.colorSpace)!==Re,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,S){x.getRGB(so,pd(n)),e.buffers.color.setClear(so.r,so.g,so.b,S,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,S=1){o.set(x),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:p,addToRenderList:g,dispose:_}}function P_(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,o=!1;function a(N,F,U,I,G){let K=!1;const H=d(N,I,U,F);r!==H&&(r=H,c(r.object)),K=f(N,I,U,G),K&&p(N,I,U,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,v(N,F,U,I),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function d(N,F,U,I){const G=I.wireframe===!0;let K=i[F.id];K===void 0&&(K={},i[F.id]=K);const H=N.isInstancedMesh===!0?N.id:0;let L=K[H];L===void 0&&(L={},K[H]=L);let z=L[U.id];z===void 0&&(z={},L[U.id]=z);let Y=z[G];return Y===void 0&&(Y=u(l()),z[G]=Y),Y}function u(N){const F=[],U=[],I=[];for(let G=0;G<e;G++)F[G]=0,U[G]=0,I[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:U,attributeDivisors:I,object:N,attributes:{},index:null}}function f(N,F,U,I){const G=r.attributes,K=F.attributes;let H=0;const L=U.getAttributes();for(const z in L)if(L[z].location>=0){const X=G[z];let ot=K[z];if(ot===void 0&&(z==="instanceMatrix"&&N.instanceMatrix&&(ot=N.instanceMatrix),z==="instanceColor"&&N.instanceColor&&(ot=N.instanceColor)),X===void 0||X.attribute!==ot||ot&&X.data!==ot.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function p(N,F,U,I){const G={},K=F.attributes;let H=0;const L=U.getAttributes();for(const z in L)if(L[z].location>=0){let X=K[z];X===void 0&&(z==="instanceMatrix"&&N.instanceMatrix&&(X=N.instanceMatrix),z==="instanceColor"&&N.instanceColor&&(X=N.instanceColor));const ot={};ot.attribute=X,X&&X.data&&(ot.data=X.data),G[z]=ot,H++}r.attributes=G,r.attributesNum=H,r.index=I}function g(){const N=r.newAttributes;for(let F=0,U=N.length;F<U;F++)N[F]=0}function m(N){_(N,0)}function _(N,F){const U=r.newAttributes,I=r.enabledAttributes,G=r.attributeDivisors;U[N]=1,I[N]===0&&(n.enableVertexAttribArray(N),I[N]=1),G[N]!==F&&(n.vertexAttribDivisor(N,F),G[N]=F)}function x(){const N=r.newAttributes,F=r.enabledAttributes;for(let U=0,I=F.length;U<I;U++)F[U]!==N[U]&&(n.disableVertexAttribArray(U),F[U]=0)}function S(N,F,U,I,G,K,H){H===!0?n.vertexAttribIPointer(N,F,U,G,K):n.vertexAttribPointer(N,F,U,I,G,K)}function v(N,F,U,I){g();const G=I.attributes,K=U.getAttributes(),H=F.defaultAttributeValues;for(const L in K){const z=K[L];if(z.location>=0){let Y=G[L];if(Y===void 0&&(L==="instanceMatrix"&&N.instanceMatrix&&(Y=N.instanceMatrix),L==="instanceColor"&&N.instanceColor&&(Y=N.instanceColor)),Y!==void 0){const X=Y.normalized,ot=Y.itemSize,Et=t.get(Y);if(Et===void 0)continue;const W=Et.buffer,rt=Et.type,mt=Et.bytesPerElement,At=rt===n.INT||rt===n.UNSIGNED_INT||Y.gpuType===bl;if(Y.isInterleavedBufferAttribute){const St=Y.data,pt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,te=Y.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Ht=0;Ht<z.locationSize;Ht++)_(z.location+Ht,St.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Ht=0;Ht<z.locationSize;Ht++)m(z.location+Ht);n.bindBuffer(n.ARRAY_BUFFER,W);for(let Ht=0;Ht<z.locationSize;Ht++)S(z.location+Ht,ot/z.locationSize,rt,X,pt*mt,(te+ot/z.locationSize*Ht)*mt,At)}else{if(Y.isInstancedBufferAttribute){for(let St=0;St<z.locationSize;St++)_(z.location+St,Y.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let St=0;St<z.locationSize;St++)m(z.location+St);n.bindBuffer(n.ARRAY_BUFFER,W);for(let St=0;St<z.locationSize;St++)S(z.location+St,ot/z.locationSize,rt,X,ot*mt,ot/z.locationSize*St*mt,At)}}else if(H!==void 0){const X=H[L];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(z.location,X);break;case 3:n.vertexAttrib3fv(z.location,X);break;case 4:n.vertexAttrib4fv(z.location,X);break;default:n.vertexAttrib1fv(z.location,X)}}}}x()}function w(){P();for(const N in i){const F=i[N];for(const U in F){const I=F[U];for(const G in I){const K=I[G];for(const H in K)h(K[H].object),delete K[H];delete I[G]}}delete i[N]}}function T(N){if(i[N.id]===void 0)return;const F=i[N.id];for(const U in F){const I=F[U];for(const G in I){const K=I[G];for(const H in K)h(K[H].object),delete K[H];delete I[G]}}delete i[N.id]}function M(N){for(const F in i){const U=i[F];for(const I in U){const G=U[I];if(G[N.id]===void 0)continue;const K=G[N.id];for(const H in K)h(K[H].object),delete K[H];delete G[N.id]}}}function E(N){for(const F in i){const U=i[F],I=N.isInstancedMesh===!0?N.id:0,G=U[I];if(G!==void 0){for(const K in G){const H=G[K];for(const L in H)h(H[L].object),delete H[L];delete G[K]}delete U[I],Object.keys(U).length===0&&delete i[F]}}}function P(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:M,initAttributes:g,enableAttribute:m,disableUnusedAttributes:x}}function D_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function L_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const M=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==Pn&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){const E=M===fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==_n&&M!==In&&!E&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:v,maxSamples:w,samples:T}}function I_(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Qn,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const p=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,_=n.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{const x=r?0:i,S=x*4;let v=_.clippingState||null;l.value=v,v=h(p,u,S,f);for(let w=0;w!==S;++w)v[w]=e[w];_.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){const g=d!==null?d.length:0;let m=null;if(g!==0){if(m=l.value,p!==!0||m===null){const _=f+g*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<_)&&(m=new Float32Array(_));for(let S=0,v=f;S!==g;++S,v+=4)o.copy(d[S]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}class jo extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new nd(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bi(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:mn});r.uniforms.tEquirect.value=e;const o=new we(s,r),a=e.minFilter;return e.minFilter===xi&&(e.minFilter=Ke),new zo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const lu=256,N_=3,U_=20,Sd=256,yd=16,F_=3,O_=new b,z_=new jt;class br{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new zo(1,10,null),this._boxMesh=new we(new bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=O_}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(z_));const m=new zo(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(lu,Zf(t))}_fromTexture(t,e){t.mapping===Ns||t.mapping===_r?this._setSize(t.image.length===0?lu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=hu(t,!1,!1),i=Math.log2(t)-N_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=hu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ns||t.mapping===_r?(this._cubemapMaterial===null&&(this._cubemapMaterial=fu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=B_(),this._integrationMaterial=k_());const e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/yd);for(let o=0;o<=i;o++){const a=br.lodToRoughness(o,i);if(o>i-F_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{const l=a>0?Math.log2(e)+.5*Math.log2(6/(Sd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=G_());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}}function hu(n,t,e){return new jo(n,{minFilter:xi,generateMipmaps:t,type:fn,colorSpace:Us,depthBuffer:e})}function Cr(n,t,e){return new on({name:n,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:xn,blending:mn,depthTest:!1,depthWrite:!1})}function B_(){return Cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function k_(){return Cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function G_(){return Cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function uu(){return Cr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function fu(){return Cr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function H_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===oa||f===aa)if(t.has(u)){const p=t.get(u).texture;return a(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const g=new jo(p.height);return g.fromEquirectangularTexture(n,u),t.set(u,g),u.addEventListener("dispose",c),a(g.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,p=f===oa||f===aa,g=f===Ns||f===_r;if(p||g){let m=e.get(u);const _=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return i===null&&(i=new br(n)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{const x=u.image;return p&&x&&x.height>0||g&&x&&l(x)?(i===null&&(i=new br(n)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===oa?u.mapping=Ns:f===aa&&(u.mapping=_r),u}function l(u){let f=0;const p=6;for(let g=0;g<p;g++)u[g]!==void 0&&f++;return f===p}function c(u){const f=u.target;f.removeEventListener("dispose",c);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function V_(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Cs("WebGLRenderer: "+i+" extension not supported."),s}}}function W_(n,t,e,i){const s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);const g=r.get(p);g&&(t.remove(g),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function h(p){const g=p.attributes;for(const m in g)t.update(g[m],n.ARRAY_BUFFER)}function d(p){const g=p.index,m=p.attributes.position;let _=0;if(m===void 0)return;const x=g!==null?g.array.length:m.array.length/3-1,S=m.count>=65535?ed:td,v=new S(Math.ceil(x/3)*6,1),w=v.array;if(g!==null){const M=g.array;_=g.version;for(let E=0,P=0;E<x;E+=3){const R=M[E+0],N=M[E+1],F=M[E+2];w[P++]=R,w[P++]=N,w[P++]=N,w[P++]=F,w[P++]=F,w[P++]=R}}else{_=m.version;for(let M=0,E=0;M<x;M+=3){const P=M+0,R=M+1,N=M+2;w[E++]=P,w[E++]=R,w[E++]=R,w[E++]=N,w[E++]=N,w[E++]=P}}v.version=_;const T=r.get(p);T&&t.remove(T),r.set(p,v)}function u(p){const g=r.get(p);if(g){const m=p.index;m!==null&&g.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(const p in s){const g=s[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function X_(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*o),e.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*o,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let g=0;for(let m=0;m<f;m++)g+=u[m];e.update(g,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Y_(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ye("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function q_(n,t,e){const i=new WeakMap,s=new Be;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(a);if(u===void 0||u.count!==d){let P=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let S=0;f===!0&&(S=1),p===!0&&(S=2),g===!0&&(S=3);let v=a.attributes.position.count*S,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const T=new Float32Array(v*w*4*d),M=new Jf(T,v,w,d);M.type=In,M.needsUpdate=!0;const E=S*4;for(let R=0;R<d;R++){const N=m[R],F=_[R],U=x[R],I=v*w*4*R;for(let G=0;G<N.count;G++){const K=G*E;f===!0&&(s.fromBufferAttribute(N,G),T[I+K+0]=s.x,T[I+K+1]=s.y,T[I+K+2]=s.z,T[I+K+3]=0),p===!0&&(s.fromBufferAttribute(F,G),T[I+K+4]=s.x,T[I+K+5]=s.y,T[I+K+6]=s.z,T[I+K+7]=0),g===!0&&(s.fromBufferAttribute(U,G),T[I+K+8]=s.x,T[I+K+9]=s.y,T[I+K+10]=s.z,T[I+K+11]=U.itemSize===4?s.w:1)}}u={count:d,texture:M,size:new ut(v,w)},i.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];const p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Z_(n,t,e,i,s){let r=new WeakMap;function o(c){const h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}const K_={[xl]:"LINEAR_TONE_MAPPING",[vl]:"REINHARD_TONE_MAPPING",[Ml]:"CINEON_TONE_MAPPING",[Sl]:"ACES_FILMIC_TONE_MAPPING",[qo]:"AGX_TONE_MAPPING",[El]:"NEUTRAL_TONE_MAPPING",[yl]:"CUSTOM_TONE_MAPPING"};function $_(n,t,e,i,s,r){const o=new un(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new De;h.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new he([0,2,0,0,2,0],2));const d=new md({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new we(h,d),f=new Qo(-1,1,1,-1,0,1);let p=null,g=null,m=!1,_,x=null,S=[],v=!1;this.setSize=function(w,T){o.setSize(w,T),a!==null&&a.setSize(w,T),l!==null&&l.setSize(w,T);for(let M=0;M<S.length;M++){const E=S[M];E.setSize&&E.setSize(w,T)}},this.setEffects=function(w){S=w,v=S.length>0&&S[0].isRenderPass===!0;const T=o.width,M=o.height;S.length>0&&a===null&&(a=new un(T,M,{type:fn,depthBuffer:!1,stencilBuffer:!1}),l=new un(T,M,{type:fn,depthBuffer:!1,stencilBuffer:!1}));const E=s===!0&&S.some(P=>P.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new ss(T,M),r===!0&&(c.format=vi,c.type=ns)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let P=0;P<S.length;P++){const R=S[P];R.setSize&&R.setSize(T,M),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,T){if(m||w.toneMapping===Si&&S.length===0)return!1;if(x=T,T!==null){const M=T.width,E=T.height;(o.width!==M||o.height!==E)&&this.setSize(M,E)}return v===!1&&w.setRenderTarget(o),_=w.toneMapping,w.toneMapping=Si,!0},this.hasRenderPass=function(){return v},this.end=function(w,T){w.toneMapping=_,m=!0;let M=o,E=a;for(let P=0;P<S.length;P++){const R=S[P];R.enabled!==!1&&(R.render(w,E,M,T),R.needsSwap!==!1&&(M=E,E=E===a?l:a))}if(p!==w.outputColorSpace||g!==w.toneMapping){p=w.outputColorSpace,g=w.toneMapping,d.defines={},Me.getTransfer(p)===Re&&(d.defines.SRGB_TRANSFER="");const P=K_[g];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=M.texture,w.setRenderTarget(x),w.render(u,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const Ed=new vn,bd=new ss(1,1),wd=new id(1),Td=new Jf,Ad=new Il,Rd=new nd,du=[],pu=[],mu=new Float32Array(16),gu=new Float32Array(9),_u=new Float32Array(4);function Hs(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=du[s];if(r===void 0&&(r=new Float32Array(s),du[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ta(n,t){let e=pu[t];e===void 0&&(e=new Int32Array(t),pu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function J_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Q_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2fv(this.addr,t),Qe(e,t)}}function j_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;n.uniform3fv(this.addr,t),Qe(e,t)}}function t2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4fv(this.addr,t),Qe(e,t)}}function e2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,i))return;_u.set(i),n.uniformMatrix2fv(this.addr,!1,_u),Qe(e,i)}}function n2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,i))return;gu.set(i),n.uniformMatrix3fv(this.addr,!1,gu),Qe(e,i)}}function i2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,i))return;mu.set(i),n.uniformMatrix4fv(this.addr,!1,mu),Qe(e,i)}}function s2(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function r2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2iv(this.addr,t),Qe(e,t)}}function o2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3iv(this.addr,t),Qe(e,t)}}function a2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4iv(this.addr,t),Qe(e,t)}}function c2(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function l2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2uiv(this.addr,t),Qe(e,t)}}function h2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3uiv(this.addr,t),Qe(e,t)}}function u2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4uiv(this.addr,t),Qe(e,t)}}function ea(n){return n.version===0&&(n.compareFunction=Yf,n.needsUpdate=!0),n}function f2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ea(bd):r=Ed,e.setTexture2D(t||r,s)}function d2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ad,s)}function p2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ea(wd):r=Rd,e.setTextureCube(t||r,s)}function m2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Td,s)}function g2(n){switch(n){case 5126:return J_;case 35664:return Q_;case 35665:return j_;case 35666:return t2;case 35674:return e2;case 35675:return n2;case 35676:return i2;case 5124:case 35670:return s2;case 35667:case 35671:return r2;case 35668:case 35672:return o2;case 35669:case 35673:return a2;case 5125:return c2;case 36294:return l2;case 36295:return h2;case 36296:return u2;case 35678:case 36198:case 36298:case 36306:case 35682:return f2;case 35679:case 36299:case 36307:return d2;case 35680:case 36300:case 36308:case 36293:return p2;case 36289:case 36303:case 36311:case 36292:return m2}}function _2(n,t){n.uniform1fv(this.addr,t)}function x2(n,t){const e=Hs(t,this.size,2);n.uniform2fv(this.addr,e)}function v2(n,t){const e=Hs(t,this.size,3);n.uniform3fv(this.addr,e)}function M2(n,t){const e=Hs(t,this.size,4);n.uniform4fv(this.addr,e)}function S2(n,t){const e=Hs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function y2(n,t){const e=Hs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function E2(n,t){const e=Hs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function b2(n,t){n.uniform1iv(this.addr,t)}function w2(n,t){n.uniform2iv(this.addr,t)}function T2(n,t){n.uniform3iv(this.addr,t)}function A2(n,t){n.uniform4iv(this.addr,t)}function R2(n,t){n.uniform1uiv(this.addr,t)}function C2(n,t){n.uniform2uiv(this.addr,t)}function P2(n,t){n.uniform3uiv(this.addr,t)}function D2(n,t){n.uniform4uiv(this.addr,t)}function L2(n,t,e){const i=this.cache,s=t.length,r=ta(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=ea(bd):o=Ed;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function I2(n,t,e){const i=this.cache,s=t.length,r=ta(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ad,r[o])}function N2(n,t,e){const i=this.cache,s=t.length,r=ta(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ea(wd):o=Rd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function U2(n,t,e){const i=this.cache,s=t.length,r=ta(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Td,r[o])}function F2(n){switch(n){case 5126:return _2;case 35664:return x2;case 35665:return v2;case 35666:return M2;case 35674:return S2;case 35675:return y2;case 35676:return E2;case 5124:case 35670:return b2;case 35667:case 35671:return w2;case 35668:case 35672:return T2;case 35669:case 35673:return A2;case 5125:return R2;case 36294:return C2;case 36295:return P2;case 36296:return D2;case 35678:case 36198:case 36298:case 36306:case 35682:return L2;case 35679:case 36299:case 36307:return I2;case 35680:case 36300:case 36308:case 36293:return N2;case 36289:case 36303:case 36311:case 36292:return U2}}class O2{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=g2(e.type)}}class z2{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F2(e.type)}}class B2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Ua=/(\w+)(\])?(\[|\.)?/g;function xu(n,t){n.seq.push(t),n.map[t.id]=t}function k2(n,t,e){const i=n.name,s=i.length;for(Ua.lastIndex=0;;){const r=Ua.exec(i),o=Ua.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){xu(e,c===void 0?new O2(a,n,t):new z2(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new B2(a),xu(e,d)),e=d}}}class So{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);k2(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function vu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const G2=37297;let H2=0;function V2(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Mu=new ee;function W2(n){Me._getMatrix(Mu,Me.workingColorSpace,n);const t=`mat3( ${Mu.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(n)){case No:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Su(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+V2(n.getShaderSource(t),a)}else return r}function X2(n,t){const e=W2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Y2={[xl]:"Linear",[vl]:"Reinhard",[Ml]:"Cineon",[Sl]:"ACESFilmic",[qo]:"AgX",[El]:"Neutral",[yl]:"Custom"};function q2(n,t){const e=Y2[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ro=new b;function Z2(){Me.getLuminanceCoefficients(ro);const n=ro.x.toFixed(4),t=ro.y.toFixed(4),e=ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function $2(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function J2(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function nr(n){return n!==""}function yu(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Eu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Q2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(n){return n.replace(Q2,j2)}function j2(n,t){const e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Wc(e)}const tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bu(n){return n.replace(tx,ex)}function ex(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wu(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const nx={[ar]:"SHADOWMAP_TYPE_PCF",[js]:"SHADOWMAP_TYPE_VSM"};function ix(n){return nx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const sx={[_r]:"ENVMAP_MODE_REFRACTION"};function rx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":sx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ox={[Uf]:"ENVMAP_BLENDING_MULTIPLY",[np]:"ENVMAP_BLENDING_MIX",[ip]:"ENVMAP_BLENDING_ADD"};function ax(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ox[n.combine]||"ENVMAP_BLENDING_NONE"}function cx(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=ix(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=rx(e),d=ax(e),u=K2(e),f=$2(r),p=s.createProgram();let g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(nr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(nr).join(`
`),m.length>0&&(m+=`
`)):(g=[wu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),m=[wu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?de.tonemapping_pars_fragment:"",e.toneMapping!==Si?q2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,X2("linearToOutputTexel",e.outputColorSpace),Z2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(nr).join(`
`)),o=Wc(o),o=yu(o,e),o=Eu(o,e),a=Wc(a),a=yu(a,e),a=Eu(a,e),o=bu(o),a=bu(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=_+g+o,S=_+m+a,v=vu(s,s.VERTEX_SHADER,x),w=vu(s,s.FRAGMENT_SHADER,S);s.attachShader(p,v),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(R){if(n.debug.checkShaderErrors){const N=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(v)||"",U=s.getShaderInfoLog(w)||"",I=N.trim(),G=F.trim(),K=U.trim();let H=!0,L=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,v,w);else{const z=Su(s,v,"vertex"),Y=Su(s,w,"fragment");ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+z+`
`+Y)}else I!==""?ie("WebGLProgram: Program Info Log:",I):(G===""||K==="")&&(L=!1);L&&(R.diagnostics={runnable:H,programLog:I,vertexShader:{log:G,prefix:g},fragmentShader:{log:K,prefix:m}})}s.deleteShader(v),s.deleteShader(w),M=new So(s,p),E=J2(s,p)}let M;this.getUniforms=function(){return M===void 0&&T(this),M};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,G2)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=H2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=w,this}let lx=0;class hx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new ux(t),e.set(t,i)),i}}class ux{constructor(t){this.id=lx++,this.code=t,this.usedTimes=0}}function fx(n){return n===is||n===Do||n===Lo}function dx(n,t,e,i,s,r){const o=new Nl,a=new hx,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,E,P,R,N,F){const U=R.fog,I=N.geometry,G=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?R.environment:null,K=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,H=t.get(M.envMap||G,K),L=u[M.type];let z=i.precision;M.precision!==null&&(z=i.getMaxPrecision(M.precision),z!==M.precision&&ie("WebGLProgram.getParameters:",M.precision,"not supported, using",z,"instead."));const Y=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,X=Y!==void 0?Y.length:0;let ot=0;I.morphAttributes.position!==void 0&&(ot=1),I.morphAttributes.normal!==void 0&&(ot=2),I.morphAttributes.color!==void 0&&(ot=3);let Et,W,rt,mt;if(L){const It=jn[L];Et=It.vertexShader,W=It.fragmentShader}else{Et=M.vertexShader,W=M.fragmentShader;const It=a.getVertexShaderStage(M),ge=a.getFragmentShaderStage(M);a.update(M,It,ge),rt=It.id,mt=ge.id}const At=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),pt=N.isInstancedMesh===!0,te=N.isBatchedMesh===!0,Ht=!!M.map,Ft=!!M.matcap,wt=!!H,$=wt&&H.isPMREMTexture===!0,Mt=!!M.aoMap,ft=!!M.lightMap,Rt=!!M.bumpMap&&M.wireframe===!1,gt=!!M.normalMap,Zt=!!M.displacementMap,Ot=!!M.emissiveMap,se=!!M.metalnessMap,ae=!!M.roughnessMap,xe=M.anisotropy>0,D=M.clearcoat>0,ht=M.diffuseRoughness>0,yt=M.dispersion>0,qt=M.retroreflectivity>0,at=M.iridescence>0,$t=M.sheen>0,Ct=M.transmission>0,Pt=xe&&!!M.anisotropyMap,C=D&&!!M.clearcoatMap,y=D&&!!M.clearcoatNormalMap,V=D&&!!M.clearcoatRoughnessMap,lt=ht&&!!M.diffuseRoughnessMap,it=at&&!!M.iridescenceMap,xt=at&&!!M.iridescenceThicknessMap,vt=$t&&!!M.sheenColorMap,J=$t&&!!M.sheenRoughnessMap,Q=!!M.specularMap,dt=!!M.specularColorMap,O=!!M.specularIntensityMap,st=Ct&&!!M.transmissionMap,tt=Ct&&!!M.thicknessMap,_t=!!M.gradientMap,bt=!!M.alphaMap,nt=M.alphaTest>0,Tt=!!M.alphaHash,kt=!!M.extensions;let ct=Si;M.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(ct=n.toneMapping);const Vt=$?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Qt={shaderID:L,shaderType:M.type,shaderName:M.name,vertexShader:Et,fragmentShader:W,defines:M.defines,customVertexShaderID:rt,customFragmentShaderID:mt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:z,batching:te,batchingColor:te&&N._colorsTexture!==null,instancing:pt,instancingColor:pt&&N.instanceColor!==null,instancingMorph:pt&&N.morphTexture!==null,outputColorSpace:At===null?n.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Ht,matcap:Ft,envMap:wt,envMapMode:wt&&H.mapping,envMapPMREM:$,envMapMaxLod:$?Vt.length-1:null,envMapSize:$?Vt[0].width:null,aoMap:Mt,lightMap:ft,bumpMap:Rt,normalMap:gt,displacementMap:Zt,emissiveMap:Ot,normalMapObjectSpace:gt&&M.normalMapType===op,normalMapTangentSpace:gt&&M.normalMapType===Io,packedNormalMap:gt&&M.normalMapType===Io&&fx(M.normalMap.format),metalnessMap:se,roughnessMap:ae,anisotropy:xe,anisotropyMap:Pt,clearcoat:D,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:V,diffuseRoughness:ht,diffuseRoughnessMap:lt,dispersion:yt,retroreflection:qt,iridescence:at,iridescenceMap:it,iridescenceThicknessMap:xt,sheen:$t,sheenColorMap:vt,sheenRoughnessMap:J,specularMap:Q,specularColorMap:dt,specularIntensityMap:O,transmission:Ct,transmissionMap:st,thicknessMap:tt,gradientMap:_t,opaque:M.transparent===!1&&M.blending===cr&&M.alphaToCoverage===!1,alphaMap:bt,alphaTest:nt,alphaHash:Tt,combine:M.combine,mapUv:Ht&&f(M.map.channel),aoMapUv:Mt&&f(M.aoMap.channel),lightMapUv:ft&&f(M.lightMap.channel),bumpMapUv:Rt&&f(M.bumpMap.channel),normalMapUv:gt&&f(M.normalMap.channel),displacementMapUv:Zt&&f(M.displacementMap.channel),emissiveMapUv:Ot&&f(M.emissiveMap.channel),metalnessMapUv:se&&f(M.metalnessMap.channel),roughnessMapUv:ae&&f(M.roughnessMap.channel),anisotropyMapUv:Pt&&f(M.anisotropyMap.channel),clearcoatMapUv:C&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&f(M.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(M.sheenRoughnessMap.channel),specularMapUv:Q&&f(M.specularMap.channel),specularColorMapUv:dt&&f(M.specularColorMap.channel),specularIntensityMapUv:O&&f(M.specularIntensityMap.channel),transmissionMapUv:st&&f(M.transmissionMap.channel),thicknessMapUv:tt&&f(M.thicknessMap.channel),alphaMapUv:bt&&f(M.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(gt||xe),vertexNormals:!!I.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!I.attributes.uv&&(Ht||bt),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||I.attributes.normal===void 0&&gt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:St,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:ot,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:F.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,decodeVideoTexture:Ht&&M.map.isVideoTexture===!0&&Me.getTransfer(M.map.colorSpace)===Re,decodeVideoTextureEmissive:Ot&&M.emissiveMap.isVideoTexture===!0&&Me.getTransfer(M.emissiveMap.colorSpace)===Re,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Gn,flipSided:M.side===xn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:kt&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&M.extensions.multiDraw===!0||te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function g(M){const E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(const P in M.defines)E.push(P),E.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(m(E,M),_(E,M),E.push(n.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function m(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapPMREM),M.push(E.envMapMaxLod),M.push(E.envMapSize),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.diffuseRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.numSunLights),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numSunLightShadows),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.numLightProbeGrids),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function _(M,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function x(M){const E=u[M.type];let P;if(E){const R=jn[E];P=Li.clone(R.uniforms)}else P=M.uniforms;return P}function S(M,E){let P=h.get(E);return P!==void 0?++P.usedTimes:(P=new cx(n,E,M,s),c.push(P),h.set(E,P)),P}function v(M){if(--M.usedTimes===0){const E=c.indexOf(M);c[E]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function w(M){a.remove(M)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:x,acquireProgram:S,releaseProgram:v,releaseShaderCache:w,programs:c,dispose:T}}function px(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function mx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Tu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Au(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,g,m,_){let x=n[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:g,renderOrder:u.renderOrder,z:m,group:_},n[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=p,x.materialVariant=o(u),x.groupOrder=g,x.renderOrder=u.renderOrder,x.z=m,x.group=_),t++,x}function l(u,f,p,g,m,_,x){x.reversedDepth===!0&&(m=-m);const S=a(u,f,p,g,m,_);p.transmission>0?i.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(u,f,p,g,m,_){const x=a(u,f,p,g,m,_);p.transmission>0?i.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,f){e.length>1&&e.sort(u||mx),i.length>1&&i.sort(f||Tu),s.length>1&&s.sort(f||Tu)}function d(){for(let u=t,f=n.length;u<f;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function gx(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Au,n.set(i,[o])):s>=r.length?(o=new Au,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function _x(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new b,color:new jt};break;case"SpotLight":e={position:new b,direction:new b,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new b,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new b,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new b,halfWidth:new b,halfHeight:new b};break}return n[t.id]=e,e}}}function xx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let vx=0;function Mx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Sx(n){const t=new _x,e=xx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new b);const s=new b,r=new Jt,o=new Jt;function a(c){let h=0,d=0,u=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let f=0,p=0,g=0,m=0,_=0,x=0,S=0,v=0,w=0,T=0,M=0,E=0,P=0,R=0;c.sort(Mx);for(let F=0,U=c.length;F<U;F++){const I=c[F],G=I.color,K=I.intensity,H=I.distance;let L=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===is?L=I.shadow.map.texture:L=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=G.r*K,d+=G.g*K,u+=G.b*K;else if(I.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(I.sh.coefficients[z],K);R++}else if(I.isSunLight){const z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Y=I.shadow,X=e.get(I);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[p]=X,i.sunShadowMap[p]=L;const ot=Y.getViewportCount();for(let Et=0;Et<ot;Et++)i.sunShadowMatrix[g+Et]=Y.getMatrix(Et),i.sunShadowCascade[g+Et]=Y._cascadeData[Et];g+=ot,p++}i.sun[f]=z,f++}else if(I.isDirectionalLight){const z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Y=I.shadow,X=e.get(I);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,i.directionalShadow[m]=X,i.directionalShadowMap[m]=L,i.directionalShadowMatrix[m]=I.shadow.matrix,w++}i.directional[m]=z,m++}else if(I.isSpotLight){const z=t.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(G).multiplyScalar(K),z.distance=H,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,i.spot[x]=z;const Y=I.shadow;if(I.map&&(i.spotLightMap[E]=I.map,E++,Y.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[x]=Y.matrix,I.castShadow){const X=e.get(I);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,i.spotShadow[x]=X,i.spotShadowMap[x]=L,M++}x++}else if(I.isRectAreaLight){const z=t.get(I);z.color.copy(G).multiplyScalar(K),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),i.rectArea[S]=z,S++}else if(I.isPointLight){const z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){const Y=I.shadow,X=e.get(I);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,X.shadowCameraNear=Y.camera.near,X.shadowCameraFar=Y.camera.far,i.pointShadow[_]=X,i.pointShadowMap[_]=L,i.pointShadowMatrix[_]=I.shadow.matrix,T++}i.point[_]=z,_++}else if(I.isHemisphereLight){const z=t.get(I);z.skyColor.copy(I.color).multiplyScalar(K),z.groundColor.copy(I.groundColor).multiplyScalar(K),i.hemi[v]=z,v++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Bt.LTC_FLOAT_1,i.rectAreaLTC2=Bt.LTC_FLOAT_2):(i.rectAreaLTC1=Bt.LTC_HALF_1,i.rectAreaLTC2=Bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const N=i.hash;(N.sunLength!==f||N.directionalLength!==m||N.pointLength!==_||N.spotLength!==x||N.rectAreaLength!==S||N.hemiLength!==v||N.numSunShadows!==p||N.numDirectionalShadows!==w||N.numPointShadows!==T||N.numSpotShadows!==M||N.numSpotMaps!==E||N.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=m,i.spot.length=x,i.rectArea.length=S,i.point.length=_,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+E-P,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,N.sunLength=f,N.directionalLength=m,N.pointLength=_,N.spotLength=x,N.rectAreaLength=S,N.hemiLength=v,N.numSunShadows=p,N.numDirectionalShadows=w,N.numPointShadows=T,N.numSpotShadows=M,N.numSpotMaps=E,N.numLightProbes=R,i.version=vx++)}function l(c,h){let d=0,u=0,f=0,p=0,g=0,m=0;const _=h.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){const v=c[x];if(v.isSunLight){const w=i.sun[d];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(_),d++}else if(v.isDirectionalLight){const w=i.directional[u];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(_),u++}else if(v.isSpotLight){const w=i.spot[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(_),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(_),p++}else if(v.isRectAreaLight){const w=i.rectArea[g];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(_),o.identity(),r.copy(v.matrixWorld),r.premultiply(_),o.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const w=i.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(_),f++}else if(v.isHemisphereLight){const w=i.hemi[m];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:i}}function Ru(n){const t=new Sx(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function yx(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Ru(n),t.set(s,[a])):r>=o.length?(a=new Ru(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const Ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,wx=[new b(1,0,0),new b(-1,0,0),new b(0,1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1)],Tx=[new b(0,-1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1),new b(0,-1,0),new b(0,-1,0)],Cu=new Jt,Ks=new b,Fa=new b;function Ax(n,t,e){let i=new Mr;const s=new ut,r=new ut,o=new Be,a=new Om,l=new zm,c={},h=e.maxTextureSize,d={[es]:xn,[xn]:es,[Gn]:Gn},u=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Ex,fragmentShader:bx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new De;p.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new we(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let _=this.type;this.render=function(T,M,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===G0&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ar);const P=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),F=n.state;F.setBlending(mn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const U=_!==this.type;U&&M.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(G=>G.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,G=T.length;I<G;I++){const K=T[I],H=K.shadow;if(H===void 0){ie("WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const L=H.getFrameExtents();s.multiply(L),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/L.x),s.x=r.x*L.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/L.y),s.y=r.y*L.y,H.mapSize.y=r.y));const z=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=z,H.map===null||U===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===js){if(K.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new un(s.x,s.y,{format:is,type:fn,minFilter:Ke,magFilter:Ke,generateMipmaps:!1}),H.map.texture.name=K.name+".shadowMap",H.map.depthTexture=new ss(s.x,s.y,In),H.map.depthTexture.name=K.name+".shadowMapDepth",H.map.depthTexture.format=Fi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ve,H.map.depthTexture.magFilter=Ve}else K.isPointLight?(H.map=new jo(s.x),H.map.depthTexture=new id(s.x,ii)):(H.map=new un(s.x,s.y),H.map.depthTexture=new ss(s.x,s.y,ii)),H.map.depthTexture.name=K.name+".shadowMap",H.map.depthTexture.format=Fi,this.type===ar?(H.map.depthTexture.compareFunction=z?Xf:Wf,H.map.depthTexture.minFilter=Ke,H.map.depthTexture.magFilter=Ke):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ve,H.map.depthTexture.magFilter=Ve);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);const Y=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();K.isPointLight!==!0&&H.updateMatrices(K,E);const X=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:E.layers;for(let ot=0;ot<Y;ot++){const Et=H.getCamera(ot);if(K.isPointLight){const W=H.camera,rt=H.matrix,mt=K.distance||W.far;mt!==W.far&&(W.far=mt,W.updateProjectionMatrix()),Ks.setFromMatrixPosition(K.matrixWorld),W.position.copy(Ks),Fa.copy(W.position),Fa.add(wx[ot]),W.up.copy(Tx[ot]),W.lookAt(Fa),W.updateMatrixWorld(),rt.makeTranslation(-Ks.x,-Ks.y,-Ks.z),Cu.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Cu,W.coordinateSystem,W.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,ot),n.clear();else{ot===0&&(n.setRenderTarget(H.map),n.clear());const W=H.getViewport(ot);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),F.viewport(o)}i=H.getFrustum(ot),v(M,E,Et,K,X,this.type)}H.isPointLightShadow!==!0&&this.type===js&&x(H,E),H.needsUpdate=!1}_=this.type,m.needsUpdate=!1,n.setRenderTarget(P,R,N)};function x(T,M){const E=t.update(g);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new un(s.x,s.y,{format:is,type:fn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(M,null,E,u,g,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(M,null,E,f,g,null)}function S(T,M,E,P){let R=null;const N=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)R=N;else if(R=E.isPointLight===!0?l:a,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const F=R.uuid,U=M.uuid;let I=c[F];I===void 0&&(I={},c[F]=I);let G=I[U];G===void 0&&(G=R.clone(),I[U]=G,M.addEventListener("dispose",w)),R=G}if(R.visible=M.visible,R.wireframe=M.wireframe,P===js?R.side=M.shadowSide!==null?M.shadowSide:M.side:R.side=M.shadowSide!==null?M.shadowSide:d[M.side],R.alphaMap=M.alphaMap,R.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,R.map=M.map,R.clipShadows=M.clipShadows,R.clippingPlanes=M.clippingPlanes,R.clipIntersection=M.clipIntersection,R.displacementMap=M.displacementMap,R.displacementScale=M.displacementScale,R.displacementBias=M.displacementBias,R.wireframeLinewidth=M.wireframeLinewidth,R.linewidth=M.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const F=n.properties.get(R);F.light=E}return R}function v(T,M,E,P,R,N){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===js)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);const I=t.update(T),G=T.material;if(Array.isArray(G)){const K=I.groups;for(let H=0,L=K.length;H<L;H++){const z=K[H],Y=G[z.materialIndex];if(Y&&Y.visible){const X=S(T,Y,P,N);T.onBeforeShadow(n,T,M,E,I,X,z),n.renderBufferDirect(E,null,I,X,T,z),T.onAfterShadow(n,T,M,E,I,X,z)}}}else if(G.visible){const K=S(T,G,P,N);T.onBeforeShadow(n,T,M,E,I,K,null),n.renderBufferDirect(E,null,I,K,T,null),T.onAfterShadow(n,T,M,E,I,K,null)}}const U=T.children;for(let I=0,G=U.length;I<G;I++)v(U[I],M,E,P,R,N)}function w(T){T.target.removeEventListener("dispose",w);for(const E in c){const P=c[E],R=T.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function Rx(n,t){function e(){let O=!1;const st=new Be;let tt=null;const _t=new Be(0,0,0,0);return{setMask:function(bt){tt!==bt&&!O&&(n.colorMask(bt,bt,bt,bt),tt=bt)},setLocked:function(bt){O=bt},setClear:function(bt,nt,Tt,kt,ct){ct===!0&&(bt*=kt,nt*=kt,Tt*=kt),st.set(bt,nt,Tt,kt),_t.equals(st)===!1&&(n.clearColor(bt,nt,Tt,kt),_t.copy(st))},reset:function(){O=!1,tt=null,_t.set(-1,0,0,0)}}}function i(){let O=!1,st=!1,tt=null,_t=null,bt=null;return{setReversed:function(nt){if(st!==nt){const Tt=t.get("EXT_clip_control");nt?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),st=nt;const kt=bt;bt=null,this.setClear(kt)}},getReversed:function(){return st},setTest:function(nt){nt?St(n.DEPTH_TEST):pt(n.DEPTH_TEST)},setMask:function(nt){tt!==nt&&!O&&(n.depthMask(nt),tt=nt)},setFunc:function(nt){if(st&&(nt=_p[nt]),_t!==nt){switch(nt){case ec:n.depthFunc(n.NEVER);break;case nc:n.depthFunc(n.ALWAYS);break;case ic:n.depthFunc(n.LESS);break;case gr:n.depthFunc(n.LEQUAL);break;case sc:n.depthFunc(n.EQUAL);break;case rc:n.depthFunc(n.GEQUAL);break;case oc:n.depthFunc(n.GREATER);break;case ac:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_t=nt}},setLocked:function(nt){O=nt},setClear:function(nt){bt!==nt&&(bt=nt,st&&(nt=1-nt),n.clearDepth(nt))},reset:function(){O=!1,tt=null,_t=null,bt=null,st=!1}}}function s(){let O=!1,st=null,tt=null,_t=null,bt=null,nt=null,Tt=null,kt=null,ct=null;return{setTest:function(Vt){O||(Vt?St(n.STENCIL_TEST):pt(n.STENCIL_TEST))},setMask:function(Vt){st!==Vt&&!O&&(n.stencilMask(Vt),st=Vt)},setFunc:function(Vt,Qt,It){(tt!==Vt||_t!==Qt||bt!==It)&&(n.stencilFunc(Vt,Qt,It),tt=Vt,_t=Qt,bt=It)},setOp:function(Vt,Qt,It){(nt!==Vt||Tt!==Qt||kt!==It)&&(n.stencilOp(Vt,Qt,It),nt=Vt,Tt=Qt,kt=It)},setLocked:function(Vt){O=Vt},setClear:function(Vt){ct!==Vt&&(n.clearStencil(Vt),ct=Vt)},reset:function(){O=!1,st=null,tt=null,_t=null,bt=null,nt=null,Tt=null,kt=null,ct=null}}}const r=new e,o=new i,a=new s;let l={};const c=new WeakMap;let h={},d={},u={},f=new WeakMap,p=[],g=null,m=!1,_=null,x=null,S=null,v=null,w=null,T=null,M=null,E=new jt(0,0,0),P=0,R=!1,N=null,F=null,U=null,I=null,G=null;const K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,L=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(z)[1]),H=L>=1):z.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),H=L>=2);let Y=null,X={};const ot=n.getParameter(n.SCISSOR_BOX),Et=n.getParameter(n.VIEWPORT),W=new Be().fromArray(ot),rt=new Be().fromArray(Et);function mt(O,st,tt,_t){const bt=new Uint8Array(4),nt=n.createTexture();n.bindTexture(O,nt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Tt=0;Tt<tt;Tt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,_t,0,n.RGBA,n.UNSIGNED_BYTE,bt):n.texImage2D(st+Tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,bt);return nt}const At={};At[n.TEXTURE_2D]=mt(n.TEXTURE_2D,n.TEXTURE_2D,1),At[n.TEXTURE_CUBE_MAP]=mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[n.TEXTURE_2D_ARRAY]=mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),At[n.TEXTURE_3D]=mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),St(n.DEPTH_TEST),o.setFunc(gr),Rt(!1),gt(vh),St(n.CULL_FACE),Mt(mn);function St(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function pt(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function te(O,st){return u[O]!==st?(n.bindFramebuffer(O,st),u[O]=st,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=st),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=st),!0):!1}function Ht(O,st){let tt=p,_t=!1;if(O){tt=f.get(st),tt===void 0&&(tt=[],f.set(st,tt));const bt=O.textures;if(tt.length!==bt.length||tt[0]!==n.COLOR_ATTACHMENT0){for(let nt=0,Tt=bt.length;nt<Tt;nt++)tt[nt]=n.COLOR_ATTACHMENT0+nt;tt.length=bt.length,_t=!0}}else tt[0]!==n.BACK&&(tt[0]=n.BACK,_t=!0);_t&&n.drawBuffers(tt)}function Ft(O){return g!==O?(n.useProgram(O),g=O,!0):!1}const wt={[ti]:n.FUNC_ADD,[H0]:n.FUNC_SUBTRACT,[V0]:n.FUNC_REVERSE_SUBTRACT};wt[W0]=n.MIN,wt[X0]=n.MAX;const $={[tr]:n.ZERO,[Y0]:n.ONE,[q0]:n.SRC_COLOR,[If]:n.SRC_ALPHA,[J0]:n.SRC_ALPHA_SATURATE,[tc]:n.DST_COLOR,[ja]:n.DST_ALPHA,[Z0]:n.ONE_MINUS_SRC_COLOR,[Nf]:n.ONE_MINUS_SRC_ALPHA,[$0]:n.ONE_MINUS_DST_COLOR,[K0]:n.ONE_MINUS_DST_ALPHA,[Q0]:n.CONSTANT_COLOR,[j0]:n.ONE_MINUS_CONSTANT_COLOR,[tp]:n.CONSTANT_ALPHA,[ep]:n.ONE_MINUS_CONSTANT_ALPHA};function Mt(O,st,tt,_t,bt,nt,Tt,kt,ct,Vt){if(O===mn){m===!0&&(pt(n.BLEND),m=!1);return}if(m===!1&&(St(n.BLEND),m=!0),O!==Lf){if(O!==_||Vt!==R){if((x!==ti||w!==ti)&&(n.blendEquation(n.FUNC_ADD),x=ti,w=ti),Vt)switch(O){case cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mh:n.blendFunc(n.ONE,n.ONE);break;case Sh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ye("WebGLState: Invalid blending: ",O);break}else switch(O){case cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Sh:ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yh:ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ye("WebGLState: Invalid blending: ",O);break}S=null,v=null,T=null,M=null,E.set(0,0,0),P=0,_=O,R=Vt}return}bt=bt||st,nt=nt||tt,Tt=Tt||_t,(st!==x||bt!==w)&&(n.blendEquationSeparate(wt[st],wt[bt]),x=st,w=bt),(tt!==S||_t!==v||nt!==T||Tt!==M)&&(n.blendFuncSeparate($[tt],$[_t],$[nt],$[Tt]),S=tt,v=_t,T=nt,M=Tt),(kt.equals(E)===!1||ct!==P)&&(n.blendColor(kt.r,kt.g,kt.b,ct),E.copy(kt),P=ct),_=O,R=!1}function ft(O,st){O.side===Gn?pt(n.CULL_FACE):St(n.CULL_FACE);let tt=O.side===xn;st&&(tt=!tt),Rt(tt),O.blending===cr&&O.transparent===!1?Mt(mn):Mt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const _t=O.stencilWrite;a.setTest(_t),_t&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ot(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?St(n.SAMPLE_ALPHA_TO_COVERAGE):pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(O){N!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),N=O)}function gt(O){O!==B0?(St(n.CULL_FACE),O!==F&&(O===vh?n.cullFace(n.BACK):O===k0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pt(n.CULL_FACE),F=O}function Zt(O){O!==U&&(H&&n.lineWidth(O),U=O)}function Ot(O,st,tt){O?(St(n.POLYGON_OFFSET_FILL),(I!==st||G!==tt)&&(I=st,G=tt,o.getReversed()&&(st=-st,tt=-tt),n.polygonOffset(st,tt))):pt(n.POLYGON_OFFSET_FILL)}function se(O){O?St(n.SCISSOR_TEST):pt(n.SCISSOR_TEST)}function ae(O){O===void 0&&(O=n.TEXTURE0+K-1),Y!==O&&(n.activeTexture(O),Y=O)}function xe(O,st,tt){tt===void 0&&(Y===null?tt=n.TEXTURE0+K-1:tt=Y);let _t=X[tt];_t===void 0&&(_t={type:void 0,texture:void 0},X[tt]=_t),(_t.type!==O||_t.texture!==st)&&(Y!==tt&&(n.activeTexture(tt),Y=tt),n.bindTexture(O,st||At[O]),_t.type=O,_t.texture=st)}function D(){const O=X[Y];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ht(){try{n.compressedTexImage2D(...arguments)}catch(O){ye("WebGLState:",O)}}function yt(){try{n.compressedTexImage3D(...arguments)}catch(O){ye("WebGLState:",O)}}function qt(){try{n.texSubImage2D(...arguments)}catch(O){ye("WebGLState:",O)}}function at(){try{n.texSubImage3D(...arguments)}catch(O){ye("WebGLState:",O)}}function $t(){try{n.compressedTexSubImage2D(...arguments)}catch(O){ye("WebGLState:",O)}}function Ct(){try{n.compressedTexSubImage3D(...arguments)}catch(O){ye("WebGLState:",O)}}function Pt(){try{n.texStorage2D(...arguments)}catch(O){ye("WebGLState:",O)}}function C(){try{n.texStorage3D(...arguments)}catch(O){ye("WebGLState:",O)}}function y(){try{n.texImage2D(...arguments)}catch(O){ye("WebGLState:",O)}}function V(){try{n.texImage3D(...arguments)}catch(O){ye("WebGLState:",O)}}function lt(O){return d[O]!==void 0?d[O]:n.getParameter(O)}function it(O,st){d[O]!==st&&(n.pixelStorei(O,st),d[O]=st)}function xt(O){W.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),W.copy(O))}function vt(O){rt.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),rt.copy(O))}function J(O,st){let tt=c.get(st);tt===void 0&&(tt=new WeakMap,c.set(st,tt));let _t=tt.get(O);_t===void 0&&(_t=n.getUniformBlockIndex(st,O.name),n.uniformBlockBinding(st,_t,_t),tt.set(O,_t))}function Q(O,st,tt){const bt=c.get(st).get(O);l[bt]!==tt&&(n.bindBufferBase(n.UNIFORM_BUFFER,bt,tt),l[bt]=tt)}function dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},Y=null,X={},u={},l={},f=new WeakMap,p=[],g=null,m=!1,_=null,x=null,S=null,v=null,w=null,T=null,M=null,E=new jt(0,0,0),P=0,R=!1,N=null,F=null,U=null,I=null,G=null,W.set(0,0,n.canvas.width,n.canvas.height),rt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:St,disable:pt,bindFramebuffer:te,drawBuffers:Ht,useProgram:Ft,setBlending:Mt,setMaterial:ft,setFlipSided:Rt,setCullFace:gt,setLineWidth:Zt,setPolygonOffset:Ot,setScissorTest:se,activeTexture:ae,bindTexture:xe,unbindTexture:D,compressedTexImage2D:ht,compressedTexImage3D:yt,texImage2D:y,texImage3D:V,pixelStorei:it,getParameter:lt,updateUBOMapping:J,uniformBlockBinding:Q,texStorage2D:Pt,texStorage3D:C,texSubImage2D:qt,texSubImage3D:at,compressedTexSubImage2D:$t,compressedTexSubImage3D:Ct,scissor:xt,viewport:vt,reset:dt}}function Cx(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,d=new Set;let u;const f=new WeakMap,p=new Set,g=new FinalizationRegistry(C=>p.delete(C));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,y){return m?new OffscreenCanvas(C,y):Uo("canvas")}function x(C,y,V){let lt=1;const it=Pt(C);if((it.width>V||it.height>V)&&(lt=V/Math.max(it.width,it.height)),lt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const xt=Math.floor(lt*it.width),vt=Math.floor(lt*it.height);u===void 0&&(u=_(xt,vt));const J=y?_(xt,vt):u;return J.width=xt,J.height=vt,J.getContext("2d").drawImage(C,0,0,xt,vt),ie("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+xt+"x"+vt+")."),J}else return"data"in C&&ie("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function S(C){return C.generateMipmaps}function v(C){n.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(C,y,V,lt,it,xt=!1){if(C!==null){if(n[C]!==void 0)return n[C];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let vt;lt&&(vt=t.get("EXT_texture_norm16"),vt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=y;if(y===n.RED&&(V===n.FLOAT&&(J=n.R32F),V===n.HALF_FLOAT&&(J=n.R16F),V===n.UNSIGNED_BYTE&&(J=n.R8),V===n.UNSIGNED_SHORT&&vt&&(J=vt.R16_EXT),V===n.SHORT&&vt&&(J=vt.R16_SNORM_EXT)),y===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.R8UI),V===n.UNSIGNED_SHORT&&(J=n.R16UI),V===n.UNSIGNED_INT&&(J=n.R32UI),V===n.BYTE&&(J=n.R8I),V===n.SHORT&&(J=n.R16I),V===n.INT&&(J=n.R32I)),y===n.RG&&(V===n.FLOAT&&(J=n.RG32F),V===n.HALF_FLOAT&&(J=n.RG16F),V===n.UNSIGNED_BYTE&&(J=n.RG8),V===n.UNSIGNED_SHORT&&vt&&(J=vt.RG16_EXT),V===n.SHORT&&vt&&(J=vt.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RG8UI),V===n.UNSIGNED_SHORT&&(J=n.RG16UI),V===n.UNSIGNED_INT&&(J=n.RG32UI),V===n.BYTE&&(J=n.RG8I),V===n.SHORT&&(J=n.RG16I),V===n.INT&&(J=n.RG32I)),y===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RGB8UI),V===n.UNSIGNED_SHORT&&(J=n.RGB16UI),V===n.UNSIGNED_INT&&(J=n.RGB32UI),V===n.BYTE&&(J=n.RGB8I),V===n.SHORT&&(J=n.RGB16I),V===n.INT&&(J=n.RGB32I)),y===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),V===n.UNSIGNED_INT&&(J=n.RGBA32UI),V===n.BYTE&&(J=n.RGBA8I),V===n.SHORT&&(J=n.RGBA16I),V===n.INT&&(J=n.RGBA32I)),y===n.RGB&&(V===n.UNSIGNED_SHORT&&vt&&(J=vt.RGB16_EXT),V===n.SHORT&&vt&&(J=vt.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),y===n.RGBA){const Q=xt?No:Me.getTransfer(it);V===n.FLOAT&&(J=n.RGBA32F),V===n.HALF_FLOAT&&(J=n.RGBA16F),V===n.UNSIGNED_BYTE&&(J=Q===Re?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&vt&&(J=vt.RGBA16_EXT),V===n.SHORT&&vt&&(J=vt.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function M(C,y){let V;return C?y===null||y===ii||y===ns?V=n.DEPTH24_STENCIL8:y===In?V=n.DEPTH32F_STENCIL8:y===xr&&(V=n.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ii||y===ns?V=n.DEPTH_COMPONENT24:y===In?V=n.DEPTH_COMPONENT32F:y===xr&&(V=n.DEPTH_COMPONENT16),V}function E(C,y){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ve&&C.minFilter!==Ke?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function P(C){const y=new WeakRef(C);i.get(C).__ref=y,p.add(y),g.register(C,y,y)}function R(C){const y=i.get(C).__ref;y!==void 0&&(p.delete(y),g.unregister(y))}function N(C){U(C.target)}function F(C){I(C.target)}function U(C){C.removeEventListener("dispose",N),R(C),K(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function I(C){C.removeEventListener("dispose",F),R(C),L(C)}function G(){for(const C of p){const y=C.deref();y!==void 0&&(y.isRenderTarget===!0?I(y):U(y))}p.clear(),d.clear()}function K(C){const y=i.get(C);if(y.__webglInit===void 0)return;const V=C.source,lt=f.get(V);if(lt){const it=lt[y.__cacheKey];it.usedTimes--,it.usedTimes===0&&H(C),Object.keys(lt).length===0&&f.delete(V)}i.remove(C)}function H(C){const y=i.get(C);n.deleteTexture(y.__webglTexture);const V=C.source,lt=f.get(V);delete lt[y.__cacheKey],o.memory.textures--}function L(C){const y=i.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();const V=C.depthTexture;if(V&&V.renderTarget===C&&U(V),C.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(y.__webglFramebuffer[it]))for(let xt=0;xt<y.__webglFramebuffer[it].length;xt++)n.deleteFramebuffer(y.__webglFramebuffer[it][xt]);else n.deleteFramebuffer(y.__webglFramebuffer[it]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[it])}else{if(Array.isArray(y.__webglFramebuffer))for(let it=0;it<y.__webglFramebuffer.length;it++)n.deleteFramebuffer(y.__webglFramebuffer[it]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let it=0;it<y.__webglColorRenderbuffer.length;it++)y.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[it]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const lt=C.textures;for(let it=0,xt=lt.length;it<xt;it++){const vt=i.get(lt[it]);vt.__webglTexture&&(n.deleteTexture(vt.__webglTexture),o.memory.textures--),i.remove(lt[it])}i.remove(C)}let z=0;function Y(){z=0}function X(){return z}function ot(C){z=C}function Et(){const C=z;return C>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,C}function W(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function rt(C,y){const V=i.get(C);if(C.isVideoTexture&&$t(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){const lt=C.image;if(lt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(V,C,y);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+y)}function mt(C,y){const V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ft(V,C,y);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+y)}function At(C,y){const V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ft(V,C,y);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+y)}function St(C,y){const V=i.get(C);if(C.version>0&&V.__version!==C.version){Rt(V,C,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+y)}const pt={[Ui]:n.REPEAT,[_i]:n.CLAMP_TO_EDGE,[cc]:n.MIRRORED_REPEAT},te={[Ve]:n.NEAREST,[sp]:n.NEAREST_MIPMAP_NEAREST,[Nr]:n.NEAREST_MIPMAP_LINEAR,[Ke]:n.LINEAR,[ca]:n.LINEAR_MIPMAP_NEAREST,[xi]:n.LINEAR_MIPMAP_LINEAR},Ht={[cp]:n.NEVER,[Yf]:n.ALWAYS,[lp]:n.LESS,[Wf]:n.LEQUAL,[hp]:n.EQUAL,[Xf]:n.GEQUAL,[up]:n.GREATER,[fp]:n.NOTEQUAL};function Ft(C,y){if(y.type===In&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Ke||y.magFilter===ca||y.magFilter===Nr||y.magFilter===xi||y.minFilter===Ke||y.minFilter===ca||y.minFilter===Nr||y.minFilter===xi)&&ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,pt[y.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,pt[y.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,pt[y.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,te[y.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,te[y.minFilter]),y.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Ht[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ve||y.minFilter!==Nr&&y.minFilter!==xi||y.type===In&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function wt(C,y){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",N),P(y));const lt=y.source;let it=f.get(lt);it===void 0&&(it={},f.set(lt,it));const xt=W(y);if(xt!==C.__cacheKey){it[xt]===void 0&&(it[xt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),it[xt].usedTimes++;const vt=it[C.__cacheKey];vt!==void 0&&(it[C.__cacheKey].usedTimes--,vt.usedTimes===0&&H(y)),C.__cacheKey=xt,C.__webglTexture=it[xt].texture}return V}function $(C,y,V){return Math.floor(Math.floor(C/V)/y)}function Mt(C,y,V,lt){const xt=C.updateRanges;if(xt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,V,lt,y.data);else{xt.sort((O,st)=>O.start-st.start);let vt=0;for(let O=1;O<xt.length;O++){const st=xt[vt],tt=xt[O],_t=st.start+st.count,bt=$(tt.start,y.width,4),nt=$(st.start,y.width,4);tt.start<=_t+1&&bt===nt&&$(tt.start+tt.count-1,y.width,4)===bt?st.count=Math.max(st.count,tt.start+tt.count-st.start):(++vt,xt[vt]=tt)}xt.length=vt+1;const J=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let O=0,st=xt.length;O<st;O++){const tt=xt[O],_t=Math.floor(tt.start/4),bt=Math.ceil(tt.count/4),nt=_t%y.width,Tt=Math.floor(_t/y.width),kt=bt,ct=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(n.TEXTURE_2D,0,nt,Tt,kt,ct,V,lt,y.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,dt)}}function ft(C,y,V){let lt=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(lt=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(lt=n.TEXTURE_3D);const it=wt(C,y),xt=y.source;e.bindTexture(lt,C.__webglTexture,n.TEXTURE0+V);const vt=i.get(xt);if(xt.version!==vt.__version||it===!0){if(e.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const ct=Me.getPrimaries(Me.workingColorSpace),Vt=y.colorSpace===gi?null:Me.getPrimaries(y.colorSpace),Qt=y.colorSpace===gi||ct===Vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=x(y.image,!1,s.maxTextureSize);Q=Ct(y,Q);const dt=r.convert(y.format,y.colorSpace),O=r.convert(y.type);let st=T(y.internalFormat,dt,O,y.normalized,y.colorSpace,y.isVideoTexture);Ft(lt,y);let tt;const _t=y.mipmaps,bt=y.isVideoTexture!==!0,nt=vt.__version===void 0||it===!0,Tt=xt.dataReady,kt=E(y,Q);if(y.isDepthTexture)st=M(y.format===vi,y.type),nt&&(bt?e.texStorage2D(n.TEXTURE_2D,1,st,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,st,Q.width,Q.height,0,dt,O,null));else if(y.isDataTexture)if(_t.length>0){bt&&nt&&e.texStorage2D(n.TEXTURE_2D,kt,st,_t[0].width,_t[0].height);for(let ct=0,Vt=_t.length;ct<Vt;ct++)tt=_t[ct],bt?Tt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,tt.width,tt.height,dt,O,tt.data):e.texImage2D(n.TEXTURE_2D,ct,st,tt.width,tt.height,0,dt,O,tt.data);y.generateMipmaps=!1}else bt?(nt&&e.texStorage2D(n.TEXTURE_2D,kt,st,Q.width,Q.height),Tt&&Mt(y,Q,dt,O)):e.texImage2D(n.TEXTURE_2D,0,st,Q.width,Q.height,0,dt,O,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){bt&&nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,st,_t[0].width,_t[0].height,Q.depth);for(let ct=0,Vt=_t.length;ct<Vt;ct++)if(tt=_t[ct],y.format!==Pn)if(dt!==null)if(bt){if(Tt)if(y.layerUpdates.size>0){const Qt=cu(tt.width,tt.height,y.format,y.type);for(const It of y.layerUpdates){const ge=tt.data.subarray(It*Qt/tt.data.BYTES_PER_ELEMENT,(It+1)*Qt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,It,tt.width,tt.height,1,dt,ge)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,tt.width,tt.height,Q.depth,dt,tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,st,tt.width,tt.height,Q.depth,0,tt.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Tt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,tt.width,tt.height,Q.depth,dt,O,tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,st,tt.width,tt.height,Q.depth,0,dt,O,tt.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{bt&&nt&&e.texStorage2D(n.TEXTURE_2D,kt,st,_t[0].width,_t[0].height);for(let ct=0,Vt=_t.length;ct<Vt;ct++)tt=_t[ct],y.format!==Pn?dt!==null?bt?Tt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,tt.width,tt.height,dt,tt.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,st,tt.width,tt.height,0,tt.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Tt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,tt.width,tt.height,dt,O,tt.data):e.texImage2D(n.TEXTURE_2D,ct,st,tt.width,tt.height,0,dt,O,tt.data)}else if(y.isDataArrayTexture)if(bt){if(nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,st,Q.width,Q.height,Q.depth),Tt)if(y.layerUpdates.size>0){const ct=cu(Q.width,Q.height,y.format,y.type);for(const Vt of y.layerUpdates){const Qt=Q.data.subarray(Vt*ct/Q.data.BYTES_PER_ELEMENT,(Vt+1)*ct/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Vt,Q.width,Q.height,1,dt,O,Qt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,dt,O,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,st,Q.width,Q.height,Q.depth,0,dt,O,Q.data);else if(y.isData3DTexture)bt?(nt&&e.texStorage3D(n.TEXTURE_3D,kt,st,Q.width,Q.height,Q.depth),Tt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,dt,O,Q.data)):e.texImage3D(n.TEXTURE_3D,0,st,Q.width,Q.height,Q.depth,0,dt,O,Q.data);else if(y.isFramebufferTexture){if(nt)if(bt)e.texStorage2D(n.TEXTURE_2D,kt,st,Q.width,Q.height);else{let ct=Q.width,Vt=Q.height;for(let Qt=0;Qt<kt;Qt++)e.texImage2D(n.TEXTURE_2D,Qt,st,ct,Vt,0,dt,O,null),ct>>=1,Vt>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){const ct=n.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),Q.parentNode!==ct){ct.appendChild(Q),d.add(y),ct.onpaint=Vt=>{const Qt=Vt.changedElements;for(const It of d)Qt.includes(It.image)&&(It.needsUpdate=!0)},ct.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{const Qt=n.RGBA,It=n.RGBA,ge=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Qt,It,ge,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(_t.length>0){if(bt&&nt){const ct=Pt(_t[0]);e.texStorage2D(n.TEXTURE_2D,kt,st,ct.width,ct.height)}for(let ct=0,Vt=_t.length;ct<Vt;ct++)tt=_t[ct],bt?Tt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,dt,O,tt):e.texImage2D(n.TEXTURE_2D,ct,st,dt,O,tt);y.generateMipmaps=!1}else if(bt){if(nt){const ct=Pt(Q);e.texStorage2D(n.TEXTURE_2D,kt,st,ct.width,ct.height)}Tt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,O,Q)}else e.texImage2D(n.TEXTURE_2D,0,st,dt,O,Q);S(y)&&y.mipmapsAutoUpdate===!0&&v(lt),vt.__version=xt.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Rt(C,y,V){if(y.image.length!==6)return;const lt=wt(C,y),it=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+V);const xt=i.get(it);if(it.version!==xt.__version||lt===!0){e.activeTexture(n.TEXTURE0+V);const vt=Me.getPrimaries(Me.workingColorSpace),J=y.colorSpace===gi?null:Me.getPrimaries(y.colorSpace),Q=y.colorSpace===gi||vt===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const dt=y.isCompressedTexture||y.image[0].isCompressedTexture,O=y.image[0]&&y.image[0].isDataTexture,st=[];for(let It=0;It<6;It++)!dt&&!O?st[It]=x(y.image[It],!0,s.maxCubemapSize):st[It]=O?y.image[It].image:y.image[It],st[It]=Ct(y,st[It]);const tt=st[0],_t=r.convert(y.format,y.colorSpace),bt=r.convert(y.type);let nt=T(y.internalFormat,_t,bt,y.normalized,y.colorSpace);const Tt=y.isVideoTexture!==!0,kt=xt.__version===void 0||lt===!0,ct=it.dataReady;let Vt=E(y,tt);Ft(n.TEXTURE_CUBE_MAP,y);let Qt;if(y.isDepthTexture){if(nt=M(y.format===vi,y.type),kt)if(Tt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,nt,tt.width,tt.height);else for(let It=0;It<6;It++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,nt,tt.width,tt.height,0,_t,bt,null)}else if(dt){Tt&&kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Vt,nt,tt.width,tt.height);for(let It=0;It<6;It++){Qt=st[It].mipmaps;for(let ge=0;ge<Qt.length;ge++){const Ie=Qt[ge];y.format!==Pn?_t!==null?Tt?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,ge,0,0,Ie.width,Ie.height,_t,Ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,ge,nt,Ie.width,Ie.height,0,Ie.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,ge,0,0,Ie.width,Ie.height,_t,bt,Ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,ge,nt,Ie.width,Ie.height,0,_t,bt,Ie.data)}}}else{if(Qt=y.mipmaps,Tt&&kt){Qt.length>0&&Vt++;const It=Pt(st[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Vt,nt,It.width,It.height)}for(let It=0;It<6;It++)if(O){Tt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,st[It].width,st[It].height,_t,bt,st[It].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,nt,st[It].width,st[It].height,0,_t,bt,st[It].data);for(let ge=0;ge<Qt.length;ge++){const Gt=Qt[ge].image[It].image;Tt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,ge+1,0,0,Gt.width,Gt.height,_t,bt,Gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,ge+1,nt,Gt.width,Gt.height,0,_t,bt,Gt.data)}}else{Tt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,_t,bt,st[It]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,nt,_t,bt,st[It]);for(let ge=0;ge<Qt.length;ge++){const Ie=Qt[ge];Tt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,ge+1,0,0,_t,bt,Ie.image[It]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,ge+1,nt,_t,bt,Ie.image[It])}}}S(y)&&y.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),xt.__version=it.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function gt(C,y,V,lt,it,xt){const vt=r.convert(V.format,V.colorSpace),J=r.convert(V.type),Q=T(V.internalFormat,vt,J,V.normalized,V.colorSpace),dt=i.get(y),O=i.get(V);if(O.__renderTarget=y,!dt.__hasExternalTextures){const st=Math.max(1,y.width>>xt),tt=Math.max(1,y.height>>xt);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,xt,Q,st,tt,y.depth,0,vt,J,null):e.texImage2D(it,xt,Q,st,tt,0,vt,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),at(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,it,O.__webglTexture,0,qt(y)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,lt,it,O.__webglTexture,xt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Zt(C,y,V){if(n.bindRenderbuffer(n.RENDERBUFFER,C),y.depthBuffer){const lt=y.depthTexture,it=lt&&lt.isDepthTexture?lt.type:null,xt=M(y.stencilBuffer,it),vt=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;at(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt(y),xt,y.width,y.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt(y),xt,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,xt,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,C)}else{const lt=y.textures;for(let it=0;it<lt.length;it++){const xt=lt[it],vt=r.convert(xt.format,xt.colorSpace),J=r.convert(xt.type),Q=T(xt.internalFormat,vt,J,xt.normalized,xt.colorSpace);at(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt(y),Q,y.width,y.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt(y),Q,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Q,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ot(C,y,V){const lt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const it=i.get(y.depthTexture);it.__renderTarget=y;const xt=lt?y.depthTexture.image[0]:y.depthTexture.image;(!it.__webglTexture||xt.width!==y.width||xt.height!==y.height)&&(xt.width=y.width,xt.height=y.height,y.depthTexture.needsUpdate=!0),lt?St(y.depthTexture,0):rt(y.depthTexture,0);const vt=it.__webglTexture,J=qt(y),Q=lt?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,dt=y.depthTexture.format===vi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===Fi)at(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,Q,vt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,dt,Q,vt,0);else if(y.depthTexture.format===vi)at(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,Q,vt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,dt,Q,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(C){const y=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const lt=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),lt){const it=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,lt.removeEventListener("dispose",it)};lt.addEventListener("dispose",it),y.__depthDisposeCallback=it}y.__boundDepthTexture=lt}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(V)for(let lt=0;lt<6;lt++)Ot(y.__webglFramebuffer[lt],C,lt);else C.texture.mipmaps.length>0?Ot(y.__webglFramebuffer[0],C,0):Ot(y.__webglFramebuffer,C,0);else if(V){y.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[lt]),y.__webglDepthbuffer[lt]===void 0)y.__webglDepthbuffer[lt]=n.createRenderbuffer(),Zt(y.__webglDepthbuffer[lt],C,!1);else{const it=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=y.__webglDepthbuffer[lt];n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,xt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Zt(y.__webglDepthbuffer,C,!1);else{const it=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,xt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(C,y,V){const lt=i.get(C);y!==void 0&&gt(lt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&se(C)}function xe(C){const y=C.texture,V=i.get(C),lt=i.get(y);C.addEventListener("dispose",F),P(C);const it=C.textures,xt=C.isWebGLCubeRenderTarget===!0,vt=it.length>1;if(vt||(lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture()),lt.__version=y.version,o.memory.textures++),xt){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(y.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let Q=0;Q<y.mipmaps.length;Q++)V.__webglFramebuffer[J][Q]=n.createFramebuffer()}else V.__webglFramebuffer[J]=n.createFramebuffer()}else{if(y.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<y.mipmaps.length;J++)V.__webglFramebuffer[J]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(vt)for(let J=0,Q=it.length;J<Q;J++){const dt=i.get(it[J]);dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&at(C)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<it.length;J++){const Q=it[J];V.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[J]);const dt=r.convert(Q.format,Q.colorSpace),O=r.convert(Q.type),st=T(Q.internalFormat,dt,O,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),tt=qt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,st,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,V.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Zt(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xt){e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture),Ft(n.TEXTURE_CUBE_MAP,y);for(let J=0;J<6;J++)if(y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)gt(V.__webglFramebuffer[J][Q],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else gt(V.__webglFramebuffer[J],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);S(y)?v(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let J=0,Q=it.length;J<Q;J++){const dt=it[J],O=i.get(dt);let st=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(st=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,O.__webglTexture),Ft(st,dt),gt(V.__webglFramebuffer,C,dt,n.COLOR_ATTACHMENT0+J,st,0),S(dt)&&v(st)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,lt.__webglTexture),Ft(J,y),y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)gt(V.__webglFramebuffer[Q],C,y,n.COLOR_ATTACHMENT0,J,Q);else gt(V.__webglFramebuffer,C,y,n.COLOR_ATTACHMENT0,J,0);S(y)?v(J):y.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&se(C)}function D(C){const y=C.textures;for(let V=0,lt=y.length;V<lt;V++){const it=y[V];if(S(it)&&it.mipmapsAutoUpdate===!0){const xt=w(C),vt=i.get(it).__webglTexture;e.bindTexture(xt,vt),v(xt),e.unbindTexture()}}}const ht=[];function yt(C){if(C.samples>0){if(at(C)===!1){const y=C.textures,V=C.width,lt=C.height;let it=n.COLOR_BUFFER_BIT;const xt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=i.get(C),J=y.length>1;if(J)for(let dt=0;dt<y.length;dt++)e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let dt=0;dt<y.length;dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,vt.__webglColorRenderbuffer[dt]);const O=i.get(y[dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,V,lt,0,0,V,lt,it,n.NEAREST),l===!0&&(ht.length=0,ht.push(n.COLOR_ATTACHMENT0+dt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ht.push(xt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let dt=0;dt<y.length;dt++){e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,vt.__webglColorRenderbuffer[dt]);const O=i.get(y[dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,O,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function qt(C){return Math.min(s.maxSamples,C.samples)}function at(C){const y=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function $t(C){const y=o.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function Ct(C,y){const V=C.colorSpace,lt=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Us&&V!==gi&&(Me.getTransfer(V)===Re?(lt!==Pn||it!==_n)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ye("WebGLTextures: Unsupported texture color space:",V)),y}function Pt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Et,this.resetTextureUnits=Y,this.getTextureUnits=X,this.setTextureUnits=ot,this.setTexture2D=rt,this.setTexture2DArray=mt,this.setTexture3D=At,this.setTextureCube=St,this.rebindTextures=ae,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=at,this.dispose=G}function Px(n,t){function e(i,s=gi){let r;const o=Me.getTransfer(s);if(i===_n)return n.UNSIGNED_BYTE;if(i===wl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===kf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Of)return n.BYTE;if(i===zf)return n.SHORT;if(i===xr)return n.UNSIGNED_SHORT;if(i===bl)return n.INT;if(i===ii)return n.UNSIGNED_INT;if(i===In)return n.FLOAT;if(i===fn)return n.HALF_FLOAT;if(i===Gf)return n.ALPHA;if(i===Hf)return n.RGB;if(i===Pn)return n.RGBA;if(i===Fi)return n.DEPTH_COMPONENT;if(i===vi)return n.DEPTH_STENCIL;if(i===Vf)return n.RED;if(i===Al)return n.RED_INTEGER;if(i===is)return n.RG;if(i===Rl)return n.RG_INTEGER;if(i===Cl)return n.RGBA_INTEGER;if(i===_o||i===xo||i===vo||i===Mo)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===_o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===_o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lc||i===hc||i===uc||i===fc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dc||i===pc||i===mc||i===gc||i===_c||i===Do||i===xc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===dc||i===pc)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===mc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===gc)return r.COMPRESSED_R11_EAC;if(i===_c)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Do)return r.COMPRESSED_RG11_EAC;if(i===xc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===vc||i===Mc||i===Sc||i===yc||i===Ec||i===bc||i===wc||i===Tc||i===Ac||i===Rc||i===Cc||i===Pc||i===Dc||i===Lc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===vc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ec)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ac)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Rc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Lc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ic||i===Nc||i===Uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ic)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fc||i===Oc||i===Lo||i===zc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lx=`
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

}`;class Ix{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new sd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new on({vertexShader:Dx,fragmentShader:Lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new Rr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Nx extends zi{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null;const g=typeof XRWebGLBinding<"u",m=new Ix,_={},x=e.getContextAttributes();let S=null,v=null;const w=[],T=[],M=new ut;let E=null,P=null;const R=new En;R.viewport=new Be;const N=new En;N.viewport=new Be;const F=[R,N],U=new Vm;let I=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let rt=w[W];return rt===void 0&&(rt=new ma,w[W]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(W){let rt=w[W];return rt===void 0&&(rt=new ma,w[W]=rt),rt.getGripSpace()},this.getHand=function(W){let rt=w[W];return rt===void 0&&(rt=new ma,w[W]=rt),rt.getHandSpace()};function K(W){const rt=T.indexOf(W.inputSource);if(rt===-1)return;const mt=w[rt];mt!==void 0&&(mt.update(W.inputSource,W.frame,c||o),mt.dispatchEvent({type:W.type,data:W.inputSource}))}function H(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",L);for(let W=0;W<w.length;W++){const rt=T[W];rt!==null&&(T[W]=null,w[W].disconnect(rt))}I=null,G=null,m.reset();for(const W in _)delete _[W];if(t.setRenderTarget(S),f=null,u=null,d=null,s=null,v=null,Et.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(M.width,M.height,!1),P!==null){const W=P.camera;W.fov=P.fov,W.zoom=P.zoom,W.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",H),s.addEventListener("inputsourceschange",L),x.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(M),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,At=null,St=null;x.depth&&(St=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=x.stencil?vi:Fi,At=x.stencil?ns:ii);const pt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(pt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new un(u.textureWidth,u.textureHeight,{format:Pn,type:_n,depthTexture:new ss(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const mt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new un(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Et.setContext(s),Et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function L(W){for(let rt=0;rt<W.removed.length;rt++){const mt=W.removed[rt],At=T.indexOf(mt);At>=0&&(T[At]=null,w[At].disconnect(mt))}for(let rt=0;rt<W.added.length;rt++){const mt=W.added[rt];let At=T.indexOf(mt);if(At===-1){for(let pt=0;pt<w.length;pt++)if(pt>=T.length){T.push(mt),At=pt;break}else if(T[pt]===null){T[pt]=mt,At=pt;break}if(At===-1)break}const St=w[At];St&&St.connect(mt)}}function z(W,rt){rt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(rt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let rt=W.near,mt=W.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),U.near=N.near=R.near=rt,U.far=N.far=R.far=mt,(I!==U.near||G!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),I=U.near,G=U.far),U.layers.mask=W.layers.mask|6,R.layers.mask=U.layers.mask&-5,N.layers.mask=U.layers.mask&-3;const At=W.parent,St=U.cameras;z(U,At);for(let pt=0;pt<St.length;pt++)z(St[pt],At);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&W.isPerspectiveCamera&&(P={camera:W,fov:W.fov,zoom:W.zoom}),Y(W,U,At)};function Y(W,rt,mt){mt===null?W.matrix.copy(rt.matrixWorld):(W.matrix.copy(mt.matrixWorld),W.matrix.invert(),W.matrix.multiply(rt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(rt.projectionMatrix),W.projectionMatrixInverse.copy(rt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Fs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(W){l=W,u!==null&&(u.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(W){return _[W]};let X=null;function ot(W,rt){if(h=rt.getViewerPose(c||o),p=rt,h!==null){const mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let At=!1;mt.length!==U.cameras.length&&(U.cameras.length=0,At=!0);for(let Ht=0;Ht<mt.length;Ht++){const Ft=mt[Ht];let wt=null;if(f!==null)wt=f.getViewport(Ft);else{const Mt=d.getViewSubImage(u,Ft);wt=Mt.viewport,Ht===0&&(t.setRenderTargetTextures(v,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(v))}let $=F[Ht];$===void 0&&($=new En,$.layers.enable(Ht),$.viewport=new Be,F[Ht]=$),$.matrix.fromArray(Ft.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Ft.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(wt.x,wt.y,wt.width,wt.height),Ht===0&&(U.matrix.copy($.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),At===!0&&U.cameras.push($)}const St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){d=i.getBinding();const Ht=d.getDepthInformation(mt[0]);Ht&&Ht.isValid&&Ht.texture&&m.init(Ht,s.renderState)}if(St&&St.includes("camera-access")&&g){t.state.unbindTexture(),d=i.getBinding();for(let Ht=0;Ht<mt.length;Ht++){const Ft=mt[Ht].camera;if(Ft){let wt=_[Ft];wt||(wt=new sd,_[Ft]=wt);const $=d.getCameraImage(Ft);wt.sourceTexture=$}}}}for(let mt=0;mt<w.length;mt++){const At=T[mt],St=w[mt];At!==null&&St!==void 0&&St.update(At,rt,c||o)}X&&X(W,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),p=null}const Et=new vd;Et.setAnimationLoop(ot),this.setAnimationLoop=function(W){X=W},this.dispose=function(){}}}const Ux=new Jt,Cd=new ee;Cd.set(-1,0,0,0,1,0,0,0,1);function Fx(n,t){function e(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function i(m,_){_.color.getRGB(m.fogColor.value,pd(n)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function s(m,_,x,S,v){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),d(m,_)):_.isMeshPhongMaterial?(r(m,_),h(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),u(m,_),_.isMeshPhysicalMaterial&&f(m,_,v)):_.isMeshMatcapMaterial?(r(m,_),p(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),g(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(o(m,_),_.isLineDashedMaterial&&a(m,_)):_.isPointsMaterial?l(m,_,x,S):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,e(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===xn&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,e(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===xn&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,e(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,e(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);const x=t.get(_),S=x.envMap,v=x.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Cd),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,m.aoMapTransform))}function o(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform))}function a(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,x,S){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*x,m.scale.value=S*.5,_.map&&(m.map.value=_.map,e(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function h(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function d(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function u(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function f(m,_,x){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===xn&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function g(m,_){const x=t.get(_).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ox(n,t,e,i){let s={},r={};function o(x,S){const v=S.program;i.uniformBlockBinding(x,v,s[x.id])}function a(x,S){let v=s[x.id];v===void 0&&(p(x),v=l(x),s[x.id]=v,x.addEventListener("dispose",m));const w=S.program;i.updateUBOMapping(x,w);const T=t.render.frame;r[x.id]!==T&&(c(x),r[x.id]=T)}function l(x){const S=n.createBuffer(),v=x.__size,w=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,v,w),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(x){const S=s[x.id],v=x.uniforms,w=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,M=v.length;T<M;T++){const E=v[T];if(Array.isArray(E))for(let P=0,R=E.length;P<R;P++)h(E[P],T,P,w);else h(E,T,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,S,v,w){if(u(x,S,v,w)===!0){const T=x.__offset,M=x.value;if(Array.isArray(M)){let E=0;for(let P=0;P<M.length;P++){const R=M[P],N=g(R,!0);d(R,x.__data,E),E+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(M,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,x.__data)}}function d(x,S,v){typeof x=="number"||typeof x=="boolean"?S[v]=x:x.isMatrix3?(S[v]=x.elements[0],S[v+1]=x.elements[1],S[v+2]=x.elements[2],S[v+3]=0,S[v+4]=x.elements[3],S[v+5]=x.elements[4],S[v+6]=x.elements[5],S[v+7]=0,S[v+8]=x.elements[6],S[v+9]=x.elements[7],S[v+10]=x.elements[8],S[v+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-v),v):x.toArray(S,v)}function u(x,S,v,w){const T=x.value,M=S+"_"+v;if(Array.isArray(T)){w[M]===void 0&&(w[M]=[]);const E=w[M];let P=!1;for(let R=0;R<T.length;R++)f(T[R],E,R)===!0&&(P=!0);return P}return f(T,w,M)}function f(x,S,v){if(S[v]===void 0)return typeof x=="number"||typeof x=="boolean"?S[v]=x:ArrayBuffer.isView(x)?S[v]=x.slice():S[v]=x.clone(),!0;{const w=S[v];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return S[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function p(x){const S=x.uniforms;let v=0;const w=16;for(let M=0,E=S.length;M<E;M++){const P=Array.isArray(S[M])?S[M]:[S[M]];for(let R=0,N=P.length;R<N;R++){const F=P[R],U=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(S[M])||Array.isArray(F.value);let G=v;for(let H=0,L=U.length;H<L;H++){const z=U[H],Y=g(z,I),X=v%w,ot=X%Y.boundary,Et=X+ot;v+=ot,Et!==0&&w-Et<Y.storage&&(v+=w-Et),H===0&&(G=v),v+=Y.storage}const K=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new K((v-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}const T=v%w;return T>0&&(v+=w-T),x.__size=v,x.__cache={},this}function g(x,S){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(x){const S=x.target;S.removeEventListener("dispose",m),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function _(){for(const x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:_}}const zx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let $n=null;function Bx(){return $n===null&&($n=new Ko(zx,16,16,is,fn),$n.name="DFG_LUT",$n.minFilter=Ke,$n.magFilter=Ke,$n.wrapS=_i,$n.wrapT=_i,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}class kx{constructor(t={}){const{canvas:e=mp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=_n}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=f,m=new Set([Cl,Rl,Al]),_=new Set([_n,ii,xr,ns,wl,Tl]),x=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]};let w=null,T=null;const M=[],E=[];let P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let N=!1,F=null,U=null,I=null,G=null;this._outputColorSpace=Cn;let K=0,H=0,L=null,z=-1,Y=null;const X=new Be,ot=new Be;let Et=null;const W=new jt(0);let rt=0,mt=e.width,At=e.height,St=1,pt=null,te=null;const Ht=new Be(0,0,mt,At),Ft=new Be(0,0,mt,At);let wt=!1;const $=new Mr,Mt=new Ul;let ft=!1,Rt=!1;const gt=new Jt,Zt=new b,Ot=new Be,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ae=!1;function xe(){return L===null?St:1}let D=i;function ht(A,k){return e.getContext(A,k)}let yt,qt,at,$t,Ct,Pt,C,y,V,lt,it,xt,vt,J,Q,dt,O,st,tt,_t,bt,nt,Tt;try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${_l}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",It,!1),D===null){const k="webgl2";if(D=ht(k,A),D===null)throw ht(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(A){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),ye("WebGLRenderer: "+A.message),A}function kt(){yt=new V_(D),yt.init(),bt=new Px(D,yt),qt=new L_(D,yt,t,bt),at=new Rx(D,yt),qt.reversedDepthBuffer&&u&&at.buffers.depth.setReversed(!0),U=D.createFramebuffer(),I=D.createFramebuffer(),G=D.createFramebuffer(),$t=new Y_(D),Ct=new px,Pt=new Cx(D,yt,at,Ct,qt,bt,$t),C=new H_(R),y=new Zm(D),nt=new P_(D,y),V=new W_(D,y,$t,nt),lt=new Z_(D,V,y,nt,$t),st=new q_(D,qt,Pt),Q=new I_(Ct),it=new dx(R,C,yt,qt,nt,Q),xt=new Fx(R,Ct),vt=new gx,J=new yx(yt),O=new C_(R,C,at,lt,p,l),dt=new Ax(R,lt,qt),Tt=new Ox(D,$t,qt,at),tt=new D_(D,yt,$t),_t=new X_(D,yt,$t),$t.programs=it.programs,R.capabilities=qt,R.extensions=yt,R.properties=Ct,R.renderLists=vt,R.shadowMap=dt,R.state=at,R.info=$t}g!==_n&&(P=new $_(g,e.width,e.height,a,s,r));const ct=new Nx(R,D);this.xr=ct,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=yt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=yt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(A){A!==void 0&&(St=A,this.setSize(mt,At,!1))},this.getSize=function(A){return A.set(mt,At)},this.setSize=function(A,k,j=!0){if(ct.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}mt=A,At=k,e.width=Math.floor(A*St),e.height=Math.floor(k*St),j===!0&&(e.style.width=A+"px",e.style.height=k+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(mt*St,At*St).floor()},this.setDrawingBufferSize=function(A,k,j){mt=A,At=k,St=j,e.width=Math.floor(A*j),e.height=Math.floor(k*j),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(g===_n){ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(X)},this.getViewport=function(A){return A.copy(Ht)},this.setViewport=function(A,k,j,q){A.isVector4?Ht.set(A.x,A.y,A.z,A.w):Ht.set(A,k,j,q),at.viewport(X.copy(Ht).multiplyScalar(xe()).round())},this.getScissor=function(A){return A.copy(Ft)},this.setScissor=function(A,k,j,q){A.isVector4?Ft.set(A.x,A.y,A.z,A.w):Ft.set(A,k,j,q),at.scissor(ot.copy(Ft).multiplyScalar(xe()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(A){at.setScissorTest(wt=A)},this.setOpaqueSort=function(A){pt=A},this.setTransparentSort=function(A){te=A},this.getClearColor=function(A){return A.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,j=!0){let q=0;if(A){let Z=!1;if(L!==null){const Lt=L.texture.format;Z=m.has(Lt)}if(Z){const Lt=L.texture.type,Yt=_.has(Lt),Dt=O.getClearColor(),zt=O.getClearAlpha(),Wt=Dt.r,ne=Dt.g,ce=Dt.b;Yt?(x[0]=Wt,x[1]=ne,x[2]=ce,x[3]=zt,D.clearBufferuiv(D.COLOR,0,x)):(S[0]=Wt,S[1]=ne,S[2]=ce,S[3]=zt,D.clearBufferiv(D.COLOR,0,S))}else q|=D.COLOR_BUFFER_BIT}k&&(q|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),O.dispose(),vt.dispose(),J.dispose(),Pt.dispose(),Ct.dispose(),C.dispose(),lt.dispose(),V.dispose(),nt.dispose(),Tt.dispose(),it.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",ve),ct.removeEventListener("sessionend",Fe),_e.stop()};function Vt(A){A.preventDefault(),wh("WebGLRenderer: Context Lost."),N=!0}function Qt(){wh("WebGLRenderer: Context Restored."),N=!1;const A=$t.autoReset,k=dt.enabled,j=dt.autoUpdate,q=dt.needsUpdate,Z=dt.type;kt(),$t.autoReset=A,dt.enabled=k,dt.autoUpdate=j,dt.needsUpdate=q,dt.type=Z}function It(A){ye("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ge(A){const k=A.target;k.removeEventListener("dispose",ge),Ie(k)}function Ie(A){Gt(A),Ct.remove(A)}function Gt(A){const k=Ct.get(A).programs;k!==void 0&&(k.forEach(function(j){it.releaseProgram(j)}),A.isShaderMaterial&&it.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,j,q,Z,Lt){k===null&&(k=se);const Yt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Dt=sn(A,k,j,q,Z);at.setMaterial(q,Yt);let zt=j.index,Wt=1;if(q.wireframe===!0){if(zt=V.getWireframeAttribute(j),zt===void 0)return;Wt=2}const ne=j.drawRange,ce=j.attributes.position;let Ut=ne.start*Wt,ue=(ne.start+ne.count)*Wt;Lt!==null&&(Ut=Math.max(Ut,Lt.start*Wt),ue=Math.min(ue,(Lt.start+Lt.count)*Wt)),zt!==null?(Ut=Math.max(Ut,0),ue=Math.min(ue,zt.count)):ce!=null&&(Ut=Math.max(Ut,0),ue=Math.min(ue,ce.count));const Te=ue-Ut;if(Te<0||Te===1/0)return;nt.setup(Z,q,Dt,j,zt);let Ce,Ae=tt;if(zt!==null&&(Ce=y.get(zt),Ae=_t,Ae.setIndex(Ce)),Z.isMesh)q.wireframe===!0?(at.setLineWidth(q.wireframeLinewidth*xe()),Ae.setMode(D.LINES)):Ae.setMode(D.TRIANGLES);else if(Z.isLine){let qe=q.linewidth;qe===void 0&&(qe=1),at.setLineWidth(qe*xe()),Z.isLineSegments?Ae.setMode(D.LINES):Z.isLineLoop?Ae.setMode(D.LINE_LOOP):Ae.setMode(D.LINE_STRIP)}else Z.isPoints?Ae.setMode(D.POINTS):Z.isSprite&&Ae.setMode(D.TRIANGLES);if(Z.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))Ae.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const qe=Z._multiDrawStarts,Kt=Z._multiDrawCounts,dn=Z._multiDrawCount,Ee=zt?y.get(zt).bytesPerElement:1,Bi=Ct.get(q).currentProgram.getUniforms();for(let cn=0;cn<dn;cn++)Bi.setValue(D,"_gl_DrawID",cn),Ae.render(qe[cn]/Ee,Kt[cn])}else if(Z.isInstancedMesh)Ae.renderInstances(Ut,Te,Z.count);else if(j.isInstancedBufferGeometry){const qe=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Kt=Math.min(j.instanceCount,qe);Ae.renderInstances(Ut,Te,Kt)}else Ae.render(Ut,Te)};function Xt(A,k,j,q){F!==null&&A.isNodeMaterial&&F.setObject(q,A),ft===!0&&Q.setState(A,j,!1),A.transparent===!0&&A.side===Gn&&A.forceSinglePass===!1?(A.side=xn,A.needsUpdate=!0,Oe(A,k,q),A.side=es,A.needsUpdate=!0,Oe(A,k,q),A.side=Gn):Oe(A,k,q)}this.compile=function(A,k,j=null){j===null&&(j=A),F!==null&&F.renderStart(A,k,j),T=J.get(j),T.init(k),E.push(T),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),A!==j&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),Rt=this.localClippingEnabled,ft=Q.init(this.clippingPlanes,Rt),ft===!0&&Q.setGlobalState(this.clippingPlanes,k),F!==null&&dt.render(T.state.shadowsArray,j,k);const q=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Lt=Z.material;if(Lt)if(Array.isArray(Lt))for(let Yt=0;Yt<Lt.length;Yt++){const Dt=Lt[Yt];Xt(Dt,j,k,Z),q.add(Dt)}else Xt(Lt,j,k,Z),q.add(Lt)}),T=E.pop(),F!==null&&F.renderEnd(),q},this.compileAsync=function(A,k,j=null){const q=this.compile(A,k,j);return new Promise(Z=>{function Lt(){if(q.forEach(function(Yt){const zt=Ct.get(Yt).currentProgram;(zt===void 0||zt.isReady())&&q.delete(Yt)}),q.size===0){Z(A);return}setTimeout(Lt,10)}yt.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let re=null;function Le(A){re&&re(A)}function ve(){_e.stop()}function Fe(){_e.start()}const _e=new vd;_e.setAnimationLoop(Le),typeof self<"u"&&_e.setContext(self),this.setAnimationLoop=function(A){re=A,ct.setAnimationLoop(A),A===null?_e.stop():_e.start()},ct.addEventListener("sessionstart",ve),ct.addEventListener("sessionend",Fe),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(A,k);const j=ct.enabled===!0&&ct.isPresenting===!0,q=P!==null&&(L===null||j)&&P.begin(R,L);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(k),k=ct.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,k,L),T=J.get(A,E.length),T.init(k),T.state.textureUnits=Pt.getTextureUnits(),E.push(T),gt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Mt.setFromArrayCamera(k):$.setFromProjectionMatrix(gt,Wn,k.reversedDepth),Rt=this.localClippingEnabled,ft=Q.init(this.clippingPlanes,Rt),w=vt.get(A,M.length),w.init(),M.push(w),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){const Yt=R.xr.getDepthSensingMesh();Yt!==null&&oe(Yt,k,-1/0,R.sortObjects)}oe(A,k,0,R.sortObjects),w.finish(),F!==null&&F.updateLights(T.state.lightsArray),R.sortObjects===!0&&w.sort(pt,te),ae=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,ae&&O.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),ft===!0&&Q.beginShadows();const Z=T.state.shadowsArray;if(dt.render(Z,A,k),ft===!0&&Q.endShadows(),(q&&P.hasRenderPass())===!1){const Yt=w.opaque,Dt=w.transmissive;if(T.setupLights(),k.isArrayCamera){const zt=k.cameras;if(Dt.length>0)for(let Wt=0,ne=zt.length;Wt<ne;Wt++){const ce=zt[Wt];Un(Yt,Dt,A,ce)}ae&&O.render(A);for(let Wt=0,ne=zt.length;Wt<ne;Wt++){const ce=zt[Wt];Ye(w,A,ce,ce.viewport)}}else Dt.length>0&&Un(Yt,Dt,A,k),ae&&O.render(A),Ye(w,A,k)}L!==null&&H===0&&(Pt.updateMultisampleRenderTarget(L),Pt.updateRenderTargetMipmap(L)),q&&P.end(R),A.isScene===!0&&A.onAfterRender(R,A,k),nt.resetDefaultState(),z=-1,Y=null,E.pop(),E.length>0?(T=E[E.length-1],Pt.setTextureUnits(T.state.textureUnits),ft===!0&&Q.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,M.pop(),M.length>0?w=M[M.length-1]:w=null,F!==null&&F.renderEnd()};function oe(A,k,j,q){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){const Yt=k.isArrayCamera?Mt:$;if(!A.frustumCulled||A.intersectsFrustum(Yt)){q&&Ot.setFromMatrixPosition(A.matrixWorld).applyMatrix4(gt);const Dt=lt.update(A),zt=A.material;zt.visible&&w.push(A,Dt,zt,j,Ot.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){const Yt=k.isArrayCamera?Mt:$;if(!A.frustumCulled||A.intersectsFrustum(Yt)){const Dt=lt.update(A),zt=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ot.copy(A.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Ot.copy(Dt.boundingSphere.center)),Ot.applyMatrix4(A.matrixWorld).applyMatrix4(gt)),Array.isArray(zt)){const Wt=Dt.groups;for(let ne=0,ce=Wt.length;ne<ce;ne++){const Ut=Wt[ne],ue=zt[Ut.materialIndex];ue&&ue.visible&&w.push(A,Dt,ue,j,Ot.z,Ut,k)}}else zt.visible&&w.push(A,Dt,zt,j,Ot.z,null,k)}}}const Lt=A.children;for(let Yt=0,Dt=Lt.length;Yt<Dt;Yt++)oe(Lt[Yt],k,j,q)}function Ye(A,k,j,q){const{opaque:Z,transmissive:Lt,transparent:Yt}=A;T.setupLightsView(j),ft===!0&&Q.setGlobalState(R.clippingPlanes,j),q&&at.viewport(X.copy(q)),Z.length>0&&nn(Z,k,j),Lt.length>0&&nn(Lt,k,j),Yt.length>0&&nn(Yt,k,j),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Un(A,k,j,q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[q.id]===void 0){const Ut=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[q.id]=new un(1,1,{generateMipmaps:!0,type:Ut?fn:_n,minFilter:xi,samples:Math.max(4,qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}const Lt=T.state.transmissionRenderTarget[q.id],Yt=q.viewport||X;Lt.setSize(Yt.z*R.transmissionResolutionScale,Yt.w*R.transmissionResolutionScale);const Dt=R.getRenderTarget(),zt=R.getActiveCubeFace(),Wt=R.getActiveMipmapLevel();R.setRenderTarget(Lt),R.getClearColor(W),rt=R.getClearAlpha(),rt<1&&R.setClearColor(16777215,.5),R.clear(),ae&&O.render(j);const ne=R.toneMapping;R.toneMapping=Si;const ce=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),T.setupLightsView(q),ft===!0&&Q.setGlobalState(R.clippingPlanes,q),nn(A,j,q),Pt.updateMultisampleRenderTarget(Lt),Pt.updateRenderTargetMipmap(Lt),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ue=0,Te=k.length;ue<Te;ue++){const Ce=k[ue],{object:Ae,geometry:qe,material:Kt,group:dn}=Ce;if(Kt.side===Gn&&Ae.layers.test(q.layers)){const Ee=Kt.side;Kt.side=xn,Kt.needsUpdate=!0,ri(Ae,j,q,qe,Kt,dn),Kt.side=Ee,Kt.needsUpdate=!0,Ut=!0}}Ut===!0&&(Pt.updateMultisampleRenderTarget(Lt),Pt.updateRenderTargetMipmap(Lt))}R.setRenderTarget(Dt,zt,Wt),R.setClearColor(W,rt),ce!==void 0&&(q.viewport=ce),R.toneMapping=ne}function nn(A,k,j){const q=k.isScene===!0?k.overrideMaterial:null;for(let Z=0,Lt=A.length;Z<Lt;Z++){const Yt=A[Z],{object:Dt,geometry:zt,group:Wt}=Yt;let ne=Yt.material;ne.allowOverride===!0&&q!==null&&(ne=q),Dt.layers.test(j.layers)&&ri(Dt,k,j,zt,ne,Wt)}}function ri(A,k,j,q,Z,Lt){F!==null&&Z.isNodeMaterial&&F.setObject(A,Z),A.onBeforeRender(R,k,j,q,Z,Lt),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(R,k,j,q,A,Lt),Z.transparent===!0&&Z.side===Gn&&Z.forceSinglePass===!1?(Z.side=xn,Z.needsUpdate=!0,R.renderBufferDirect(j,k,q,Z,A,Lt),Z.side=es,Z.needsUpdate=!0,R.renderBufferDirect(j,k,q,Z,A,Lt),Z.side=Gn):R.renderBufferDirect(j,k,q,Z,A,Lt),A.onAfterRender(R,k,j,q,Z,Lt)}function He(A){let k=0;for(const j of A)j.texture!==null&&k++;return k}function Oe(A,k,j){k.isScene!==!0&&(k=se);const q=Ct.get(A),Z=T.state.lights,Lt=T.state.shadowsArray,Yt=Z.state.version,Dt=it.getParameters(A,Z.state,Lt,k,j,T.state.lightProbeGridArray),zt=it.getProgramCacheKey(Dt);let Wt=q.programs;q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;const ne=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;q.envMap=C.get(A.envMap||q.environment,ne),q.envMapRotation=q.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Wt===void 0&&(A.addEventListener("dispose",ge),Wt=new Map,q.programs=Wt,q.programVariants=new Map);let ce=Wt.get(zt);if(ce!==void 0){if(q.currentProgram===ce&&q.lightsStateVersion===Yt)return an(A,Dt),ce}else Dt.uniforms=it.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,j,Dt),A.onBeforeCompile(Dt,R),ce=it.acquireProgram(Dt,zt),Wt.set(zt,ce),q.uniforms=Dt.uniforms;const Ut=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ut.clippingPlanes=Q.uniform),an(A,Dt),q.needsLights=ai(A),q.lightsStateVersion=Yt,q.needsLights&&(Ut.ambientLightColor.value=Z.state.ambient,Ut.lightProbe.value=Z.state.probe,Ut.sunLights.value=Z.state.sun,Ut.sunLightShadows.value=Z.state.sunShadow,Ut.directionalLights.value=Z.state.directional,Ut.directionalLightShadows.value=Z.state.directionalShadow,Ut.spotLights.value=Z.state.spot,Ut.spotLightShadows.value=Z.state.spotShadow,Ut.rectAreaLights.value=Z.state.rectArea,Ut.ltc_1.value=Z.state.rectAreaLTC1,Ut.ltc_2.value=Z.state.rectAreaLTC2,Ut.pointLights.value=Z.state.point,Ut.pointLightShadows.value=Z.state.pointShadow,Ut.hemisphereLights.value=Z.state.hemi,Ut.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ut.sunShadowCascade.value=Z.state.sunShadowCascade,Ut.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ut.spotLightMatrix.value=Z.state.spotLightMatrix,Ut.spotLightMap.value=Z.state.spotLightMap,Ut.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=He(T.state.lightProbeGridArray),q.currentProgram=ce,q.uniformsList=null,ce}function je(A,k,j,q,Z){const Lt=Ct.get(A),Yt=Lt.currentProgram.id+","+q+","+Z;let Dt=Lt.programVariants.get(Yt);return Dt===void 0?(Dt=Oe(A,k,j),Lt.programVariants.set(Yt,Dt)):(Lt.currentProgram=Dt,Lt.uniformsList=null,Lt.outputColorSpace=q,Lt.toneMapping=Z),Dt}function oi(A){if(A.uniformsList===null){const k=A.currentProgram.getUniforms();A.uniformsList=So.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function an(A,k){const j=Ct.get(A);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function sn(A,k,j,q,Z){k.isScene!==!0&&(k=se),Pt.resetTextureUnits();const Lt=k.fog,Yt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,Dt=L===null?R.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Me.workingColorSpace,zt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Wt=C.get(q.envMap||Yt,zt),ne=q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ce=!!j.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ut=!!j.morphAttributes.position,ue=!!j.morphAttributes.normal,Te=!!j.morphAttributes.color;let Ce=Si;q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ce=R.toneMapping);const Ae=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,qe=Ae!==void 0?Ae.length:0,Kt=Ct.get(q),dn=T.state.lights;if(ft===!0&&(Rt===!0||A!==Y)){const ze=A===Y&&q.id===z;Q.setState(q,A,ze)}let Ee=!1,Bi=!1;q.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==dn.state.version||Z.isBatchedMesh&&Kt.batching===!1||!Z.isBatchedMesh&&Kt.batching===!0||Z.isBatchedMesh&&Kt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Kt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Kt.instancing===!1||!Z.isInstancedMesh&&Kt.instancing===!0||Z.isSkinnedMesh&&Kt.skinning===!1||!Z.isSkinnedMesh&&Kt.skinning===!0||Z.isInstancedMesh&&Kt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Kt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Kt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Kt.instancingMorph===!1&&Z.morphTexture!==null||Kt.envMap!==Wt||q.fog===!0&&Kt.fog!==Lt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==Q.numPlanes||Kt.numIntersection!==Q.numIntersection)||Kt.vertexAlphas!==ne||Kt.vertexTangents!==ce||Kt.morphTargets!==Ut||Kt.morphNormals!==ue||Kt.morphColors!==Te||Kt.morphTargetsCount!==qe||Kt.numLightProbeGrids!==He(T.state.lightProbeGridArray)?Ee=!0:(Kt.outputColorSpace!==Dt||Kt.toneMapping!==Ce)&&(Bi=!0):(Ee=!0,Kt.__version=q.version);let cn=Kt.currentProgram;(Ee===!0||Bi===!0)&&(cn=Bi===!0?je(q,k,Z,Dt,Ce):Oe(q,k,Z),F&&q.isNodeMaterial&&F.onUpdateProgram(q,cn,Kt));let Lr=!1,wi=!1,ki=!1;const Se=cn.getUniforms(),rn=Kt.uniforms;if(at.useProgram(cn.program)&&(Lr=!0,wi=!0,ki=!0),q.id!==z&&(z=q.id,wi=!0),Lr||Y!==A){at.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Se.setValue(D,"projectionMatrix",A.projectionMatrix),Se.setValue(D,"viewMatrix",A.matrixWorldInverse);const tn=Se.map.cameraPosition;tn!==void 0&&tn.setValue(D,Zt.setFromMatrixPosition(A.matrixWorld)),qt.logarithmicDepthBuffer&&Se.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Se.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),Y!==A&&(Y=A,wi=!0,ki=!0)}if(Kt.needsLights&&(dn.state.sunShadowMap.length>0&&Se.setValue(D,"sunShadowMap",dn.state.sunShadowMap,Pt),dn.state.directionalShadowMap.length>0&&Se.setValue(D,"directionalShadowMap",dn.state.directionalShadowMap,Pt),dn.state.spotShadowMap.length>0&&Se.setValue(D,"spotShadowMap",dn.state.spotShadowMap,Pt),dn.state.pointShadowMap.length>0&&Se.setValue(D,"pointShadowMap",dn.state.pointShadowMap,Pt)),Z.isSkinnedMesh){Se.setOptional(D,Z,"bindMatrix"),Se.setOptional(D,Z,"bindMatrixInverse");const ze=Z.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),Se.setValue(D,"boneTexture",ze.boneTexture,Pt))}Z.isBatchedMesh&&(Se.setOptional(D,Z,"batchingTexture"),Se.setValue(D,"batchingTexture",Z._matricesTexture,Pt),Se.setOptional(D,Z,"batchingIdTexture"),Se.setValue(D,"batchingIdTexture",Z._indirectTexture,Pt),Se.setOptional(D,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Se.setValue(D,"batchingColorTexture",Z._colorsTexture,Pt));const Fn=j.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&st.update(Z,j,cn),(wi||Kt.receiveShadow!==Z.receiveShadow)&&(Kt.receiveShadow=Z.receiveShadow,Se.setValue(D,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(rn.envMapIntensity.value=k.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=Bx()),wi){if(Se.setValue(D,"toneMappingExposure",R.toneMappingExposure),Kt.needsLights&&Mn(rn,ki),Lt&&q.fog===!0&&xt.refreshFogUniforms(rn,Lt),xt.refreshMaterialUniforms(rn,q,St,At,T.state.transmissionRenderTarget[A.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){const ze=v;let tn=0;for(const ci of T.state.lightProbeGridArray)ci.texture!==null&&(ze.textures[tn]=ci.texture,ze.min[tn]=ci.boundingBox.min,ze.max[tn]=ci.boundingBox.max,ze.resolution[tn]=ci.resolution,tn++);for(const ci in ze)ze[ci].length=tn;rn.probesSH.value=ze.textures,rn.probesMin.value=ze.min,rn.probesMax.value=ze.max,rn.probesResolution.value=ze.resolution}So.upload(D,oi(Kt),rn,Pt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(So.upload(D,oi(Kt),rn,Pt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Se.setValue(D,"center",Z.center),Se.setValue(D,"modelViewMatrix",Z.modelViewMatrix),Se.setValue(D,"normalMatrix",Z.normalMatrix),Se.setValue(D,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){const ze=q.uniformsGroups;for(let tn=0,ci=ze.length;tn<ci;tn++){const hh=ze[tn];Tt.update(hh,cn),Tt.bind(hh,cn)}}return cn}function Mn(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function ai(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(A,k,j){const q=Ct.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ct.get(A.texture).__webglTexture=k,Ct.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:j,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){const j=Ct.get(A);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,j=0){L=A,K=k,H=j;let q=null,Z=!1,Lt=!1;if(A){const Dt=Ct.get(A);if(Dt.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(D.FRAMEBUFFER,Dt.__webglFramebuffer),X.copy(A.viewport),ot.copy(A.scissor),Et=A.scissorTest,at.viewport(X),at.scissor(ot),at.setScissorTest(Et),z=-1;return}else if(Dt.__webglFramebuffer===void 0)Pt.setupRenderTarget(A);else if(Dt.__hasExternalTextures)Pt.rebindTextures(A,Ct.get(A.texture).__webglTexture,Ct.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ne=A.depthTexture;if(Dt.__boundDepthTexture!==ne){if(ne!==null&&Ct.has(ne)&&(A.width!==ne.image.width||A.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pt.setupDepthRenderbuffer(A)}}const zt=A.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Lt=!0);const Wt=Ct.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Wt[k])?q=Wt[k][j]:q=Wt[k],Z=!0):A.samples>0&&Pt.useMultisampledRTT(A)===!1?q=Ct.get(A).__webglMultisampledFramebuffer:Array.isArray(Wt)?q=Wt[j]:q=Wt,X.copy(A.viewport),ot.copy(A.scissor),Et=A.scissorTest}else X.copy(Ht).multiplyScalar(St).floor(),ot.copy(Ft).multiplyScalar(St).floor(),Et=wt;if(j!==0&&(q=U),at.bindFramebuffer(D.FRAMEBUFFER,q)&&at.drawBuffers(A,q),at.viewport(X),at.scissor(ot),at.setScissorTest(Et),Z){const Dt=Ct.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,Dt.__webglTexture,j)}else if(Lt){const Dt=k;for(let zt=0;zt<A.textures.length;zt++){const Wt=Ct.get(A.textures[zt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+zt,Wt.__webglTexture,j,Dt)}}else if(A!==null&&j!==0){const Dt=Ct.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Dt.__webglTexture,j)}z=-1};function qn(A){const k=Ct.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=qt.textureFormatReadable(A.format),k.__typeReadable=qt.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,j,q,Z,Lt,Yt,Dt=0){if(!(A&&A.isWebGLRenderTarget)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Yt!==void 0&&(zt=zt[Yt],Array.isArray(zt)&&(zt=zt[0])),zt){at.bindFramebuffer(D.FRAMEBUFFER,zt);try{const Wt=A.textures[Dt],ne=Wt.format,ce=Wt.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Dt);const Ut=qn(Wt);if(Ut.__formatReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ut.__typeReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-q&&j>=0&&j<=A.height-Z&&D.readPixels(k,j,q,Z,bt.convert(ne),bt.convert(ce),Lt)}finally{const Wt=L!==null?Ct.get(L).__webglFramebuffer:null;at.bindFramebuffer(D.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(A,k,j,q,Z,Lt,Yt,Dt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Yt!==void 0&&(zt=zt[Yt],Array.isArray(zt)&&(zt=zt[0])),zt)if(k>=0&&k<=A.width-q&&j>=0&&j<=A.height-Z){at.bindFramebuffer(D.FRAMEBUFFER,zt);const Wt=A.textures[Dt],ne=Wt.format,ce=Wt.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Dt);const Ut=qn(Wt);if(Ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ue=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ue),D.bufferData(D.PIXEL_PACK_BUFFER,Lt.byteLength,D.STREAM_READ),D.readPixels(k,j,q,Z,bt.convert(ne),bt.convert(ce),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);const Te=L!==null?Ct.get(L).__webglFramebuffer:null;at.bindFramebuffer(D.FRAMEBUFFER,Te);const Ce=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await gp(D,Ce,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ue),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Lt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(ue),D.deleteSync(Ce),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,j=0){const q=Math.pow(2,-j),Z=Math.floor(A.image.width*q),Lt=Math.floor(A.image.height*q),Yt=k!==null?k.x:0,Dt=k!==null?k.y:0;Pt.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,j,0,0,Yt,Dt,Z,Lt),at.unbindTexture()},this.copyTextureToTexture=function(A,k,j=null,q=null,Z=0,Lt=0){let Yt,Dt,zt,Wt,ne,ce,Ut,ue,Te;const Ce=A.isCompressedTexture?A.mipmaps[Lt]:A.image;if(j!==null)Yt=j.max.x-j.min.x,Dt=j.max.y-j.min.y,zt=j.isBox3?j.max.z-j.min.z:1,Wt=j.min.x,ne=j.min.y,ce=j.isBox3?j.min.z:0;else{const Se=Math.pow(2,-Z);Yt=Math.floor(Ce.width*Se),Dt=Math.floor(Ce.height*Se),A.isDataArrayTexture?zt=Ce.depth:A.isData3DTexture?zt=Math.floor(Ce.depth*Se):zt=1,Wt=0,ne=0,ce=0}q!==null?(Ut=q.x,ue=q.y,Te=q.z):(Ut=0,ue=0,Te=0);const Ae=bt.convert(k.format),qe=bt.convert(k.type);let Kt;k.isData3DTexture?(Pt.setTexture3D(k,0),Kt=D.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Pt.setTexture2DArray(k,0),Kt=D.TEXTURE_2D_ARRAY):(Pt.setTexture2D(k,0),Kt=D.TEXTURE_2D),at.activeTexture(D.TEXTURE0),at.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),at.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),at.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);const dn=at.getParameter(D.UNPACK_ROW_LENGTH),Ee=at.getParameter(D.UNPACK_IMAGE_HEIGHT),Bi=at.getParameter(D.UNPACK_SKIP_PIXELS),cn=at.getParameter(D.UNPACK_SKIP_ROWS),Lr=at.getParameter(D.UNPACK_SKIP_IMAGES);at.pixelStorei(D.UNPACK_ROW_LENGTH,Ce.width),at.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ce.height),at.pixelStorei(D.UNPACK_SKIP_PIXELS,Wt),at.pixelStorei(D.UNPACK_SKIP_ROWS,ne),at.pixelStorei(D.UNPACK_SKIP_IMAGES,ce);const wi=A.isDataArrayTexture||A.isData3DTexture,ki=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){const Se=Ct.get(A),rn=Ct.get(k),Fn=Ct.get(Se.__renderTarget),ze=Ct.get(rn.__renderTarget);at.bindFramebuffer(D.READ_FRAMEBUFFER,Fn.__webglFramebuffer),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let tn=0;tn<zt;tn++)wi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ct.get(A).__webglTexture,Z,ce+tn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ct.get(k).__webglTexture,Lt,Te+tn)),D.blitFramebuffer(Wt,ne,Wt+Yt,ne+Dt,Ut,ue,Ut+Yt,ue+Dt,D.DEPTH_BUFFER_BIT,D.NEAREST);at.bindFramebuffer(D.READ_FRAMEBUFFER,null),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||Ct.has(A)){const Se=Ct.get(A),rn=Ct.get(k);at.bindFramebuffer(D.READ_FRAMEBUFFER,I),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,G);for(let Fn=0;Fn<zt;Fn++)wi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Se.__webglTexture,Z,ce+Fn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Se.__webglTexture,Z),ki?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,rn.__webglTexture,Lt,Te+Fn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,rn.__webglTexture,Lt),Z!==0?D.blitFramebuffer(Wt,ne,Wt+Yt,ne+Dt,Ut,ue,Ut+Yt,ue+Dt,D.COLOR_BUFFER_BIT,D.NEAREST):ki?D.copyTexSubImage3D(Kt,Lt,Ut,ue,Te+Fn,Wt,ne,Yt,Dt):D.copyTexSubImage2D(Kt,Lt,Ut,ue,Wt,ne,Yt,Dt);at.bindFramebuffer(D.READ_FRAMEBUFFER,null),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ki?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Kt,Lt,Ut,ue,Te,Yt,Dt,zt,Ae,qe,Ce.data):k.isCompressedArrayTexture?D.compressedTexSubImage3D(Kt,Lt,Ut,ue,Te,Yt,Dt,zt,Ae,Ce.data):D.texSubImage3D(Kt,Lt,Ut,ue,Te,Yt,Dt,zt,Ae,qe,Ce):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Lt,Ut,ue,Yt,Dt,Ae,qe,Ce.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Lt,Ut,ue,Ce.width,Ce.height,Ae,Ce.data):D.texSubImage2D(D.TEXTURE_2D,Lt,Ut,ue,Yt,Dt,Ae,qe,Ce);at.pixelStorei(D.UNPACK_ROW_LENGTH,dn),at.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ee),at.pixelStorei(D.UNPACK_SKIP_PIXELS,Bi),at.pixelStorei(D.UNPACK_SKIP_ROWS,cn),at.pixelStorei(D.UNPACK_SKIP_IMAGES,Lr),Lt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&D.generateMipmap(Kt),at.unbindTexture()},this.initRenderTarget=function(A){Ct.get(A).__webglFramebuffer===void 0&&Pt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Pt.setTextureCube(A,0):A.isData3DTexture?Pt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Pt.setTexture2DArray(A,0):Pt.setTexture2D(A,0),at.unbindTexture()},this.resetState=function(){K=0,H=0,L=null,at.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}}const Pu={type:"change"},Zl={type:"start"},Pd={type:"end"},oo=new Tr,Du=new Qn,Gx=Math.cos(70*Bc.DEG2RAD),Ze=new b,Sn=2*Math.PI,be={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Oa=1e-6;class Hx extends Ym{constructor(t,e=null){super(t,e),this.state=be.NONE,this.target=new b,this.cursor=new b,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Rs.ROTATE,MIDDLE:Rs.DOLLY,RIGHT:Rs.PAN},this.touches={ONE:ws.ROTATE,TWO:ws.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new b,this._lastQuaternion=new Ne,this._lastTargetPosition=new b,this._quat=new Ne().setFromUnitVectors(t.up,new b(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new au,this._sphericalDelta=new au,this._scale=1,this._panOffset=new b,this._rotateStart=new ut,this._rotateEnd=new ut,this._rotateDelta=new ut,this._panStart=new ut,this._panEnd=new ut,this._panDelta=new ut,this._dollyStart=new ut,this._dollyEnd=new ut,this._dollyDelta=new ut,this._dollyDirection=new b,this._mouse=new ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Wx.bind(this),this._onPointerDown=Vx.bind(this),this._onPointerUp=Xx.bind(this),this._onContextMenu=Qx.bind(this),this._onMouseWheel=Zx.bind(this),this._onKeyDown=Kx.bind(this),this._onTouchStart=$x.bind(this),this._onTouchMove=Jx.bind(this),this._onMouseDown=Yx.bind(this),this._onMouseMove=qx.bind(this),this._interceptControlDown=jx.bind(this),this._interceptControlUp=tv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=be.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Pu),this.update(),this.state=be.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;Ze.copy(e).sub(this.target),Ze.applyQuaternion(this._quat),this._spherical.setFromVector3(Ze),this.autoRotate&&this.state===be.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Sn:i>Math.PI&&(i-=Sn),s<-Math.PI?s+=Sn:s>Math.PI&&(s-=Sn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ze.setFromSpherical(this._spherical),Ze.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ze),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Ze.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new b(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new b(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ze.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(oo.origin.copy(this.object.position),oo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(oo.direction))<Gx?this.object.lookAt(this.target):(Du.setFromNormalAndCoplanarPoint(this.object.up,this.target),oo.intersectPlane(Du,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Oa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Oa||this._lastTargetPosition.distanceToSquared(this.target)>Oa?(this.dispatchEvent(Pu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Sn/60*this.autoRotateSpeed*t:Sn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ze.setFromMatrixColumn(e,0),Ze.multiplyScalar(-t),this._panOffset.add(Ze)}_panUp(t,e){this.screenSpacePanning===!0?Ze.setFromMatrixColumn(e,1):(Ze.setFromMatrixColumn(e,0),Ze.crossVectors(this.object.up,Ze)),Ze.multiplyScalar(t),this._panOffset.add(Ze)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ze.copy(s).sub(this.target);let r=Ze.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ut,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Vx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Wx(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Xx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Pd),this.state=be.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Yx(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Rs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=be.DOLLY;break;case Rs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=be.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=be.ROTATE}break;case Rs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=be.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=be.PAN}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(Zl)}function qx(n){switch(this.state){case be.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case be.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case be.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Zx(n){this.enabled===!1||this.enableZoom===!1||this.state!==be.NONE||(n.preventDefault(),this.dispatchEvent(Zl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Pd))}function Kx(n){this.enabled!==!1&&this._handleKeyDown(n)}function $x(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ws.ROTATE:if(this.enableRotate===!1){this.state=be.NONE;break}this._handleTouchStartRotate(n),this.state=be.TOUCH_ROTATE;break;case ws.PAN:if(this.enablePan===!1){this.state=be.NONE;break}this._handleTouchStartPan(n),this.state=be.TOUCH_PAN;break;default:this.state=be.NONE}break;case 2:switch(this.touches.TWO){case ws.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=be.TOUCH_DOLLY_PAN;break;case ws.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=be.TOUCH_DOLLY_ROTATE;break;default:this.state=be.NONE}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(Zl)}function Jx(n){switch(this._trackPointer(n),this.state){case be.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case be.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case be.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case be.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=be.NONE}}function Qx(n){this.enabled!==!1&&n.preventDefault()}function jx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function tv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class ev extends Ge{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new ut(.5,.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(e){e.element&&e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this.rotation2D=t.rotation2D,this}}const ys=new b,Lu=new Jt,Iu=new Jt,Nu=new b,Uu=new b;class nv{constructor(t={}){const e=this;let i,s,r,o;const a={objects:new WeakMap},l=t.element!==void 0?t.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.sortObjects=!0,this.getSize=function(){return{width:i,height:s}},this.render=function(p,g){p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld(),g.parent===null&&g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),Lu.copy(g.matrixWorldInverse),Iu.multiplyMatrices(g.projectionMatrix,Lu),h(p,p,g),this.sortObjects&&f(p)},this.setSize=function(p,g){i=p,s=g,r=i/2,o=s/2,l.style.width=p+"px",l.style.height=g+"px"};function c(p){p.isCSS2DObject&&(p.element.style.display="none");for(let g=0,m=p.children.length;g<m;g++)c(p.children[g])}function h(p,g,m){if(p.visible===!1){c(p);return}if(p.isCSS2DObject){ys.setFromMatrixPosition(p.matrixWorld),ys.applyMatrix4(Iu);const _=ys.z>=-1&&ys.z<=1&&p.layers.test(m.layers)===!0,x=p.element;if(x.style.display=_===!0?"":"none",_===!0){p.onBeforeRender(e,g,m);const v=100*p.center.x,w=100*p.center.y;x.style.transformOrigin=`${v}% ${w}%`;const T=-p.rotation2D,M=ys.x*r+r,E=-ys.y*o+o;x.style.transform=`translate(${-v}%, ${-w}%) translate(${M}px, ${E}px) rotate(${T}rad)`,x.parentNode!==l&&l.appendChild(x),p.onAfterRender(e,g,m)}const S={distanceToCameraSquared:d(m,p)};a.objects.set(p,S)}for(let _=0,x=p.children.length;_<x;_++)h(p.children[_],g,m)}function d(p,g){return Nu.setFromMatrixPosition(p.matrixWorld),Uu.setFromMatrixPosition(g.matrixWorld),Nu.distanceToSquared(Uu)}function u(p){const g=[];return p.traverseVisible(function(m){m.isCSS2DObject&&g.push(m)}),g}function f(p){const g=u(p).sort(function(_,x){if(_.renderOrder!==x.renderOrder)return x.renderOrder-_.renderOrder;const S=a.objects.get(_).distanceToCameraSquared,v=a.objects.get(x).distanceToCameraSquared;return S-v}),m=g.length;for(let _=0,x=g.length;_<x;_++)g[_].element.style.zIndex=m-_}}}function na(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new De;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){const d=n[h];let u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const d=[];for(let u=0;u<n.length;++u){const f=n[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(const h in r){const d=Fu(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let g=0;g<o[h].length;++g)f.push(o[h][g][u]);const p=Fu(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Fu(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Nn(o,e,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){const g=h.getComponent(u,p);a.setComponent(u+d,p,g)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function iv(n,t=Math.PI/3){const e=n.index?n.toNonIndexed():n,i=e.attributes.position,s=i.count;let r;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)r=i.array;else{r=new Float64Array(s*3);for(let v=0;v<s;v++)r[3*v+0]=i.getX(v),r[3*v+1]=i.getY(v),r[3*v+2]=i.getZ(v)}const o=Math.cos(t),a=(1+1e-10)*100,l=s/3,c=new Float64Array(l*3);for(let v=0;v<l;v++){const w=9*v,T=r[w+0],M=r[w+1],E=r[w+2],P=r[w+3],R=r[w+4],N=r[w+5],F=r[w+6],U=r[w+7],I=r[w+8],G=F-P,K=U-R,H=I-N,L=T-P,z=M-R,Y=E-N,X=K*Y-H*z,ot=H*L-G*Y,Et=G*z-K*L,W=1/(Math.sqrt(X*X+ot*ot+Et*Et)||1);c[3*v+0]=X*W,c[3*v+1]=ot*W,c[3*v+2]=Et*W}const h=new Int32Array(s),d=new Float64Array(s*3);let u=1;for(;u<s*2;)u<<=1;const f=u-1,p=new Int32Array(u);let g=0;for(let v=0;v<s;v++){const w=3*v,T=Math.trunc(r[w+0]*a),M=Math.trunc(r[w+1]*a),E=Math.trunc(r[w+2]*a);let P=(Math.imul(T,73856093)^Math.imul(M,19349663)^Math.imul(E,83492791))&f;for(;;){const R=p[P];if(R===0){const F=3*g;d[F+0]=T,d[F+1]=M,d[F+2]=E,p[P]=g+1,h[v]=g++;break}const N=3*(R-1);if(d[N+0]===T&&d[N+1]===M&&d[N+2]===E){h[v]=R-1;break}P=P+1&f}}const m=new Int32Array(g+1);for(let v=0;v<s;v++)m[h[v]+1]++;for(let v=0;v<g;v++)m[v+1]+=m[v];const _=new Int32Array(s),x=m.slice(0,g);for(let v=0;v<l;v++){const w=3*v;_[x[h[w+0]]++]=v,_[x[h[w+1]]++]=v,_[x[h[w+2]]++]=v}const S=new Float32Array(s*3);for(let v=0;v<l;v++){const w=3*v,T=c[w+0],M=c[w+1],E=c[w+2];for(let P=0;P<3;P++){const R=w+P,N=h[R];let F=0,U=0,I=0;for(let K=m[N],H=m[N+1];K<H;K++){const L=3*_[K],z=c[L+0],Y=c[L+1],X=c[L+2];T*z+M*Y+E*X>o&&(F+=z,U+=Y,I+=X)}const G=1/(Math.sqrt(F*F+U*U+I*I)||1);S[3*R+0]=F*G,S[3*R+1]=U*G,S[3*R+2]=I*G}}return e.setAttribute("normal",new Nn(S,3,!1)),e}const sv=new b(0,.04,.62),rv=new b(0,-.05,.14),Pe=(n,t,e)=>new b(n,t,e),Xc=Pe(-1,0,0),ov=Pe(0,-1,0),gn=n=>n.origin.clone().addScaledVector(n.z,n.size.z);function Es(n,t,e,i){const s=t.clone().sub(n),r=s.length();s.normalize();const o=Xc.clone().addScaledVector(s,-Xc.dot(s)).normalize();return{origin:n.clone(),x:o,y:s.clone().cross(o),z:s,size:Pe(e,i,r)}}function ao(n,t,e){const i=s=>e?s.clone().transformDirection(e):s.clone();return{origin:n,x:i(Xc),y:i(ov),z:i(Pe(0,0,1)),size:t}}function ia(n){const t=n.plan.kind==="humanoid"?n.plan:n.plan.kind==="human"?void 0:null;if(t===null)return;const e=n.height,i=e/1.75,s=n.posture==="sitting",r=e*n.legShare,o=.26*e,a=s?r-o:0,l=r-a,c=n.headHeight/2,h=n.limbRadius*1.15,d=n.hipHalf*.55,u=.06*i,f={};for(const[R,N]of[[-1,"left"],[1,"right"]]){const F=R*d,U=Pe(F,0,l);let I,G,K=h,H=h,L;s?(I=Pe(F,.24*e,o),G=Pe(F,.24*e,u+h),K=h*.9,L=ao(Pe(F,.24*e+.04*i,0),Pe(h*2.2,.16*i,u))):t!=null&&t.digitigrade?(I=sv.clone().multiply(Pe(1,e,l)).setX(F),G=rv.clone().multiplyScalar(e).setX(F),H=h*1.15,K=h*.85,L=ao(Pe(F,.06*e,0),Pe(h*2.1,h*3.57,u))):(G=Pe(F,0,u+h),I=G.clone().lerp(Pe(F,0,l-h*.5),.5),L=ao(Pe(F,.04*i,0),Pe(h*2.2,.16*i,u))),f[`${N}_thigh`]=Es(I,U,H*2,H*2),f[`${N}_shin`]=Es(G,I,K*2,K*2),f[`${N}_foot`]=L}const p=(t==null?void 0:t.hunch)??0,g=new Jt().makeTranslation(0,0,l).multiply(new Jt().makeRotationX(-p)),m=(R,N,F)=>Pe(R,N,F).applyMatrix4(g),_=(e-a-l)/Math.cos(p),x=_-n.headHeight-.045*e,S=.05*e,v=x-n.limbRadius*1.2,w=.045*i*(t?t.shape.limbs*(t.neckScale??1):1),T=(R,N,F,U)=>Es(m(R.x,R.y,R.z),m(N.x,N.y,N.z),F,U);f.waist=T(Pe(0,0,-.07*e),Pe(0,0,S),n.hipHalf*2,Math.max(n.hipHalf,n.waistHalf)*2*.62),f.torso=T(Pe(0,0,S),Pe(0,0,x),n.shoulderHalf*2,Math.max(n.waistHalf,n.shoulderHalf*.92)*2*.55),f.neck=T(Pe(0,0,x-.01),Pe(0,0,_-c*1.6),w*2,w*2);const M=m(0,0,_-c),E=t?new Jt().makeRotationFromEuler(new Xe(-t.droop,t.droop*.6,0)):void 0,P=Pe(0,0,1).transformDirection(E??new Jt);f.head=ao(M.clone().addScaledVector(P,-c),Pe(2*.84*c,2*.95*c,n.headHeight),E);for(const[R,N]of[[-1,"left"],[1,"right"]]){const F=m(R*n.shoulderHalf,0,v);let U;if(t){const H=s?l+.02*e:Math.max(.05*e,t.wristShare*e),L=Math.max(.12*e,F.z-H);U=Pe(R*(n.hipHalf+n.limbRadius*1.6),F.y+Math.tan(t.reach)*L+(s?.08*i:0),F.z-L)}else U=Pe(R*(n.hipHalf+n.limbRadius*1.6),s?.08*i:0,l-.02*e);const I=F.clone().lerp(U,.5),G=n.limbRadius;f[`${N}_upper_arm`]=Es(I,F,G*2,G*2),f[`${N}_forearm`]=Es(U,I,G*2,G*2);const K=t?U.clone().sub(F).normalize():Pe(0,0,-1);f[`${N}_hand`]=Es(U.clone().addScaledVector(K,G*2.55),U,G*2.5,G*2.5)}return f}function Dd(n){return new Jt().makeTranslation(0,n.height/2,.13*(n.height/1.75)).multiply(new Jt().makeRotationX(Math.PI/2))}function av(n){const t=ia(n);if(!t||n.posture!=="reclining")return t;const e=Dd(n);for(const i of Object.values(t)){i.origin.applyMatrix4(e);for(const s of[i.x,i.y,i.z])s.transformDirection(e)}return t}function cv(n){return new Jt().makeBasis(n.x.clone().multiplyScalar(n.size.x),n.y.clone().multiplyScalar(n.size.y),n.z.clone().multiplyScalar(n.size.z)).setPosition(n.origin)}const B=(n,t,e)=>new b(n,t,e),et=(n,t)=>({...n,name:t});function Yc(n,t){for(const e of n)e.geometry.applyMatrix4(t);return n}function lv(n){const t=n.plan;return t.kind==="humanoid"?dv(n,t):t.kind==="animal"?pv(n,t):hv(n)}function hv(n){const t=n.height,e=n.footprint?Math.min(n.footprint.width,n.footprint.depth):.36*(t/1.75),i=Math.max(.02,Math.min(e*.45,t/4));return[et(le(B(0,0,i),B(0,0,Math.max(i*1.01,t-i)),i,n.colours.skin),"placeholder")]}const Ou=[.8,.4,.1,-.25,.6,-.1,.25];function uv(n,t){const e=n.geometry.index?n.geometry.toNonIndexed():n.geometry;e!==n.geometry&&n.geometry.dispose();const i=e.getAttribute("position").count;e.setIndex([...Array(i).keys()]),e.computeVertexNormals();const s=new Float32Array(i);for(let r=0;r<i/3;r++)s.fill(Ou[r*3%Ou.length],r*3,r*3+3);return{...n,geometry:e,shade:s,tone:t}}const za=new b(.85,1.35,.85);function fv(n,t,e,i){const s=n.colours,r=t.headColour??s.skin,o=s.eyes??Rn,a=[],l=c=>[-1,1].map(c);switch(t.head){case"wolf":{a.push(et(Nt(B(0,0,0),e,r,B(.92,.95,.9),12),"skull")),a.push(et(Nt(B(0,e*.95,-e*.28),e*.5,t.accent,B(.72,1.55,.68),10),"muzzle")),a.push(et(Nt(B(0,e*.8,-e*.58),e*.36,t.accent,B(.66,1.3,.45),8),"jaw")),a.push(et(Nt(B(0,e*1.7,-e*.18),e*.15,Rn,void 0,8),"nose")),a.push(...l(c=>et(wn(B(c*e*.5,-e*.1,e*.6),B(c*.32,-.1,1).normalize(),e*.28,e*.85,r,4),"ear"))),a.push(...l(c=>et(Nt(B(c*e*.36,e*.74,e*.16),e*.11,o,void 0,8),"eye")));break}case"slack":{a.push(et(Nt(B(0,0,0),e,r,B(.84,.95,1),12),"skull")),a.push(...l(c=>et(Nt(B(c*e*.32,e*.84,e*(c<0?.14:.06)),e*.11,o,void 0,8),"eye"))),a.push(...l(c=>et(Nt(B(c*e*.32,e*.93,e*(c<0?.14:.06)),e*.04,Rn,void 0,6),"pupil"))),a.push(et(Ue(new Ni(e*.13,e*.3,6),r,B(0,e*.98,-e*.08)),"nose")),a.push(et(Nt(B(0,e*.84,-e*.48),e*.16,t.accent,B(1.2,.5,1),8),"mouth")),a.push(...l(c=>et(Nt(B(c*e*.84,0,0),e*.22,r,B(.5,1,1.3),8),"ear")));break}case"ghoul":{a.push(et(Nt(B(0,0,e*.08),e,r,B(.8,.92,1),12),"skull")),a.push(et(Nt(B(0,e*.32,-e*.55),e*.62,t.accent,B(1.08,.95,.72),10),"jaw")),a.push(et(os(B(0,e*.92,-e*.58),B(e*.7,e*.06,e*.07),Rn),"mouth")),a.push(...l(c=>et(Nt(B(c*e*.3,e*.78,e*.18),e*.09,o,void 0,8),"eye"))),a.push(...l(c=>et(wn(B(c*e*.74,0,e*.1),B(c,-.3,.5).normalize(),e*.16,e*.4,r,4),"ear")));break}case"primate":{a.push(et(Nt(B(0,0,0),e,r,B(.95,.9,.95),12),"skull")),a.push(et(Nt(B(0,e*.42,-e*.08),e*.7,t.accent,B(.85,.75,.95),10),"face")),a.push(et(le(B(-e*.46,e*.82,e*.26),B(e*.46,e*.82,e*.26),e*.14,r,!1),"brow")),a.push(et(Nt(B(0,e*.86,-e*.36),e*.38,t.accent,B(1.1,.8,.75),8),"muzzle")),a.push(...l(c=>et(Nt(B(c*e*.12,e*1.15,-e*.3),e*.05,Rn,void 0,6),"nostril"))),a.push(...l(c=>et(Nt(B(c*e*.3,e*.92,e*.1),e*.09,o,void 0,8),"eye"))),a.push(...l(c=>et(Nt(B(c*e*.95,0,0),e*.26,t.accent,B(.5,1,1.1),8),"ear")));break}case"crystal":{a.push(et(Ue(new Hl(e,0),r,B(0,0,0),void 0,B(.86,.95,1.05)),"skull")),a.push(...l(c=>et(Ue(new Vl(e*.12,0),o,B(c*e*.32,e*.82,e*.12)),"eye"))),a.push(et(wn(B(e*.15,-e*.2,e*.75),B(.25,-.35,1).normalize(),e*.2,e*.7,t.accent,4),"spur"));break}case"shark":{a.push(et(Nt(B(0,e*.25,0),e,r,za,12),"snout")),a.push(et(Nt(B(0,e*.32,-e*.3),e,t.accent,B(.78,1.25,.58),10),"underside"));const c=1.9,h=new Yn(1,.06,3,16,c);h.rotateZ(Math.PI/2-c/2),h.scale(e*.8,e*1.27,e),h.translate(0,e*.32,-e*.36),a.push(et({geometry:h,colour:Rn},"mouth"));for(const g of[-1,1]){const m=48*Math.PI/180;a.push(et(Nt(B(g*e*za.x*Math.sin(m),e*.25+e*za.y*Math.cos(m),e*.08),e*.12,o,void 0,8),"eye")),a.push(et(Nt(B(g*e*.17,e*1.54,-e*.1),e*.045,Rn,void 0,6),"nostril"));for(let _=0;_<3;_++)a.push(et(os(B(g*e*.5,-e*(.05+_*.14),-e*.82),B(e*.05,e*.035,e*.3),Ro(r,Rn,.55)),"gill"))}const d=-e*.45,u=-e*1.2,f=new ei(e*.6,i*1.05,d-u,12,1);f.rotateX(Math.PI/2),f.translate(0,e*.05,(d+u)/2),a.push(et({geometry:f,colour:r},"taper"));const p=new Ni(e*.42,e*.95,4);p.scale(.22,1,1),p.rotateX(Math.PI/2-.45),a.push(et(Ue(p,r,B(0,-e*.2,e*.95)),"fin"));break}}if(n.headCovered){const c=new bn(e*1.08,12,5,0,Math.PI*2,0,Math.PI/2);c.rotateX(-.5),a.push(et({geometry:c,colour:s.head},"hood"))}return a}function dv(n,t){const e=n.colours,i=n.height,s=i/1.75,r=t.covering==="crystal",o=n.posture==="sitting",a=ia(n),l=gn(a.left_thigh).z,c=a.head.size.z/2,h=n.limbRadius*1.15,d=a.left_foot.size.z,u=[];for(const P of["left","right"]){const R=a[`${P}_thigh`],N=a[`${P}_shin`],F=a[`${P}_foot`],U=F.origin.x;o||!t.digitigrade?(o?(u.push(et(le(gn(R),R.origin,h,e.legs,!r),"thigh")),u.push(et(le(R.origin,N.origin,N.size.x/2,e.legs,!r),"shin"))):u.push(...ko(gn(R).addScaledVector(R.z,-h*.5),R.origin,N.origin,h,e.legs,["thigh","shin"],!r)),u.push(os(B(U,F.origin.y,d/2),F.size.clone(),e.feet))):(u.push(et(le(gn(R),R.origin,R.size.x/2,e.legs,!r),"thigh")),u.push(et(le(R.origin,N.origin,N.size.x/2,e.legs,!r),"shin")),u.push(et(le(N.origin,B(U,.03*i,d),h*.65,e.feet,!r),"heel")),u.push(et(Nt(F.origin.clone().setZ(d*.6),h*1.05,e.feet,B(1,1.7,.6),8),"paw")))}const f=new Jt().makeBasis(a.waist.x.clone().negate(),a.waist.y.clone().negate(),a.waist.z).setPosition(0,0,l),p=a.waist.origin.clone().sub(B(0,0,l)).dot(a.waist.z),g=p+a.waist.size.z,m=g+a.torso.size.z,_=m-n.limbRadius*1.2,x=a.neck.size.x/2,S=r?6:void 0,v=[ni(p,g,n.hipHalf,n.waistHalf,.62,e.hips,0,S),ni(g,m,n.waistHalf,n.shoulderHalf*.92,.55,e.torso,0,S),le(B(-n.shoulderHalf*.9,0,_),B(n.shoulderHalf*.9,0,_),n.limbRadius*1.35,e.torso,!r),ni(m-.01,m-.01+a.neck.size.z,x,x,1,e.neck,0,S)];if(t.chest&&e.torso===e.skin){const P=m-g;v.push(et(Nt(B(0,n.shoulderHalf*.1,g+P*.7),1,t.accent,B(n.shoulderHalf*.72,n.shoulderHalf*.42,P*.24),12),"chest")),v.push(et(Nt(B(0,n.waistHalf*.12,g+P*.35),1,t.accent,B(n.waistHalf*.6,n.waistHalf*.45,P*.3),12),"chest"))}if(r)for(const[P,R,N,F,U]of[[-.75,-.1,-.5,-.3,1],[.7,-.15,.45,-.4,.8],[.25,-.45,.2,-.8,.9],[-.3,-.4,-.3,-.7,.7]])v.push(et(wn(B(P*n.shoulderHalf,R*n.shoulderHalf,_+n.limbRadius*.4),B(N,F,1).normalize(),.035*s*U,.16*s*U,t.accent,4),"shard"));u.push(...Yc(v,f));const w=a.head,T=w.origin.clone().addScaledVector(w.z,c);u.push(...Yc(fv(n,t,c,x),new Jt().makeBasis(w.x.clone().negate(),w.y.clone().negate(),w.z).setPosition(T)));for(const P of["left","right"]){const R=a[`${P}_upper_arm`],N=a[`${P}_hand`];u.push(...ko(gn(R),R.origin,a[`${P}_forearm`].origin,n.limbRadius,e.arms,["upper arm","forearm"],!r)),u.push(et(Nt(N.origin.clone().addScaledVector(N.z,n.limbRadius*1.25),n.limbRadius*1.25,e.hands,void 0,8),"hand"))}const M=e.skin,E=T.z+c*.8;for(const P of n.extras)if(P==="tail"){const R=B(0,-n.hipHalf*.6,l),N=B(0,R.y-.3*s,o?.04:l-.16*i);u.push(et(le(R,N,n.limbRadius*(t.covering==="fur"?.85:.6),M,!1),"tail"))}else if(P==="horns"||P==="antlers")for(const R of[-1,1]){const N=B(T.x+R*c*.45,T.y,E);P==="horns"?u.push(et(wn(N,B(R*.35,.2,1).normalize(),c*.16,c*.7,Ii,6),"horn")):u.push(et(le(N,N.clone().add(B(R*c,-c*.2,c*1.4)),c*.07,Ii,!1),"antler"))}else if(P==="wings")for(const R of[-1,1])u.push(et(Kl(R,s,B(R*n.shoulderHalf*.45,-.1*s,_-.04*i).applyMatrix4(f),M),"wing"));return r?u.map(P=>uv(P,t.accent)):u}function pv(n,t){var d,u,f,p;const e=n.height,i=t.animal==="snake",s=i?wv(t,((d=n.footprint)==null?void 0:d.width)??e*2,((u=n.footprint)==null?void 0:u.depth)??e*8,e):mv(t),r=new $e;for(const g of s)g.geometry.computeBoundingBox(),g.geometry.boundingBox&&r.union(g.geometry.boundingBox);const o=r.getSize(new b),a=r.getCenter(new b),l=((f=n.footprint)==null?void 0:f.width)??e*(o.x/o.z),c=((p=n.footprint)==null?void 0:p.depth)??e*(o.y/o.z),h=i?1:t.animal==="songbird"?Math.min(l/o.x,e/o.z):Math.min(l/o.x,c/o.y,e/o.z);return Yc(s,new Jt().makeScale(h,h,h).multiply(new Jt().makeTranslation(-a.x,-a.y,-r.min.z)))}function mv(n){switch(n.animal){case"duck":return Sv(n);case"quadruped":return n.quad?gv(n,n.quad):zu(n);case"fish":return _v(n,n.swim??{girth:.25});case"arthropod":return xv(n,n.bug??{legs:6,segments:3});case"tentacled":return vv(n,n.arms??{count:8});case"mollusc":return Mv(n,n.shell??"none");default:return zu(n)}}function gv(n,t){const e=[],i=t.girth,s=.5,o=(t.sprawl?i*.35:Math.max(t.leg*2,t.height-i))+i/2,a=i*(t.sprawl?.6:.42);e.push(et(Nt(B(0,0,o),1,n.skin,B(a,s,i/2),12),"body")),e.push(et(Nt(B(0,.04,o-i*.2),1,n.accent,B(a*.82,s*.72,i*.32),10),"belly"));for(const p of[.32,-.32])for(const g of[-1,1]){const m=B(g*a*.6,p,o-i*.1);if(t.sprawl){const _=B(g*(a+i*.45),p,o),x=B(g*(a+i*.7),p+.05,t.leg);e.push(et(le(m,_,t.leg,n.skin,!1),"leg"),et(le(_,x,t.leg*.85,n.skin,!1),"leg")),e.push(et(Nt(x.clone().setZ(t.leg*.5),t.leg*1.4,n.feet,B(1.2,1.4,.4),6),"foot"))}else{const _=B(g*a*.6,p,t.leg);e.push(et(le(m,_,t.leg,n.skin,!1),"leg")),e.push(et(Nt(_.clone().setZ(t.leg*.5),t.leg*1.15,n.feet,B(1,1.2,.5),6),"foot"))}}const l=B(0,s*.8,o+i*.2),c=t.neck>.12?.9:.25,h=l.clone().add(B(0,Math.cos(c)*t.neck,Math.sin(c)*t.neck));t.neck>.03&&e.push(et(le(l,h,Math.max(t.leg*1.1,i*.2),n.skin,!1),"neck"));const d=t.head/2,u=h.clone().add(B(0,d*.7,d*.2));e.push(et(Nt(u,d,n.head,B(.75,1,.75),10),"head")),e.push(et(Nt(u.clone().add(B(0,d*.75,-d*.25)),d*.45,n.accent,B(.9,1.1,.8),8),"muzzle")),e.push(et(Nt(u.clone().add(B(0,d*1.18,-d*.2)),d*.12,n.beak,void 0,6),"nose"));for(const p of[-1,1]){e.push(et(Nt(u.clone().add(B(p*d*.55,d*.35,d*.25)),d*.12,n.eyes,void 0,6),"eye"));const g=(m,_,x)=>u.clone().add(B(p*m*d,_*d,x*d));switch(t.ears){case"pointed":e.push(et(wn(g(.45,-.2,.55),B(p*.3,-.1,1).normalize(),d*.22,d*.6,n.head,4),"ear"));break;case"round":e.push(et(Nt(g(.6,-.2,.6),d*.25,n.head,B(1,.5,1),6),"ear"));break;case"long":e.push(et(wn(g(.3,-.3,.6),B(p*.15,-.3,1).normalize(),d*.2,d*1.8,n.head,5),"ear"));break;case"floppy":e.push(et(Nt(g(.75,-.1,0),d*.3,n.head,B(.35,.8,1.3),6),"ear"));break;case"fan":e.push(et(Nt(g(.85,-.4,0),d*1.1,n.head,B(.12,.8,1),8),"ear"));break}}const f=t.parts??[];if(f.includes("trunk")){const p=u.clone().add(B(0,d*.85,-d*.3)),g=p.clone().add(B(0,d*.25,-p.z*.5)),m=B(0,g.y+d*.2,Math.max(t.leg,p.z*.12));e.push(et(le(p,g,d*.24,n.head,!1),"trunk"),et(le(g,m,d*.16,n.head,!1),"trunk"))}for(const p of[-1,1]){const g=(m,_,x)=>u.clone().add(B(p*m*d,_*d,x*d));if(f.includes("tusks")&&e.push(et(wn(g(.35,.6,-.45),B(p*.15,.8,-.35).normalize(),d*.1,d*1.1,d0,6),"tusk")),f.includes("horns")&&e.push(et(wn(g(.35,-.1,.65),B(p*.6,.2,.8).normalize(),d*.12,d*.7,Ii,6),"horn")),f.includes("antlers")){const m=g(.3,-.1,.65),_=m.clone().add(B(p*d*.8,-d*.4,d*1.8)),x=m.clone().lerp(_,.5);e.push(et(le(m,_,d*.06,Ii,!1),"antler"),et(le(x,x.clone().add(B(0,d*.5,d*.6)),d*.05,Ii,!1),"antler"))}f.includes("wings")&&e.push(et(Kl(p,.75,B(p*a*.6,s*.2,o+i*.45),n.wing),"wing"))}if(f.includes("shell")){const p=new bn(1,12,5,0,Math.PI*2,0,Math.PI/2);p.rotateX(Math.PI/2),e.push(et(Ue(p,n.accent,B(0,0,o-i*.15),void 0,B(a*1.15,s*1.05,i*.75)),"shell"))}if(t.tail>0){const p=B(0,-s*.95,o+i*.15),g=p.clone().add(B(0,-t.tail*.85,-t.tail*.45));g.z=Math.max(t.sprawl?i*.12:i*.08,g.z);const m=t.sprawl?i*.25:n.covering==="fur"?i*.1:i*.05;e.push(et(le(p,g,m,n.skin,!1),"tail"))}return e}function _v(n,t){const e=t.girth,i=e*(t.fluke?.45:.3),s=[et(Nt(B(0,0,e/2),1,n.skin,B(i,.5,e/2),12),"body"),et(Nt(B(0,.04,e*.32),1,n.accent,B(i*.85,.42,e*.3),10),"belly"),et(Nt(B(0,.33,e*.52),1,n.head,B(i*.9,.2,e*.42),10),"head"),et(wn(B(0,-.05,e*.9),B(0,-.5,1).normalize(),e*.18,e*.45,n.skin,4),"fin"),et(le(B(0,-.4,e*.5),B(0,-.55,e*.5),e*.12,n.skin,!1),"tail")];for(const r of[-1,1])s.push(et(Nt(B(r*i*.8,.4,e*.6),e*.06,n.eyes,void 0,6),"eye")),s.push(et(Nt(B(r*i,.15,e*.25),e*.25,n.skin,B(1.2,1,.15),6),"fin")),t.fluke&&s.push(et(Nt(B(r*e*.4,-.58,e*.5),e*.35,n.skin,B(1.2,.6,.15),8),"tail"));return t.fluke?s.push(et(Nt(B(0,.22,e*.98),e*.05,Rn,void 0,6),"blowhole")):s.push(et(Nt(B(0,-.6,e*.5),e*.5,n.skin,B(.12,.5,1.1),8),"tail")),s}function xv(n,t){const e=f0,i=[],s=t.segments===3?.36:.32;if(t.segments===3){i.push(et(Nt(B(0,.12,e),.11,n.skin,B(.9,1.1,.85),8),"thorax")),i.push(et(Nt(B(0,-.22,e),.17,n.skin,B(.9,1.4,.85),10),"abdomen"));for(const r of[-.15,-.3]){const o=new Yn(.15,.025,4,12);o.rotateX(Math.PI/2),o.scale(1,1,.85),i.push(et(Ue(o,n.accent,B(0,r,e)),"band"))}}else i.push(et(Nt(B(0,.12,e),.17,n.skin,B(1.1,1,.7),10),"body")),i.push(et(Nt(B(0,-.2,e),.22,n.accent,B(1,1.1,.85),10),"abdomen"));i.push(et(Nt(B(0,s,e),.08,n.head,void 0,8),"head"));for(const r of[-1,1]){i.push(et(Nt(B(r*.05,s+.05,e+.04),.03,n.eyes,void 0,6),"eye"));for(let o=0;o<t.legs/2;o++){const a=.2-o*.3/(t.legs/2),l=(o-(t.legs/2-1)/2)*.12,c=B(r*.08,a,e),h=B(r*.32,a-l*.5,e+.12),d=B(r*.48,a-l,.012);i.push(et(le(c,h,.016,n.feet,!1),"leg"),et(le(h,d,.013,n.feet,!1),"leg"))}if(t.claws){const o=B(r*.12,.28,e),a=B(r*.3,.42,e);i.push(et(le(o,a,.03,n.skin,!1),"claw"),et(Nt(B(r*.3,.56,e),.08,n.skin,B(.7,1.4,.6),8),"claw"))}t.wings&&i.push(et(Nt(B(r*.17,-.05,e+.14),.25,"#e6eef2",B(.6,1.2,.05),8),"wing")),t.antennae&&i.push(et(le(B(r*.03,s+.06,e+.04),B(r*.15,s+.36,e+.22),.008,Rn,!1),"antenna"))}return i}function vv(n,t){const e=[];if(!t.mantle){const i=new bn(.5,12,6,0,Math.PI*2,0,Math.PI/2);i.rotateX(Math.PI/2),e.push(et(Ue(i,n.skin,B(0,0,.6),void 0,B(1,1,.8)),"bell")),e.push(et(Nt(B(0,0,.62),.3,n.accent,B(1,1,.45),8),"bell"));for(let s=0;s<t.count;s++){const r=s/t.count*Math.PI*2;e.push(et(le(B(.35*Math.cos(r),.35*Math.sin(r),.6),B(.25*Math.cos(r),.25*Math.sin(r),.04),.018,n.accent,!1),"tentacle"))}return e}e.push(et(Nt(B(0,-.15,.45),.3,n.skin,B(.9,1.1,1.2),10),"mantle")),e.push(et(Nt(B(0,.1,.25),.2,n.head,void 0,10),"head"));for(const i of[-1,1])e.push(et(Nt(B(i*.14,.22,.32),.05,n.eyes,void 0,6),"eye"));for(let i=0;i<t.count;i++){const s=i/t.count*Math.PI*2,r=B(.12*Math.cos(s),.1+.12*Math.sin(s),.12),o=B(.45*Math.cos(s),.1+.45*Math.sin(s),.035),a=B(.7*Math.cos(s+.3),.1+.7*Math.sin(s+.3),.02);e.push(et(le(r,o,.04,n.skin,!1),"arm"),et(le(o,a,.022,n.skin,!1),"arm"))}return e}function Mv(n,t){if(t==="valves"){const i=new bn(1,12,5,0,Math.PI*2,0,Math.PI/2);i.rotateX(Math.PI/2);const s=i.clone();return s.rotateX(Math.PI),[et(Ue(i,n.accent,B(0,0,.2),void 0,B(.5,.45,.18)),"shell"),et(Ue(s,n.skin,B(0,0,.2),void 0,B(.5,.45,.18)),"shell")]}const e=[et(le(B(0,-.42,.08),B(0,.38,.08),.08,n.skin,!1),"body"),et(Nt(B(0,-.02,.025),1,n.accent,B(.12,.5,.025),8),"foot"),et(Nt(B(0,.44,.1),.08,n.head,void 0,8),"head")];for(const i of[-1,1]){const s=B(i*.07,.52,.3);e.push(et(le(B(i*.03,.47,.14),s,.012,n.head,!1),"stalk")),e.push(et(Nt(s,.022,Rn,void 0,6),"eye"))}if(t==="coil"){const i=new Yn(.18,.09,6,14);i.rotateY(Math.PI/2),e.push(et(Ue(i,n.accent,B(0,-.08,.27)),"shell"),et(Nt(B(0,-.08,.27),.12,n.accent,B(.8,1,1),8),"shell"))}return e}function Sv(n){const t=Ro(n.skin,Rn,.65),e=[et(Nt(B(0,-.02,.32),.2,n.skin,B(1.1,2.05,.95),12),"body"),et(Nt(B(0,.24,.3),.17,n.accent,B(1.05,1,1.05),10),"breast"),...[-1,1].map(i=>et(Nt(B(i*.16,-.08,.38),.13,n.wing,B(.55,2.1,.75),10),"wing")),et(wn(B(0,-.38,.37),B(0,-1,.4).normalize(),.09,.17,t,5),"tail"),et(le(B(0,.3,.42),B(0,.36,.6),.065,n.head,!1),"neck"),et(Ue(new Yn(.068,.014,3,10),"#f2f0ea",B(0,.31,.45)),"ring"),et(Nt(B(0,.38,.65),.1,n.head,B(.9,1.15,.95),10),"head"),et(Nt(B(0,.53,.61),.06,n.beak,B(.9,1.6,.38),8),"bill"),...[-1,1].map(i=>et(Nt(B(i*.072,.42,.68),.013,n.eyes,void 0,6),"eye"))];for(const i of[-1,1])e.push(et(le(B(i*.07,.02,.15),B(i*.07,.04,.02),.018,n.feet,!1),"leg")),e.push(et(os(B(i*.07,.08,.008),B(.08,.1,.016),n.feet),"foot"));return e}function zu(n){const t=[et(Nt(B(0,0,.33),.2,n.skin,B(.9,1.35,1),12),"body"),et(Nt(B(0,.17,.31),.15,n.accent,B(.9,.95,1),10),"breast"),et(Nt(B(0,.2,.57),.12,n.head,void 0,10),"head"),et(wn(B(0,.29,.57),B(0,1,-.15).normalize(),.045,.13,n.beak,5),"beak"),et(os(B(0,-.4,.41),B(.16,.26,.025),n.wing,new Xe(-.5,0,0)),"tail"),...[-1,1].map(e=>et(Nt(B(e*.085,.28,.61),.02,n.eyes,void 0,6),"eye")),...[-1,1].map(e=>et(Nt(B(e*.15,-.1,.39),.12,n.wing,B(.35,2,.75),8),"wing"))];for(const e of[-1,1])t.push(et(le(B(e*.05,.03,.16),B(e*.05,.05,.02),.012,n.feet,!1),"leg")),t.push(et(os(B(e*.05,.08,.006),B(.03,.08,.012),n.feet),"foot"));return t}const yv=.03,Ev=.6,bv=.022;function wv(n,t,e,i){const s=Math.max(Ev,t,e,i),r=Math.max(yv,s*bv),o=r*1.3,a=Math.max(s*.1,Math.min(s*.15,i-2*r-o)),l=[];if(e>=s*.8){const x=e*.85,S=Math.max(r*1.5,Math.min(t/2-r*1.2,s*.12));for(let v=0;v<=14;v++)l.push(B(S*Math.sin(v/14*Math.PI*2.5),-x/2+v/14*x*.9,r))}else{const x=r*2.3,S=r*2.2,w=(Math.sqrt(s*.85*x/Math.PI+S*S)-S)/x,T=Math.max(16,Math.min(40,Math.round(w*14)));for(let M=0;M<=T;M++){const E=w*Math.PI*2*(1-M/T),P=S+x*E/(Math.PI*2);l.push(B(P*Math.sin(E),P*Math.cos(E),r))}}const c=l[l.length-1],h=B(0,1,0),d=x=>c.clone().addScaledVector(h,s*.06*Math.sin(x*Math.PI/2)).setZ(r+a*(1-Math.cos(x*Math.PI/2))),u=[1,2,3,4].map(x=>d(x/4)),f=[...l,...u],p=[];for(let x=0;x<f.length-1;x++){const S=(x+.5)/(f.length-1),v=x>=l.length-1,w=r*(.3+.7*Math.min(1,S/.3))*(v?.85:1);p.push(et(le(f[x],f[x+1],w,!v&&Math.floor(x/2)%2?n.accent:n.skin,!1),"segment"))}const g=f[f.length-1].clone().addScaledVector(h,o*.9),m=new Xe(0,0,0);p.push(et(Ue(new bn(o,10,8),n.head,g,m,B(1,1.5,.7)),"head"));for(const x of[-1,1]){const S=B(x*o*.75,o*.45,o*.3).applyEuler(m).add(g);p.push(et(Nt(S,o*.2,n.eyes,void 0,6),"eye"))}const _=g.clone().addScaledVector(h,o*1.45);return p.push(et(le(_,_.clone().addScaledVector(h,o*1.1),o*.08,n.beak,!1),"tongue")),p}const pe=(n,t)=>({...n,name:t}),Pr=10,Ba="#ece8e0",Tv=1.3,Av=Rn,qc=.006,$s=1.03,ka=.005,Rv=.66;function Ue(n,t,e,i,s){const r=new Jt().compose(e,new Ne().setFromEuler(i??new Xe),s??new b(1,1,1));return n.applyMatrix4(r),{geometry:n,colour:t}}const Ld=.05,Cv=14,Pv=1.45,Dv=.15,Lv=1.8;function yo(n,t,e,i,s=1,r,o=()=>1,a=0,l={swing:1.6,lobes:5,strands:0}){if(e==="straight")return;const c=new Float32Array(n.getAttribute("position").count),h=n.getAttribute("position"),d=new b,u=new b,f=new b;for(let p=0;p<h.count;p++){d.fromBufferAttribute(h,p),u.subVectors(d,t(d)),f.copy(d);const g=Math.atan2(f.y-t(d).y,f.x-t(d).x),m=((f.z-a)*s+a)/i,[_,x]=e==="wavy"?[Ld,Math.sin(m*7+l.swing*Math.sin(g*l.lobes)+l.strands*Math.sin(g*17))]:e==="curly"?[.09,Math.sin(g*7)*Math.sin(m*9)]:[.1,Math.sin(g*11)*Math.sin(m*14)];c[p]=.5+.5*x;const S=i*_*c[p]*o(d,p)/Math.max(1e-6,u.length());d.addScaledVector(u,S),h.setXYZ(p,d.x,d.y,d.z)}return h.needsUpdate=!0,n.computeVertexNormals(),c}function Iv(n,t,e,i,s,r,o,a){const l=n.getAttribute("position"),c=l.count/2,h=c/(t+1)-1,d=new Float32Array(l.count),u=new b,f=new b;for(let p=0;p<l.count;p++){const g=p%c,[m,_]=[g%(t+1),Math.floor(g/(t+1))],x=Math.floor(m/2),S=m%2===1,v=F=>{const U=Math.sin(x*12.9898+F*78.233)*43758.5453;return U-Math.floor(U)},w=2*Math.PI*_/(e*(.67+.83*v(1)))+2*Math.PI*v(2),T=Math.min(1,Math.min(m,t-m)/2),M=(S?.45+.3*v(3)+.3*Math.sin(w):.12)*T,E=S?(.2+.15*v(4))*Math.cos(w)*T:0;u.fromBufferAttribute(l,p),f.subVectors(u,i(u));const P=Math.max(1e-6,Math.hypot(f.x,f.y)),R=a(u,m),N=E*P*s/t;u.x+=(f.x/P*r*.12*M+-f.y/P*N)*R,u.y+=(f.y/P*r*.12*M+f.x/P*N)*R,_===h&&S&&(u.z-=o*v(5)),l.setXYZ(p,u.x,u.y,u.z),d[p]=M}return l.needsUpdate=!0,n.computeVertexNormals(),d}const Ls=.75,Ga={straight:0,wavy:Ls*.375,curly:Ls*.3125,coily:Ls*.3125};function Nv(n,t,e){return!t||!e?n:{...n,shade:t.map(i=>Ls*i*i),tone:e}}function Zc(n,t){const e=new Float32Array(n);for(let i=0;i<n;i++)e[i]=i%t%2?1:.15;return e}const Bu=16,ku=4,fe=n=>{const t=Math.min(1,Math.max(0,n));return t*t*(3-2*t)};function co(n){const t=Math.abs(n-Math.PI/2);return .96+.79*fe((t-.25)/.9)-.79*fe((t-1.5)/.5)}function Gu(n,t,e,i,s,r,o){const a=[],l=[];for(let d=0;d<=e;d++)for(let u=0;u<=t;u++){const f=i+s*u/t,p=r(f)+(o(f)-r(f))*d/e;a.push(-n*Math.cos(f)*Math.sin(p),n*Math.cos(p),n*Math.sin(f)*Math.sin(p))}const c=(d,u)=>u*(t+1)+d;for(let d=0;d<e;d++)for(let u=0;u<t;u++){const f=c(u+1,d),p=c(u,d),g=c(u,d+1),m=c(u+1,d+1);l.push(f,p,m,p,g,m)}const h=new De;return h.setAttribute("position",new he(a,3)),h.setIndex(l),h.computeVertexNormals(),h}function Uv(n,t){const e=n.getIndex();if(e){for(let i=0;i<e.count;i++){const s=e.getX(i),[r,o]=[s%(t+1),Math.floor(s/(t+1))];o===0?e.setX(i,0):r===t&&e.setX(i,o*(t+1))}e.needsUpdate=!0,n.computeVertexNormals(),Kc(n,t)}}function Kc(n,t){const e=n.getAttribute("normal");for(let i=0;i<e.count;i++){const[s,r]=[i%(t+1),Math.floor(i/(t+1))],o=r===0?0:s===t?r*(t+1):i;o!==i&&e.setXYZ(i,e.getX(o),e.getY(o),e.getZ(o))}e.needsUpdate=!0}function $c(n){const t=n.clone(),e=t.getIndex();if(e){const r=e.array,o=new Uint32Array(r.length);for(let a=0;a<r.length;a+=3)o[a]=r[a],o[a+1]=r[a+2],o[a+2]=r[a+1];t.setIndex(new Nn(o,1))}const i=t.getAttribute("normal");for(let r=0;r<i.count;r++)i.setXYZ(r,-i.getX(r),-i.getY(r),-i.getZ(r));const s=na([n,t],!1);if(n.dispose(),t.dispose(),!s)throw new Error("hair could not be made two-sided");return s}function Fv(n,t,e,i,s){const r=n.getAttribute("position"),o=[],a=new b;for(let f=0;f<=t;f++)o.push(r.getX(e*(t+1)+f),r.getY(e*(t+1)+f),r.getZ(e*(t+1)+f));for(let f=0;f<=t;f++){a.set(o[f*3],o[f*3+1],o[f*3+2]).sub(i);const p=Math.min(a.length(),s(a.clone().normalize()));a.setLength(p).add(i),o.push(a.x,a.y,a.z)}const l=[];for(let f=0;f<t;f++){const p=f+1===t?0:f+1,[g,m,_,x]=[f,p,t+1+f,t+1+p];l.push(g,_,m,m,_,x)}const c=new De;c.setAttribute("position",new he(o,3)),c.setIndex(l),c.computeVertexNormals();const h=$c(c),d=h.getAttribute("normal"),u=n.getAttribute("normal");for(let f=0;f<d.count;f++){const p=e*(t+1)+f%(t+1);d.setXYZ(f,u.getX(p),u.getY(p),u.getZ(p))}return h}function Kl(n,t,e,i){const s=new ld;s.moveTo(0,0),s.quadraticCurveTo(.15,.32,.62,.44),s.quadraticCurveTo(.56,.26,.5,.2),s.quadraticCurveTo(.46,.05,.37,.08),s.quadraticCurveTo(.33,-.1,.23,-.05),s.quadraticCurveTo(.18,-.26,.08,-.22),s.quadraticCurveTo(.04,-.1,0,-.08),s.closePath();const r=new Gl(s,{depth:.015,bevelEnabled:!1,curveSegments:4});return r.setIndex([...Array(r.getAttribute("position").count).keys()]),r.translate(0,0,-.0075),r.rotateX(Math.PI/2),n<0&&r.rotateZ(Math.PI),r.rotateZ(-n*.5),r.scale(t,t,t),r.translate(e.x,e.y,e.z),{geometry:r,colour:i}}const Ki=(n,t,e,i)=>le(n,t,e,i,!1);function le(n,t,e,i,s=!0){const r=n.distanceTo(t),o=new Ol(e,Math.max(.001,r),s?2:1,s?Pr:6),a=new b().subVectors(t,n).normalize(),l=new Ne().setFromUnitVectors(new b(0,1,0),a);return o.applyMatrix4(new Jt().compose(n.clone().add(t).multiplyScalar(.5),l,new b(1,1,1))),{geometry:o,colour:i}}function ko(n,t,e,i,s,r,o=!0){const a=o?2:1,l=(c,h)=>{const d=t.distanceTo(c),u=[new ut(i,0),new ut(i,d)];for(let g=1;g<=a;g++){const m=g/a*(Math.PI/2);u.push(new ut(g===a?0:i*Math.cos(m),d+i*Math.sin(m)))}const f=new Jo(u,o?Pr:6),p=new b().subVectors(c,t).normalize();return f.applyMatrix4(new Jt().compose(t,new Ne().setFromUnitVectors(new b(0,1,0),p),new b(1,1,1))),pe({geometry:f,colour:s},h)};return[l(n,r[0]),l(e,r[1])]}function ni(n,t,e,i,s,r,o=0,a=Pr*2){const l=new ei(i,e,Math.max(.001,t-n),a);return Ue(l,r,new b(0,o,(n+t)/2),new Xe(Math.PI/2,0,0),new b(1,1,s))}function Nt(n,t,e,i,s=Pr){return Ue(new bn(t,s,Math.max(4,s-2)),e,n,void 0,i)}function os(n,t,e,i){return Ue(new bi(t.x,t.y,t.z),e,n,i)}function Js(n,t,e,i,s,r){const o=new ei(i,i,qc,Pr*2,1,!0);return Ue(o,r,new b(n,t,e),new Xe(Math.PI/2,0,0),new b(1,1,s))}function wn(n,t,e,i,s,r=5){const o=new Ni(e,i,r,1,!0);return o.applyMatrix4(new Jt().compose(n.clone().addScaledVector(t,i/2),new Ne().setFromUnitVectors(new b(0,1,0),t),new b(1,1,1))),{geometry:o,colour:s}}function Ov(n,t,e,i){const[s,r]=[1.25,-2.3],o=14,a=[],l=[];for(let d=0;d<=o;d++){const u=d/o,f=s+(r-s)*u,p=Math.min(1,u/.12,(1-u)/.12),g=1+i*Math.sqrt(Math.max(0,p)),[m,_]=[Math.sin(f),Math.cos(f)];for(const[x,S]of[[1,.1],[g,.055]])for(const v of[-1,1])a.push(v*S*n,m*x*n*t.y,e+_*x*n*t.z)}const c=(d,u)=>d*4+u;for(let d=0;d<o;d++)for(const[u,f]of[[1,3],[2,0],[3,2]])l.push(c(d,u),c(d+1,f),c(d+1,u),c(d,u),c(d,f),c(d+1,f));l.push(c(0,0),c(0,3),c(0,1),c(0,0),c(0,2),c(0,3)),l.push(c(o,0),c(o,1),c(o,3),c(o,0),c(o,3),c(o,2));const h=new De;return h.setAttribute("position",new he(a,3)),h.setIndex(l),h.computeVertexNormals(),h}const Id=8;function zv(n,t,e){const i=Id,s=2,r=[];for(let c=0;c<=s;c++)for(let h=0;h<=i;h++){const d=h/i,u=-.45+1.55*d,f=.95-.5*Math.min(1,d/.6)+.45*c/s,p=new b(Math.cos(f)*Math.sin(u)*n.x,Math.cos(f)*Math.cos(u)*n.y,Math.sin(f)*n.z).normalize(),g=e(p).multiplyScalar(1.03);r.push(g.x,g.y,t+g.z)}const o=[],a=(c,h)=>h*(i+1)+c;for(let c=0;c<s;c++)for(let h=0;h<i;h++)o.push(a(h,c),a(h+1,c+1),a(h+1,c),a(h,c),a(h,c+1),a(h+1,c+1));const l=new De;return l.setAttribute("position",new he(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function Bv(n,t,e,i,s,r,o){const a=n.height/1.75,l=n.colours.head,c=n.colours.hairSheen,h={none:0,shaved:0,cropped:.04,short:.08,"chin-length":.18,"shoulder-length":.28,long:.42,"waist-length":.58}[n.hair]*a,d=(f,p,g,m=1.08)=>{const _=new b(f,p,g).normalize();return new b(_.x*i*s.x*m,_.y*i*s.y*m,e+_.z*i*s.z*m)},u=[];switch(t){case"ponytail":{const f=d(0,-1,.25,1.05),p=new b(0,f.y-i*.35,f.z-Math.max(h,.1*a));u.push(pe(le(f,p,i*.2,l),"ponytail")),u.push(pe(Nt(f,i*.14,n.colours.ink,void 0,6),"ponytail"));break}case"braided":for(const f of[-1,1]){const p=d(f*.75,-.55,-.35,1.02),g=new b(f*i*.85,-i*.95,p.z-Math.max(h,.12*a));u.push(pe(le(p,g,i*.13,l),"braid"));const m=7;for(let _=0;_<m;_++)u.push(pe(Nt(p.clone().lerp(g,_/(m-1)),i*.17,l,void 0,6),"braid"))}break;case"bun":{const f=i*.46,p=d(0,-.65,.76,r+.36),g=pe(Nt(p,f,l,void 0,12),"bun"),m=yo(g.geometry,()=>p,n.hairTexture,i*.6),_=g.geometry.getAttribute("normal"),x=new b(0,-.35,1).normalize(),S=new Float32Array(_.count);for(let T=0;T<_.count;T++){const M=Math.max(0,_.getX(T)*x.x+_.getY(T)*x.y+_.getZ(T)*x.z);S[T]=Math.min(1,.55*M*M+(m?.4*m[T]*m[T]:0))}u.push(c?{...g,shade:S,tone:c}:g);const v=d(0,-.65,.76,r+.02),w=new Yn(f*.62,i*.06,4,14);w.applyQuaternion(new Ne().setFromUnitVectors(new b(0,0,1),p.clone().sub(v).normalize())),w.translate(...v.clone().lerp(p,.45).toArray()),u.push(pe({geometry:w,colour:c??n.colours.ink},"bun"));break}case"topknot":{const f=d(0,-.1,1,1.22);u.push(pe(Nt(f,i*.26,l,void 0,8),"topknot")),u.push(pe(Nt(d(0,-.1,1,1.05),i*.14,n.colours.ink,void 0,6),"topknot"));break}case"dreadlocks":for(let f=0;f<11;f++){const p=Math.PI*(.9+1.2*f/10),g=d(Math.cos(p),Math.sin(p),.15,1.02),m=new b(g.x*1.2,g.y*1.2,g.z-Math.max(h,.1*a)*(f%2?.85:1));u.push(pe(Ki(g,m,i*.11,l),"lock"))}break;case"spiky":for(let f=0;f<9;f++){const p=f*Math.PI*2/8,g=f===8?new b(0,0,1):new b(Math.cos(p)*.7,Math.sin(p)*.7,.75).normalize();u.push(pe(wn(d(g.x,g.y,g.z,1),g,i*.14,i*.55,l),"spike"))}break;case"mohawk":u.push(pe({geometry:Ov(i,s,e,n.hair==="cropped"?.5:.65),colour:l},"crest"));break;case"brushed":{u.push(pe(Ki(d(-.32,.45,.85,1.07),d(-.32,-.45,.85,1.07),i*.035,n.colours.skin),"parting"));const f=zv(s,e,o),p=c?{shade:Zc(f.getAttribute("position").count,Id+1).map(g=>g*.5),tone:c}:{};u.push(pe({geometry:f,colour:l,...p},"fringe"));break}}return u}const kv={average:{half:.26,depth:.16},small:{half:.19,depth:.12},large:{half:.34,depth:.2},pointed:{half:.26,depth:.15}};function Gv(n){const t=n.colours,e=n.height,i=e/1.75,s=[],r=n.posture==="sitting",o=ia(n),a=gn(o.left_thigh).z,l=gn(o.torso).z,c=o.head.size.z/2,h=o.head.origin.z+c,d=o.left_thigh.size.x/2,u=o.left_foot.size.z,f=new Set(n.outlined);for(const D of["left","right"]){const ht=o[`${D}_thigh`],yt=o[`${D}_shin`],qt=o[`${D}_foot`],at=qt.origin.x;r?(s.push(pe(le(gn(ht),ht.origin,d,t.legs),"thigh")),s.push(pe(le(ht.origin,yt.origin,yt.size.x/2,t.legs),"shin"))):s.push(...ko(gn(ht).addScaledVector(ht.z,-d*.5),ht.origin,yt.origin,d,t.legs,["thigh","shin"])),s.push(os(new b(at,qt.origin.y,u/2),qt.size.clone(),t.feet)),f.has("ankles")&&s.push(pe(Js(at,yt.origin.y,u+.02*i,d*$s,1,t.ink),"band")),f.has("hips")&&s.push(pe(Js(at,r?.06*i:0,o.waist.origin.z-qc,d*$s,1,t.ink),"band"))}const p=o.torso.origin.z;s.push(ni(o.waist.origin.z,p,n.hipHalf,n.waistHalf,.62,t.hips)),s.push(ni(p,l,n.waistHalf,n.shoulderHalf*.92,.55,t.torso));const g=gn(o.left_upper_arm).z;s.push(le(new b(-n.shoulderHalf*.9,0,g),new b(n.shoulderHalf*.9,0,g),n.limbRadius*1.35,t.torso)),f.has("waist")&&s.push(pe(Js(0,0,p,n.waistHalf*$s,.62,t.ink),"band"));for(const D of["left","right"]){const ht=o[`${D}_upper_arm`],yt=o[`${D}_forearm`],qt=o[`${D}_hand`],at=yt.origin;s.push(...ko(gn(ht),ht.origin,at,n.limbRadius,t.arms,["upper arm","forearm"])),s.push(Nt(qt.origin.clone().addScaledVector(qt.z,n.limbRadius*1.25),n.limbRadius*1.25,t.hands,void 0,8)),f.has("wrists")&&s.push(pe(Js(at.x,at.y,at.z,n.limbRadius*$s,1,t.ink),"band"))}const m=o.neck.size.x/2;s.push(ni(o.neck.origin.z,gn(o.neck).z,m,m,1,t.neck));const _=l+n.limbRadius*.15+qc;f.has("neck")&&s.push(pe(Js(0,0,_,m*$s,1,t.collarEdge),"band"));const x=new b(.84,.95,1);s.push(Nt(new b(0,0,h),c,t.skin,x,14)),s.push(Ue(new Ni(c*.13,c*.3,6),t.skin,new b(0,c*.98,h-c*.08),new Xe(0,0,0)));const S=(D,ht)=>c*x.y*Math.sqrt(Math.max(0,1-(D/(c*x.x))**2-(ht/(c*x.z))**2));if(n.described&&!n.faceHidden){const D=c*.1,ht=p0(t.skin,Ba)<Tv?m0(t.skin,Ba):void 0;for(const $t of[-1,1]){const Ct=$t*c*.32,Pt=c*.12,C=new b(Ct,S(Ct,Pt),h+Pt),y=new b($t*.47,1,.12).normalize(),V=new Ne().setFromUnitVectors(new b(0,1,0),y),lt=.6,it=D/Math.sin(lt),xt=C.clone().addScaledVector(y,-it*Math.cos(lt)+D*.05),vt=(_t,bt,nt,Tt)=>{const kt=new bn(_t,Tt,bt>.4?2:1,0,Math.PI*2,0,bt);return kt.applyQuaternion(V),kt.translate(xt.x,xt.y,xt.z),pe({geometry:kt,colour:nt},"eye")};if(s.push(vt(it,lt,Ba,12)),s.push(vt(it*1.015,Math.asin(Math.min(1,D*.6/(it*1.015))),t.eyes??Av,10)),ht){const _t=new Yn(D*1.1,D*.2,3,12);_t.applyQuaternion(new Ne().setFromUnitVectors(new b(0,0,1),y)),_t.translate(C.x,C.y+D*.06,C.z),s.push(pe({geometry:_t,colour:ht},"eyelid"))}const J=$t*c*.16,Q=$t*c*.48,dt=c*.285,O=t.brow,st=new b(J,S(J,dt),h+dt),tt=new b(Q,S(Q,dt-c*.015),h+dt-c*.015);s.push(pe(Ki(st,tt,c*.045,O),"brow"))}const yt=-c*.45,qt=c*.24,at=new b(0,S(0,yt-c*.04),h+yt-c*.04);for(const $t of[-1,1]){const Ct=new b($t*qt,S(qt,yt),h+yt);s.push(pe(Ki(at,Ct,c*.04,t.faceInk),"mouth"))}}const v=n.headCovered?"loose":n.hairStyle,w=!n.headCovered&&(v==="mohawk"||n.hair==="shaved"),T=w||v==="brushed"||v==="swept_back"?"straight":n.hairTexture,M=!n.headCovered&&!w&&v!=="voluminous"&&(n.hair==="cropped"||n.hair==="short"),E=n.headCovered?1.06:w?1.04:M?n.hair==="cropped"?1.035:1.05:1.05*n.hairVolume*(v==="voluminous"?1.25:1),P=n.hairTexture==="straight"||n.hairTexture==="wavy",R=M?n.hair==="short"?E*(P?1.32:n.hairVolume*1.065):E*n.hairVolume:E,N=D=>fe((D.z/D.length()-.1)/.8),F=D=>1+(R/E-1)*N(D);let U=D=>D.clone().multiplyScalar(c),I=(D,ht,yt)=>0,G=D=>D.clone().normalize(),K=D=>0,H=(D,ht)=>Number.NEGATIVE_INFINITY,L=(D,ht,yt)=>{};const z=g0.includes(v),X={"chin-length":h-c*(n.hairTexture==="coily"?.85:n.hairTexture==="curly"?.95:1.15),"shoulder-length":g-.03*e,long:g-.12*e,"waist-length":p+.02*e}[n.hair],ot=!n.headCovered&&z&&X!==void 0,Et=h+c*.1,W=ot&&n.hair==="chin-length"&&(n.hairTexture==="curly"||n.hairTexture==="coily"),rt=ot&&!W&&T===n.hairTexture&&n.hairTexture!=="straight",mt=ot&&n.hair!=="chin-length"&&(n.hairTexture==="curly"||n.hairTexture==="coily"),At=D=>mt?c*Dv*fe((D-.5)/.5)*(1-fe((D-1.8)/.3)):0,St=(D,ht)=>{const yt=Math.abs(Math.atan2(D,-ht));return n.hair!=="chin-length"?Et-c*.25*fe((yt-1.6)/.3)+At(yt):Et},pt=(D,ht)=>1-fe((Math.abs(Math.atan2(D,-ht))-(mt?Lv:.8))/.4),te=(D,ht)=>{if(W&&n.hairTexture==="curly")return 1-fe((Et-(D.z+h))/(c*.1));if(!ot||W)return 1;const yt=1-fe((Et+c*ht-(D.z+h))/(c*ht))*fe((.45-D.y/c)/.3);return rt?yt+(1-fe((St(D.x,D.y)+c*.03-(D.z+h))/(c*.08))-yt)*pt(D.x,D.y):yt},Ht=D=>te(D,.15),Ft=D=>te(D,.3);if(n.headCovered||n.hair!=="none"){const D=!n.headCovered&&T!=="straight",ht=D&&T==="coily",yt=f.has("hairline")&&!w&&!n.headCovered,qt=Math.PI*(yt&&!D?.53:.55),at=ht?28:D?24:yt?32:16,$t=D?12:9,Ct=new bn(c,at,$t,0,Math.PI*2,0,qt);Uv(Ct,at);const Pt=new b(0,0,h),C=new Xe(Math.PI/2+Rv+(v==="swept_back"||v==="brushed"?.3:0),0,0),y=new b(0,0,1).applyEuler(C),V=1/Math.hypot(y.x/x.x,y.y/x.y,y.z/x.z),lt=new b(x.x*E,E,V*E),it=new Ne().setFromEuler(C).invert();U=nt=>{const Tt=nt.clone().applyQuaternion(it);return nt.clone().multiplyScalar(c/Math.hypot(Tt.x/lt.x,Tt.y/lt.y,Tt.z/lt.z)*F(nt))};const xt=nt=>{if(R===E)return;const Tt=nt.getAttribute("position"),kt=new b;for(let ct=0;ct<Tt.count;ct++)kt.fromBufferAttribute(Tt,ct).sub(Pt),kt.multiplyScalar(F(kt)).add(Pt),Tt.setXYZ(ct,kt.x,kt.y,kt.z);Tt.needsUpdate=!0,nt.computeVertexNormals()},vt=nt=>{if(!M)return 1;const Tt=nt.clone().sub(Pt);return fe((Tt.z/Tt.length()-.05)/.45)},J=w?Ro(t.skin,t.head,uh):t.head,Q=pe(Ue(Ct,J,Pt,C,lt),"cap");xt(Q.geometry);const dt=nt=>{const Tt=nt.clone().sub(Pt).applyQuaternion(it).divide(lt);return Math.acos(Math.max(-1,Math.min(1,Tt.y/(Tt.length()||1))))/qt},O=nt=>n.headCovered?0:fe((dt(nt)-.6)/.4),st=nt=>{if(!rt||n.hairTexture!=="wavy")return 0;const Tt=Math.abs(Math.atan2(nt.x,-nt.y));return .5*fe((St(nt.x,nt.y)-c*.06-nt.z)/(c*.2))*(1-fe((Tt-1.6)/.35))};K=nt=>vt(nt)*(1-.7*O(nt));const tt=nt=>{const Tt=Math.max(O(nt),st(nt));if(Tt<=0)return 1;const kt=nt.clone().sub(Pt),ct=kt.length(),Vt=c*1.03/Math.hypot(kt.x/(ct*x.x),kt.y/(ct*x.y),kt.z/(ct*x.z));return Vt>=ct?1:(ct+(Vt-ct)*Tt)/ct};{const nt=Q.geometry.getAttribute("position"),Tt=new b;for(let kt=0;kt<nt.count;kt++){const ct=tt(Tt.fromBufferAttribute(nt,kt));ct!==1&&nt.setXYZ(kt,Pt.x+(Tt.x-Pt.x)*ct,Pt.y+(Tt.y-Pt.y)*ct,Tt.z)}nt.needsUpdate=!0,Q.geometry.computeVertexNormals()}const _t=new Ne().setFromEuler(C).invert();I=(nt,Tt,kt)=>{const ct=Math.hypot(nt,Tt)||1,Vt=new b(nt/ct,Tt/ct,0).applyQuaternion(_t).divide(lt),Qt=new b(0,0,kt-Pt.z).applyQuaternion(_t).divide(lt),[It,ge,Ie]=[Vt.dot(Vt),2*Vt.dot(Qt),Qt.dot(Qt)-c*c],Gt=ge*ge-4*It*Ie;if(Gt<0)return 0;const Xt=(-ge+Math.sqrt(Gt))/(2*It);return Xt*tt(new b(nt/ct*Xt,Tt/ct*Xt,kt))};const bt=new Ne().setFromEuler(C);if(G=nt=>nt.clone().sub(Pt).applyQuaternion(_t).divide(lt).divide(lt).applyQuaternion(bt).normalize(),Kc(Q.geometry,at),n.headCovered)s.push(Q);else{const nt=Q.geometry.getAttribute("position"),Tt=new b,kt=Array.from({length:nt.count},(Xt,re)=>Ht(Tt.fromBufferAttribute(nt,re).sub(Pt))),ct=rt?Q.geometry.clone():void 0,Vt=yo(Q.geometry,()=>Pt,T,c,1,void 0,Xt=>vt(Xt)*Ft(Xt.clone().sub(Pt))*(1-.7*O(Xt)));Kc(Q.geometry,at);const Qt=new Float32Array(nt.count);if(Vt)for(let Xt=0;Xt<nt.count;Xt++)Qt[Xt]=Ls*Vt[Xt]*Vt[Xt]*kt[Xt]+Ga[T]*(1-kt[Xt]);const It=ct?yo(ct,()=>Pt,T,c,1,void 0,Xt=>K(Xt)):void 0;if(ct&&It&&Vt){const Xt=(ve,Fe)=>{const _e=ve.getIndex(),oe=ve.getAttribute("position"),Ye=sn=>oe.getZ(sn)>Et-c*.5&&oe.getZ(sn)<Et+c*.35&&oe.getY(sn)<c*(mt?.7:.2),Un=[];for(let sn=0;sn<_e.count;sn+=3){const[Mn,ai,qn]=[_e.getX(sn),_e.getX(sn+1),_e.getX(sn+2)];(Ye(Mn)||Ye(ai)||Ye(qn))&&Un.push(Mn,ai,qn)}const nn=new De;nn.setAttribute("position",oe),nn.setAttribute("normal",ve.getAttribute("normal")),nn.setIndex(Un);const ri=new we(nn,new Zo({side:Gn})),He=new Bo,Oe=new Ln,je=new b,oi=ve.getAttribute("position"),an=ve.getAttribute("normal");return(sn,Mn,ai)=>{const qn=Math.hypot(sn,Mn)||1;He.set(new b(0,0,ai),new b(sn/qn,Mn/qn,0));const A=He.intersectObject(ri,!1).at(-1);if(!(A!=null&&A.face))return;const{a:k,b:j,c:q}=A.face;Oe.setFromAttributeAndIndices(oi,k,j,q).getBarycoord(A.point,je);const Z=new b().addScaledVector(new b().fromBufferAttribute(an,k),je.x).addScaledVector(new b().fromBufferAttribute(an,j),je.y).addScaledVector(new b().fromBufferAttribute(an,q),je.z).normalize();return{r:A.distance,shade:je.x*Fe(k)+je.y*Fe(j)+je.z*Fe(q),normal:Z}}},re=Xt(Q.geometry,ve=>Qt[ve]),Le=Xt(ct,ve=>Ls*It[ve]*It[ve]);L=(ve,Fe,_e)=>{const[oe,Ye]=[re(ve,Fe,_e),Le(ve,Fe,_e)];return oe&&Ye?{r:oe.r,shade:oe.shade,normal:oe.normal,fullR:Ye.r,fullShade:Ye.shade}:void 0}}if(yt)for(let Xt=0;Xt<=$t;Xt++)for(let re=0;re<=at;re++){const Le=(re>>1)*3%4/3,ve=fe((Xt/$t-(.79+.12*Le))/.1),Fe=Xt*(at+1)+re,_e=fe(((nt.getY(Fe)-Pt.y)/c-.05)/.3);Qt[Fe]=Math.max(Qt[Fe],.9*ve*_e*(re%2?1:.15))}const ge=yt?t.hairEdge:t.hairSheen;s.push(Vt||yt?{...Q,shade:Qt,tone:ge}:Q);{const Xt=Array.from({length:at},(re,Le)=>{const ve=$t*(at+1)+Le;return[Math.atan2(nt.getX(ve),-nt.getY(ve)),nt.getZ(ve)]}).sort((re,Le)=>re[0]-Le[0]);H=(re,Le)=>{const ve=Math.atan2(re,-Le),Fe=Xt.findIndex(nn=>nn[0]>=ve),[_e,oe]=Fe<=0?[Xt[Xt.length-1],Xt[0]]:[Xt[Fe-1],Xt[Fe]],Ye=(oe[0]-_e[0]+2*Math.PI)%(2*Math.PI)||1,Un=(ve-_e[0]+2*Math.PI)%(2*Math.PI)/Ye;return _e[1]+(oe[1]-_e[1])*Math.min(1,Math.max(0,Un))}}const Ie=Fv(Q.geometry,at,$t,Pt,Xt=>c*.97/Math.hypot(Xt.x/x.x,Xt.y/x.y,Xt.z/x.z)),Gt=new Float32Array(4*(at+1));for(let Xt=0;Xt<4;Xt++)for(let re=0;re<=at;re++)Gt[Xt*(at+1)+re]=Qt[$t*(at+1)+re];s.push(pe(Vt||yt?{geometry:Ie,colour:J,shade:Gt,tone:ge}:{geometry:Ie,colour:J},"rim"))}}if(ot&&X!==void 0){const D=1.04*n.hairVolume*(v==="voluminous"?1.2:1),ht=Et,yt=n.hair!=="chin-length",qt=3.8,at=n.hairTexture!=="straight",$t=yt&&(n.hairTexture==="curly"||n.hairTexture==="coily"),Ct=yt&&n.hairTexture==="wavy",Pt=$t?n.hairTexture==="coily"?12:14:W?10:rt&&n.hairTexture==="wavy"?Cv:at?12:8,C=$t&&n.hairTexture==="curly"?16:20,y=new ei(c,c,ht-X,C,Pt,!0,-qt/2,qt);if(y.rotateX(Math.PI/2),y.translate(0,0,(ht+X)/2),yt){const Gt=y.getAttribute("position"),Xt=rt&&n.hairTexture==="wavy"?Pv:at?1.25:1.6;for(let re=0;re<Gt.count;re++)Gt.setZ(re,ht-(ht-X)*Math.max(0,(ht-Gt.getZ(re))/(ht-X))**Xt)}const V=Math.max(h-c*1.05,X+.35*(ht-X)),lt=yt?1.3:1.12,it=yt?0:{coily:.3,curly:.2}[n.hairTexture]??0,xt=Gt=>Gt>=V?1-.1*fe((ht-Gt)/(ht-V)):.9+(lt-.9)*fe((V-Gt)/(V-X)),vt=Gt=>yt?-c*.25*fe((V-Gt)/(.5*(V-X))):0,J=y.getAttribute("position"),Q=Gt=>{const Xt=Math.floor(Math.min(Gt,C-1)/2),re=Math.sin(Xt*12.9898+7*78.233)*43758.5453;return c*(.05+.25*(re-Math.floor(re)))},dt=new Float64Array(C+1),O=new Float32Array(J.count).fill(1),st=new Float32Array(J.count).fill(Ga[n.hairTexture]),tt=new Array(J.count);for(let Gt=0;Gt<J.count;Gt++){const Xt=Math.abs(Math.atan2(J.getX(Gt),-J.getY(Gt))),re=rt&&n.hairTexture==="wavy"?fe((Xt-.9)/.5):0,Le=Gt%(C+1),ve=Math.sin(Math.floor(Math.min(Le,C-1)/2)*12.9898+13*78.233)*43758.5453,Fe=rt?c*(Le%2===1?.05+.1*(ve-Math.floor(ve)):.015)*(1-fe((Xt-.4)/.4)):0,_e=(yt?Math.max(ht-c*.25*fe((Xt-1.6)/.3),at?Number.NEGATIVE_INFINITY:Math.min(ht,H(J.getX(Gt),J.getY(Gt))-c*.03)):ht)+Fe+At(Xt);dt[Gt%(C+1)]=_e;const oe=_e-(_e-X)*(ht-J.getZ(Gt))/(ht-X),Ye=xt(oe),Un=!at&&Math.abs(oe-X)<1e-5&&Gt%(C+1)%2?-.012*i:0;let[nn,ri]=[J.getX(Gt),J.getY(Gt)];if(yt){const Wt=Math.min(Gt%(C+1),C-Gt%(C+1)),ne=Math.max(0,1-Wt/3)*(.8+.2*Math.sin(Wt*2.3+(Gt%(C+1)>C/2?1:0))),[ce,Ut]=$t?[1.1,.25]:[.85,.45],ue=fe((h-c*.05-oe)/(c*.35))*(1-fe((h-c*ce-oe)/(c*Ut))),Te=.3*ne*ue*Math.sign(nn);[nn,ri]=[nn*Math.cos(Te)-ri*Math.sin(Te),nn*Math.sin(Te)+ri*Math.cos(Te)]}let[He,Oe]=[nn*x.x*D*Ye,ri*x.y*D*Ye+vt(oe)];const je=Math.hypot(He,Oe),oi=1.012+.013*fe(((mt?_e:ht)-oe)/(c*.06));let an=I(He,Oe,oe)*oi,sn=0;if(rt&&an>0){const Wt=Gt%(C+1),ne=Math.floor(Math.min(Wt,C-1)/2),ce=Math.sin(ne*12.9898+11*78.233)*43758.5453;O[Gt]=fe((_e-oe)/(c*(.08+.14*(ce-Math.floor(ce)))*(1+2*re)));const Ut=oe>_e-c*.3&&pt(He,Oe)>0?L(He,Oe,oe):void 0;if(Ut&&oe>Math.min(_e,ht)-c*.01){const ue=qt/C;for(const Te of[-.5,-.25,.25,.5]){const[Ce,Ae]=[Math.cos(Te*ue),Math.sin(Te*ue)],qe=L(He*Ce-Oe*Ae,He*Ae+Oe*Ce,oe);qe&&(Ut.r=Math.max(Ut.r,qe.r))}}if(Ut){const ue=mt?1:pt(He,Oe),Te=fe((_e-oe)/(c*.06))*(1-O[Gt]);an=Math.max(an,an+(Math.max(Ut.r,Ut.r+(Ut.fullR-Ut.r)*Te)*oi-an)*ue),st[Gt]=Ut.shade+(Ut.fullShade-Ut.shade)*fe((_e-oe)/(c*.06)),tt[Gt]=Ut.normal,sn=Ut.r*oi}}const Mn=Gt%(C+1),ai=Math.min(1,Math.min(Mn,C-Mn)/2)+(1-Math.min(1,Math.min(Mn,C-Mn)/2))*fe((h-c*.2-oe)/(c*.5)),qn=fe((ht-oe)/(c*.6))*ai,A=(ht-oe)/(ht-X),k=(oe-h)/(c*x.z),j=je>0&&Math.abs(k)<1?c*1.02*Math.sqrt(1-k*k)/Math.hypot(He/je/x.x,Oe/je/x.y):0,q=1-Math.min(1,Math.min(Mn,C-Mn)/2),Z=an>0?an*(1-.06*q*fe((oe-(_e-c*.2))/(c*.15))):j,Lt=an>0&&n.hairTexture!=="curly"?c*.06*fe((ht-oe)/(c*.12)):0,Yt=n.hairTexture==="curly"?A:A*A,Dt=it?Z+Lt+(Math.max(Z+Lt,I(He,Oe,ht)*1.012*(1-it*Yt))-Z-Lt)*ai:Z>0?Z+(Math.max(je,Z)-Z)*qn:je;let zt=Dt;if(rt&&n.hairTexture==="wavy"){let Wt=0;for(let ce=0;ce<=6;ce++)Wt=Math.max(Wt,I(He,Oe,oe+(_e+c*.25-oe)*ce/6));const ne=O[Gt]*fe((St(He,Oe)-c*.06-oe)/(c*.1))*(1-fe((_e-c*.45-oe)/(c*.3)));zt=Math.max(Dt-(Dt-Math.min(Dt,Wt*1.012)+c*Ld*.5)*ne,an>0?Math.max(I(He,Oe,oe)*oi,sn):j)}je>0&&([He,Oe]=[He*Math.min(Dt,zt)/je,Oe*Math.min(Dt,zt)/je]),J.setXYZ(Gt,He,Oe,oe+Un)}y.computeVertexNormals();const _t={geometry:$c(y),colour:t.head},bt=Gt=>fe((ht-Gt)/(c*($t?.1:.2))),nt=W?n.hairTexture==="coily"?1.3:1.6:n.hairTexture==="wavy"&&yt?Math.max(.4,Math.min(1.6,24*Math.PI/(21*((ht-X)/c)))):.4,Tt=Gt=>new b(0,vt(Gt.z),Gt.z),kt=_t.geometry.getAttribute("position").count/2,ct=Float32Array.from({length:kt*2},(Gt,Xt)=>O[Xt%kt]),Vt=$t?Iv(_t.geometry,C,n.hairTexture==="coily"?2:2.5,Tt,qt,c,.03*i,(Gt,Xt)=>fe((dt[Xt]-Gt.z)/(c*.45))):yo(_t.geometry,Tt,n.hairTexture,c,nt,void 0,(Gt,Xt)=>W?fe((ht-Gt.z)/(c*.12)):rt?ct[Xt]:bt(Gt.z),W||Ct?ht:0,Ct?{swing:1.3,lobes:2,strands:.3}:void 0);{const Gt=_t.geometry.getAttribute("position"),Xt=_t.geometry.getAttribute("normal"),re=new b,Le=new b;for(let ve=0;ve<Gt.count;ve++){re.fromBufferAttribute(Gt,ve);const Fe=ve%(Gt.count/2)%(C+1),_e=(1-Math.min(1,Math.min(Fe,C-Fe)/2))*(1-fe((h-c*.2-re.z)/(c*.5))),oe=rt?tt[ve%(Gt.count/2)]:void 0,Ye=oe?Math.max(1-fe((dt[Fe]-re.z)/(c*.12)),_e):rt?_e:Math.max(1-fe((ht-re.z)/(c*.35)),_e);if(Ye<=0)continue;const Un=(oe&&Ye>_e?oe.clone():G(re)).multiplyScalar(ve<Gt.count/2?1:-1);Le.fromBufferAttribute(Xt,ve).lerp(Un,Ye).normalize(),Xt.setXYZ(ve,Le.x,Le.y,Le.z)}}const Qt=_t.geometry.getAttribute("position"),It=!at&&t.hairSheen?{shade:Zc(Qt.count,C+1).map((Gt,Xt)=>Gt*.45*fe((ht-Qt.getZ(Xt))/c)),tone:t.hairSheen}:{},ge=Nv(pe({..._t,...It},"hair"),Vt,t.hairSheen),Ie=$t?.55:Ct?.7:1;if(Vt&&ge.shade&&!W){const Gt=re=>{if(rt)return ct[re];const Le=re%kt%(C+1);return $t?fe((dt[Le]-Qt.getZ(re))/Q(Le)):bt(Qt.getZ(re))},Xt=re=>rt?st[re%kt]:Ga[n.hairTexture];ge.shade=ge.shade.map((re,Le)=>re*Ie*Gt(Le)+Xt(Le)*(1-Gt(Le)))}s.push(ge)}!n.headCovered&&n.hair!=="none"&&s.push(...Bv(n,v,h,c,x,E,U));const wt=h+c*.02,$=c*.07,Mt=D=>{const ht=D.geometry.getAttribute("normal"),yt=new Float32Array(ht.count);for(let qt=0;qt<ht.count;qt++)yt[qt]=.9*Math.min(1,Math.max(0,ht.getY(qt)*1.2));return{...D,shade:yt,tone:t.earEdge}};if(n.described&&!n.earsHidden){const D=kv[n.ears];for(const ht of[-1,1]){const yt=new b(ht*(c*x.x+$*.6),-c*.08,wt);if(s.push(Mt(pe(Ue(new bn(1,8,6),t.skin,yt,new Xe(.15,0,ht*.3),new b($,c*D.depth,c*D.half)),"ear"))),n.ears==="pointed"){const qt=yt.clone().add(new b(0,-c*.05,c*D.half*.8));s.push(Mt(pe(wn(qt,new b(ht*.25,-.35,1).normalize(),c*.06,c*.38,t.skin,4),"ear")))}}}if(t.facialHair&&n.facialHair!=="none"){const D=t.facialHair,ht=(Ct,Pt,C=1)=>(Ct.rotateX(-Math.PI/2),Ct.scale(x.x*Pt,x.y*Pt,x.z*Pt*C),Ct.translate(0,0,h),Ct),yt=(Ct,Pt,C,y,V,lt=1,it=16)=>({geometry:ht(new bn(c,it,6,Pt-C/2,C,0,Ct),y,lt),colour:V}),qt=(Ct,Pt,C,y,V=1)=>{const lt=Ct-ka/c/2,it=c*Math.sin(lt)*1.006,xt=new ei(it,it,ka,16,1,!0,Pt-C/2-Math.PI/2,C);return xt.translate(0,c*Math.cos(lt),0),{geometry:ht(xt,y,V),colour:t.facialHairEdge??t.ink}},at=Math.PI/2,$t=4;if(n.facialHair==="beard"||n.facialHair==="stubble"){const Ct=n.facialHair==="beard",Pt=n.beardReach===void 0?.12:.06+.06*Math.min(1,n.beardReach*4),C=Ct?1+Pt:1.012,y=Ct?1+Pt:1,V=Ct?D:Ro(t.skin,D,uh),lt=20,it=ht(Gu(c,lt,6,at-$t/2,$t,()=>0,co),C,y),xt=(vt,J)=>t.facialHairEdge?{shade:Zc(vt.getAttribute("position").count,J),tone:t.facialHairEdge}:{};if(s.push(pe({geometry:it,colour:V,...Ct?xt(it,lt+1):{}},Ct?"beard":"stubble")),Ct&&f.has("jawline")){const vt=ka/c,J=Gu(c*1.006,20,1,at-$t/2,$t,Q=>co(Q)-vt,co);s.push(pe({geometry:ht(J,C,y),colour:t.facialHairEdge??t.ink},"jawline"))}if(!Ct){const vt=t.facialHairEdge??D,J=c*.028;for(let Q=0;Q<Bu;Q++)for(let dt=0;dt<ku;dt++){const O=Math.sin(Q*12.9898+dt*78.233)*43758.5453,st=(Q+.5+.35*Math.sin(O))/Bu,tt=at-$t/2+$t*st;if(Math.abs(tt-at)>1.45)continue;const _t=co(tt)*(dt+.5+.3*Math.cos(O))/(ku+.3),bt=new b(-Math.cos(tt)*Math.sin(_t),Math.cos(_t),Math.sin(tt)*Math.sin(_t)).multiplyScalar(c*1.02),nt=new Xl(J*1.2,0);nt.setIndex([...Array(nt.getAttribute("position").count).keys()]),nt.translate(bt.x,bt.y,bt.z),s.push(pe({geometry:ht(nt,1,1),colour:vt},"stubble-dot"))}}if(Ct&&n.beardLength!==void 0&&n.beardLength>10){const vt=Math.min((n.beardLength-10)/100,e/3),J=h-c*C*y,Q=new b(0,c*.75,J+c*.6),dt=new b(0,n.shoulderHalf*.92*.55+c*.3,J-vt),O=10,st=new Ni(c*.62,Q.distanceTo(dt),O,1,!0);st.scale(1,1,.4),st.applyMatrix4(new Jt().compose(Q.clone().add(dt).multiplyScalar(.5),new Ne().setFromUnitVectors(new b(0,1,0),new b().subVectors(dt,Q).normalize()),new b(1,1,1)));const tt=$c(st);s.push(pe({geometry:tt,colour:D,...xt(tt,O+1)},"beard"))}}else n.facialHair==="goatee"&&(s.push(pe(yt(.75,at,.9,1.1,D,1.08),"beard")),f.has("jawline")&&s.push(pe(qt(.75,at,.9,1.1,1.08),"jawline")));if(n.facialHair==="moustache"||n.facialHair==="beard"||n.facialHair==="goatee"){const Ct=-c*.32,Pt=new b(0,S(0,Ct)+c*.02,h+Ct);for(const C of[-1,1]){const y=new b(C*c*.28,S(c*.28,-c*.43)+c*.02,h-c*.43);s.push(pe(Ki(Pt,y,c*.06,D),"moustache"))}}}const ft=t.faceInk,Rt=h+c*.12,gt=c*1,Zt=c*.2,Ot=c*.04,se=D=>c*x.x*Math.sqrt(Math.max(0,1-((D-h)/(c*x.z))**2));for(const D of n.features)if(D==="glasses"||D==="sunglasses"){for(const ht of[-1,1]){const yt=new b(ht*c*.32,gt,Rt);D==="glasses"?s.push(Ue(new Yn(Zt,Ot,4,12),ft,yt,new Xe(Math.PI/2,0,0))):s.push(Ue(new ei(Zt*1.1,Zt*1.1,Ot*1.5,12),ft,yt)),s.push(Ki(new b(ht*(c*.32+Zt),gt-Ot,Rt),new b(ht*se(Rt),0,Rt),Ot*.8,ft))}s.push(Ki(new b(-c*.32+Zt,gt,Rt),new b(c*.32-Zt,gt,Rt),Ot*.8,ft))}else if(D==="eyepatch"){const ht=new b(-c*.32,gt,Rt);s.push(Ue(new ei(Zt*1.15,Zt*1.15,Ot*1.5,12),ft,ht));const yt=new b(ht.x/x.x,ht.y/x.y,(ht.z-h)/x.z).normalize(),qt=new b(1,0,.5).normalize(),at=new b().crossVectors(yt,qt).normalize(),$t=new Yn(1,Ot*.8/c,3,24);$t.applyQuaternion(new Ne().setFromUnitVectors(new b(0,0,1),at)),$t.scale(c*x.x*1.03,c*x.y*1.03,c*x.z*1.03),$t.translate(0,0,h),s.push(pe({geometry:$t,colour:ft},"strap"))}else if(D==="earrings")for(const ht of[-1,1]){const yt=h-c*.35,qt=new b(ht*(se(yt)+Ot),0,yt);s.push(pe(Ue(new Yn(c*.12,Ot*.9,3,8),ft,qt,new Xe(0,Math.PI/2,0)),"earring"))}const ae=h+c*.8,xe=t.hair??t.skin;for(const D of n.extras)if(D==="tail")s.push(le(new b(0,-n.hipHalf*.55,a-.02*e),new b(0,-n.hipHalf*.55-.35*i,r?.03:a-.3*e),n.limbRadius*.6,xe,!1));else if(D==="wings")for(const ht of[-1,1])s.push(pe(Kl(ht,i,new b(ht*n.shoulderHalf*.45,-.1*i,g-.04*e),xe),"wing"));else if(D==="antlers")for(const ht of[-1,1]){const yt=new b(ht*c*.45,0,ae),qt=new b(ht*c*1.5,-c*.2,ae+c*1.4);s.push(pe(le(yt,qt,c*.07,Ii,!1),"antler")),s.push(pe(le(yt.clone().lerp(qt,.5),new b(ht*c*.7,c*.3,ae+c*1.2),c*.06,Ii,!1),"antler"))}else if(D==="horns")for(const ht of[-1,1]){const yt=Ue(new Ni(c*.16,c*.7,6),Ii,new b(ht*c*.45,c*.15,ae+c*.2),new Xe(Math.PI/2,0,-ht*.35));s.push(pe(yt,"horn"))}return s}function Hv(n){const t=ia(n),e=n.height/1.75,i=gn(t.torso).z,s=t.head.size.z/2,r=gn(t.left_upper_arm).z,o=t.neck.size.x/2;return[ni(0,.03*e,.17*e,.19*e,1,""),le(new b(0,0,.03*e),new b(0,0,t.waist.origin.z+.02*e),.025*e,""),ni(t.waist.origin.z,t.torso.origin.z,n.hipHalf,n.waistHalf,.62,""),ni(t.torso.origin.z,i,n.waistHalf,n.shoulderHalf*.92,.55,""),le(new b(-n.shoulderHalf*.9,0,r),new b(n.shoulderHalf*.9,0,r),n.limbRadius*1.35,""),ni(t.neck.origin.z,gn(t.neck).z,o,o,1,""),Nt(new b(0,0,t.head.origin.z+s),s,"",new b(.84,.95,1),14)]}function Nd(n){const t=new jt,e=new jt,i=(n.plan.kind==="human"?Gv(n):lv(n)).map(({geometry:r,colour:o,shade:a,tone:l})=>{r.deleteAttribute("uv"),t.set(o),l&&e.set(l);const c=r.getAttribute("position").count,h=new Float32Array(c*3);for(let d=0;d<c;d++){const u=a&&l?a[d]:0,f=(p,g)=>Math.min(1,Math.max(0,p+(g-p)*u));h.set([f(t.r,e.r),f(t.g,e.g),f(t.b,e.b)],d*3)}return r.setAttribute("color",new Nn(h,3)),r}),s=na(i,!1);for(const r of i)r.dispose();if(!s)throw new Error("figure parts could not be merged");return n.posture==="reclining"&&s.applyMatrix4(Dd(n)),s.computeBoundingBox(),s.computeBoundingSphere(),s}class Vv{constructor(){li(this,"geometries",new Map);li(this,"used",new Set)}geometry(t){const e=JSON.stringify(t);let i=this.geometries.get(e);return i||(i=Nd(t),this.geometries.set(e,i)),this.used.add(e),i}sweep(t){for(const[e,i]of this.geometries)this.used.has(e)||t!=null&&t.has(i)||(i.dispose(),this.geometries.delete(e));this.used.clear()}get size(){return this.geometries.size}dispose(){for(const t of this.geometries.values())t.dispose();this.geometries.clear(),this.used.clear()}}function Ud(n,t){if(n.userData.headOutline)return n.userData.headOutline;const e=n.getAttribute("position"),i=[];let s=Number.NEGATIVE_INFINITY;for(let a=0;a<e.count;a++){const l=e.getZ(a);l<t||(i.push(e.getX(a),e.getY(a),l),s=Math.max(s,l))}if(i.length===0&&e.count>0)return Ud(n,Number.NEGATIVE_INFINITY);const r=new Set;for(const a of[-60,-40,-20,0,10,20,30,40,50,60,70,80,90]){const l=a*Math.PI/180;for(let c=0;c<24;c++){const h=c/24*2*Math.PI,d=-Math.sin(l)*Math.cos(h),u=-Math.sin(l)*Math.sin(h),f=Math.cos(l);let p=0,g=Number.NEGATIVE_INFINITY;for(let m=0;m<i.length;m+=3){const _=i[m]*d+i[m+1]*u+i[m+2]*f;_>g&&(g=_,p=m)}i.length&&r.add(p)}}const o=[new b(0,0,s),...[...r].map(a=>new b(i[a],i[a+1],i[a+2]))];return n.userData.headOutline=o,o}function Wv(n,t,e,i,s,r,o){const a=new we(o?o.geometry(n):Nd(n),r);o&&(a.userData.keptGeometry=!0);const l=0,c=0;return a.rotation.z=Math.hypot(l,c)>1e-6?Math.atan2(-l,c):Math.PI,a.position.set(t,e,i),a.userData.part="body",a}const Fd=40,Hu=24,lo=6,Vu=6,Od=8;class Dr{constructor(){li(this,"points",[]);li(this,"triangles",[])}add(t){return this.points.push(t),this.points.length-1}band(t,e){for(let i=0;i+1<t.length;i++){const s=t[i].length;for(let r=0;r<s;r++){if(e!=null&&e(i,r))continue;const o=t[i][r],a=t[i][(r+1)%s],l=t[i+1][(r+1)%s],c=t[i+1][r];this.triangles.push(o,a,l,o,l,c)}}}cap(t,e){const i=t.filter((r,o)=>{const a=this.points[r],l=this.points[t[(o+1)%t.length]];return Math.hypot(a[0]-l[0],a[1]-l[1])>1e-9});if(i.length<3)return;const s=i.map(r=>new ut(this.points[r][0],this.points[r][1]));for(const[r,o,a]of Mi.triangulateShape(s,[])){const l=Mi.area([s[r],s[o],s[a]])>0;this.triangles.push(...l===e?[i[r],i[o],i[a]]:[i[r],i[a],i[o]])}}ring(t){return t.map(e=>this.add(e))}}function as(n,t,e){const i=new De;i.setAttribute("position",new he(n.points.flatMap(([l,c,h])=>[l*1e3,c*1e3,h*1e3]),3)),i.setIndex(n.triangles);const s=iv(i,Fd*Math.PI/180);i.dispose();const r=s.getAttribute("position"),o=s.getAttribute("normal"),a=new b;for(let l=0;l<r.count;l++)r.setXYZ(l,r.getX(l)/(1e3*t[0]),r.getY(l)/(1e3*t[1]),r.getZ(l)/(1e3*t[2])),a.set(o.getX(l)*t[0],o.getY(l)*t[1],o.getZ(l)*t[2]).normalize(),o.setXYZ(l,a.x,a.y,a.z);return s.userData.open=e,s}const ts=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],Eo=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]],qi=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],Go=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],bo=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Ho=n=>Math.hypot(n[0],n[1],n[2]),$i=n=>qi(n,1/(Ho(n)||1)),$l=n=>(t,e)=>(t-.5)*n[e];function Jc(n,t){const e=n.length;return n.map(([i,s],r)=>{const[o,a]=n[(r+e-1)%e],[l,c]=n[(r+1)%e],h=[i-o,s-a],d=[l-i,c-s],u=Math.hypot(h[0],h[1])||1,f=Math.hypot(d[0],d[1])||1,p=[-h[1]/u,h[0]/u],g=[-d[1]/f,d[0]/f],m=[p[0]+g[0],p[1]+g[1]],_=1+p[0]*g[0]+p[1]*g[1],x=Math.min(t/Math.max(_,1e-9),4*t/(Math.hypot(m[0],m[1])||1));return[i+m[0]*x,s+m[1]*x]})}function Xv(n,t){const e=r=>{const o=Jc(n,r);return _0(o)<=0||!x0(o)?!1:o.every(([a,l],c)=>{const[h,d]=o[(c+1)%o.length],[u,f]=n[c],[p,g]=n[(c+1)%n.length];return(h-a)*(p-u)+(d-l)*(g-f)>0})};if(e(t))return t;let i=0,s=t;for(let r=0;r<30;r++){const o=(i+s)/2;e(o)?i=o:s=o}return i}function Yv(n){const t=n.size,e=$l(t),i=(n.outline??[]).map(([u,f])=>[e(u,0),e(f,1)]),s=t[2]/2,[r,o]=n.bevel??[0,0],a=Math.min(o,s),l=r>0&&a>0?Xv(i,r):0,c=new Dr,h=(u,f)=>c.ring(u.map(([p,g])=>[p,g,f])),d=l>0?[h(Jc(i,l),-s),h(i,-s+a),h(i,s-a),h(Jc(i,l),s)]:[h(i,-s),h(i,s)];return c.band(d),c.cap(d[0],!1),c.cap(d[d.length-1],!0),as(c,t,!1)}function qv(n,t,e){const i=n.map((r,o)=>({p:r,r:t[o]})).filter(({p:r},o)=>o===0||Ho(ts(r,n[o-1]))>1e-9);if(i.length<2)return[];if(e&&i.length>2){const r=new kl(i.map(({p:a})=>new b(...a)),!1,"centripetal"),o=(i.length-1)*Od;return Array.from({length:o+1},(a,l)=>{const c=l/o,h=r.getTangent(c),d=c*(i.length-1),u=Math.min(Math.floor(d),i.length-2),f=d-u;return{at:r.getPoint(c).toArray(),along:h.toArray(),r:i[u].r+(i[u+1].r-i[u].r)*f}})}const s=[];for(let r=0;r+1<i.length;r++){const o=$i(ts(i[r+1].p,i[r].p));if(r>0){const a=s[s.length-1].along,l=Math.acos(Math.max(-1,Math.min(1,Go(a,o)))),c=Math.ceil(l/(15*Math.PI/180)),h=new b(...a),d=new b(...o),u=new Ne().setFromUnitVectors(h,d);for(let f=1;f<c;f++){const p=h.clone().applyQuaternion(new Ne().slerp(u,f/c));s.push({at:i[r].p,along:p.toArray(),r:i[r].r})}}s.push({at:i[r].p,along:o,r:i[r].r},{at:i[r+1].p,along:o,r:i[r+1].r})}return s}function Zv(n){const t=n.size,e=$l(t),i=(n.path??[]).map(f=>[e(f[0],0),e(f[1],1),e(f[2],2)]),s=qv(i,n.radius??[],n.smooth===!0),r=n.aspect??1,o=new Dr;if(!s.length)return as(o,t,!1);let a;const l=s.map(({along:f})=>{const p=bo([0,0,1],f);let g=Ho(p)>1e-6?$i(p):$i(a?ts(a,qi(f,Go(a,f))):ts([1,0,0],qi(f,f[0])));return Ho(g)<1e-6&&(g=$i(bo(f,[0,1,0]))),a&&Go(g,a)<0&&(g=qi(g,-1)),a=g,{w:g,h:bo(f,g)}}),c=(f,p,g,m)=>o.ring(Array.from({length:Hu},(_,x)=>{const S=2*Math.PI*x/Hu;return Eo(f,Eo(qi(p,m*r*Math.cos(S)),qi(g,m*Math.sin(S))))})),h=(f,p)=>Array.from({length:Vu},(g,m)=>{const _=Math.PI/2*(1-m/Vu),{at:x,along:S,r:v}=s[f];return c(Eo(x,qi(S,p*v*Math.sin(_))),l[f].w,l[f].h,v*Math.cos(_))}),d=s.length-1,u=[...h(0,-1),...s.map(({at:f,r:p},g)=>c(f,l[g].w,l[g].h,p)),...h(d,1).reverse()];return o.band(u),as(o,t,!1)}function Kv(n){var f;const t=n.size,e=$l(t),i=n.sections??[],s=((f=i[0])==null?void 0:f.outline.length)??0,r=n.smooth&&i.length>2?Od:1,o=r>1?Array.from({length:s},(p,g)=>new kl(i.map(({z:m,outline:_})=>new b(e(_[g][0],0),e(_[g][1],1),e(m,2))),!1,"centripetal")):[],a=[];for(let p=0;p<=(i.length-1)*r;p++)a.push(Array.from({length:s},(g,m)=>{if(r>1)return o[m].getPoint(p/((i.length-1)*r)).toArray();const{z:_,outline:x}=i[p];return[e(x[m][0],0),e(x[m][1],1),e(_,2)]}));const l=n.holes??[],c=(p,g)=>{const m=Math.floor(p/r);return l.some(([_,x,S,v])=>m>=_&&m<x&&(S<v?g>=S&&g<v:g>=S||g<v))},h=n.caps??"both",d=new Dr,u=a.map(p=>d.ring(p));return d.band(u,c),(h==="both"||h==="bottom")&&d.cap(u[0],!1),(h==="both"||h==="top")&&d.cap(u[u.length-1],!0),n.wall?as($v(d,n.wall),t,!1):as(d,t,l.length>0||h!=="both")}function $v(n,t){const e=n.points.length,i=Array.from({length:e},()=>[0,0,0]),s=[],r=n.triangles;for(let u=0;u<r.length;u+=3){const[f,p,g]=[n.points[r[u]],n.points[r[u+1]],n.points[r[u+2]]],m=bo(ts(p,f),ts(g,f));s.push($i(m));for(const _ of[r[u],r[u+1],r[u+2]])i[_]=Eo(i[_],m)}const o=new Array(e).fill(1),a=i.map($i);for(let u=0;u<r.length;u+=3)for(const f of[r[u],r[u+1],r[u+2]])o[f]=Math.min(o[f],Go(a[f],s[u/3]));const l=new Dr;l.points=[...n.points],l.triangles=[...r];const c=n.points.map((u,f)=>{const p=a[f],g=1/Math.max(.35,o[f]);return l.add(ts(u,[p[0]*t[0]*g,p[1]*t[1]*g,p[2]*t[2]*g]))});for(let u=0;u<r.length;u+=3)l.triangles.push(c[r[u]],c[r[u+2]],c[r[u+1]]);const h=new Map,d=(u,f)=>u<f?`${u}:${f}`:`${f}:${u}`;for(let u=0;u<r.length;u+=3)for(let f=0;f<3;f++){const p=d(r[u+f],r[u+(f+1)%3]);h.set(p,(h.get(p)??0)+1)}for(let u=0;u<r.length;u+=3)for(let f=0;f<3;f++){const p=r[u+f],g=r[u+(f+1)%3];h.get(d(p,g))===1&&l.triangles.push(g,p,c[p],g,c[p],c[g])}return l}function Jv(n){const t=n.size,[e,i,s]=t,r=Math.min(n.round??0,e/2,i/2,s/2),o=new Dr,a=(S,v,w,T)=>o.ring([[1,1],[-1,1],[-1,-1],[1,-1]].flatMap(([M,E],P)=>Array.from({length:lo+1},(R,N)=>{const F=Math.PI/2*(P+N/lo);return[M*S+w*Math.cos(F),E*v+w*Math.sin(F),T]}))),l=(S,v)=>Array.from({length:lo+1},(w,T)=>S+(v-S)*T/lo),c=e/2-r,h=i/2-r,d=l(0,Math.PI/2).map(S=>a(c,h,r*Math.sin(S),-s/2+r*(1-Math.cos(S))));if(!n.wall)return d.push(...l(Math.PI/2,Math.PI).map(S=>a(c,h,r*Math.sin(S),s/2-r*(1+Math.cos(S))))),o.band(d),o.cap(d[0],!1),o.cap(d[d.length-1],!0),as(o,t,!1);const[u,f,p]=n.wall,g=Math.max(0,Math.min(r-Math.max(u,f),e/2-u,i/2-f,(s-p)/2)),m=e/2-u-g,_=i/2-f-g,x=-s/2+p;return d.push(a(c,h,r,s/2),a(m,_,g,s/2)),d.push(...g>0?l(Math.PI/2,0).map(S=>a(m,_,g*Math.sin(S),x+g*(1-Math.cos(S)))):[a(m,_,0,x)]),o.band(d),o.cap(d[0],!1),o.cap(d[d.length-1],!0),as(o,t,!1)}const Ha=1e3,Wu=25e3,Xu=100,Yu=[4.57048,.03934,0,4.23541,.13897,0,3.94041,.22668,0,3.68075,.30388,0,3.45185,.37194,0,3.24949,.43211,0,3.07001,.48548,0,2.91022,.53298,0,2.76743,.57544,0,2.63933,.61353,0,2.52027,.64686,.02042,2.41238,.67674,.04228,2.31429,.70358,.0653,2.22482,.72776,.08929,2.14298,.74959,.11408,2.06789,.76935,.13951,1.99881,.78727,.16546,1.9351,.80355,.1918,1.8762,.81838,.21841,1.82162,.8319,.24519,1.77093,.84426,.27207,1.72377,.85557,.29897,1.67979,.86593,.32582,1.63872,.87545,.35256,1.6003,.88419,.37915,1.56428,.89223,.40554,1.53048,.89964,.4317,1.49871,.90647,.45759,1.4688,.91278,.48319,1.44061,.91861,.50847,1.414,.92401,.53342,1.38886,.929,.55802,1.36507,.93362,.58226,1.34255,.93791,.60612,1.32119,.94189,.62961,1.30092,.94558,.65271,1.28167,.94902,.67542,1.26336,.95221,.69774,1.24594,.95517,.71967,1.22934,.95793,.74121,1.21352,.96051,.76235,1.19842,.9629,.7831,1.184,.96513,.80346,1.17023,.96721,.82344,1.15705,.96915,.84304,1.14445,.97096,.86227,1.13237,.97264,.88112,1.1208,.97422,.8996,1.10971,.97568,.91773,1.09907,.97706,.9355,1.08885,.97834,.95291,1.07903,.97953,.96999,1.0696,.98065,.98673,1.06052,.98169,1.00313,1.05179,.98266,1.01921,1.04338,.98357,1.03497,1.03529,.98442,1.05042,1.02748,.98521,1.06556,1.01996,.98595,1.08041,1.0127,.98664,1.09496,1.00569,.98728,1.10922,.99893,.98788,1.1232,.99239,.98844,1.1369,.98607,.98897,1.15034,.97997,.98945,1.16351,.97406,.9899,1.17642,.96835,.99032,1.18908,.96281,.99072,1.2015,.95745,.99108,1.21368,.95226,.99142,1.22562,.94723,.99173,1.23733,.94235,.99202,1.24882,.93762,.99229,1.26009,.93303,.99254,1.27114,.92858,.99277,1.28198,.92425,.99298,1.29262,.92005,.99318,1.30307,.91597,.99336,1.31331,.91201,.99352,1.32337,.90815,.99367,1.33323,.9044,.99381,1.34292,.90076,.99393,1.35243,.89721,.99404,1.36177,.89376,.99415,1.37093,.89039,.99424,1.37994,.88712,.99432,1.38877,.88393,.99439,1.39746,.88082,.99445,1.40598,.87779,.99451,1.41436,.87484,.99456,1.42259,.87196,.9946,1.43067,.86915,.99463,1.43862,.86641,.99466,1.44642,.86374,.99468,1.45409,.86113,.99469,1.46163,.85858,.9947,1.46905,.85609,.99471,1.47633,.85366,.9947,1.4835,.85128,.9947,1.49054,.84896,.99469,1.49746,.84669,.99468,1.50428,.84448,.99466,1.51097,.84231,.99464,1.51756,.84019,.99462,1.52404,.83811,.99459,1.53042,.83608,.99456,1.5367,.8341,.99453,1.54287,.83215,.99449,1.54894,.83025,.99446,1.55492,.82838,.99442,1.56081,.82656,.99437,1.5666,.82477,.99433,1.5723,.82302,.99428,1.57791,.8213,.99424,1.58344,.81962,.99419,1.58888,.81797,.99414,1.59424,.81635,.99409,1.59952,.81476,.99403,1.60472,.81321,.99398,1.60984,.81168,.99392,1.61489,.81019,.99387,1.61986,.80872,.99381,1.62475,.80728,.99375,1.62958,.80587,.99369,1.63433,.80448,.99363,1.63902,.80311,.99357,1.64364,.80178,.99351,1.64819,.80046,.99344,1.65268,.79917,.99338,1.6571,.7979,.99332,1.66146,.79666,.99325,1.66576,.79543,.99319,1.67,.79423,.99313,1.67419,.79305,.99306,1.67831,.79189,.993,1.68238,.79074,.99293,1.68639,.78962,.99286,1.69035,.78852,.9928,1.69425,.78743,.99273,1.6981,.78636,.99267,1.7019,.78531,.9926,1.70565,.78428,.99254,1.70936,.78326,.99247,1.71301,.78226,.9924,1.71661,.78127,.99234,1.72017,.7803,.99227,1.72368,.77935,.9922,1.72715,.77841,.99214,1.73057,.77748,.99207,1.73395,.77657,.99201,1.73729,.77567,.99194,1.74058,.77479,.99188,1.74383,.77392,.99181,1.74705,.77306,.99175,1.75022,.77221,.99168,1.75335,.77138,.99162,1.75645,.77056,.99155,1.7595,.76975,.99149,1.76252,.76895,.99142,1.76551,.76817,.99136,1.76846,.76739,.99129,1.77137,.76663,.99123,1.77425,.76588,.99117,1.77709,.76514,.9911,1.7799,.7644,.99104,1.78268,.76368,.99098,1.78543,.76297,.99092,1.78814,.76227,.99086,1.79082,.76158,.99079,1.79347,.76089,.99073,1.79609,.76022,.99067,1.79868,.75955,.99061,1.80125,.7589,.99055,1.80378,.75825,.99049,1.80628,.75761,.99043,1.80876,.75698,.99037,1.81121,.75635,.99031,1.81363,.75574,.99025,1.81603,.75513,.99019,1.8184,.75453,.99014,1.82074,.75394,.99008,1.82306,.75335,.99002,1.82535,.75278,.98996,1.82762,.75221,.98991,1.82987,.75164,.98985,1.83209,.75109,.98979,1.83428,.75054,.98974,1.83646,.74999,.98968,1.83861,.74946,.98963,1.84074,.74893,.98957,1.84285,.7484,.98952,1.84493,.74789,.98946,1.84699,.74738,.98941,1.84904,.74687,.98935,1.85106,.74637,.9893,1.85306,.74588,.98925,1.85504,.74539,.98919,1.857,.74491,.98914,1.85894,.74443,.98909,1.86086,.74396,.98904,1.86276,.74349,.98899,1.86465,.74303,.98893,1.86651,.74257,.98888,1.86836,.74212,.98883,1.87019,.74168,.98878,1.872,.74124,.98873,1.87379,.7408,.98868,1.87557,.74037,.98863,1.87733,.73994,.98858,1.87907,.73952,.98854,1.8808,.7391,.98849,1.88251,.73869,.98844,1.8842,.73828,.98839,1.88588,.73788,.98834,1.88754,.73748,.9883,1.88919,.73708,.98825,1.89082,.73669,.9882,1.89244,.7363,.98816,1.89404,.73592,.98811,1.89562,.73554,.98806,1.8972,.73516,.98802,1.89875,.73479,.98797,1.9003,.73442,.98793,1.90183,.73406,.98788,1.90334,.7337,.98784,1.90485,.73334,.9878,1.90634,.73298,.98775,1.90781,.73263,.98771,1.90927,.73229,.98767,1.91072,.73194,.98762,1.91216,.7316,.98758,1.91359,.73127,.98754,1.915,.73093,.9875,1.9164,.7306,.98745,1.91779,.73027,.98741,1.91917,.72995,.98737,1.92053,.72963,.98733,1.92188,.72931,.98729,1.92322,.729,.98725,1.92456,.72868,.98721,1.92587,.72837,.98717,1.92718],Qv=[.05821,1.25048,1.05382],jv=.4423;function Ei(n){const e=(Math.min(Wu,Math.max(Ha,n))-Ha)/Xu,i=Math.min(Math.floor(e),(Wu-Ha)/Xu-1),s=e-i,r=l=>Yu[i*3+l]*(1-s)+Yu[(i+1)*3+l]*s,o=[r(0),r(1),r(2)],a=Jl(o);return[o[0]/a,o[1]/a,o[2]/a]}const Jl=([n,t,e])=>.212639*n+.7151687*t+.0721923*e,qu=[.25,.25],t3=4,e3=.01,Zu=.3,Qc=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ku=n=>n.elements.map(t=>t.toFixed(7)).join(", ");function n3(n,t){return t/n/t3*Math.sqrt(Math.log(1/e3)/(2*Math.PI*Math.PI))}const i3={name:"NightVisionShader",uniforms:{tDiffuse:{value:null},texel:{value:new ut(1,1)},sigma0:{value:0},exposure:{value:1}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 texel;
    uniform float sigma0;
    uniform float exposure;
    varying vec2 vUv;
    const vec3 LUM = vec3(0.212639, 0.7151687, 0.0721923);
    const vec3 SCOT = vec3(${Qv.map(n=>n.toFixed(5)).join(", ")});
    const mat3 TO_XYZ = mat3(${Ku(Qc)});
    const mat3 FROM_XYZ = mat3(${Ku(Qc.clone().invert())});

    vec3 at(vec2 uv) { return min(texture2D(tDiffuse, uv).rgb, vec3(65504.0)) / exposure; }
    float logLum(vec2 uv) { return log(max(dot(at(uv), LUM), 1e-6)) / log(10.0); }
    float rodSaturation(float y) {
      float l = log(max(y, 1e-12)) / log(10.0);
      float t = clamp((l + 2.0) / 2.6, 0.0, 1.0);
      return t * t * (3.0 - 2.0 * t);
    }

    void main() {
      vec3 c = at(vUv);
      float s = rodSaturation(dot(c, LUM));
      // Loss of detail: blur width falls with edge strength (gradient of log10 luminance, central differences).
      float gx = (logLum(vUv + vec2(texel.x, 0.0)) - logLum(vUv - vec2(texel.x, 0.0))) * 0.5;
      float gy = (logLum(vUv + vec2(0.0, texel.y)) - logLum(vUv - vec2(0.0, texel.y))) * 0.5;
      float g = length(vec2(gx, gy));
      float sigma = sigma0 * (1.0 - s) * max(0.0, (${Zu.toFixed(3)} - g) / ${Zu.toFixed(3)});
      if (sigma > 0.3) {
        vec3 sum = c;
        float weight = 1.0;
        for (int ring = 1; ring <= 2; ring++) {
          float r = sigma * float(ring);
          float w = exp(-0.5 * float(ring * ring));
          for (int k = 0; k < 8; k++) {
            float a = 6.2831853 * (float(k) + 0.5 * float(ring - 1)) / 8.0;
            sum += at(vUv + vec2(cos(a), sin(a)) * r * texel) * w;
            weight += w;
          }
        }
        c = sum / weight;
      }
      // Blue shift and rod luminance (p.6).
      vec3 xyz = TO_XYZ * c;
      float total = xyz.x + xyz.y + xyz.z;
      if (total > 0.0 && s < 1.0) {
        vec2 xy = vec2(xyz.x, xyz.y) / total;
        vec2 shifted = mix(vec2(${qu[0]}, ${qu[1]}), xy, s);
        float y = ${jv.toFixed(4)} * (1.0 - s) * dot(c, SCOT) + s * xyz.y;
        float x = shifted.x * y / shifted.y;
        float z = (1.0 - shifted.x - shifted.y) * y / shifted.y;
        c = max(FROM_XYZ * vec3(x, y, z), vec3(0.0));
      }
      gl_FragColor = vec4(c * exposure, 1.0);
    }`},jc=new ee().set(.401288,.650173,-.051461,-.250268,1.204414,.045854,-.002079,.048952,.953127),s3={average:1};function r3(n,t=s3.average){const e=t*(1-.2777777777777778*Math.exp((-n-42)/92));return Math.min(1,Math.max(0,e))}const o3=n=>Tf(n);function a3(n,t){const e=[0,0,0],i=(r,o)=>{if(!(r>0))return;const a=Ei(o);for(let l=0;l<3;l++)e[l]+=r*a[l]};if(n){for(const{light:o,at:a}of t)i(wf(o,a),o.cct);const r=n.sky;if(r){i(r.diffuse_lux,r.cct);for(const o of[r.sun,r.moon])o&&o.dir[2]>0&&i(o.lux*o.dir[2],o.cct)}}const s=Jl(e);return s>0?[e[0]/s,e[1]/s,e[2]/s]:void 0}function $u(n,t){const e=n.clone().applyMatrix3(jc);return new b(t*n.y/e.x+1-t,t*n.y/e.y+1-t,t*n.y/e.z+1-t)}function c3(n,t){const e=Qc,i=$u(new b(...n).applyMatrix3(e),t),s=$u(new b(1,1,1).applyMatrix3(e),t),r=new ee().set(i.x/s.x,0,0,0,i.y/s.y,0,0,0,i.z/s.z),o=e.clone().invert(),a=jc.clone().invert();return o.multiply(a).multiply(r).multiply(jc).multiply(e)}function l3(n,t){const e=a3(n,t);return!n||!e?new ee:c3(e,r3(o3(n.lux)))}const h3={name:"ChromaticAdaptationShader",uniforms:{tDiffuse:{value:null},adaptation:{value:new ee}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform mat3 adaptation;
    varying vec2 vUv;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      // A colour more saturated than the display's primaries can land outside them; it is drawn at their edge.
      gl_FragColor = vec4(max(adaptation * c.rgb, vec3(0.0)), c.a);
    }`},u3=n=>n.equals(new ee),f3=[[-1.099459,-.1335146,-4.083223,5.919603,-.1104166,1.600158,-1326538e-12,4.917807,.5127716,-1.169858,-.1832793,.9694744,.09495762,-.04738918,.2194171,.1095749,3.603604,.3815119,-.9665225,-.1403888,5.194457,-1.107607,-.8135181,4.969661,-.2300508,-2.48935,1.279158,-1.292508,-.1299552,-2.071404,-.04752482,1.215598,-1.904179,.3027985,8.707768,.06332446,-.9264666,-.169678,4.57407,-.4232936,-7.575833,5.079755,-.2576343,-4.506805,.6908129,-1.139072,-.1796056,1.923311,6.788529,-2.364389,-1.064041,.171701,1.534681,.501581,-1.107257,-.1384411,-4.285744,5.713157,-.1015992,1.372638,.06555893,5.127514,.6550471,-1.187337,-.1969013,.8551048,.05289708,-.07626406,.01733153,.1779454,3.801038,.4742709,-.9685321,-.1553308,4.732492,-1.178935,-.7852791,4.604492,-.2666518,-2.367663,1.177527,-1.252817,-.05129949,-2.800433,-.01295992,1.308964,-2.204331,.7276011,8.699265,.1188388,-.9459509,-.2322133,4.375041,-.1712018,-7.451681,5.078019,-.4223538,-4.595561,1.074719,-1.125092,-.179675,1.626399,6.989743,-2.406382,-.9060383,.2961611,1.337715,.543814,-1.135338,-.171616,-1.499253,2.373491,-.1654023,.9566404,.1113453,4.528473,.6579439,-1.13278,-.1456214,-1.736672,1.756589,-.1087003,.3757927,.252507,7.178513,.5003814,-1.167176,-.2927225,5.727667,-3.139244,-.6425204,2.822634,-.1457812,-6.78708,1.017072,-1.042529,.04110823,-4.000629,4.362364,1.09054,-1.338674,.8246964,10.95249,.2912211,-1.061598,-.2096143,3.803155,-7.977069,-3.63788,3.707671,-.1903128,-3.397953,.99715,-1.07356,-.2077964,1.492052,16.26322,-5.015304,-.4059889,.2659782,.639538,.5634436,-1.172794,-.2111186,-1.360013,1.60408,-.08473723,.7217312,.154803,4.25701,.6328974,-1.238374,-.2670827,.3247678,.5466311,-.7425952,.527644,.02678026,5.484169,.6814734,-1.176923,-.2574586,2.304045,-2.797678,1.464405,1.998552,.2550559,-4.199772,.7544892,-1.003284,.01943984,-2.145066,10.30924,-15.25413,-2.02301,.5448699,8.159497,.5539148,-1.060017,-.2037206,2.483018,-4.595459,6.526991,4.031804,.1206513,-2.586527,.7875752,-1.081141,-.2123302,1.092275,2.683841,-4.166938,-1.396582,.4371205,1.030233,.6664862,-1.222392,-.2651924,-.4625037,.3521964,.02148855,.5078494,.179159,3.852516,.5998216,-1.42461,-.4710155,-.1826815,1.786277,-1.952442,.5277612,-.01773629,2.415874,.6701272,-1.130655,-.1358609,.9171203,-4.660394,6.251162,1.904529,.2639668,1.85613,.822844,-.9739015,-.06674749,-.4768897,12.48589,-19.94688,-2.353043,.5885575,1.287251,.4830135,-1.082178,-.1974495,1.050245,-4.792855,8.663406,3.246969,.1556731,.8117442,.8050376,-1.063354,-.1727108,.9681592,2.736077,-4.969269,-.836057,.5994612,1.024039,.6786935,-1.261936,-.3053676,-.4262222,.4000196,-.02059388,.4721802,.1480028,3.505343,.6121337,-1.681088,-.6971919,-.1105652,.7437426,-.6594399,.2254221,.08710195,1.263913,.5681865,-.9453001,.03460388,.6067038,-1.985128,3.457236,2.655483,-.01162354,3.304716,1.00195,-1.086609,-.2029011,-.639917,6.926885,-15.12189,-3.793051,.945612,.2222222,.2893725,-1.041259,-.138879,1.147331,6.282086,3.679836,4.398314,-.1355232,1.031134,.9273509,-1.063473,-.1916051,.6556979,-.003371891,-3.699664,-1.926783,.7371154,1.179975,.6367068,-1.33639,-.3778927,-.7259477,.2270247,.4627513,.1366459,.2637347,3.292059,.4998211,-2.119878,-1.055472,.5422052,.7826648,-1.286065,.9517905,-.1432358,-.2379816,.5910513,-.7761432,.2124336,-.6845184,-.9812342,4.347257,.967198,.377315,5.789529,.9646598,-1.118734,-.3513815,.5500918,.9449627,-12.6207,-1.82528,.473126,-3.326892,.3568768,-1.026437,-.08257946,.3221701,11.98372,1.55513,2.560304,.1406465,2.912858,.8643181,-1.069949,-.2029607,.5825042,-.002398595,-3.278335,-1.349882,.7208433,.8505164,.6625391,-1.392309,-.4454945,-.5664,.6283393,-.3761727,.6949802,.07748178,3.192797,.5968661,-2.713405,-1.395112,.202923,.1877272,-.3715859,-.1652929,.2385861,-.4150768,.1375467,-.9588644,.024339,-1.527493,-.9632874,5.496269,1.094931,.2004044,6.084554,1.369604,-.8028546,-.2473563,1.617898,2.073591,-11.49446,-.8394131,.2726847,-4.634538,.1367293,-1.198326,-.1804865,-.3565414,4.0732,1.662086,1.23977,.3367978,2.997402,.9360383,-1.013531,-.185906,.5799857,13.31883,-4.346873,-1.11382,.5275714,.8045177,.6496373,-1.530103,-.6107468,-.3841771,1.881508,-1.464807,.665469,-5950797e-12,2.738912,.8101012,-2.415469,-1.057499,-.4161968,-2.357548,.6300296,.6224915,.01545048,2.038561,-.1339415,-3.096796,-1.465688,-1.199232,4.567061,3.26098,-.9794907,.8950491,2.049235,1.331015,.2713904,.2852852,1.20209,-8.206784,-5.805762,1.804431,-.6090648,-1.990902,.3288858,-1.45658,-.345596,-.06409257,16.67697,-2.311094,-.9771104,.6759863,1.245136,.7911932,-.9860389,-.2099564,.294665,-.0035478,-2.268313,-.06205647,.4705185,.8657995,.6856284,-1.971736,-.9414047,-.3400557,1.468763,-1.474284,.5501062,-110975e-10,2.35637,.9001702,-1.589845,-.7797079,-.558224,-.8137376,.5846617,.1129459,-.02658005,2.707248,-.2112486,-6.940173,-2.823963,-1.620848,1.090696,2.39173,1.370047,.5890462,1.7284,1.331253,1.293144,-.001919778,1.644206,-.8666967,-7.161953,-1.385018,-.1505374,-1.388643,.2530122,-1.48888,-.2495496,-.2377137,11.67714,-.8617124,1.053828,.1992744,.3633564,.8553304,-1.060891,-.4035829,.2823207,-.002369798,-1.876577,-.5950265,.4241017,.3140802,.6631669,-1.101204,-.1351353,-4.030882,6.096353,-.1148599,1.606507,-1555474e-12,4.436084,.5973715,-1.154597,-.1923378,.8512132,.2934895,-.06522777,.1389077,.09091469,3.133307,.2108541,-1.031588,-.1546804,5.266214,-.949139,-.7184867,4.875626,-.1911907,-2.865642,1.087895,-1.159454,-.09546699,-1.508146,-.02031411,1.040653,-2.333508,.2540592,8.594981,.0931677,-1.03594,-.2021151,4.719343,-.9019318,-7.858046,3.901234,-.2233137,-4.344739,.6550733,-1.096669,-.1558196,2.057553,6.274495,-2.678352,-1.814927,.1550676,1.903276,.4998989,-1.114209,-.1473531,-7.602914,8.973685,-.04980074,1.289198,.08366906,4.557987,.6118757,-1.149397,-.1981628,4.914096,-3.498986,-.0625709,.1667401,.104898,2.284689,.5935965,-1.056121,-.1456172,.4272656,2.912649,-.5501745,4.406542,-.138768,1.245555,.9733011,-1.125047,-.04003662,1.058457,-3.462236,.4395278,-2.395805,.5177589,4.866247,.4253189,-1.051444,-.2804541,3.364668,3.293787,-10.15741,3.807407,-.3592377,-3.367415,.7900825,-1.093847,-.1436965,2.38478,5.78707,-2.445987,-1.311171,.2326563,1.158439,.5555416,-1.134824,-.1680468,-3.32562,4.458596,-.1135063,1.1045,.07794544,4.609952,.6854854,-1.143017,-.1565926,.3014687,-.1763027,-.03557925,-.2342406,.2528705,5.884085,.4750602,-1.136801,-.2907502,3.682423,-.4061202,-.8728159,4.00151,-.1522202,-5.528713,1.044847,-1.063652,.07808107,-1.983678,.3648078,2.102276,-3.06505,.8431951,10.3883,.2662834,-1.061015,-.2859814,4.223615,-2.290138,-8.31401,4.405718,-.4613627,-4.50291,1.008383,-1.106302,-.1697123,2.087196,8.238929,-2.992416,-1.821776,.3434859,.7755179,.534119,-1.17111,-.2106304,-1.614361,2.378103,-.1625969,.8504483,.1059312,4.046256,.6618227,-1.20048,-.2235733,1.01439,-1.174074,-.444018,.2262406,.1665868,5.461829,.567631,-1.223587,-.3502622,1.699106,.6724266,1.268567,2.135102,.0008039374,-5.221111,.944569,-.9452673,.1468459,-1.335034,4.346628,-12.85652,-1.807046,.8175243,9.301065,.3656798,-1.134681,-.3310951,3.571244,-2.208948,6.04158,3.107577,-.3112127,-4.186351,.9188333,-1.083237,-.1831394,2.062654,1.385424,-5.00495,-1.332669,.3627352,.332315,.6191181,-1.211527,-.2590617,-.1660874,.3627905,-.1039258,.4697924,.1671653,3.507497,.6022506,-1.433017,-.4733592,.1724445,.9953236,-1.874457,.4432099,.0171581,2.339272,.644147,-1.08492,-.1587903,.8999585,-2.537516,5.877859,2.014554,.09689141,.3177242,.9030399,-1.008242,.00279303,-.3507469,10.283,-20.80454,-2.781026,.899509,3.366951,.3473867,-1.103151,-.2799598,2.525791,-4.255704,9.903388,3.722668,-.3603941,-1.303292,.9369454,-1.102235,-.2025061,2.08566,1.686787,-5.010957,-1.656458,.4584029,-.2751759,.6184162,-1.25613,-.3104904,.163935,.1315502,-.7297583,.477848,.1259265,3.012108,.6202728,-1.620114,-.655267,-.2877157,1.094371,.2818914,.369683,.09428521,1.450951,.5681308,-.9686204,-.03755647,1.46998,-3.103414,2.856583,1.883209,-.05746099,1.286383,1.001751,-1.089377,-.1023062,-1.498891,10.66455,-17.20184,-2.759314,1.061258,2.910211,.2624701,-1.044681,-.2156857,3.230136,-.5863862,6.09664,3.550019,-.4255773,-1.500033,.9687696,-1.133658,-.2505101,1.71784,.008480428,-5.011789,-1.740989,.498343,-.2081829,.6088641,-1.335366,-.3863319,-.5279971,.3638324,.3230699,.08339707,.2483293,2.678646,.4998346,-2.004511,-.9957121,1.250807,.01625025,-.3410754,.7858244,-.09506757,.02651876,.5788643,-.8714157,.1192051,-.8486879,-.3702497,1.818277,1.103427,.2454866,3.841575,.984735,-1.042618,-.2285793,.3620175,2.983368,-9.776844,-1.971587,.6691674,-.7901947,.32132,-1.099112,-.1869868,2.044065,2.062964,1.265668,2.71013,-.1099443,.2179353,.9024108,-1.106985,-.2396881,1.809807,8.523319,-5.011788,-1.590086,.3248449,-.1003187,.6550606,-1.421285,-.4767024,-.3885004,.827459,-.3644229,.6999513,.0519671,2.578431,.624631,-2.611217,-1.398846,.4527425,-.5932142,.2224617,-.5593581,.3389633,-.7767112,.06536004,-.9881543,.04684782,-.8616613,.8799807,4.00313,1.739543,-.08098378,5.524802,1.499673,-.7544759,-.2314808,.812577,-.7724135,-9.577645,-1.629433,.6790832,-4.193895,-.02526624,-1.273719,-.218703,1.401798,5.231832,.7405093,1.775166,-.07269476,1.996087,1.05745,-1.046864,-.2247559,1.679449,11.40057,-4.948829,-1.182664,.3241038,-.2470012,.61159,-1.514607,-.598543,-.187761,1.75693,-1.314206,.611581,-597046e-11,2.412975,.8124304,-2.308414,-1.083797,-.1179959,-1.728246,.7784742,.5494505,.006203168,.9326251,-.1419518,-3.230837,-1.43867,-.9868286,2.974393,1.949339,-.6337857,.8160271,3.278606,1.354373,.5149378,.2754789,1.040965,-4.501186,-3.399057,.9661861,-.4736173,-4.037574,.2794847,-1.62187,-.3192763,.8786242,9.785565,-2.727652,.01903691,.5521261,2.138764,.8419871,-.9951701,-.2550607,1.498952,-.002737197,-3.101832,-.5921329,.2864422,-.4405218,.663141,-1.902954,-.9056918,-.206957,1.191499,-1.092577,.5849556,-9649602e-12,2.048407,.9001527,-1.271627,-.7193923,-.01136606,-.1167951,.003286175,-.05262827,-.02473874,1.716125,-.2187133,-7.647175,-3.114129,-1.490128,-.5266488,3.06309,1.474262,.5481458,2.052174,1.353089,2.191403,.342112,1.44651,2.170943,-7.768187,-1.471207,-.1456708,-1.753574,.2310576,-1.932296,-.3814739,.6245422,6.748294,-.3060171,1.067747,.2500671,-.1252596,.8614611,-.9471101,-.405264,1.300174,-.003951536,-1.908284,-.5385721,.2133578,-.6250292,.6658012],[-1.14053,-.1982747,-7.51273,8.403899,-.05699038,.9015907,.03392161,4.772522,.5111184,-1.165117,-.1852955,2.963684,-2.262274,-.1571683,.6339974,.04977879,7.243307,.4220053,-1.169936,-.3357429,1.911291,-.2391074,-.4791643,1.446113,-.09178108,-4.700239,.8096219,-1.060246,-.1051633,.5013829,2.832309,-.3707855,1.523131,.09163749,5.604183,.7208566,-1.089753,-.2382167,2.360312,-5.902562,-8.799894,1.377692,-.06131633,-1.415472,.6124057,-1.075481,-.1242391,1.425781,8.810319,-2.922646,1.48652,.0327058,3.889783,.4999482,-1.149342,-.2076337,-7.446587,8.014559,-.04866227,.8203043,.06386483,4.894198,.5452051,-1.120531,-.1513311,2.735504,-2.417591,-.1361114,.4296342,.09427488,8.171403,.4102448,-1.226964,-.3516378,1.308298,-.05097487,-.4846783,1.654619,-.113494,-3.347854,1.131147,-.9664377,.02767589,.1658235,2.407439,-.1300304,.9170958,.2742895,6.642633,.2550064,-1.153358,-.3126223,2.078934,-5.857733,-8.659848,1.758505,-.09616094,-1.230863,.9663832,-1.05385,-.1330743,1.481738,10.49485,-3.528854,.9142363,.124488,2.644615,.5001048,-1.173687,-.2360362,-3.741454,4.088507,-.07528205,.6645237,.07718265,4.65122,.5586318,-1.213757,-.2589561,.7132551,-.4259327,-.1980821,.3627815,.0466656,5.807984,.5847377,-1.108794,-.225987,1.574179,-.3753731,-.5984743,1.659414,-.01681021,.6785219,.8647325,-1.060896,-.0134669,-.7529656,1.711319,-.9792435,.2022433,.3826487,5.725157,.5290714,-1.085145,-.2840715,2.088029,-4.935097,-9.056542,1.976149,-.03912485,-.8636064,.7452125,-1.077983,-.1416633,1.100848,10.15875,-2.943712,.5255135,.2164224,2.941143,.6699937,-1.223293,-.2867444,-1.624136,1.668299,-.09537589,.5015947,.1130741,4.244812,.5082152,-1.325342,-.4280991,.470549,.06926592,-.4572587,.5344144,-.02554192,3.093939,.6639401,-1.113581,-.1192133,.4011536,.7011889,.2052842,.9880724,.01807533,4.69016,.857624,-1.016063,-.1038138,-.2280391,.7898918,-11.27333,.2074545,.5388182,1.364263,.4660455,-1.099582,-.2228607,1.332648,5.135188,1.653152,1.41702,-.1087532,1.809275,.8080874,-1.064357,-.1520775,.8207368,-.001323565,-5.009523,.3946298,.4337902,2.593198,.6719172,-1.278702,-.3512866,-.4511055,.389576,-.2429672,.4270577,.1135348,3.71913,.4998867,-1.580069,-.7095475,-.3198904,1.715748,-1.185915,.4523161,-.01026159,.7927188,.553835,-.9474023,.1173703,.4881381,-2.618684,3.251661,1.213931,-.01736274,8.000768,1.025998,-1.129091,-.3287694,-.3524077,3.352892,-14.16073,-.8485617,.6560766,-2.820937,.3111303,-1.030884,-.1137581,1.109855,8.082276,1.519214,2.112433,-.1592299,3.675905,.8703367,-1.075192,-.1627166,.351491,1.168164,-4.255822,-.6015348,.6265776,2.884818,.6548384,-1.316017,-.3889652,-.5030854,.4488704,-.31868,.4570763,.08909201,3.659274,.5011746,-1.731876,-.8493806,.1194871,2.002781,-2.006547,.4872233,-.02854606,.2662137,.4611629,-.927368,.1380954,-.3302179,-3.553265,4.633345,.9696729,.08799775,8.291129,1.094451,-1.099377,-.3325392,.2501063,2.613712,-13.28142,-.5579527,.4992081,-3.504402,.3022924,-1.04842,-.1227773,.5845373,11.05869,.03813151,1.330409,.01978131,3.95943,.8396439,-1.063233,-.1560639,.2840033,.8751565,-3.41182,-.1436564,.584658,2.899292,.6799095,-1.376715,-.4541567,-1.445491,1.569898,-.1390627,.555827,.04109877,3.349451,.5516123,-1.953391,-1.035869,1.690563,-.196469,-.7787096,.5799605,.02945626,.04217906,.2451373,-1.012422,.07136451,-1.862534,-.7228653,.1947997,.2091805,.06399233,7.928994,1.290733,-.9706708,-.288095,1.107797,-2.731734,-8.445995,.4296774,.5117648,-3.824277,.1761207,-1.110611,-.1789409,.2108488,20.7143,-1.763174,.09554695,-.02943103,3.422079,.8815496,-1.048334,-.1614087,.2475184,.02146938,-2.983901,.2538224,.560137,2.461925,.6777394,-1.393719,-.5002724,-2.40894,2.680983,-.1362825,.7395067,-3300343e-12,3.260889,.8132057,-2.128663,-1.151182,2.923026,-1.931838,-.442617,.2309983,-.00548589,.3279529,-.2229467,-1.618022,-.376649,-3.163544,1.611608,-.3967476,.393368,.3006742,6.835177,1.613765,-.5669064,-.1481749,2.071817,-8.157422,-5.988088,.2387202,.1447191,-4.296385,.05011258,-1.241724,-.2519348,-.1908609,29.52235,-3.33366,-.01837651,.1022249,2.92932,.8867262,-1.02167,-.1667327,.1789771,-.002178108,-2.641572,-.05641484,.5303758,2.138196,.678035,-1.669332,-.7588708,-2.993557,3.17876,-.08066442,.6544672,-808988e-11,2.628924,.9001272,-1.755806,-.8735348,3.258881,-2.504785,-.3300791,.1180565,-.009315982,1.785154,-.3205824,-3.720277,-1.73335,-3.332272,1.515869,.1734218,.8011956,.199544,3.817666,1.638502,.4724641,.3209828,2.051443,-5.105574,-6.509139,-.4232041,.2598931,-2.151756,-.00349391,-1.5256,-.4897606,-.09891121,23.46818,-2.278152,.1681219,-.04469389,1.051,.9294666,-.9908649,-.2008182,.1605143,-.002463113,-2.477349,-.1218647,.4750121,1.460813,.6661364,-2.122119,-1.125475,-3.066599,3.145078,-.05411593,.5133628,-7823408e-12,2.268448,.9001416,-1.528158,-.9370249,2.567559,-1.591439,-.363446,.1763256,.001119624,1.811848,-.2637929,-6.524387,-2.673507,-2.940472,-.6025609,.7852067,1.073499,-.03540435,3.517416,1.490466,.8886026,-.09681828,1.430554,4.993717,-6.071355,-.6053986,.5092997,-1.27301,.07491329,-1.481997,-.5897282,.2659264,1.267239,-.5741291,.05983011,-.2217312,-.3016452,.926083,-1.010943,-.2075134,.05066749,14.70708,-3.780501,.07253223,.4045458,1.320164,.6559925,-1.129907,-.1884011,-8.04767,9.035776,-.05539419,.8823349,.03197135,4.839388,.5042822,-1.133821,-.1510781,3.362822,-2.453381,-.1463925,.4728708,.0595814,7.6363,.4805162,-1.176518,-.3549902,1.729044,-.2160966,-.5075865,1.675584,-.08906902,-5.386842,.5452218,-1.043563,-.07520975,.8750644,2.510518,.007584882,.936125,.07889083,6.066644,.5813108,-1.081304,-.2222253,2.517638,-4.45382,-8.663691,.8662558,-.04802657,-.8965449,.4886656,-1.083774,-.1375469,1.685818,5.63112,-3.100752,.4045941,.02346895,3.390321,.5008309,-1.143158,-.2058334,-9.660198,10.62394,-.04434119,.8607615,.03177325,4.416481,.5918162,-1.146773,-.1727385,4.626048,-4.684602,-.08307137,.1619616,.1484866,7.572868,.2681126,-1.151324,-.3099303,.4125596,2.340752,-.4214444,1.987375,-.191341,-3.845978,1.337311,-1.034258,-.007778759,.7050094,-.8036369,.313857,.2469452,.355997,7.485917,.04790329,-1.096568,-.2673169,2.575654,-.8057121,-8.884928,1.41617,-.2091315,-1.543494,1.065445,-1.083304,-.1528265,1.697727,2.503702,-2.885296,-.12985,.154887,2.479652,.5066496,-1.165736,-.2329945,-5.967964,6.705959,-.05931355,.7485638,.03913878,4.221591,.6183926,-1.212422,-.254591,2.418626,-2.266104,-.1102014,.01363887,.1055411,5.648062,.4557412,-1.070436,-.2163341,.7098718,.7843075,-.432393,2.109823,-.095897,-.1985193,1.060428,-1.104879,-.03013622,.02976276,1.069707,.141,-.488002,.4452288,6.41859,.3195986,-1.048969,-.2655317,2.689426,-3.941038,-9.506461,1.837119,-.1892124,-1.562146,.9043414,-1.106145,-.1601642,1.544544,7.388492,-2.9246,-.4328453,.1763161,2.523111,.5851902,-1.203666,-.2776587,-2.084286,2.45084,-.08746613,.5258507,.07983316,3.860055,.5486167,-1.340448,-.423059,.3462849,.4707607,-.2512626,.1530746,.02724218,3.035216,.5876133,-1.014554,-.116879,.9477794,-1.061218,-.419673,2.058832,-.05989624,3.058168,.9763861,-1.137388,-.0985403,-.2984893,3.64782,-.6585571,-1.47918,.6102932,3.265914,.3480333,-1.021816,-.2344957,2.463671,-7.240685,-8.862697,2.514058,-.2122768,-.03313968,.9028136,-1.126581,-.1874347,1.454154,10.34398,-3.237393,-.8654927,.2457248,1.845769,.6002482,-1.263727,-.3439354,-.1786388,.3980166,-.3349517,.3825166,.1029225,3.331096,.4998955,-1.53001,-.6879698,.2380415,1.608216,-1.682679,.354636,-.00391522,.4517655,.5128605,-.9685659,.09480403,.06076844,-3.217561,4.568074,1.069299,.02083638,7.301088,1.072165,-1.113925,-.3112382,.3954133,5.105907,-14.56866,-.4917378,.5289909,-2.678374,.3014709,-1.046864,-.1215754,1.778308,4.661489,.2565583,1.35368,-.1175767,3.415972,.8457746,-1.10448,-.1940913,1.343668,-.001759206,-5.009204,-.4186951,.312571,1.628183,.6720408,-1.286902,-.3781238,-.08977253,.3545393,-.4866515,.3843664,.08281675,3.122231,.5046991,-1.712597,-.8549112,.4809286,1.515398,-2.212211,.2539029,.02335997,-.06089466,.4268444,-.8807283,.1646097,-.4437898,-3.188247,5.984417,1.334779,-.04026975,7.546431,1.175751,-1.147253,-.3538199,.6101836,4.43778,-15.59813,-1.103222,.6242039,-3.091472,.217429,-1.03823,-.1213475,1.547505,5.893176,1.368738,1.663127,-.137713,3.185279,.8736453,-1.101026,-.1874907,1.272667,3.596524,-5.007243,-.6352483,.3048985,1.931613,.6788844,-1.342753,-.4384971,-1.213491,1.621399,-.1551441,.5614218,.02591739,2.958967,.5782132,-1.937684,-1.066019,1.913336,-.7347719,-.5916167,.158759,.1092568,-.6275002,.1599071,-.9302391,.1486187,-1.603835,.1783713,1.100461,1.174181,-.1602361,7.868331,1.468971,-1.053631,-.372705,1.114117,-.9603286,-10.62469,-1.16214,.7952797,-4.478765,-.04440862,-1.083629,-.1261405,1.229344,11.27825,.131901,1.624729,-.2825898,3.661082,1.036911,-1.09395,-.2067455,1.258035,7.548645,-4.598387,-.8944932,.3292634,1.311304,.6291871,-1.385867,-.5068139,-1.48649,1.969049,-.1698025,.6629167,-5289365e-12,2.760315,.8644368,-2.107367,-1.175639,2.313241,-1.001653,-.4843139,.1124485,3901494e-11,-.3502469,-.320478,-1.475244,-.2833055,-2.085824,1.192563,-.76452,.8380081,.220358,7.157885,1.753702,-.6644372,-.2549735,1.600273,-8.589034,-6.144718,-.7599731,.289837,-5.770923,-.09656242,-1.211687,-.1653494,.83934,27.92988,-3.395461,.9933752,-.03976877,3.776659,.9546526,-1.063757,-.2037563,1.117207,-.001252806,-3.33233,-.6971409,.3388719,1.311398,.6635171,-1.678889,-.7992295,-2.421687,2.871029,-.07662842,.6046208,-7598099e-12,2.002314,.9001307,-1.692144,-.880425,3.060895,-2.000009,-.3183563,.08385862,-.006326713,1.206639,-.3369967,-3.676795,-1.719207,-2.534697,1.005285,.1550407,1.07291,.1318094,3.717018,1.689191,.5424542,.3263528,1.551055,-3.841058,-6.598996,-1.201779,.3530669,-2.542945,-.06482523,-1.553849,-.457686,.9324676,19.50982,-2.344516,1.12102,-.1221537,.7285496,.9582816,-1.02065,-.2215797,1.009774,-.002056855,-2.740338,-.8122355,.3328967,.8982766,.6594676,-2.24736,-1.221267,-3.072346,3.385139,-.04387559,.5084887,-7418833e-12,1.750107,.9001401,-1.248499,-.8442718,3.062611,-2.020314,-.2815341,.05254745,.003345008,1.433225,-.2835911,-7.004119,-2.927978,-2.649852,.7971894,.5466893,1.442667,-.06063912,2.806194,1.547429,1.434882,.09114639,1.170089,.03512808,-5.861915,-1.411843,.5400486,-.7746522,.02386984,-1.559053,-.5502302,1.200396,13.47741,-2.344397,.8868907,-.3292661,-1.362105,.9217826,-1.044436,-.2360719,.7054471,-.002904518,-2.092829,-.5119668,.4174861,.9687435,.6588427],[-1.372629,-.4905585,-41.00789,41.22169,-.00738936,.4839359,.006474757,3.471755,.5092936,-1.523025,-.6497084,6.249857,-5.662543,-.01908402,.551281,-2181049e-11,2.507663,.4339598,-1.035567,-.0747874,.922103,-2.140047,-.02374146,.3795517,-.01769134,7.479831,.7729303,-1.271086,-.558819,.6908023,2.096832,-.2453967,1.410648,.04475036,-4.719115,.5741186,-.9712598,-.07033926,.9167274,-.9502097,.3004684,.4547054,-.05929017,5.266196,.7204135,-1.087457,-.1888896,.8156686,.3101712,-2.155419,1.422205,.09692261,3.122404,.499943,-1.42528,-.5413508,-34.54883,34.81142,-.008686975,.4914268,-2479243e-12,3.239879,.6094201,-1.688557,-.8070865,7.018459,-6.244574,-.02149341,.3993971,.01252502,1.630662,.109786,-.8664152,.07869125,-.5236535,-1.21896,-.02059093,.6684898,-.05584112,8.602299,1.410496,-1.319763,-.5985323,1.253918,1.914706,-.3216739,.9011213,.1324845,-5.252749,.06231252,-.9706008,-.05914059,.569315,-1.175362,.5221644,.7518213,-.08247655,5.875635,.9850863,-1.08533,-.1956105,.8019605,.5338101,-3.423464,1.110444,.1507923,2.864942,.4999481,-1.431967,-.5478935,-32.86288,33.05288,-.008380797,.477205,-3044274e-12,3.289973,.5976303,-1.801361,-.9315889,5.391756,-4.588592,-.02040076,.4144684,.01814534,1.051795,.1145651,-.7905357,.1451332,-.1605661,-1.592174,.0004561348,.3380323,-.07770275,8.775384,1.489512,-1.308575,-.5539232,.9184133,2.011479,-.3842472,1.432274,.1637153,-4.408856,.05272957,-.9829872,-.08183048,.4464556,-1.442716,1.029641,-.06991617,.008702356,5.706417,.9116452,-1.08713,-.2038013,.7260801,.9164376,-5.006183,1.511271,.1257134,2.715439,.6201652,-1.448662,-.5799075,-28.33268,28.58023,-.009134061,.4404783,-2709026e-12,3.029357,.5540071,-2.061772,-1.14519,7.918478,-7.212525,-.0202076,.2962715,.0468967,.8517209,.2334587,-.6413755,.1780425,-2.412919,1.064484,-.01949986,.6769741,-.175276,7.262714,1.325869,-1.304871,-.3975581,1.219002,.7285178,-.2710105,.7779727,.3247139,-.8818168,.1839517,-1.001104,-.1994801,.3676742,-1.409737,.2901555,.250694,.002468899,3.398923,.8584645,-1.111552,-.2487204,.7410842,1.703749,-5.007855,1.057763,.1354511,2.088715,.6600013,-1.547227,-.6679466,-18.61465,18.84045,-.0124221,.4157339,-2432805e-12,2.812423,.5446957,-2.04389,-1.149081,2.304118,-1.715757,-.02433628,.2816836,.07185458,1.06486,.2706789,-.904072,-.08274472,-.2555676,-.6326215,-.0277088,.6676024,-.2513532,5.903839,1.241452,-1.000013,-.1010774,.3699166,.8774526,-.3042007,.6951053,.4361813,.6793421,.2573892,-1.171332,-.3768188,.3701377,-1.470757,.5525942,.02991456,.01581823,2.365233,.8214514,-1.068667,-.232633,.6725059,2.243733,-4.61437,1.033677,.1376291,2.013334,.6865304,-1.592991,-.7246948,-25.98204,26.2196,-.008365176,.4207571,-2742772e-12,2.623735,.587319,-2.271349,-1.280884,6.308739,-5.75835,-.01977049,.3671835,.06698038,1.150597,.1759218,-.636862,-.007436052,-2.230026,1.640997,-.01548497,.3145331,-.2492644,5.083843,1.260215,-1.177925,-.09628114,.3051152,-.03749544,-.2713209,1.164226,.4559969,2.175429,.2874284,-1.0785,-.3801779,.4788906,-.4795969,.5977621,-.4488535,.03386874,1.538143,.8062054,-1.108028,-.2596892,.5162202,1.557081,-4.265039,1.182535,.1563762,2.095084,.6883383,-1.668427,-.7908511,-27.7969,27.99746,-.007186935,.3757766,-3326858e-12,2.563421,.5439687,-2.156175,-1.220004,3.585732,-3.235988,-.01086239,.1846143,.1046017,1.234427,.2842191,-1.117051,-.4101627,-.846373,.7671472,-.02226609,.8574943,-.3434124,4.475715,1.154824,-.744484,.2312078,-.5393724,.1574213,-.1763914,.2751692,.55642,2.217672,.3483932,-1.273036,-.5275562,.4902512,-.04498436,.4339366,.2386682,.02380879,1.413444,.7855923,-1.084192,-.2936753,.4719432,1.384436,-3.257789,.6119543,.1681884,1.650441,.6936631,-1.84849,-.951267,-30.05251,30.24315,-.005635304,.344778,-2782999e-12,2.309422,.5643559,-2.300008,-1.252335,-1.218876,1.49373,-.0061071,.0797486,.1023449,1.505934,.2360948,-1.483705,-.8547575,-.7797146,.6447971,-.02678052,1.091263,-.3344889,3.830416,1.189425,-.5348005,.3982733,-.4071573,.3265569,-.08658789,-.2370892,.5369097,1.478279,.3143303,-1.320401,-.6043247,.3019196,-.07732911,.4768381,.6745764,.03694098,1.158234,.8169056,-1.10104,-.3420019,.3775661,1.769338,-2.990515,.1649529,.1970125,1.453355,.6759757,-2.251946,-1.229349,-32.71808,32.83114,-.004252027,.3372289,-3001937e-12,2.154046,.5842674,-1.867834,-.9531252,-12.29365,12.69149,-.006844772,.1185107,.07539587,1.846381,.1899412,-3.398629,-2.180862,2.335213,-3.382823,-.008613985,.8431602,-.2393567,3.11246,1.218556,.5708381,.940603,-.6890113,2.746233,-.05772068,.1096005,.3491978,.7281453,.3212049,-1.705909,-.8517224,.113116,-2.141434,.4274043,.33976,.178649,.9026101,.78828,-1.012865,-.3495551,.3369038,3.724205,-3.089586,.1266964,.146179,1.170199,.6931052,-2.890318,-1.665573,-34.93756,35.00369,-.002984251,.2622419,-425936e-11,1.947681,.6905752,-1.956022,-1.0629,-19.19714,19.75164,-.008865396,.216554,.05475637,1.761134,.003164249,-5.612198,-3.101371,4.098034,-6.144001,.009944958,.2905472,-.170711,3.199107,1.33766,.8353756,.4855943,-1.243589,5.147385,-.07013963,.938041,.2335714,.1727744,.2802696,-1.524329,-.7388547,.3259025,-4.050634,.4058549,-.2591384,.1898299,.3556071,.7884126,-1.070371,-.4207858,.1739862,5.29341,-3.136757,.2323856,.1673706,1.007227,.6844287,-1.34172,-.4834889,-46.33447,46.82148,-.006137296,.4599216,.007047323,2.895798,.4999398,-1.529104,-.6498631,15.34103,-14.50675,-.01531439,.3280082,.01682926,1.901587,.5013227,-1.014776,-.1454495,-4.071085,2.954982,-.02630348,.5681531,-.03016505,6.773854,.5003504,-1.172413,-.402632,2.960428,.202071,-.2004947,.9375572,.05998168,-4.945934,.4502898,-.9898161,-.05772814,.4470024,-.5786656,.1158168,.346804,-.0504336,6.867947,.8012363,-1.085111,-.1882675,1.223748,.3565495,-3.688357,.5653723,.06727646,2.69013,.49994,-1.389119,-.529025,-40.55774,41.05972,-.007062577,.456006,-1736334e-12,2.775512,.6671455,-1.584641,-.7200619,12.48067,-11.56028,-.01659568,.3050029,.01099895,1.438927,-.02138015,-.9826068,-.08887254,-2.960031,1.808816,-.02478159,.6035733,-.04868441,7.347705,1.584739,-1.150423,-.4073793,2.412991,.487084,-.2337902,.8295114,.1129914,-5.150045,-.09016643,-1.016933,-.06311501,.5218937,-.571643,.1250993,.3601524,-.05497586,7.060139,1.018333,-1.073151,-.1845444,1.155394,.3004486,-3.431711,.4657031,.09401223,2.68862,.4999544,-1.391257,-.5365815,-42.55881,42.99132,-.005838466,.4229134,-2760038e-12,2.775531,.6234597,-1.780062,-.922888,13.76172,-12.60946,-.01507526,.3117435,.02205045,.6093731,.03463446,-.7388169,.127567,-3.999528,2.223993,-.01856853,.543931,-.08834054,8.037139,1.645951,-1.322387,-.5320143,2.659359,1.086712,-.2129712,.8704649,.1800315,-4.967241,-.138372,-.9378288,-.01599895,.3607555,-1.980561,.3791456,.1212268,-.02845992,6.825542,1.059139,-1.100832,-.2172313,1.211561,2.002721,-5.010011,.5717583,.06777702,2.160006,.5676392,-1.409373,-.5708751,-30.34974,30.79809,-.007280715,.3723304,-2436279e-12,2.577348,.5913377,-1.954312,-1.11651,5.399148,-4.299553,-.01724739,.3742824,.04187077,.1044883,.1232727,-.6772215,.2001396,-.3670523,-1.014628,-.003497152,.4099858,-.1584633,7.7504,1.514559,-1.2916,-.4977437,.9641914,1.56242,-.3227782,.9055427,.3046444,-3.385619,.009546291,-.9750857,-.0877056,.9054256,-1.429236,.8974777,-.1217961,-.05194608,4.909409,.9589153,-1.088007,-.1959301,.9745799,1.260761,-5.008864,.7271248,.1096661,2.717295,.6340731,-1.45605,-.6223072,-22.28088,22.69604,-.009340812,.4118308,-2418083e-12,2.442117,.5589638,-2.176449,-1.302416,2.222836,-1.22273,-.01728051,.1323513,.07027731,.04835745,.2093351,-.5789641,.2215407,.2142291,-1.201725,-.01185728,.8122982,-.238042,6.706841,1.404146,-1.307463,-.4515174,.6447827,1.223841,-.2902391,.4986588,.4073652,-1.706696,.1060885,-.9698678,-.1307094,.9389347,-1.522852,.7768797,-.1368595,-.03857426,3.676935,.8980966,-1.104349,-.2380323,1.047043,1.865421,-5.011664,.7014954,.09622701,1.89136,.6687354,-1.502249,-.6724523,-28.88092,29.3036,-.006685766,.3685464,-2469442e-12,2.310797,.5566754,-2.217125,-1.364924,4.048243,-3.111333,-.01317747,.1921948,.08627702,.001981769,.2213689,-.6215757,.1687995,-.5949131,-.1551293,.0003356129,.6897657,-.2855053,6.271042,1.363084,-1.216317,-.3489429,.7566226,.5409809,-.2830843,.6191825,.4755163,-.9131387,.1383909,-1.030437,-.2034064,.8335995,-1.050947,.8689093,-.367231,-.04056183,3.111269,.8856842,-1.078984,-.2070549,.9683145,1.497022,-5.007653,.7702541,.1285822,2.225188,.6587911,-1.559291,-.7374039,-35.96311,36.3447,-.004667132,.3277964,-2487945e-12,2.215652,.5764681,-2.356929,-1.444755,6.244526,-5.540162,-.00879451,.17921,.09578517,.3737676,.1922194,-.6589752,-.0292691,-1.831779,1.869962,-.002030095,.7552089,-.3168157,4.632196,1.294054,-1.161046,-.1472506,.6494138,-.8327174,-.2320724,.3391212,.5269637,.9376341,.2458573,-1.034427,-.3062504,.8975634,.3203531,.8565142,-.1250162,-.04094017,1.861304,.8223468,-1.109954,-.2740277,1.063811,.7077398,-4.695734,.5621696,.1248956,1.297723,.678972,-1.788293,-.9368751,-43.8298,44.24963,-.00365253,.3094331,-2810503e-12,1.904402,.5861599,-2.268206,-1.312676,2.863082,-2.373727,-.00514498,.1711072,.09316041,.9309598,.1791683,-1.376966,-.7418582,-1.349589,1.563419,-.003124219,.6967139,-.3061887,3.602731,1.255669,-.601754,.2815928,.5424052,-.688545,-.1620001,.2980046,.4995571,.7371203,.2812466,-1.278853,-.5245326,.787052,.3125067,.7748105,-.07788581,.003490956,1.283748,.813019,-1.05093,-.2786331,1.056344,1.053002,-4.047789,.4432174,.1169077,.9532621,.6806764,-2.084927,-1.203954,-48.81638,49.2016,-.002896045,.2882977,-3073517e-12,1.702211,.637418,-2.328567,-1.238023,-1.891019,2.45152,-.005847581,.2084702,.0784813,1.211048,.08095008,-2.634632,-1.78946,-.1370558,-.3326435,.002783737,.5239451,-.2548881,2.896327,1.324116,.06882616,.5997821,.1535398,1.375209,-.1267285,.4239743,.4013122,.1794675,.2395382,-1.430918,-.6439041,.832598,-1.705612,.7236426,-.05567593,.06408718,.6836524,.8388887,-1.037956,-.3215402,.9457349,3.178114,-4.152156,.2230992,.1156198,.7606223,.6656923,-2.967314,-1.728778,-37.30988,37.55578,-.002588835,.2927966,-3935038e-12,1.592161,.6868694,-2.123311,-1.175148,-13.14988,13.86882,-.007828537,.1852026,.05481038,1.294309,.02428177,-5.443597,-3.156344,2.110838,-3.421556,.0118189,.1196951,-.1742902,2.404353,1.272805,1.029898,.5912521,-.3983531,3.286069,-.09252065,1.331381,.2560642,.8001754,.3624178,-1.547574,-.7881604,1.020902,-2.897069,.521347,-.9242315,.1185594,-1.150721,.7317211,-.9621043,-.1991406,.6531287,3.925839,-3.596904,.6317332,.1531334,1.457846,.6966285]],d3=[[1.962684,1.159831,4.450588,5.079633,4.437388,4.324573,1.946487,1.287515,3.703696,8.782833,3.440437,5.160333,1.88217,1.335878,2.648641,13.58368,3.105473,5.907387,1.738159,1.624289,-.008786695,21.18253,2.770255,7.055672,1.571896,2.301786,-4.028545,29.66806,1.630876,8.711031,1.475048,2.679086,-6.311315,33.77896,2.140975,9.385283,1.326174,3.378759,-9.831444,39.42061,2.852702,10.82542,1.153344,3.967771,-12.65181,41.95016,7.468239,12.2135,.9746081,4.051626,-12.98454,37.54964,17.49232,14.20619,.8448016,3.181809,-8.757338,21.97962,35.24033,16.39549,2.029623,1.364434,4.201529,5.415099,9.825839,10.63328,2.023126,1.494728,3.420413,9.072178,9.205157,11.86639,1.956307,1.648665,2.039712,14.30239,9.039526,13.30453,1.825053,1.985022,-.8036307,22.02493,9.415361,15.17659,1.650367,2.593201,-4.469328,29.69817,9.410977,17.4485,1.555202,2.962925,-6.60817,33.29887,10.64559,18.50816,1.412478,3.439403,-9.196616,36.85077,13.45341,20.03128,1.25299,3.820805,-11.15338,37.21593,20.14916,21.8232,1.091952,3.663027,-10.3133,29.78985,32.96835,23.7545,.9501691,2.664579,-5.545167,12.81159,51.54768,25.74284],[1.59033,1.355401,1.151412,13.59116,5.857714,8.090833,1.55254,1.51004,.1276413,16.04643,5.912162,8.350009,1.470871,1.880464,-1.865398,20.30808,5.471461,9.109834,1.356563,2.373866,-4.653245,25.70922,5.686009,10.0948,1.244232,2.851519,-7.130942,29.93449,6.38212,11.14578,1.173693,3.120604,-8.491886,31.87393,7.290615,11.80066,1.091845,3.368888,-9.722083,32.68508,10.32424,12.36508,.9858985,3.500541,-10.26328,30.92956,16.10881,13.31222,.8864993,3.172888,-8.68755,23.62161,26.21851,14.74967,.7946973,2.189355,-4.207953,9.399091,40.62849,16.81753,1.711696,1.657311,.9328021,13.1788,15.06751,18.63556,1.666968,1.849993,-.2088601,15.86653,14.8688,19.40719,1.584846,2.170022,-2.019597,19.70826,14.90684,20.45055,1.469412,2.524017,-4.197267,23.65249,16.64588,21.34477,1.369714,2.843548,-6.059031,26.34993,18.81361,22.32186,1.310477,2.984444,-6.831686,26.8234,21.23267,22.59755,1.222552,3.176523,-7.731496,26.7176,24.84358,23.36863,1.115781,3.130635,-7.581744,23.36531,31.71048,24.13859,1.013181,2.699342,-5.602709,15.00158,42.17613,25.15957,.8976323,1.726948,-1.29612,1.183675,55.03215,26.43066],[.9926518,1.999494,-4.136109,18.5627,13.51028,13.90238,.9634366,2.119694,-4.614523,19.19701,13.76644,14.18731,.9446537,2.17161,-4.915556,19.1824,15.37135,14.0053,.9073074,2.330536,-5.577596,19.61615,16.88365,14.46955,.8739124,2.388682,-5.842995,19.23265,18.87735,14.85698,.8563688,2.391534,-5.769133,18.28709,20.97209,14.69587,.8270533,2.34279,-5.558071,16.84993,23.56498,15.05975,.7908339,2.190341,-4.852571,13.74862,28.06846,15.48444,.7403619,1.783998,-2.983854,7.622563,35.0761,16.15805,.6840111,1.154457,-.239383,-.7896893,42.82765,17.79469,1.1683,1.860993,-2.129074,12.51952,30.32499,29.38716,1.150338,1.918813,-2.413527,12.74862,30.87134,29.51432,1.114719,1.964689,-2.625423,12.47837,32.37949,29.43596,1.077948,2.006292,-2.846934,11.90195,34.59293,29.37492,1.035143,1.986681,-2.752584,10.60972,37.22185,29.18594,1.015992,1.992054,-2.812626,10.01416,38.473,29.24624,.9756887,1.939897,-2.533281,8.319176,40.83907,29.25586,.9264164,1.716454,-1.597044,4.739725,45.07683,28.78915,.8595191,1.346034,-.02801895,-.6582906,50.17523,28.52953,.7754116,.7709245,2.200201,-7.487661,54.36622,28.93432]],p3=3,Va=.1,zd=68e-6,Ju=(n,t,e,i)=>(1-i)**5*n[t]+5*(1-i)**4*i*n[t+e]+10*(1-i)**3*i**2*n[t+2*e]+10*(1-i)**2*i**3*n[t+3*e]+5*(1-i)*i**4*n[t+4*e]+i**5*n[t+5*e];function m3(n,t,e,i){const s=Math.min(10,Math.max(1,t)),r=Math.min(1,Math.max(0,e)),o=(Math.min(Math.PI/2,Math.max(0,i))/(Math.PI/2))**(1/3),a=Math.floor(s),l=s-a,c=f3[n],h=d3[n],d=new Array(9).fill(0);let u=0;const f=[[0,a,(1-r)*(1-l)],[1,a,r*(1-l)]];a<10&&f.push([0,a+1,(1-r)*l],[1,a+1,r*l]);for(const[p,g,m]of f){const _=540*p+54*(g-1);for(let x=0;x<9;x++)d[x]+=m*Ju(c,_+x,9,o);u+=m*Ju(h,60*p+6*(g-1),1,o)}return{config:d,radiance:u}}function g3({config:n,radiance:t},e,i){const s=Math.cos(i),r=Math.exp(n[4]*i),o=s*s,a=(1+s*s)/(1+n[8]*n[8]-2*n[8]*s)**1.5,l=Math.sqrt(Math.max(0,Math.cos(e)));return(1+n[0]*Math.exp(n[1]/(Math.cos(e)+.01)))*(n[2]+n[3]*r+n[5]*o+n[6]*a+n[7]*l)*t}function _3(n,t){const e=Math.asin(Math.max(-1,Math.min(1,n[2])));return[0,1,2].map(i=>m3(i,p3,t[i],e))}function x3(n,t,e=48){const i=new b(t[0],t[1],Math.max(0,t[2])).normalize(),s=[0,0,0],r=Math.PI/2/e,o=2*Math.PI/(e*2),a=new b;for(let l=0;l<e;l++){const c=(l+.5)*r,h=Math.cos(c)*Math.sin(c)*r*o;for(let d=0;d<e*2;d++){const u=(d+.5)*o;a.set(Math.sin(c)*Math.cos(u),Math.sin(c)*Math.sin(u),Math.cos(c));const f=Math.acos(Math.max(-1,Math.min(1,a.dot(i))));for(let p=0;p<3;p++)s[p]+=g3(n[p],c,f)*h}}return s}const tl=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],Qu=n=>n&&n.lux>0&&n.dir[2]>-.02?{dir:new b(...n.dir).normalize(),radiance:tl(Ei(n.cct),n.lux/zd)}:void 0;function v3(n,t=[Va,Va,Va]){const e=Ei(n.cct),i=tl(e,n.diffuse_lux);let s=[],r=[0,0,0],o;if(n.sun){s=_3(n.sun.dir,t);const u=x3(s,n.sun.dir);r=[0,1,2].map(f=>u[f]>0?i[f]/u[f]:0),o=new b(n.sun.dir[0],n.sun.dir[1],Math.max(0,n.sun.dir[2])).normalize()}const a=tl(i,1/Math.PI),l=n.sun?n.sun.lux*Math.max(0,n.sun.dir[2]):0,c=n.moon?n.moon.lux*Math.max(0,n.moon.dir[2]):0,h=[0,1,2].map(u=>i[u]+(n.sun?Ei(n.sun.cct)[u]*l:0)+(n.moon?Ei(n.moon.cct)[u]*c:0)),d=[0,1,2].map(u=>t[u]*h[u]/Math.PI);return{channels:s,scale:r,patternSun:o,uniform:a,sun:Qu(n.sun),moon:Qu(n.moon),ground:d}}const M3=`
varying vec3 vWorld;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}`,S3=`
#include <common>
uniform float config[27];
uniform vec3 scale;
uniform vec3 patternSun;
uniform bool hasPattern;
uniform vec3 uniformSky;
uniform vec3 ground;
uniform vec3 sunDir;
uniform vec3 sunRadiance;
uniform vec3 moonDir;
uniform vec3 moonRadiance;
uniform float discCos;
uniform float exposure;
varying vec3 vWorld;

float channel(int c, float theta, float gamma) {
  int o = c * 9;
  float cosG = cos(gamma);
  float expM = exp(config[o + 4] * gamma);
  float rayM = cosG * cosG;
  float g = config[o + 8];
  float mieM = (1.0 + cosG * cosG) / pow(1.0 + g * g - 2.0 * g * cosG, 1.5);
  float zenith = sqrt(max(0.0, cos(theta)));
  return (1.0 + config[o] * exp(config[o + 1] / (cos(theta) + 0.01))) *
    (config[o + 2] + config[o + 3] * expM + config[o + 5] * rayM + config[o + 6] * mieM + config[o + 7] * zenith);
}

void main() {
  vec3 dir = normalize(vWorld - cameraPosition);
  vec3 radiance;
  if (dir.z < 0.0) {
    radiance = ground;
  } else if (hasPattern) {
    float theta = acos(clamp(dir.z, 0.0, 1.0));
    float gamma = acos(clamp(dot(dir, patternSun), -1.0, 1.0));
    radiance = vec3(channel(0, theta, gamma), channel(1, theta, gamma), channel(2, theta, gamma)) * scale;
    if (dot(dir, sunDir) > discCos) radiance += sunRadiance;
  } else {
    radiance = uniformSky;
  }
  if (dir.z >= 0.0 && dot(dir, moonDir) > discCos) radiance += moonRadiance;
  gl_FragColor = vec4(radiance * exposure, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function y3(n,t,e=1){var l,c,h,d;const i=n.channels.length?n.channels.flatMap(u=>u.config):new Array(27).fill(0),s=n.channels.length?n.channels.map((u,f)=>u.radiance*n.scale[f]):[0,0,0],r=u=>new b(...u??[0,0,0]),o=new on({vertexShader:M3,fragmentShader:S3,side:xn,depthWrite:!1,uniforms:{config:{value:i},scale:{value:r(s)},patternSun:{value:n.patternSun??new b(0,0,1)},hasPattern:{value:n.patternSun!==void 0},uniformSky:{value:r(n.uniform)},ground:{value:r(n.ground)},sunDir:{value:((l=n.sun)==null?void 0:l.dir)??new b(0,0,-1)},sunRadiance:{value:r((c=n.sun)==null?void 0:c.radiance)},moonDir:{value:((h=n.moon)==null?void 0:h.dir)??new b(0,0,-1)},moonRadiance:{value:r((d=n.moon)==null?void 0:d.radiance)},discCos:{value:1-zd/(2*Math.PI)},exposure:{value:e}}}),a=new we(new bn(t,64,32),o);return a.name="sky",a.renderOrder=-1,a.frustumCulled=!1,a.userData.part="sky",a}const E3=4,Wa=2048,ju=512,Bd=3,Ql=n=>new jt().setRGB(n[0],n[1],n[2],Us);function b3(n,t,e,i){const[s,r,o]=n,a=new xd(Ql(Ei(i)),e),l=Math.hypot(s,r,o)+2;a.position.set(t[0]*l,t[1]*l,o/2+t[2]*l),a.target.position.set(0,0,o/2);const c=new Jt().lookAt(a.position,a.target.position,Ge.DEFAULT_UP).setPosition(a.position).invert(),h=new $e;for(const p of[-s/2,s/2])for(const g of[-r/2,r/2])for(const m of[0,o])h.expandByPoint(new b(p,g,m).applyMatrix4(c));const d=.1,u=a.shadow.camera;u.left=h.min.x-d,u.right=h.max.x+d,u.bottom=h.min.y-d,u.top=h.max.y+d,u.near=Math.max(.05,-h.max.z-d),u.far=-h.min.z+d,u.updateProjectionMatrix(),a.shadow.mapSize.set(Wa,Wa),a.shadow.radius=Bd;const f=Math.max(u.right-u.left,u.top-u.bottom)/Wa;return a.shadow.normalBias=f*1.5,a.shadow.bias=-2e-4,a}function w3({light:n,at:t,thingId:e},i){const s=Ql(Ei(n.cct)),r=Math.hypot(...i);let o;if(n.shape==="spot"&&n.dir&&n.cone_deg!==void 0&&n.cone_deg<=180){const a=new ql(s,fh(n.lumens,n.cone_deg),0,n.cone_deg*Math.PI/360,0,2);a.target.position.set(t[0]+n.dir[0],t[1]+n.dir[1],t[2]+n.dir[2]),o=a}else{const a=n.shape==="spot"&&n.cone_deg!==void 0?fh(n.lumens,n.cone_deg):v0(n.lumens);o=new Gm(s,a,0,2)}return o.position.set(...t),o.shadow.mapSize.set(ju,ju),o.shadow.camera.near=Math.max(.02,n.radius??.02),o.shadow.camera.far=r,o.shadow.bias=-5e-4,o.shadow.normalBias=.01,o.shadow.radius=Bd,o.userData.thingId=e,o.name=`light of ${e}`,o}function T3(n,t,e=1){const i=ml(n),s=[],r=[];if(!i){const h=new tu(16777215,0,Af*e);h.position.set(0,0,1),h.name="fill (no light sent)",s.push(h)}const o=Co(t);for(const h of o){if(!h.light.on||h.light.lumens<=0)continue;const d=w3(h,n.size);d.intensity*=e,s.push(d),d instanceof ql&&s.push(d.target),r.push({light:d,lux:wf(h.light,h.at)||h.light.lumens*1e-6})}let a;const l=i==null?void 0:i.sky;if(l){const h=v3(l);a=y3(h,150,e),s.push(a);const d=(f,p)=>{if(!f||f.lux<=0||f.dir[2]<=0)return;const g=b3(n.size,f.dir,f.lux*e,f.cct);g.name=p,s.push(g,g.target),r.push({light:g,lux:f.lux*f.dir[2]})};d(l.sun,"sun"),d(l.moon,"moon");const u=new tu(Ql(Ei(l.cct).map(f=>f*l.diffuse_lux)),0,e);u.position.set(0,0,1),u.name="sky light",s.push(u)}r.sort((h,d)=>d.lux-h.lux);const c=r.slice(0,E3).map(h=>h.light);for(const h of c)h.castShadow=!0;return{objects:s,sky:a,shadowed:c,light:i,adaptation:l3(i,o)}}function A3(n,t,e){for(const i of n.children)i.userData.thingId!==t||!(i instanceof Gs)||(i.position.applyMatrix4(e),i instanceof ql&&i.target.position.applyMatrix4(e))}const R3=2;function tf(n,t,e,i,s=R3,r=null){const o=new Set;e.traverse(h=>{h instanceof we&&h.material instanceof Ds&&o.add(h.material)});const a=new br(n),l=new b(0,0,Math.min(i[2]/2,1.2));let c=r;for(let h=0;h<s;h++){for(const u of o)u.envMap=c,u.envMapIntensity=1,u.needsUpdate=!0;n.shadowMap.needsUpdate=!0;const d=a.fromScene(t,0,.02,400,{position:l,size:256}).texture;c!==r&&(c==null||c.dispose()),c=d}a.dispose();for(const h of o)h.envMap=c,h.envMapIntensity=1,h.needsUpdate=!0;return n.shadowMap.needsUpdate=!0,c}const kd=256,C3=.45,P3=.14,D3=2.1,Hn=(n,t)=>(n%t+t)%t;function yn(n,t,e){let i=Math.imul(n|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,1442695041);return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,(i>>>0)/4294967296}const el=n=>n*n*(3-2*n),Di=(n,t,e)=>el(Math.min(1,Math.max(0,(e-n)/(t-n))));function wo(n,t,e,i,s){const r=Math.floor(n),o=Math.floor(t),a=el(n-r),l=el(t-o),c=(h,d)=>yn(Hn(r+h,e),Hn(o+d,i),s);return(c(0,0)*(1-a)+c(1,0)*a)*(1-l)+(c(0,1)*(1-a)+c(1,1)*a)*l}function mi(n,t,e,i,s,r){let o=0,a=.5,l=0;for(let c=0;c<s;c++){const h=2**c;o+=a*wo(n*h,t*h,e*h,i*h,r+c*31),l+=a,a*=.5}return o/l}function Qs(n,t,e,i,s){const r=Math.floor(n),o=Math.floor(t);let a=1/0,l=1/0,c=0,h=0,d=0;for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++){const p=Hn(r+f,e),g=Hn(o+u,i),m=r+f+yn(p,g,s),_=o+u+yn(p,g,s+1),x=Math.hypot(m-n,_-t);x<a?(l=a,a=x,c=p+g*e,h=m,d=_):x<l&&(l=x)}return{f1:a,f2:l,id:c,cx:h,cy:d}}function L3(n,t,e,i){return e?mi(n*2,t*16,8,64,2,i):mi(n*16,t*2,64,8,2,i)}const I3={wood_grain:{along:96,across:24,at(n,t){const e=mi(n*.5,t*8,48,192,3,11),i=Di(.72,.88,wo(n*1.5,t*12,144,288,17));return{h:.5*e-.6*i,a:.6*(e-.5)-.6*i,r:.8*i+.3*(e-.5)}}},brushed:{along:8,across:64,at(n,t){const e=Math.floor(t),i=.5*yn(Hn(e,64),0,23)+.3*yn(Hn(e>>2,16),1,23)+.2*yn(Hn(e>>4,4),2,23),s=wo(n*2,t,16,64,29);return{h:i*(.55+.45*Math.sin(Math.PI*(t-e)))+.15*s,a:i+.3*s,r:i}}},woven:{along:4,across:4,at(n,t){const e=Math.floor(t),i=Math.floor(n),s=Math.sin(Math.PI*(t-e))*(.5+.5*Math.cos(Math.PI*(n-.5)+Math.PI*e)),r=Math.sin(Math.PI*(n-i))*(.5+.5*Math.cos(Math.PI*(t-.5)+Math.PI*i+Math.PI)),o=s>=r,a=Math.max(s,r),l=L3(n,t,o,37);return{h:a+.15*l,a:.7*a+.4*l-(a<.15?.5:0),r:.4*l-.3*a}}},knit:{along:4,across:4,at(n,t){let e=0;for(const s of[0,.5]){const r=Hn(n,1),o=Hn(t+s,1);for(const a of[-1,1]){const l=.5+a*.22,c=.5,h=Math.cos(a*.5),d=Math.sin(a*.5),u=r-l,f=o-c,p=(h*u-d*f)/.2,g=(d*u+h*f)/.55;e=Math.max(e,Math.max(0,1-(p*p+g*g))**2*(s?.85:1))}}const i=mi(n*8,t*8,32,32,2,41);return{h:e+.1*i,a:.6*e+.3*i,r:.3*i-.2*e}}},leather_grain:{along:8,across:8,at(n,t){const e=Qs(n,t,8,8,43),i=Di(0,.3,e.f2-e.f1),s=mi(n*4,t*4,32,32,2,47);return{h:i*(1-.25*e.f1)+.1*s,a:.8*i+.2*s,r:-.7*i+.3*s}}},granular:{along:8,across:8,at(n,t){const e=Qs(n,t,8,8,53),i=yn(e.id,0,59),s=i<.15?-1:i>.88?1:(i-.5)*.6,r=1-Di(0,.1,e.f2-e.f1);return{h:.3*i-.5*r,a:s-.3*r,r:yn(e.id,3,59)-.5+.5*r}}},crystalline:{along:6,across:6,at(n,t){const e=Qs(n,t,6,6,61),i=yn(e.id,1,67)-.5,s=yn(e.id,2,67)-.5;return{h:.5+.5*((n-e.cx)*i+(t-e.cy)*s)-.2*(1-Di(0,.06,e.f2-e.f1)),a:yn(e.id,3,67)-.5,r:yn(e.id,4,67)-.5}}},veined:{along:8,across:8,at(n,t){const e=mi(n*2,t*2,16,16,5,71),i=1-Di(0,.035,Math.abs(e-.5)),s=mi(n*3,t*3,24,24,4,73);return{h:-.2*i,a:-i+.6*(s-.5),r:.5*i}}},cast:{along:8,across:8,at(n,t){const e=Qs(n,t,8,8,79),i=yn(e.id,0,83)<.35?1-Di(0,.3,e.f1):0,s=mi(n,t,8,8,3,89);return{h:-i+.25*s,a:-.4*i+.2*(s-.5),r:.6*i+.4*(s-.5)}}},cellular:{along:6,across:6,at(n,t){const e=Qs(n,t,6,6,97),i=1-Di(.02,.18,e.f2-e.f1);return{h:i,a:i,r:-.3*i}}},fibrous:{along:8,across:8,at(n,t){const e=n/8,i=t/8;let s=0;return[[1,0],[0,1],[1,1],[1,-1],[2,1],[1,2],[2,-1],[1,-2]].forEach(([r,o],a)=>{const l=wo((r*e+o*i)*4,(-o*e+r*i)*64,4,64,101+a);s=Math.max(s,Di(.62,.8,l))}),{h:s,a:s,r:.5*(s-.5)}}}};function nl(n){let t=0;for(const i of n)t+=i;t/=n.length;let e=0;for(const i of n)e=Math.max(e,Math.abs(i-t));return n.map(i=>e>0?(i-t)/e:0)}const ir=n=>Math.max(0,Math.min(255,Math.round(127.5+127.5*n)));function N3(n){const t=kd,e=new Float32Array(t*t),i=new Float32Array(t*t),s=new Float32Array(t*t);for(let g=0;g<t;g++)for(let m=0;m<t;m++){const _=n.at((m+.5)/t*n.along,(g+.5)/t*n.across);e[g*t+m]=_.h,i[g*t+m]=_.a,s[g*t+m]=_.r}let r=1/0,o=-1/0;for(const g of e)r=Math.min(r,g),o=Math.max(o,g);const a=o-r||1,l=new Float32Array(t*t),c=new Float32Array(t*t);let h=0;for(let g=0;g<t;g++)for(let m=0;m<t;m++){const _=(x,S)=>(e[Hn(S,t)*t+Hn(x,t)]-r)/a;l[g*t+m]=(_(m+1,g)-_(m-1,g))/2*(t/n.along),c[g*t+m]=(_(m,g+1)-_(m,g-1))/2*(t/n.across),h=Math.max(h,Math.abs(l[g*t+m]),Math.abs(c[g*t+m]))}h||(h=1);const d=nl(i),u=nl(s),f=new Uint8Array(t*t*4);let p=0;for(let g=0;g<t*t;g++)f[g*4]=ir(l[g]/h),f[g*4+1]=ir(c[g]/h),f[g*4+2]=ir(d[g]),f[g*4+3]=ir(u[g]),p+=(l[g]/h)**2+(c[g]/h)**2;return{data:f,gScale:h,gRms:Math.sqrt(p/(t*t))}}function Gd(n,t){const e=new Ko(n,t,t,Pn,_n);return e.wrapS=e.wrapT=Ui,e.magFilter=Ke,e.minFilter=xi,e.generateMipmaps=!0,e.anisotropy=8,e.colorSpace=gi,e.needsUpdate=!0,e}const ef=new Map;function U3(n){const t=I3[n];if(!t)return;let e=ef.get(n);if(!e){const{data:i,gScale:s,gRms:r}=N3(t);e={texture:Gd(i,kd),along:t.along,across:t.across,gScale:s,gRms:r},ef.set(n,e)}return e}const F3=128;let Xa;function O3(){if(!Xa){const n=F3,t=[0,1,2,3].map(i=>{const s=new Float32Array(n*n);for(let r=0;r<n;r++)for(let o=0;o<n;o++)s[r*n+o]=mi(o/n*4,r/n*4,4,4,4,211+i*7);return nl(s)}),e=new Uint8Array(n*n*4);for(let i=0;i<n*n;i++)for(let s=0;s<4;s++)e[i*4+s]=ir(t[s][i]);Xa=Gd(e,n)}return Xa}const Hd=.55,il=.8,sl=.92,rl=(il-Hd)/2+(sl-il)+(1-sl)/2,z3=Math.max(rl,1-rl),nf=new Set(["wood_grain","brushed","woven","knit"]),B3=1.5,k3=.35,G3=.65,Jn=n=>Number.isInteger(n)?`${n}.0`:`${n}`,H3=`
attribute vec4 surfaceGrain;
varying vec3 vSurfaceP;
varying vec3 vSurfaceN;
varying vec3 vSurfaceE0;
varying vec3 vSurfaceE1;
varying vec3 vSurfaceE2;
flat varying float vSurfaceSeed;
`,V3=`
{
  vec3 surfaceScale = max(vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz)), vec3(1e-6));
  vec3 e0 = step(0.5, surfaceGrain.xyz) * step(surfaceGrain.xyz, vec3(1.5));
  vec3 e2 = step(1.5, surfaceGrain.xyz);
  vec3 e1 = vec3(1.0) - e0 - e2;
  if (dot(e0, e0) < 0.5 || dot(e2, e2) < 0.5) {
    e0 = vec3(1.0, 0.0, 0.0);
    e1 = vec3(0.0, 1.0, 0.0);
    e2 = vec3(0.0, 0.0, 1.0);
  }
  vec3 pm = position * surfaceScale;
  vSurfaceP = vec3(dot(pm, e0), dot(pm, e1), dot(pm, e2));
  vec3 nm = normal / surfaceScale;
  vSurfaceN = vec3(dot(nm, e0), dot(nm, e1), dot(nm, e2));
  mat3 mv = mat3(modelViewMatrix);
  vSurfaceE0 = normalize(mv * e0);
  vSurfaceE1 = normalize(mv * e1);
  vSurfaceE2 = normalize(mv * e2);
  vSurfaceSeed = surfaceGrain.w;
}
`,W3=`
varying vec3 vSurfaceP;
varying vec3 vSurfaceN;
varying vec3 vSurfaceE0;
varying vec3 vSurfaceE1;
varying vec3 vSurfaceE2;
flat varying float vSurfaceSeed;
uniform sampler2D surfaceMacro;
uniform float surfaceFeature;
uniform float surfaceColourSpread;
uniform float surfaceRoughSpread;
uniform float surfaceSlopeVar;
#ifdef SURFACE_TILE
uniform sampler2D surfaceDetail;
uniform vec2 surfaceTile;
uniform float surfaceStrength;
// The pattern at uv, as departures in -1..1 (slopes in rg), blended with a second copy of itself by w (0 to 1) so that
// no repeat shows: the copy is shifted and, for a kind without a direction, turned (its slopes turned back). The blend
// keeps the departures' spread (Heitz and Neyret 2018: divide by the root of the summed squared weights).
vec4 surfaceTileDev(vec2 uv, float w) {
  vec4 a = texture2D(surfaceDetail, uv) * 2.0 - 1.0;
#ifdef SURFACE_ISOTROPIC
  const mat2 turn = mat2(0.8, 0.6, -0.6, 0.8);
  vec4 b = texture2D(surfaceDetail, turn * uv + vec2(0.37, 0.71)) * 2.0 - 1.0;
  b.rg = transpose(turn) * b.rg;
#else
  vec4 b = texture2D(surfaceDetail, uv + vec2(0.37, 0.71)) * 2.0 - 1.0;
#endif
  return (a * (1.0 - w) + b * w) * inversesqrt((1.0 - w) * (1.0 - w) + w * w);
}
#endif
#ifdef SURFACE_RINGS
// The integral of the latewood trapezoid from 0 to x (any x, the profile repeating each ring).
float surfaceRingIntegral(float x) {
  float t = fract(x);
  float g = t < SURFACE_RING_RISE ? 0.0
    : t < SURFACE_RING_FULL ? (t - SURFACE_RING_RISE) * (t - SURFACE_RING_RISE) / (2.0 * (SURFACE_RING_FULL - SURFACE_RING_RISE))
    : t < SURFACE_RING_FALL ? (SURFACE_RING_FULL - SURFACE_RING_RISE) * 0.5 + (t - SURFACE_RING_FULL)
    : (SURFACE_RING_FULL - SURFACE_RING_RISE) * 0.5 + (SURFACE_RING_FALL - SURFACE_RING_FULL)
      + (t - SURFACE_RING_FALL) - (t - SURFACE_RING_FALL) * (t - SURFACE_RING_FALL) / (2.0 * (1.0 - SURFACE_RING_FALL));
  return floor(x) * SURFACE_RING_MEAN + g;
}
#endif
float surfaceHash(vec2 p, float s) {
  return fract(sin(dot(p, vec2(127.1, 311.7)) + s * 113.5) * 43758.5453);
}
`,X3=`
vec3 surfaceW = pow(abs(vSurfaceN), vec3(4.0));
surfaceW /= max(surfaceW.x + surfaceW.y + surfaceW.z, 1e-5);
vec3 surfaceP = vSurfaceP;
float surfaceFoot = max(length(dFdx(surfaceP)), length(dFdy(surfaceP)));
vec2 surfaceSeed2 = vec2(17.31, 5.13) * vSurfaceSeed;
#ifdef SURFACE_RINGS
// Each board its own stretch of the pattern.
vec2 surfaceBoard = floor(surfaceP.yz / SURFACE_BOARD_M);
surfaceSeed2 += vec2(surfaceHash(surfaceBoard, 1.7 + vSurfaceSeed), surfaceHash(surfaceBoard, 2.9 + vSurfaceSeed)) * 13.0;
#endif
vec2 surfaceCE = surfaceP.yz, surfaceCY = surfaceP.xz, surfaceCZ = surfaceP.xy;
vec4 surfaceMacroS = surfaceW.x * texture2D(surfaceMacro, surfaceCE / SURFACE_MACRO_M + surfaceSeed2)
  + surfaceW.y * texture2D(surfaceMacro, surfaceCY / SURFACE_MACRO_M + surfaceSeed2)
  + surfaceW.z * texture2D(surfaceMacro, surfaceCZ / SURFACE_MACRO_M + surfaceSeed2);
float surfaceAlbedo = (surfaceMacroS.r * 2.0 - 1.0) * SURFACE_MACRO_WEIGHT;
float surfaceRoughDev = (surfaceMacroS.g * 2.0 - 1.0) * 0.5;
vec3 surfaceBump = vec3(0.0);
float surfaceResolved = 0.0;
#ifdef SURFACE_TILE
{
  float blend = smoothstep(0.3, 0.7, surfaceMacroS.a);
  vec4 dE = surfaceTileDev(surfaceCE / surfaceTile.yy + surfaceSeed2, blend);
  vec4 dY = surfaceTileDev(surfaceCY / surfaceTile + surfaceSeed2, blend);
  vec4 dZ = surfaceTileDev(surfaceCZ / surfaceTile + surfaceSeed2, blend);
  vec4 d = surfaceW.x * dE + surfaceW.y * dY + surfaceW.z * dZ;
  surfaceAlbedo += d.b * SURFACE_TILE_WEIGHT;
  surfaceRoughDev += d.a;
  vec2 gE = dE.rg * vec2(surfaceTile.x / surfaceTile.y, 1.0);
  vec2 gY = dY.rg;
  vec2 gZ = dZ.rg;
  surfaceBump = surfaceStrength * (surfaceW.x * (gE.x * vSurfaceE1 + gE.y * vSurfaceE2)
    + surfaceW.y * (gY.x * vSurfaceE0 + gY.y * vSurfaceE2)
    + surfaceW.z * (gZ.x * vSurfaceE0 + gZ.y * vSurfaceE1));
  // How far the pattern is resolved on screen: 1 while a feature spans a few pixels, 0 once many share one.
  surfaceResolved = 1.0 - smoothstep(0.3, 2.0, surfaceFoot / surfaceFeature);
}
#endif
#ifdef SURFACE_RINGS
{
  vec2 across = surfaceP.yz;
  vec2 cell = floor(across / SURFACE_BOARD_M);
  float seg = floor((surfaceP.x + surfaceHash(cell, vSurfaceSeed) * SURFACE_BOARD_LENGTH_M) / SURFACE_BOARD_LENGTH_M);
  float hA = surfaceHash(cell + vec2(seg * 7.0, 3.1), vSurfaceSeed);
  float hB = surfaceHash(cell + vec2(seg * 7.0, 9.7), vSurfaceSeed);
  float hC = surfaceHash(cell + vec2(seg * 7.0, 5.3), vSurfaceSeed);
  // Most boards are sawn flat: the pith lies off the board's thickness (the second cross axis), a little to one side.
  float angle = (hA - 0.5) * 1.2;
  float side = hC < 0.5 ? -1.0 : 1.0;
  vec2 pith = (cell + 0.5) * SURFACE_BOARD_M + mix(0.06, 0.35, hB) * vec2(sin(angle), side * cos(angle));
  float radius = length(across - pith);
  // Rings are not true circles (the drift across the board) and wander slowly along the trunk; the trunk tapers about
  // 4 mm in radius per metre, which draws the arches a flat-sawn board shows.
  radius += surfaceFeature * 2.5 * (texture2D(surfaceMacro, across / 0.3 + surfaceSeed2).b * 2.0 - 1.0);
  radius += surfaceFeature * 2.0 * (texture2D(surfaceMacro, vec2(surfaceP.x / 3.0, hB) + surfaceSeed2).a * 2.0 - 1.0);
  radius += (hC < 0.5 ? -0.004 : 0.004) * (surfaceP.x - seg * SURFACE_BOARD_LENGTH_M);
  float rings = radius / surfaceFeature + hA * 37.0;
  // The latewood averaged over twice the pixel's footprint (a box that wide removes the moire a one-pixel box leaves
  // near one ring per pixel): rings closer than a pixel average to their mean.
  float footprint = clamp(2.0 * fwidth(rings), 1e-3, 16.0);
  float lw = (surfaceRingIntegral(rings + 0.5 * footprint) - surfaceRingIntegral(rings - 0.5 * footprint)) / footprint;
  float ringDev = (SURFACE_RING_MEAN - lw) / SURFACE_RING_NORM;
  // Each board its own tone and sheen, which still tells the boards apart from across the room.
  float tone = surfaceHash(cell + vec2(seg * 7.0, 1.3), vSurfaceSeed) * 2.0 - 1.0;
  surfaceAlbedo = 0.5 * surfaceAlbedo + 0.85 * ringDev + 0.35 * tone;
  surfaceRoughDev += -0.4 * ringDev + 0.3 * tone;
}
#endif
surfaceAlbedo = clamp(surfaceAlbedo, -1.0, 1.0);
surfaceRoughDev = clamp(surfaceRoughDev, -1.0, 1.0);
`,Y3=`
diffuseColor.rgb *= 1.0 + surfaceColourSpread * surfaceAlbedo;
`,q3=`
roughnessFactor = clamp(roughnessFactor * (1.0 + surfaceRoughSpread * surfaceRoughDev), 0.03, 1.0);
{
  float alpha = roughnessFactor * roughnessFactor;
  // At most half of it: the rest is the fibres', grains' and scratches' own scatter, finer than any pattern drawn.
  alpha = sqrt(alpha * alpha - surfaceResolved * min(surfaceSlopeVar, 0.5 * alpha * alpha));
  roughnessFactor = sqrt(alpha);
}
`,Z3=`
#ifdef USE_ANISOTROPY
{
  vec3 along = vSurfaceE0 - normal * dot(vSurfaceE0, normal);
  if (dot(along, along) > 1e-6) {
    along = normalize(along);
    tbn = mat3(normalize(cross(normal, along)), along, normal);
  }
}
#endif
`,K3=`
normal = normalize(normal - surfaceBump);
`;function Yi(n,t,e,i){const s=`#include <${t}>`;if(!n.includes(s))throw new Error(`roomSurface: three's shader has no ${s}`);return n.replace(s,`${e}${s}${i}`)}function $3(n){if(!n.anisotropy||n.anisotropy<=1)return{roughness:n.roughness,anisotropy:0};const t=n.roughness**2,e=Math.sqrt(n.anisotropy),i=t/e,s=Math.min(1,t*e);return{roughness:Math.sqrt(i),anisotropy:Math.sqrt((s-i)/(1-i))}}function J3(n,t){const{roughness:e,anisotropy:i}=$3(t);n.roughness=e,i>0&&n instanceof gd&&(n.anisotropy=i,n.anisotropyRotation=0);const s=t.feature_m>0?U3(t.kind):void 0,r=t.kind==="wood_grain"&&t.feature_m>0,o=s?Math.min(B3,s.gScale*t.relief_m/t.feature_m):0,a=s?2*(o*s.gRms)**2:0,l={surfaceMacro:{value:O3()},surfaceFeature:{value:Math.max(t.feature_m,1e-6)},surfaceColourSpread:{value:t.colour_spread},surfaceRoughSpread:{value:t.roughness_spread},surfaceSlopeVar:{value:a},...s?{surfaceDetail:{value:s.texture},surfaceTile:{value:new ut(s.along*t.feature_m,s.across*t.feature_m)},surfaceStrength:{value:o}}:{}};n.userData.surface=t,n.userData.surfaceUniforms=l,n.defines={...n.defines,SURFACE_DETAIL:"",SURFACE_MACRO_M:Jn(C3),SURFACE_MACRO_WEIGHT:Jn(k3),SURFACE_TILE_WEIGHT:Jn(G3),...s?{SURFACE_TILE:""}:{},...s&&!nf.has(t.kind)?{SURFACE_ISOTROPIC:""}:{},...r?{SURFACE_RINGS:"",SURFACE_BOARD_M:Jn(P3),SURFACE_BOARD_LENGTH_M:Jn(D3),SURFACE_RING_MEAN:Jn(rl),SURFACE_RING_RISE:Jn(Hd),SURFACE_RING_FULL:Jn(il),SURFACE_RING_FALL:Jn(sl),SURFACE_RING_NORM:Jn(z3)}:{}},n.customProgramCacheKey=()=>`surface:${s?1:0}:${r?1:0}:${s&&!nf.has(t.kind)?1:0}`,n.onBeforeCompile=c=>{Object.assign(c.uniforms,l),c.vertexShader=Yi(Yi(c.vertexShader,"common","",H3),"begin_vertex","",V3);let h=c.fragmentShader;h=Yi(h,"common","",W3),h=Yi(h,"map_fragment",X3,Y3),h=Yi(h,"roughnessmap_fragment","",q3),h=Yi(h,"normal_fragment_begin","",Z3),h=Yi(h,"normal_fragment_maps","",K3),c.fragmentShader=h},n.needsUpdate=!0}function jl(n){const t=Rf(n);return t?gl(t):void 0}function Vd(n){const t=new b,e=new b;n.traverse(i=>{if(!(i instanceof we)||Array.isArray(i.material)||!i.material.userData.surface)return;const s=i.geometry;new $e().setFromBufferAttribute(s.getAttribute("position")).getSize(t),i.matrixAutoUpdate&&i.updateMatrix();const r=[0,1,2].map(f=>t.getComponent(f)*e.setFromMatrixColumn(i.matrix,f).length()),o=r.indexOf(Math.max(...r)),a=[0,1,2].filter(f=>f!==o),l=r[a[0]]<=r[a[1]]?a[0]:a[1],c=new b().setFromMatrixPosition(i.matrix),h=yn(Math.round(c.x*1e3)^Math.round(r[0]*1e4),Math.round(c.y*1e3)^Math.round(r[1]*1e4),Math.round(c.z*1e3)^Math.round(r[2]*1e4)),d=s.getAttribute("position").count,u=new Float32Array(d*4);for(let f=0;f<d;f++)u[f*4+o]=1,u[f*4+l]=2,u[f*4+3]=h;s.setAttribute("surfaceGrain",new Nn(u,4))})}const ol=32,Q3=Math.cos(Fd*Math.PI/180);function Wd(n){if(n.shape==="extrude")return Yv(n);if(n.shape==="sweep")return Zv(n);if(n.shape==="loft")return Kv(n);if(n.shape==="box"&&n.round)return Jv(n);const t=R0(n);if(t)return nM(t,n.arc);if(!n.wall)return new bi(1,1,1);const e=n.wall[0]/n.size[0],i=n.wall[1]/n.size[1],s=n.wall[2]/n.size[2],r=[[-.5,.5,-.5,.5,-.5,-.5+s],[-.5,-.5+e,-.5,.5,-.5+s,.5],[.5-e,.5,-.5,.5,-.5+s,.5],[-.5+e,.5-e,-.5,-.5+i,-.5+s,.5],[-.5+e,.5-e,.5-i,.5,-.5+s,.5]].filter(([a,l,c,h,d,u])=>l>a&&h>c&&u>d).map(([a,l,c,h,d,u])=>new bi(l-a,h-c,u-d).translate((a+l)/2,(c+h)/2,(d+u)/2)),o=na(r);for(const a of r)a.dispose();return o}function Vo(n,t,e=(i=>(i=t.joint)==null?void 0:i.position)()??0){const{center:s,basis:r}=C0(t,e);n.matrix.makeBasis(new b(...r[0]),new b(...r[1]),new b(...r[2])).scale(new b(...t.size)).setPosition(...s),n.userData.jointAt=e}const Xd=250;function j3(n){return n!=null&&n("(prefers-reduced-motion: reduce)").matches?0:Xd}function tM(n){const t=new Map;return n.root.traverse(e=>{e.userData.joint&&t.set(e.userData.joint.key,e.userData.jointAt)}),t}function eM(n,t,e=Xd){if(!t.size||e<=0)return null;const i=[];if(n.root.traverse(o=>{var h;const a=o.userData.joint,l=a&&t.get(a.key);if(!a||l===void 0||!(o instanceof we))return;const c=((h=a.part.joint)==null?void 0:h.position)??0;l!==c&&i.push({mesh:o,part:a.part,from:l,to:c})}),!i.length)return null;let s;const r=o=>{s??(s=o);const a=Math.min(1,(o-s)/e),l=a*a*(3-2*a);for(const{mesh:c,part:h,from:d,to:u}of i)Vo(c,h,d+(u-d)*l),c.updateMatrixWorld(!0);return a<1};for(const{mesh:o,part:a,from:l}of i)Vo(o,a,l),o.updateMatrixWorld(!0);return r}function nM(n,t){if(!t)return iM(n);const[e,i]=t,s=Math.max(2,Math.ceil(ol*i/(2*Math.PI))),r=qd(Yd(n),s,e,i);r.deleteAttribute("uv");const o=[r,sf(n,e,-1),sf(n,e+i,1)],a=na(o);for(const l of o)l.dispose();return a}function Yd(n){const t=[];return n.forEach((e,i)=>{t.push(e);const s=n[i-1],r=n[i+1];if(!s||!r)return;const o=[e[0]-s[0],e[2]-s[2]],a=[r[0]-e[0],r[2]-e[2]],l=Math.hypot(o[0],o[1]),c=Math.hypot(a[0],a[1]);l>0&&c>0&&(o[0]*a[0]+o[1]*a[1])/(l*c)<Q3&&t.push(e)}),t}function qd(n,t,e=0,i=2*Math.PI){const s=new Jo(n.map(([o,,a])=>new ut(o/2,a)),t,e+Math.PI/2,i).rotateX(Math.PI/2),r=s.getAttribute("position");for(let o=0;o<r.count;o++){const[a,l]=n[o%n.length];a>0&&r.setY(o,r.getY(o)*l/a)}return s.computeVertexNormals(),s}function sf(n,t,e){const i=Math.cos(t),s=Math.sin(t),r=n.map(([f,p,g])=>({at:new b(f/2*i,p/2*s,g),flat:new ut(Math.hypot(f*i,p*s)/2,g)})).filter((f,p,g)=>f.flat.distanceTo(g[(p+1)%g.length].flat)>1e-9),o=new b(-s,i,0).multiplyScalar(e),a=[],l=[],c=new b,h=new b,d=new b;for(const f of Mi.triangulateShape(r.map(p=>p.flat),[])){let[p,g,m]=f.map(_=>r[_].at);d.crossVectors(c.subVectors(g,p),h.subVectors(m,p)),d.dot(o)<0&&([g,m]=[m,g]),d.crossVectors(c.subVectors(g,p),h.subVectors(m,p)).normalize();for(const _ of[p,g,m])a.push(_.x,_.y,_.z),l.push(d.x,d.y,d.z)}const u=new De;return u.setAttribute("position",new he(a,3)),u.setAttribute("normal",new he(l,3)),u.setIndex(a.map((f,p)=>p).slice(0,a.length/3)),u}function iM(n){const t=Yd(n),e=qd(t,ol,-Math.PI/2),i=e.getAttribute("normal"),s=new b,r=new b;for(let o=0;o<t.length;o++){const a=ol*t.length+o;s.fromBufferAttribute(i,o).add(r.fromBufferAttribute(i,a)).normalize(),i.setXYZ(o,s.x,s.y,s.z),i.setXYZ(a,s.x,s.y,s.z)}return e}const sM=12104358,al={roughness:.8,metalness:.05},th={matte:{roughness:.9,metalness:0},satin:{roughness:.5,metalness:0},gloss:{roughness:.15,metalness:0,clearcoat:1,clearcoatRoughness:.05},metal:{roughness:.3,metalness:1},glass:{roughness:.02,metalness:0,transmission:1,ior:1.5}},Zd={colour:sM,surface:al},rM=2.333;function Kd(n){const t=th[n.response];if(n.response==="glass"){const e=n.f0===void 0?void 0:Math.sqrt(n.f0);return{colour:16777215,surface:{...t,...e===void 0?{}:{ior:Math.min(rM,(1+e)/(1-e))},...n.attenuation_colour?{attenuationColour:Is(n.attenuation_colour)}:{},...n.attenuation_m?{attenuationDistance:n.attenuation_m}:{}}}}if(n.response==="metal"&&n.f0!==void 0&&n.reflectance>0){const e=new jt(n.colour).multiplyScalar(n.f0/n.reflectance);return{colour:new jt(Math.min(1,e.r),Math.min(1,e.g),Math.min(1,e.b)).getHex(),surface:t}}return{colour:Is(n.colour),surface:t}}function $d(n){const t=Rf(n),e=t?w0(t):void 0;return e?Kd(e):Zd}function eh(n){const t=$d(n),[e]=P0(n);return e?{colour:Is(e.hex),surface:t.surface}:t}function Jd(n,t){const e=A0(n),i=e?e.look?Kd(e.look):Zd:t,s=Df(n.colour);return s?{colour:Is(s),surface:i.surface}:i}function Qd(n){const t=n.wall;return t?Math.min(...t.map((e,i)=>e/n.size[i]).filter(e=>e>0),1):1}const nh=n=>Math.max(.01,Math.min(n.x1-n.x0,n.y1-n.y0,n.z1-n.z0)),oM=4906624,aM=6004991,cl=16486972,cM=3421247,lM=14275786,hM=13157563,uM=3811866,fM=13215304,dM=1052692,sr=.08,pM=.3,rf=1.6,Oi=50,ih=70,mM=n=>`#${n.toString(16).padStart(6,"0")}`;function gM(n,t){const e=n.userData.headBox;if(e&&e.chin===t)return e.box;const i=new $e,s=n.getAttribute("position"),r=new b;for(let o=0;o<s.count;o++)r.fromBufferAttribute(s,o),r.z>=t&&i.expandByPoint(r);return i.isEmpty()&&s.count>0&&i.setFromBufferAttribute(s),n.userData.headBox={chin:t,box:i},i}const wr=n=>[0,1,2,3,4,5,6,7].map(t=>new b(t&1?n.max.x:n.min.x,t&2?n.max.y:n.min.y,t&4?n.max.z:n.min.z)),_M=.35;class jd{constructor(t,e=1){li(this,"materials",new Map);this.figures=t,this.exposure=e}material(t,e={}){var c;const i=e.surface??al,s=e.opacity??i.opacity,r=e.glow,o=i.transmission?e.thickness??.01:0,a=`${t}:${s??1}:${JSON.stringify(i)}:${o}:${r?`${r.colour}:${r.luminance}:${r.emitter}`:""}:${e.doubleSided?2:1}:${JSON.stringify(e.detail??null)}`;let l=this.materials.get(a);if(!l){const h={color:t,roughness:i.roughness,metalness:i.metalness,transparent:s!==void 0,opacity:s??1,emissive:r?new jt().setRGB(...r.colour,Us):0,emissiveIntensity:r?r.luminance*this.exposure:1,depthWrite:s===void 0};l=i.clearcoat||i.sheen||i.transmission||(c=e.detail)!=null&&c.anisotropy?new gd({...h,clearcoat:i.clearcoat??0,clearcoatRoughness:i.clearcoatRoughness??0,sheen:i.sheen??0,sheenRoughness:.8,sheenColor:new jt(t).lerp(new jt(16777215),.3),transmission:i.transmission??0,ior:i.ior??1.5,thickness:o,attenuationColor:new jt(i.attenuationColour??16777215),attenuationDistance:i.attenuationDistance??1/0}):new Ds(h),r!=null&&r.emitter&&(l.userData.emitter=!0),(e.doubleSided||(i.opacity!==void 0||i.transmission)&&e.opacity===void 0)&&(l.side=Gn,l.polygonOffset=!0,l.polygonOffsetFactor=-1,l.polygonOffsetUnits=-1),l.userData.castsShadow=s===void 0&&!i.transmission,e.detail&&J3(l,e.detail),this.materials.set(a,l)}return l}box(t,e,i){const s=(o,a)=>Math.max(.01,a-o),r=new we(new bi(s(t.x0,t.x1),s(t.y0,t.y1),s(t.z0,t.z1)),e);return r.position.set((t.x0+t.x1)/2,(t.y0+t.y1)/2,(t.z0+t.z1)/2),r.userData.part=i,r}sphere(t,e,i,s){const r=new we(new bn(Math.max(.01,e),24,16),i);return r.position.set(t[0],t[1],t[2]),r.userData.part=s,r}figureMaterial(t=!1){const e=t?"figure-crystal":"figure";let i=this.materials.get(e);return i||(i=t?new Ds({color:16777215,vertexColors:!0,roughness:_M,metalness:0,flatShading:!0}):new Ds({color:16777215,vertexColors:!0,roughness:.8,metalness:.05}),this.materials.set(e,i)),i}person(t,e,i,s,r,o,a,l){const c=a!=null&&a.posture?{...typeof t=="object"&&t!==null&&!Array.isArray(t)?t:{},posture:a.posture}:t,h=a?{width:a.dimensions_m[0],depth:a.dimensions_m[1]}:l,d=ph(c,{height:(a==null?void 0:a.figure_height_m)??(a==null?void 0:a.dimensions_m[2])??r-s,base:mM(o),footprint:h}),u=d.plan.kind==="humanoid"&&d.plan.covering==="crystal",f=Wv(d,e,i,s,void 0,this.figureMaterial(u),this.figures);if(a){const v=Wo(a);f.quaternion.premultiply(v);const w=new b(0,0,-a.dimensions_m[2]/2).applyQuaternion(v);f.position.fromArray(a.centre_m).add(w)}const p=this.wear(f,d,c);f.updateMatrixWorld(!0);const g=d.top-d.headHeight*1.05,m=Ud(f.geometry,g),_=v=>v.clone().applyMatrix4(f.matrixWorld),x=gM(f.geometry,g).clone(),S=[];for(const v of p){const w=new $e().setFromBufferAttribute(v.geometry.getAttribute("position")).applyMatrix4(v.matrix);w.max.z<g||(x.union(w),S.push(...wr(w).filter(T=>T.z>=g)))}return{mesh:f,label:[...m,...S].map(_),head:wr(x).map(_),animal:d.plan.kind==="animal"}}wear(t,e,i){const s=av(e);if(!s)return[];const r=[];y0(i).forEach((o,a)=>{const l=1+xM*a,c=new Map;for(const h of o.parts){const d=s[h.frame],u=cv({...d,size:d.size.clone().multiply(new b(l,l,1))}),f=this.wornPart(t,h,u,o.colour,`worn ${o.name}`);c.set(h.frame,[...c.get(h.frame)??[],f]),r.push(f)}for(const[h,d]of c)bM(d,s[h],SM.has(h))});for(const o of TM(i)){const a=s[o.hand==="main"?"right_hand":"left_hand"],l=o.form_parts.map(c=>this.wornPart(t,c,new Jt,E0,`held ${o.name}`));wM(l,o,a,e.posture==="reclining"),r.push(...l)}return r}wornPart(t,e,i,s,r){const o=Jd(e,{colour:Is(s),surface:al}),a=new we(Wd(e),this.material(o.colour,{surface:o.surface,thickness:Qd(e),detail:gl(e.material)}));return a.userData.part=r,a.matrixAutoUpdate=!1,Vo(a,e),a.matrix.premultiply(i),t.add(a),a}stand(t){const e=ph({build:"average"},{height:vM}),i=new Xn;i.rotation.z=Math.PI,i.userData.part="stand";const s=this.material(MM);for(const r of Hv(e)){const o=new we(r.geometry,s);o.userData.part="stand",i.add(o)}return this.wear(i,e,t),i}}const xM=.03,vM=1.75,MM=11901554,SM=new Set(D0.filter(n=>/_(upper_arm|forearm|hand|thigh|shin|foot)$/.test(n))),yM=.02,EM=Math.PI/4;function Ts(n,t=1){const e=new b;let i=Number.POSITIVE_INFINITY;for(const s of n){const r=s.geometry.getAttribute("position");for(let o=0;o<r.count;o++)i=Math.min(i,t*e.fromBufferAttribute(r,o).applyMatrix4(s.matrix).z)}return t*i}function bM(n,t,e){if(Ts(n)>=-1e-9)return;const i=n.map(a=>a.matrix.clone()),s=a=>{n.forEach((l,c)=>{l.matrix.multiplyMatrices(a,i[c])})};if(e){const a=new Jt().makeTranslation(t.origin.x,t.origin.y,t.origin.z),l=new Jt().makeTranslation(-t.origin.x,-t.origin.y,-t.origin.z);for(let c=2;c<=180;c+=2)for(const h of[1,-1])if(s(a.clone().multiply(new Jt().makeRotationAxis(t.z,h*c*Math.PI/180)).multiply(l)),Ts(n)>=-1e-9)return;s(new Jt)}const r=Ts(n,-1),o=Ts(n);if(r<=0){s(new Jt().makeScale(1,1,0).setPosition(0,0,.001));return}s(new Jt().makeTranslation(0,0,r).multiply(new Jt().makeScale(1,1,r/(r-o))).multiply(new Jt().makeTranslation(0,0,-r)))}function wM(n,t,e,i){const s=n.map(g=>g.matrix.clone()),r=new b(...t.grip.center),o=new b(...t.grip.axis).normalize();let a=0,l=0;const c=new b;n.forEach((g,m)=>{const _=g.geometry.getAttribute("position");for(let x=0;x<_.count;x++){const S=c.fromBufferAttribute(_,x).applyMatrix4(s[m]).sub(r).dot(o);a=Math.max(a,S),l=Math.max(l,-S)}}),l>a&&o.negate();const[h]=[new b(1,0,0),new b(0,1,0),new b(0,0,1)].map((g,m)=>({side:g,size:t.size[m]})).filter(({side:g})=>Math.abs(g.dot(o))<.9).sort((g,m)=>g.size-m.size),d=h.side.clone().addScaledVector(o,-h.side.dot(o)).normalize(),u=e.origin.clone().addScaledVector(e.z,e.size.z/2),f=(g,m)=>{const _=new Ne().setFromUnitVectors(o,g),x=d.clone().applyQuaternion(_),S=m.clone().addScaledVector(g,-m.dot(g)).normalize(),v=Math.atan2(x.clone().cross(S).dot(g),x.dot(S));return new Ne().setFromAxisAngle(g,v).multiply(_)},p=(g,m)=>{const _=new Jt().compose(g,m,new b(1,1,1)).multiply(new Jt().makeTranslation(-r.x,-r.y,-r.z));n.forEach((x,S)=>{x.matrix.multiplyMatrices(_,s[S])})};if(i){const g=f(new b(0,1,0),new b(0,0,1)),m=u.clone().setX(u.x+Math.sign(u.x)*e.size.x);p(m,g),m.z-=Ts(n)-.001,p(m,g);return}for(let g=EM;;g=Math.max(0,g-Math.PI/180))if(p(u,f(new b(0,Math.cos(g),-Math.sin(g)),new b(1,0,0))),g===0||Ts(n)>=yM)return}function TM(n){const t=typeof n=="object"&&n!==null?n.held:void 0;return Array.isArray(t)?t:[]}function Wo(n){const[t,e,i,s]=n.body_quaternion;return new Ne(e,i,s,t).normalize()}const sa=n=>[(n.x0+n.x1)/2,(n.y0+n.y1)/2];function Xo(n){const t=Cf(n);if(!(!(t!=null&&t.on)||t.lumens<=0))return{colour:Ei(t.cct),luminance:T0(t),emitter:!0}}function of(n,t,e){var f,p;const{thing:i,bounds:s}=t,{colour:r,surface:o}=eh(i),a=Xo(i),l=jl(i),c=n.material(r,{surface:o,glow:a,thickness:nh(s),detail:l}),h=s.x1-s.x0,d=s.y1-s.y0,u=s.z1-s.z0;switch(Qa(i)){case"table":{const g=Math.min(.05,u*.15),m=Math.min(.06,Math.min(h,d)/5),_=Math.min(h*.08,.05),x=Math.min(d*.08,.05),S=[[s.x0+_,s.y0+x],[s.x1-_-m,s.y0+x],[s.x0+_,s.y1-x-m],[s.x1-_-m,s.y1-x-m]].map(([v,w])=>n.box({x0:v,x1:v+m,y0:w,y1:w+m,z0:s.z0,z1:s.z1-g},c,"leg"));return[n.box({...s,z0:s.z1-g},c,"top"),...S]}case"seat":{const g=n.box({...s,z1:s.z0+u*.45},c,"seat"),m=(f=i.front)==null?void 0:f.axis;if(!m||Math.hypot(m[0],m[1])<1e-6)return[g];const _=Math.hypot(m[0],m[1]),x=m[0]/_,S=m[1]/_,v=Math.min(h,d)*.22,w=(Math.abs(x)*h+Math.abs(S)*d)/2-v/2,T=Math.abs(S)*h+Math.abs(x)*d,M=n.box({x0:-T/2,x1:T/2,y0:-v/2,y1:v/2,z0:s.z0,z1:s.z1},c,"back");return M.rotation.z=Math.atan2(-x,S),M.position.x=(s.x0+s.x1)/2-x*w,M.position.y=(s.y0+s.y1)/2-S*w,[g,M]}case"shelf":{const g=[n.box(s,c,"body")],m=n.material(new jt(r).multiplyScalar(.55).getHex(),{surface:o,detail:l});for(let _=s.z0+.35;_<s.z1-.1;_+=.35)g.push(n.box({x0:s.x0-.008,x1:s.x1+.008,y0:s.y0-.008,y1:s.y1+.008,z0:_,z1:_+.02},m,"shelf"));return g}case"picture":{const g=h<=d,m=g?-.006:h*.12,_=g?d*.12:-.006,x=u*.12;return[n.box(s,n.material(uM),"frame"),n.box({x0:s.x0+m,x1:s.x1-m,y0:s.y0+_,y1:s.y1-_,z0:s.z0+x,z1:s.z1-x},c,"picture")]}case"screen":return[n.box(s,n.material(dM,{glow:a??(((p=i.state)==null?void 0:p.mode)==="running"?{colour:RM,luminance:e,emitter:!1}:void 0)}),"screen")];case"door":{const g=h>=d,[m,_]=sa(s),x=Math.min(s.z0+.95,s.z1-.05),S=g?[s.x0+h*.85,_+(_>0?-1:1)*(d/2+.03),x]:[m+(m>0?-1:1)*(h/2+.03),s.y0+d*.85,x];return[n.box(s,c,"leaf"),n.sphere(S,.03,n.material(fM,{surface:th.metal}),"knob")]}case"flat":return[n.box({...s,z1:s.z0+Math.min(u,.05)},c,"block")];case"box":return t0(n,t)}}function t0(n,t){const e=eh(t.thing),i=n.material(e.colour,{surface:e.surface,glow:Xo(t.thing),thickness:nh(t.bounds),detail:jl(t.thing)});return t.footprints.map(s=>s.type==="circle"?n.sphere([s.cx,s.cy,(s.bounds.z0+s.bounds.z1)/2],s.r,i,"sphere"):n.box(s.bounds,i,"box"))}function AM(n,t,e,i){var S;const[s,r,o]=t.size,a=sr,l=Math.min(2.05,o*.85),c=e==="north"||e==="south",[h,d]=c?[-s/2-a,s/2+a]:[-r/2,r/2],u=(v,w,T,M)=>e==="north"?{x0:v,x1:w,y0:r/2,y1:r/2+a,z0:T,z1:M}:e==="south"?{x0:v,x1:w,y0:-r/2-a,y1:-r/2,z0:T,z1:M}:e==="east"?{x0:s/2,x1:s/2+a,y0:v,y1:w,z0:T,z1:M}:{x0:-s/2-a,x1:-s/2,y0:v,y1:w,z0:T,z1:M},f=new Xn;f.name=`${e} wall`,f.userData.wall=e,f.userData.finish=(S=Po(t,"wall"))==null?void 0:S.name;const p=ll(n,t,"wall",lM),g=n.material(cl,{opacity:.55}),m=n.material(cl),_=t.exits.filter(v=>Pf(v,t.size)===e).map(v=>{const w=c?v.at[0]:v.at[1];return{exit:v,a:Math.max(h,w-v.width/2),b:Math.min(d,w+v.width/2)}}).sort((v,w)=>v.a-w.a);let x=h;for(const{exit:v,a:w,b:T}of _){w>x&&f.add(n.box(u(x,w,0,o),p,"wall")),o>l&&f.add(n.box(u(w,T,l,o),p,"lintel"));const M=n.box(u(w,T,0,l),g,"doorway");M.userData.exit=v.name,f.add(M),i.push(M);const E=u(w,T,0,.012),P=.15;e==="north"&&(E.y0-=P),e==="south"&&(E.y1+=P),e==="east"&&(E.x0-=P),e==="west"&&(E.x1+=P);const R=n.box(E,m,"threshold");R.userData.exit=v.name,f.add(R),i.push(R),x=Math.max(x,T)}return d>x&&f.add(n.box(u(x,d,0,o),p,"wall")),f}function ll(n,t,e,i){const s=Po(t,e),r=b0(t,e);return n.material(s!=null&&s.colour?Is(s.colour):i,{...s!=null&&s.response?{surface:th[s.response]}:{},...r?{detail:r}:{}})}const RM=(()=>{const n=new jt(659488),t=Jl([n.r,n.g,n.b]);return[n.r/t,n.g/t,n.b/t]})();function CM({layout:n,placed:t,youId:e,figures:i}){var E,P,R,N,F;const s=M0(ml(n)),r=new jd(i,s),[o,a]=n.size,l=new Xn,c=[],h=T3(n,t,s);for(const U of h.objects)l.add(U);const d=2**(S0(Tf(((E=h.light)==null?void 0:E.lux)??Af))-3),u=r.box({x0:-o/2,x1:o/2,y0:-a/2,y1:a/2,z0:-.02,z1:0},ll(r,n,"floor",cM),"floor");u.userData.finish=(P=Po(n,"floor"))==null?void 0:P.name,l.add(u);const f=r.box({x0:-o/2-sr,x1:o/2+sr,y0:-a/2-sr,y1:a/2+sr,z0:n.size[2],z1:n.size[2]+.02},ll(r,n,"ceiling",hM),"ceiling");f.userData.finish=(R=Po(n,"ceiling"))==null?void 0:R.name,l.add(f);const p=L0(o),g=[];for(let U=Math.ceil(-o/2/p)*p;U<o/2;U+=p)U>-o/2&&g.push(U,-a/2,.002,U,a/2,.002);for(let U=Math.ceil(-a/2/p)*p;U<a/2;U+=p)U>-a/2&&g.push(-o/2,U,.002,o/2,U,.002);const m=new De;m.setAttribute("position",new he(g,3));const _=new $o(m,new Fl({color:10066346,transparent:!0,opacity:.18}));_.userData.part="grid",l.add(_);const x={};for(const U of["north","south","east","west"])x[U]=AM(r,n,U,c),l.add(x[U]);for(const U of n.exits){if(Pf(U,n.size))continue;const I=Math.max(U.width,.4)/2,[G,K,H]=U.at,L=r.box({x0:G-I,x1:G+I,y0:K-I,y1:K+I,z0:H,z1:H+.02},r.material(cl,{opacity:.6}),"hatch");L.userData.exit=U.name,l.add(L),c.push(L)}const S=new Map,v=new Map,w=new Map;for(const U of t){if(ji(U.thing))continue;const I=new Xn;I.name=U.thing.id,I.userData.thingId=U.thing.id;const[G,K]=sa(U.bounds);I.userData.form=Qa(U.thing);const H=U.thing.pose;if(U.thing.stand){I.userData.form="stand";const L=r.stand(U.thing.stand);I.add(L),As(H)?(L.position.z=-H.dimensions_m[2]/2,I.quaternion.copy(Wo(H)),I.position.fromArray(H.centre_m)):L.position.set(G,K,U.bounds.z0),I.updateMatrixWorld(!0);const z=new $e().setFromObject(I);v.set(U.thing.id,[new b(G,K,Math.max(U.bounds.z1,z.max.z))]),l.add(I),S.set(U.thing.id,I);continue}if(As(H)&&(H.box||(N=U.thing.form_parts)!=null&&N.length)){const[L,z,Y]=H.dimensions_m,X={...U,bounds:{x0:-L/2,x1:L/2,y0:-z/2,y1:z/2,z0:-Y/2,z1:Y/2}};if((F=U.thing.form_parts)!=null&&F.length){const ot=$d(U.thing),Et=Xo(U.thing),W=U.thing.form_parts.some(dh);for(const rt of U.thing.form_parts){const{role:mt,fitting:At}=rt,St=Jd(rt,ot),pt=At&&!Df(rt.colour)?new jt(St.colour).multiplyScalar(.78).getHex():St.colour,te=Wd(rt),Ht=r.material(pt,{surface:St.surface,doubleSided:te.userData.open===!0,glow:!W||dh(rt)?Et:void 0,thickness:Qd(rt),detail:gl(rt.material)}),Ft=new we(te,Ht);Ft.userData.part=(At==null?void 0:At.name)??mt??"form",Ft.matrixAutoUpdate=!1,Vo(Ft,rt);const wt=mt??(At==null?void 0:At.lifetime);rt.joint&&wt&&(Ft.userData.joint={key:JSON.stringify([U.thing.id,wt]),part:rt}),At&&(Ft.userData.fitting=At.lifetime),mt&&U.thing.lifetime&&(Ft.userData.inspect=[U.thing.id,U.thing.lifetime,mt]),I.add(Ft)}}else if(Qa(U.thing)==="box"){const ot=eh(U.thing);I.add(r.box(X.bounds,r.material(ot.colour,{surface:ot.surface,glow:Xo(U.thing),thickness:nh(X.bounds),detail:jl(U.thing)}),"box"))}else for(const ot of of(r,X,d))I.add(ot);I.quaternion.copy(Wo(H)),I.position.fromArray(H.centre_m)}else if(As(H))for(const L of t0(r,U))I.add(L);else for(const L of of(r,U,d))I.add(L);v.set(U.thing.id,[new b(G,K,U.bounds.z1)]),l.add(I),S.set(U.thing.id,I)}u.receiveShadow=!0;for(const U of[f,...Object.values(x)])U.traverse(I=>{I.receiveShadow=!0});const T=new Set(Co(t).filter(U=>U.light.on).map(U=>U.thingId));for(const[U,I]of S)e0(I,T.has(U));Vd(l),l.updateMatrixWorld(!0);const M={root:l,walls:x,ceiling:f,exits:c,things:S,labelPoints:v,heads:w,markers:new Map,lights:h,exposure:s};return n0(M,t,e,i),M}function e0(n,t){n.traverse(e=>{e instanceof we&&(e.receiveShadow=!0,e.castShadow=!t&&e.material.userData.castsShadow!==!1)})}function n0(n,t,e,i,s,r=new Set){var l,c;let o=(l=n.markers.values().next().value)==null?void 0:l.geometry;const a=new Set;for(const[h,d]of n.markers){const u=n.things.get(h);if(r.has(h)){u.traverse(f=>{f instanceof we&&f.userData.keptGeometry&&a.add(f.geometry)});continue}a0(u),u.removeFromParent(),d.material.dispose(),d.removeFromParent(),n.markers.delete(h),n.things.delete(h),n.heads.delete(h),n.labelPoints.delete(h)}for(const h of t){if(!ji(h.thing)||r.has(h.thing.id))continue;const d=h.thing.id,u=new jd(i,n.exposure),f=new Xn;f.name=d,f.userData.thingId=d,f.userData.form="person";const[p,g]=sa(h.bounds),{mesh:m,label:_,head:x,animal:S}=u.person(h.thing.appearance,p,g,h.bounds.z0,h.bounds.z1,d===e?aM:oM,As(h.thing.pose)?h.thing.pose:void 0,{width:h.bounds.x1-h.bounds.x0,depth:h.bounds.y1-h.bounds.y0});f.userData.animal=S,f.add(m),e0(f,!!((c=Cf(h.thing))!=null&&c.on)),s&&f.traverse(w=>{w instanceof we&&w.material instanceof Ds&&(w.material.envMap=s)}),Vd(f),n.things.set(d,f),n.labelPoints.set(d,_),n.heads.set(d,x),o??(o=new Wl(LM,1,40));const v=new we(o,new Zo({color:IM,transparent:!0,opacity:0,depthWrite:!1}));v.name=`marker ${d}`,v.visible=!1,n.markers.set(d,v),n.root.add(f,v),f.updateMatrixWorld(!0)}n.markers.size||o==null||o.dispose(),i==null||i.sweep(a)}const af=16,PM=10,DM=11,LM=.86,IM=15263981;function NM(n){return Math.min(1,Math.max(0,(af-n)/(af-PM)))}function UM(n,t,e,i,s){const r=new $e,o=new b;for(const[a,l]of n.markers){const c=n.things.get(a);if(l.visible=!1,s!=="dollhouse"||!(c!=null&&c.visible)||(r.setFromObject(c),r.isEmpty()))continue;const h=sh(wr(r),t,e,i);if(!h)continue;const d=NM(h.y1-h.y0);if(d===0)continue;r.getCenter(o);const u=2*t.position.distanceTo(o)*Math.tan(t.fov/2*Math.PI/180)/i,f=Math.hypot(r.max.x-r.min.x,r.max.y-r.min.y)/2;l.scale.setScalar(Math.max(DM*u,f*1.3)),l.position.set(o.x,o.y,r.min.z+.003),l.material.opacity=d,l.visible=!0}}function FM(n,t,e){var s,r;if(t.length!==e.length)return!1;const i=[];for(let o=0;o<t.length;o++){const a=t[o],l=e[o];if(a.thing===l.thing)continue;const c=a.thing.pose,h=l.thing.pose;if(a.thing.id!==l.thing.id||!n.things.has(l.thing.id)||!As(c)||!As(h)||!h.box&&!ji(l.thing)||c.box!==h.box||c.figure_height_m!==h.figure_height_m||c.posture!==h.posture||c.dimensions_m.some((u,f)=>u!==h.dimensions_m[f])||a.thing.appearance!==l.thing.appearance||a.thing.stand!==l.thing.stand||a.thing.state!==l.thing.state||a.thing.form_parts!==l.thing.form_parts||a.thing.light!==l.thing.light||a.thing.material!==l.thing.material||a.thing.classes!==l.thing.classes||JSON.stringify((s=a.thing.front)==null?void 0:s.axis)!==JSON.stringify((r=l.thing.front)==null?void 0:r.axis))return!1;const d=u=>new Jt().compose(new b(...u.centre_m),Wo(u),new b(1,1,1));i.push({old:a,next:l,delta:d(h).multiply(d(c).invert())})}for(const{next:o,delta:a}of i){const l=n.things.get(o.thing.id);if(!l)return!1;if(l.applyMatrix4(a),A3(n.root,o.thing.id,a),ji(o.thing)){for(const c of n.heads.get(o.thing.id)??[])c.applyMatrix4(a);for(const c of n.labelPoints.get(o.thing.id)??[])c.applyMatrix4(a)}else{const[c,h]=sa(o.bounds);n.labelPoints.set(o.thing.id,[new b(c,h,o.bounds.z1)])}}return n.root.updateMatrixWorld(!0),!0}function sh(n,t,e,i){const s=new b,r={x0:Number.POSITIVE_INFINITY,x1:Number.NEGATIVE_INFINITY,y0:Number.POSITIVE_INFINITY,y1:Number.NEGATIVE_INFINITY};for(const o of n){if(s.copy(o).project(t),s.z<-1||s.z>1)return;const a=(s.x+1)/2*e,l=(1-s.y)/2*i;r.x0=Math.min(r.x0,a),r.x1=Math.max(r.x1,a),r.y0=Math.min(r.y0,l),r.y1=Math.max(r.y1,l)}return r}function OM(n,t,e,i){const s=new b().copy(n[0]).project(t);if(s.z<-1||s.z>1)return;const r=s.x;let o=n.length===1?s.y:Number.NEGATIVE_INFINITY;for(let a=1;a<n.length;a++)s.copy(n[a]).project(t),s.z>=-1&&s.z<=1&&(o=Math.max(o,s.y));return{x:(r+1)/2*e,top:(1-o)/2*i}}function zM(n,t,e,i){const[s,r,o]=t.size,a={north:e.y>r/2,south:e.y<-r/2,east:e.x>s/2,west:e.x<-s/2},l=Math.min(1,pM/o);for(const c of["north","south","east","west"])n.walls[c].scale.z=i==="dollhouse"&&a[c]?l:1;n.ceiling.visible=i==="eyes"}function Bs(n,t=Oi){const[e,i,s]=n.size,r=[0,0,Math.min(s,2)*.25],a=Math.hypot(e,i)/2/Math.sin(t/2*Math.PI/180)*1.05,l=new b(.45,-1,1.05).normalize().multiplyScalar(a);return{position:[r[0]+l.x,r[1]+l.y,r[2]+l.z],target:r}}const rr=.87,BM=10;function cf(n,t=Oi){const e=Bs(n,t),i=Math.hypot(...e.position.map((s,r)=>s-e.target[r]));return Math.max(60,i*1.5)}function kM(n,t,e){const i=new b().subVectors(e,t);n.position.add(i),t.add(i)}function i0(n,t){return n?new b((n.x0+n.x1)/2,(n.y0+n.y1)/2,n.z0+(n.z1-n.z0)*.9):new b(...Bs(t).target)}function s0(n,t,e,i=Oi){const s=t.bounds,r=n.things.get(t.thing.id);if(!(r!=null&&r.userData.animal))return{point:i0(s,e),frame:0,box:wr(new $e(new b(s.x0,s.y0,s.z0),new b(s.x1,s.y1,s.z1)))};const o=new $e().setFromObject(r),a=o.getBoundingSphere(new ks).radius,l=Math.max(a/Math.sin(i/2*Math.PI/180)*1.1,a+r0*2);return{point:o.getCenter(new b),frame:l,box:wr(o)}}const GM=20,hl=1.5;function HM(n,t=Oi){const e=Bs(n,t),i=Math.hypot(...e.position.map((s,r)=>s-e.target[r]));return Math.min(.95,(hl/i)**(1/GM))}function VM(n,t){return Math.min(1,Math.abs(n)/(t===1?3:t===2?1:100))}const lf=12,Vn=.5,r0=.05,WM=.15;function XM(n,t,e=Oi){if(n>=Vn)return 1;const i=Bs(t,e),s=Math.hypot(...i.position.map((r,o)=>r-i.target[o]));return s>hl?Math.max(1,Math.log(n/s)/Math.log(hl/s)):1}function YM(n){return Math.min(Vn,(n==null?void 0:n.nearest)??Vn)}const o0=n=>{for(;n&&n.userData.thingId===void 0;)n=n.parent;return n==null?void 0:n.userData.thingId};function qM(n){return[...Array.from(n.things.values()).filter(t=>t.visible),...Object.values(n.walls),...n.exits.filter(t=>t.parent===n.root)]}function ZM(n){if(!n)return;if(n.userData.fitting)return{kind:"fitting",lifetime:n.userData.fitting};if(n.userData.inspect){const[e,i,s]=n.userData.inspect;return{kind:"inspect",id:e,lifetime:i,role:s}}if(n.userData.exit)return{kind:"exit",name:n.userData.exit};const t=o0(n);return t===void 0?void 0:{kind:"thing",id:t}}const hf=16777215,KM=.55,$M=.2;function JM(n,t){const e=new b(n.x1-n.x0,n.y1-n.y0,n.z1-n.z0),i=Math.min(.04,Math.max(.01,Math.max(e.x,e.y,e.z)*.02));e.addScalar(i*2);const s=new Xn;s.name="selection";const r=new Xn;r.position.set((n.x0+n.x1)/2,(n.y0+n.y1)/2,(n.z0+n.z1)/2);const o=e.clone().multiplyScalar($M),a=[];for(const c of[-1,1])for(const h of[-1,1])for(const d of[-1,1]){const u=new b(c*e.x/2,h*e.y/2,d*e.z/2);a.push(u,u.clone().setX(u.x-c*o.x)),a.push(u,u.clone().setY(u.y-h*o.y)),a.push(u,u.clone().setZ(u.z-d*o.z))}const l=new $o(new De().setFromPoints(a),new Fl({color:hf,depthTest:!1,transparent:!0}));if(l.renderOrder=1e3,r.add(l),s.add(r),t&&t.userData.form!=="person"){const c=new Zo({color:hf,transparent:!0,opacity:KM,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4});t.updateWorldMatrix(!0,!0),t.traverse(h=>{if(!(h instanceof we)||!h.visible)return;const d=new we(h.geometry,c);d.name="selection glow",d.matrixAutoUpdate=!1,d.matrixWorldAutoUpdate=!1,d.matrixWorld.copy(h.matrixWorld),d.onBeforeRender=()=>d.matrixWorld.copy(h.matrixWorld),d.renderOrder=999,s.add(d)})}return r.updateMatrixWorld(!0),s}function ul(n){n.removeFromParent();const t=new Set;n.traverse(e=>{(e instanceof we||e instanceof $o)&&(e.name!=="selection glow"&&t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}const uf=(n,t)=>Math.hypot(Math.max(t.x0-n.x,0,n.x-t.x1),Math.max(t.y0-n.y,0,n.y-t.y1));function QM(n,t,e,i,s,r,o=[]){var m,_;const a=new Bo;a.setFromCamera(new ut(t.x/e.width*2-1,-(t.y/e.height)*2+1),n);const l=[...i.things.values()].filter(x=>x.visible),c=n.getWorldPosition(new b),h=n instanceof En?n.fov:Oi,d=[];for(const x of s){if(((m=i.things.get(x.thing.id))==null?void 0:m.userData.form)!=="person"||!((_=i.things.get(x.thing.id))!=null&&_.visible))continue;const S=s0(i,x,r,h),v=c.distanceTo(S.point),w=o.find(P=>P.id===x.thing.id),T=w?uf(t,w):Number.POSITIVE_INFINITY;if(T<=lf){d.push({person:x,focus:S,byLabel:!0,off:T,depth:v});continue}const M=sh(S.box,n,e.width,e.height);if(!M)continue;const E=uf(t,M);E<=lf&&d.push({person:x,focus:S,byLabel:!1,off:E,depth:v})}d.sort((x,S)=>Number(S.byLabel)-Number(x.byLabel)||x.off-S.off||x.depth-S.depth);for(const{person:x,focus:S,depth:v}of d){const w=S.point,M=new Bo(c,w.clone().sub(c).normalize(),0,v).intersectObjects(l,!0)[0];if(M&&o0(M.object)!==x.thing.id)continue;const E=S.frame>0?S.frame:Math.max(Vn,jM(w,c,x.bounds,WM));return{point:w,nearest:E,pace:XM(E,r,h)}}const u=a.intersectObjects([...l,...Object.values(i.walls)],!0)[0];if(u)return{point:u.point.clone(),nearest:Vn,pace:1};const f=a.ray.intersectPlane(new Qn(new b(0,0,1),0),new b),[p,g]=r.size;return f&&Math.abs(f.x)<=p/2&&Math.abs(f.y)<=g/2?{point:f,nearest:Vn,pace:1}:void 0}function jM(n,t,e,i){const s=new $e(new b(e.x0-i,e.y0-i,e.z0),new b(e.x1+i,e.y1+i,e.z1+i)),r=t.clone().sub(n).normalize(),o=n.clone().addScaledVector(r,1e3),a=new Tr(o,r.clone().negate()).intersectBox(s,new b);return a?n.distanceTo(a):0}class tS{constructor(){li(this,"fingers",new Map);li(this,"start",null)}down(t,e,i){this.fingers.set(t,{x:e,y:i}),this.start=this.fingers.size===2?this.midpoint():null}move(t,e,i){if(!this.fingers.has(t))return;const s=this.spacing();this.fingers.set(t,{x:e,y:i});const r=this.spacing();if(!(this.fingers.size!==2||!this.start||s===0||r===0||s===r))return{scale:s/r,at:this.start}}up(t){this.fingers.delete(t),this.start=null}get pinching(){return this.start!==null}spacing(){const[t,e]=[...this.fingers.values()];return t&&e?Math.hypot(t.x-e.x,t.y-e.y):0}midpoint(){const[t,e]=[...this.fingers.values()];return{x:(t.x+e.x)/2,y:(t.y+e.y)/2}}}function eS(n,t,e,i,s=0,r=1){const o=i**r;if(o<1){const a=n.distanceTo(e),l=a>s?Math.max(o,s/a):1;n.sub(e).multiplyScalar(l).add(e),t.sub(e).multiplyScalar(o*o).add(e)}else n.sub(t).multiplyScalar(o).add(t)}function nS(n,t){if(t==="+"||t==="=")return fl(n,1);if(t==="-"||t==="_")return fl(n,-1);if(t==="0")return ih}function fl(n,t){return Math.min(ih,Math.max(BM,n*rr**t))}function iS(n,t,e,i){const s=t?[t[0],t[1],t[2]>.8?t[2]:rf]:i?[(i.x0+i.x1)/2,(i.y0+i.y1)/2,Math.max(i.z1-.1,.8)]:[0,0,Math.min(rf,n.size[2]*.8)],r=e?Math.hypot(e[0],e[1],e[2]):0,[o,a,l]=e&&r>1e-6?e.map(c=>c/r):[0,1,0];return{position:s,target:[s[0]+o,s[1]+a,s[2]+l]}}function ho(n){a0(n.root)}function a0(n){const t=new Set;n.traverse(e=>{if(e instanceof we||e instanceof $o){e.userData.keptGeometry||e.geometry.dispose();const i=e.material;for(const s of Array.isArray(i)?i:[i])t.add(s)}});for(const e of t)e.dispose()}function sS(){const n=new kx({antialias:!0});return n.setPixelRatio(window.devicePixelRatio),n.setClearColor(0),n.outputColorSpace=Cn,n.toneMapping=qo,n.shadowMap.enabled=!0,n.shadowMap.type=ar,n.shadowMap.autoUpdate=!1,{renderer:n,dispose:()=>n.dispose()}}const To={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Vs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const rS=new Qo(-1,1,1,-1,0,1);class oS extends De{constructor(){super(),this.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new he([0,2,0,0,2,0],2))}}const aS=new oS;class rh{constructor(t){this._mesh=new we(aS,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,rS)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class dl extends Vs{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof on?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Li.clone(t.uniforms),this.material=new on({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new rh(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ff extends Vs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class cS extends Vs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class lS{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new ut);this._width=i.width,this._height=i.height,e=new un(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:fn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new dl(To),this.copyPass.material.blending=mn,this.timer=new Wm}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ff!==void 0&&(o instanceof ff?i=!0:o instanceof cS&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ut);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const uo={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ut},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Jt},cameraProjectionMatrixInverse:{value:new Jt},cameraWorldMatrix:{value:new Jt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new b(-1,-1,-1)},sceneBoxMax:{value:new b(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},fo={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Ya={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function hS(n=5){const t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=uS(t),i=e.length,s=new Uint8Array(i*4);for(let o=0;o<i;++o){const a=e[o],l=2*Math.PI*a/i,c=new b(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}const r=new Ko(s,t,t);return r.wrapS=Ui,r.wrapT=Ui,r.needsUpdate=!0,r}function uS(n){const t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=t*t,i=Array(e).fill(0);let s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),i[s*t+r]!==0){r-=2,s++;continue}else i[s*t+r]=o++;r++,s--}return i}const po={defines:{SAMPLES:16,SAMPLE_VECTORS:c0(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ut},cameraProjectionMatrixInverse:{value:new Jt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function c0(n,t,e){const i=fS(n,t,e);let s="vec3[SAMPLES](";for(let r=0;r<n;r++){const o=i[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<n-1?",":")"}`}return s}function fS(n,t,e){const i=[];for(let s=0;s<n;s++){const r=2*Math.PI*t*s/n,o=Math.pow(s/(n-1),e);i.push(new b(Math.cos(r),Math.sin(r),o))}return i}class dS{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let i,s,r;const o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,d=(l+c)*h,u=l-d,f=c-d,p=t-u,g=e-f;let m,_;p>g?(m=1,_=0):(m=0,_=1);const x=p-m+h,S=g-_+h,v=p-1+2*h,w=g-1+2*h,T=l&255,M=c&255,E=this.perm[T+this.perm[M]]%12,P=this.perm[T+m+this.perm[M+_]]%12,R=this.perm[T+1+this.perm[M+1]]%12;let N=.5-p*p-g*g;N<0?i=0:(N*=N,i=N*N*this._dot(this.grad3[E],p,g));let F=.5-x*x-S*S;F<0?s=0:(F*=F,s=F*F*this._dot(this.grad3[P],x,S));let U=.5-v*v-w*w;return U<0?r=0:(U*=U,r=U*U*this._dot(this.grad3[R],v,w)),70*(i+s+r)}noise3d(t,e,i){let s,r,o,a;const c=(t+e+i)*.3333333333333333,h=Math.floor(t+c),d=Math.floor(e+c),u=Math.floor(i+c),f=1/6,p=(h+d+u)*f,g=h-p,m=d-p,_=u-p,x=t-g,S=e-m,v=i-_;let w,T,M,E,P,R;x>=S?S>=v?(w=1,T=0,M=0,E=1,P=1,R=0):x>=v?(w=1,T=0,M=0,E=1,P=0,R=1):(w=0,T=0,M=1,E=1,P=0,R=1):S<v?(w=0,T=0,M=1,E=0,P=1,R=1):x<v?(w=0,T=1,M=0,E=0,P=1,R=1):(w=0,T=1,M=0,E=1,P=1,R=0);const N=x-w+f,F=S-T+f,U=v-M+f,I=x-E+2*f,G=S-P+2*f,K=v-R+2*f,H=x-1+3*f,L=S-1+3*f,z=v-1+3*f,Y=h&255,X=d&255,ot=u&255,Et=this.perm[Y+this.perm[X+this.perm[ot]]]%12,W=this.perm[Y+w+this.perm[X+T+this.perm[ot+M]]]%12,rt=this.perm[Y+E+this.perm[X+P+this.perm[ot+R]]]%12,mt=this.perm[Y+1+this.perm[X+1+this.perm[ot+1]]]%12;let At=.6-x*x-S*S-v*v;At<0?s=0:(At*=At,s=At*At*this._dot3(this.grad3[Et],x,S,v));let St=.6-N*N-F*F-U*U;St<0?r=0:(St*=St,r=St*St*this._dot3(this.grad3[W],N,F,U));let pt=.6-I*I-G*G-K*K;pt<0?o=0:(pt*=pt,o=pt*pt*this._dot3(this.grad3[rt],I,G,K));let te=.6-H*H-L*L-z*z;return te<0?a=0:(te*=te,a=te*te*this._dot3(this.grad3[mt],H,L,z)),32*(s+r+o+a)}noise4d(t,e,i,s){const r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,d,u,f,p;const g=(t+e+i+s)*l,m=Math.floor(t+g),_=Math.floor(e+g),x=Math.floor(i+g),S=Math.floor(s+g),v=(m+_+x+S)*c,w=m-v,T=_-v,M=x-v,E=S-v,P=t-w,R=e-T,N=i-M,F=s-E,U=P>R?32:0,I=P>N?16:0,G=R>N?8:0,K=P>F?4:0,H=R>F?2:0,L=N>F?1:0,z=U+I+G+K+H+L,Y=o[z][0]>=3?1:0,X=o[z][1]>=3?1:0,ot=o[z][2]>=3?1:0,Et=o[z][3]>=3?1:0,W=o[z][0]>=2?1:0,rt=o[z][1]>=2?1:0,mt=o[z][2]>=2?1:0,At=o[z][3]>=2?1:0,St=o[z][0]>=1?1:0,pt=o[z][1]>=1?1:0,te=o[z][2]>=1?1:0,Ht=o[z][3]>=1?1:0,Ft=P-Y+c,wt=R-X+c,$=N-ot+c,Mt=F-Et+c,ft=P-W+2*c,Rt=R-rt+2*c,gt=N-mt+2*c,Zt=F-At+2*c,Ot=P-St+3*c,se=R-pt+3*c,ae=N-te+3*c,xe=F-Ht+3*c,D=P-1+4*c,ht=R-1+4*c,yt=N-1+4*c,qt=F-1+4*c,at=m&255,$t=_&255,Ct=x&255,Pt=S&255,C=a[at+a[$t+a[Ct+a[Pt]]]]%32,y=a[at+Y+a[$t+X+a[Ct+ot+a[Pt+Et]]]]%32,V=a[at+W+a[$t+rt+a[Ct+mt+a[Pt+At]]]]%32,lt=a[at+St+a[$t+pt+a[Ct+te+a[Pt+Ht]]]]%32,it=a[at+1+a[$t+1+a[Ct+1+a[Pt+1]]]]%32;let xt=.6-P*P-R*R-N*N-F*F;xt<0?h=0:(xt*=xt,h=xt*xt*this._dot4(r[C],P,R,N,F));let vt=.6-Ft*Ft-wt*wt-$*$-Mt*Mt;vt<0?d=0:(vt*=vt,d=vt*vt*this._dot4(r[y],Ft,wt,$,Mt));let J=.6-ft*ft-Rt*Rt-gt*gt-Zt*Zt;J<0?u=0:(J*=J,u=J*J*this._dot4(r[V],ft,Rt,gt,Zt));let Q=.6-Ot*Ot-se*se-ae*ae-xe*xe;Q<0?f=0:(Q*=Q,f=Q*Q*this._dot4(r[lt],Ot,se,ae,xe));let dt=.6-D*D-ht*ht-yt*yt-qt*qt;return dt<0?p=0:(dt*=dt,p=dt*dt*this._dot4(r[it],D,ht,yt,qt)),27*(h+d+u+f+p)}_dot(t,e,i){return t[0]*e+t[1]*i}_dot3(t,e,i,s){return t[0]*e+t[1]*i+t[2]*s}_dot4(t,e,i,s,r){return t[0]*e+t[1]*i+t[2]*s+t[3]*r}}class kn extends Vs{constructor(t,e,i=512,s=512,r,o,a){super(),this.width=i,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=hS(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new un(this.width,this.height,{type:fn,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new on({defines:Object.assign({},uo.defines),uniforms:Li.clone(uo.uniforms),vertexShader:uo.vertexShader,fragmentShader:uo.fragmentShader,blending:mn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Fm,this.normalMaterial.blending=mn,this.pdMaterial=new on({defines:Object.assign({},po.defines),uniforms:Li.clone(po.uniforms),vertexShader:po.vertexShader,fragmentShader:po.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new on({defines:Object.assign({},fo.defines),uniforms:Li.clone(fo.uniforms),vertexShader:fo.vertexShader,fragmentShader:fo.fragmentShader,blending:mn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new on({uniforms:Li.clone(To.uniforms),vertexShader:To.vertexShader,fragmentShader:To.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:tc,blendDst:tr,blendEquation:ti,blendSrcAlpha:ja,blendDstAlpha:tr,blendEquationAlpha:ti}),this.blendMaterial=new on({uniforms:Li.clone(Ya.uniforms),vertexShader:Ya.vertexShader,fragmentShader:Ya.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Lf,blendSrc:tc,blendDst:tr,blendEquation:ti,blendSrcAlpha:ja,blendDstAlpha:tr,blendEquationAlpha:ti}),this._fsQuad=new rh(null),this._originalClearColor=new jt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){const s=new ss;s.format=vi,s.type=ns,this.normalRenderTarget=new un(this.width,this.height,{minFilter:Ve,magFilter:Ve,type:fn,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}const i=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=c0(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case kn.OUTPUT.Off:break;case kn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=mn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case kn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=mn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case kn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=mn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case kn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case kn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=mn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case kn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=mn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,i,s,r){t.getClearColor(this._originalClearColor);const o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,i,s,r){t.getClearColor(this._originalClearColor);const o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,e.push(i))})}_restoreVisibility(){const t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){const e=new dS,i=t*t*4,s=new Uint8Array(i);for(let o=0;o<t;o++)for(let a=0;a<t;a++){const l=o,c=a;s[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}const r=new Ko(s,t,t,Pn,_n);return r.wrapS=Ui,r.wrapT=Ui,r.needsUpdate=!0,r}}kn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const mo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class pS extends Vs{constructor(){super(),this.isOutputPass=!0,this.uniforms=Li.clone(mo.uniforms),this.material=new md({name:mo.name,uniforms:this.uniforms,vertexShader:mo.vertexShader,fragmentShader:mo.fragmentShader}),this._fsQuad=new rh(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Me.getTransfer(this._outputColorSpace)===Re&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===vl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ml?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Sl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===El?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===yl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class mS extends Vs{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new jt}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const gS=.15,_S=.1,xS=.5;function vS(n){const t=Math.min(...n);return Math.min(xS,Math.max(_S,gS*t))}function MS(n){const t=vS(n);return{radius:t,thickness:t,distanceExponent:2,distanceFallOff:1,scale:1,samples:16,screenSpaceRadius:!1}}class SS extends kn{constructor(t,e,i,s,r){super(t,e,...df(i,s,r)),this.pixelRatio=r}setSize(t,e){super.setSize(...df(t,e,this.pixelRatio))}render(t,e,i,s,r){const o=ES(this.scene);super.render(t,e,i,s,r);for(const a of o)a.visible=!0}}function df(n,t,e){return[Math.max(1,Math.round(n/e)),Math.max(1,Math.round(t/e))]}function yS(n){return(Array.isArray(n)?n:[n]).every(e=>e.depthWrite&&!e.transparent)}function ES(n){const t=[];n.traverseVisible(e=>{e instanceof we&&!yS(e.material)&&t.push(e)});for(const e of t)e.visible=!1;return t}function bS(n,t,e){const i=n.getDrawingBufferSize(new ut),s=new un(Math.max(1,i.x),Math.max(1,i.y),{type:fn,samples:4}),r=new lS(n,s);r.addPass(new mS(t,e));const o=new SS(t,e,i.x,i.y,n.getPixelRatio());o.output=kn.OUTPUT.Default,r.addPass(o);const a=new dl(h3);a.enabled=!1,r.addPass(a);const l=new dl(i3);return l.enabled=!1,r.addPass(l),r.addPass(new pS),{composer:r,contactShadow:o,adaptation:a,night:l,setRoom(c,h,d,u){o.updateGtaoMaterial(MS(c)),a.uniforms.adaptation.value.copy(h),a.enabled=!u3(h),l.enabled=d,l.uniforms.exposure.value=u},setSize(c,h){r.setSize(c,h)},render(){if(l.enabled){const c=n.domElement;l.uniforms.sigma0.value=n3(e.fov,c.height),l.uniforms.texel.value.set(1/c.width,1/c.height)}r.render()},dispose(){for(const c of r.passes)c.dispose();r.dispose()}}}const qa=new $e,Za=new ks,pf=new b,mf=new WeakMap;function wS(n){const t=[];if(n.traverse(r=>{r.isSunLight===!0&&r.visible===!0&&r.castShadow===!0&&t.push(r)}),t.length===0)return null;qa.makeEmpty(),n.traverse(r=>{r.isMesh===!0&&r.castShadow===!0&&qa.expandByObject(r)}),qa.getBoundingSphere(Za);const e=Za.center,i=Math.max(Za.radius,1),s=[];for(const r of t){let o=mf.get(r);o===void 0&&(o=new xd,o.castShadow=!0,mf.set(r,o)),o.color.copy(r.color),o.intensity=r.intensity,o.shadow.mapSize.copy(r.shadow.mapSize);const a=o.shadow.camera;a.left=-i,a.right=i,a.top=i,a.bottom=-i,a.near=i*.5,a.far=i*3.5,a.updateProjectionMatrix(),pf.setFromMatrixPosition(r.matrixWorld).normalize(),o.target.position.copy(e),o.position.copy(e).addScaledVector(pf,i*2),n.add(o,o.target),o.target.updateMatrixWorld(),o.updateMatrixWorld(),r.visible=!1,s.push({sunLight:r,bakeLight:o})}return s}function TS(n,t){for(const{sunLight:e,bakeLight:i}of t)n.remove(i,i.target),e.visible=!0}let Ji=null,or=null,dr=null,pr=null,gf=0,mr=null,bs=null,pl=null,_f=0,xf=0,vf=0,Qi=null,Mf=0;const Sf=new b,yf=new b,Ka=new $e;let Zi=null;const go=1;class AS extends Gs{constructor(t=1,e=1,i=1,s,r,o){super(16777215,1),this.isLightProbeGrid=!0,this.type="LightProbeGridWebGL",this.width=t,this.height=e,this.depth=i,this.resolution=new b(s!==void 0?s:Math.max(1,Math.round(t)),r!==void 0?r:Math.max(1,Math.round(e)),o!==void 0?o:Math.max(1,Math.round(i))),this.boundingBox=new $e,this.priority=0,this.texture=null,this._renderTarget=null,this._bounceTarget=null,this._bouncePass=-1,this.updateBoundingBox()}getProbePosition(t,e,i,s){const r=this.position,o=this.resolution,a=this.width,l=this.height,c=this.depth;return s.set(r.x-a/2+(t+.5)*a/o.x,r.y-l/2+(e+.5)*l/o.y,r.z-c/2+(i+.5)*c/o.z),s}updateBoundingBox(){yf.set(this.width,this.height,this.depth),this.boundingBox.setFromCenterAndSize(this.position,yf)}bake(t,e,i={}){const s=this.resolution,r=s.x*s.y*s.z,{bounces:o=0,start:a=0,count:l=r-a,pass:c=0}=i,h=a+l;if(!Number.isInteger(a)||!Number.isInteger(l)||a<0||l<0||h>r)throw new RangeError("THREE.LightProbeGridWebGL: Invalid probe range.");if(!Number.isInteger(c)||c<0||!Number.isInteger(o)||o<0)throw new RangeError("THREE.LightProbeGridWebGL: Pass and bounce counts must be non-negative integers.");if(o>0&&l!==r)throw new RangeError("THREE.LightProbeGridWebGL: For ranged baking, use pass instead of bounces.");if(l===0)return;if(c>0&&a>0&&this._bouncePass!==c)throw new Error("THREE.LightProbeGridWebGL: Start each indirect pass at probe 0.");this._ensureTextures(),this.updateBoundingBox(),PS(i),DS(r),CS();const d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.autoClear,g=t.xr.enabled,m=t.shadowMap.autoUpdate,_=e.matrixWorldAutoUpdate,x=this.visible,S=this.texture,v=this._renderTarget,w=v.viewport.clone();let T=null;try{this.visible=!0,_===!0&&(e.updateMatrixWorld(!0),e.matrixWorldAutoUpdate=!1),T=wS(e),t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0;for(let M=c;M<=c+o;M++)this._updateBakeTexture(t,M,a),this._captureProbes(t,e,a,h),this._repackProbes(t,a,h)}finally{v.viewport.copy(w),t.setRenderTarget(d,u,f),t.autoClear=p,t.xr.enabled=g,t.shadowMap.autoUpdate=m,T!==null&&TS(e,T),e.matrixWorldAutoUpdate=_,this.visible=x,this.texture=S}}_updateBakeTexture(t,e,i){if(e===0){this.texture=Zi,i===0&&(this._bouncePass=-1);return}if(i===0){const s=this._renderTarget;this._bounceTarget===null&&(this._bounceTarget=s.clone()),t.initRenderTarget(s),t.initRenderTarget(this._bounceTarget),Ka.min.set(0,0,0),Ka.max.set(s.width,s.height,s.depth),t.copyTextureToTexture(s.texture,this._bounceTarget.texture,Ka),this._bouncePass=e}this.texture=this._bounceTarget.texture}_captureProbes(t,e,i,s){const{x:r,y:o,z:a}=this.resolution,l=r*a;dr.material=pr,pr.uniforms.envMap.value=bs.texture;for(let c=i;c<s;c++){const h=c%r,d=Math.floor(c/l),u=Math.floor(c/r)%a;this.getProbePosition(h,d,u,Sf),pl.position.copy(Sf),t.autoClear=!0,pl.update(t,e);const f=h+d*r+u*r*o;t.autoClear=!1,Qi.viewport.set(0,f,9,1),t.setRenderTarget(Qi),t.render(Ji,or)}}_repackProbes(t,e,i){const{x:s,y:r,z:o}=this.resolution,a=s*o,l=Math.floor(e/a),c=Math.floor(i/a),h=o+2*go,d=this._renderTarget;for(const u of mr)u.uniforms.batchTexture.value=Qi.texture,u.uniforms.resolution.value.copy(this.resolution);for(let u=0;u<o;u++){const f=l*s+Bc.clamp(e%a-u*s,0,s),p=c*s+Bc.clamp(i%a-u*s,0,s);for(let g=f;g<p;){const m=g%s,_=Math.floor(g/s),x=Math.min(s-m,p-g);let S=1;x===s&&(S=Math.min(r-_,Math.floor((p-g)/s))),d.viewport.set(m,_,x,S);for(let v=0;v<7;v++){dr.material=mr[v],dr.material.uniforms.sliceZ.value=u;const w=v*h;t.setRenderTarget(d,w+go+u),t.render(Ji,or),u===0&&(t.setRenderTarget(d,w),t.render(Ji,or)),u===o-1&&(t.setRenderTarget(d,w+go+o),t.render(Ji,or))}g+=x*S}}}_ensureTextures(){if(this._renderTarget!==null)return;const t=this.resolution,e=t.x,i=t.y,r=7*(t.z+2*go),o=new zp(e,i,r,{format:Pn,type:In,minFilter:Ke,magFilter:Ke,generateMipmaps:!1,depthBuffer:!1});this._renderTarget=o,this.texture=o.texture}dispose(){this._bounceTarget!==null&&(this._bounceTarget.dispose(),this._bounceTarget=null,this._bouncePass=-1),this._renderTarget!==null&&(this._renderTarget.dispose(),this._renderTarget=null,this.texture=null),super.dispose()}}function l0(){Ji===null&&(or=new Qo(-1,1,1,-1,0,1),dr=new we(new Rr(2,2)),Ji=new jf,Ji.add(dr))}function RS(n){l0(),n!==gf&&(pr!==null&&pr.dispose(),pr=new on({precision:"highp",defines:{CUBEMAP_SIZE:n},uniforms:{envMap:{value:null}},vertexShader:`
				void main() {
					gl_Position = vec4( position.xy, 0.0, 1.0 );
				}
			`,fragmentShader:`
				#include <common>

				uniform samplerCube envMap;

				void main() {

					int coefIndex = int( gl_FragCoord.x );

					vec3 accum0 = vec3( 0.0 );
					vec3 accum1 = vec3( 0.0 );
					vec3 accum2 = vec3( 0.0 );
					vec3 accum3 = vec3( 0.0 );
					vec3 accum4 = vec3( 0.0 );
					vec3 accum5 = vec3( 0.0 );
					vec3 accum6 = vec3( 0.0 );
					vec3 accum7 = vec3( 0.0 );
					vec3 accum8 = vec3( 0.0 );
					float totalWeight = 0.0;
					float pixelSize = 2.0 / float( CUBEMAP_SIZE );

					for ( int face = 0; face < 6; face ++ ) {

						for ( int iy = 0; iy < CUBEMAP_SIZE; iy ++ ) {

							for ( int ix = 0; ix < CUBEMAP_SIZE; ix ++ ) {

								// WebGL cubemaps have a left-handed orientation (flip = -1)
								float col = ( float( ix ) + 0.5 ) * pixelSize - 1.0;
								float row = 1.0 - ( float( iy ) + 0.5 ) * pixelSize;

								vec3 coord;

								if ( face == 0 ) coord = vec3( 1.0, row, -col );
								else if ( face == 1 ) coord = vec3( -1.0, row, col );
								else if ( face == 2 ) coord = vec3( col, 1.0, -row );
								else if ( face == 3 ) coord = vec3( col, -1.0, row );
								else if ( face == 4 ) coord = vec3( col, row, 1.0 );
								else coord = vec3( -col, row, -1.0 );

								float lengthSq = dot( coord, coord );
								float weight = 4.0 / ( sqrt( lengthSq ) * lengthSq );
								totalWeight += weight;

								vec3 dir = normalize( coord );
								vec3 cw = textureCube( envMap, coord ).rgb * weight;

								// band 0
								accum0 += cw * 0.282095;

								// band 1
								accum1 += cw * ( 0.488603 * dir.y );
								accum2 += cw * ( 0.488603 * dir.z );
								accum3 += cw * ( 0.488603 * dir.x );

								// band 2
								accum4 += cw * ( 1.092548 * ( dir.x * dir.y ) );
								accum5 += cw * ( 1.092548 * ( dir.y * dir.z ) );
								accum6 += cw * ( 0.315392 * ( 3.0 * dir.z * dir.z - 1.0 ) );
								accum7 += cw * ( 1.092548 * ( dir.x * dir.z ) );
								accum8 += cw * ( 0.546274 * ( dir.x * dir.x - dir.y * dir.y ) );

							}

						}

					}

					float norm = 4.0 * PI / totalWeight;

					vec3 accum;
					if ( coefIndex == 0 ) accum = accum0;
					else if ( coefIndex == 1 ) accum = accum1;
					else if ( coefIndex == 2 ) accum = accum2;
					else if ( coefIndex == 3 ) accum = accum3;
					else if ( coefIndex == 4 ) accum = accum4;
					else if ( coefIndex == 5 ) accum = accum5;
					else if ( coefIndex == 6 ) accum = accum6;
					else if ( coefIndex == 7 ) accum = accum7;
					else accum = accum8;

					gl_FragColor = vec4( accum * norm, 1.0 );

				}
			`}),gf=n)}function CS(){if(mr!==null)return;l0();const n=`
		void main() {
			gl_Position = vec4( position.xy, 0.0, 1.0 );
		}
	`;mr=[];for(let t=0;t<7;t++)mr[t]=new on({precision:"highp",defines:{TEXTURE_INDEX:t},uniforms:{batchTexture:{value:null},resolution:{value:new b},sliceZ:{value:0}},vertexShader:n,fragmentShader:`
				uniform sampler2D batchTexture;
				uniform vec3 resolution;
				uniform int sliceZ;

				void main() {

					int ix = int( gl_FragCoord.x );
					int iy = int( gl_FragCoord.y );
					int iz = sliceZ;

					int probeIndex = ix + iy * int( resolution.x ) + iz * int( resolution.x ) * int( resolution.y );

					// Read 9 SH coefficients from the batch texture row
					vec4 c0 = texelFetch( batchTexture, ivec2( 0, probeIndex ), 0 );
					vec4 c1 = texelFetch( batchTexture, ivec2( 1, probeIndex ), 0 );
					vec4 c2 = texelFetch( batchTexture, ivec2( 2, probeIndex ), 0 );
					vec4 c3 = texelFetch( batchTexture, ivec2( 3, probeIndex ), 0 );
					vec4 c4 = texelFetch( batchTexture, ivec2( 4, probeIndex ), 0 );
					vec4 c5 = texelFetch( batchTexture, ivec2( 5, probeIndex ), 0 );
					vec4 c6 = texelFetch( batchTexture, ivec2( 6, probeIndex ), 0 );
					vec4 c7 = texelFetch( batchTexture, ivec2( 7, probeIndex ), 0 );
					vec4 c8 = texelFetch( batchTexture, ivec2( 8, probeIndex ), 0 );

					// Pack into the output format for this texture index
					#if TEXTURE_INDEX == 0
						gl_FragColor = vec4( c0.rgb, c1.r );
					#elif TEXTURE_INDEX == 1
						gl_FragColor = vec4( c1.gb, c2.rg );
					#elif TEXTURE_INDEX == 2
						gl_FragColor = vec4( c2.b, c3.rgb );
					#elif TEXTURE_INDEX == 3
						gl_FragColor = vec4( c4.rgb, c5.r );
					#elif TEXTURE_INDEX == 4
						gl_FragColor = vec4( c5.gb, c6.rg );
					#elif TEXTURE_INDEX == 5
						gl_FragColor = vec4( c6.b, c7.rgb );
					#else
						gl_FragColor = vec4( c8.rgb, 0.0 );
					#endif

				}
			`})}function PS(n){Zi===null&&(Zi=new Il(new Uint16Array(4),1,1,1),Zi.type=fn,Zi.minFilter=Ke,Zi.magFilter=Ke,Zi.needsUpdate=!0);const{cubemapSize:t=8,near:e=.1,far:i=100}=n;(bs===null||t!==_f||e!==xf||i!==vf)&&(bs!==null&&bs.dispose(),bs=new jo(t,{type:fn}),pl=new zo(e,i,bs),_f=t,xf=e,vf=i),RS(t)}function DS(n){(Qi===null||Mf!==n)&&(Qi!==null&&Qi.dispose(),Qi=new un(9,n,{type:In,minFilter:Ve,magFilter:Ve,depthBuffer:!1}),Mf=n)}const Ao="iblIrradiance += getIBLIrradiance( geometryNormal );";if(!de.lights_fragment_maps.includes(Ao))throw new Error("three's lights_fragment_maps no longer adds the environment's diffuse light as roomBounce.ts expects");de.lights_fragment_maps=de.lights_fragment_maps.replace(Ao,`#if NUM_LIGHT_PROBE_GRIDS > 0
			if ( probeGrid < 0 ) ${Ao}
			#else
			${Ao}
			#endif`);const LS=.5,IS=800,NS=8,US=.05,FS=.02,OS=6,Ef=6;function zS(n,t=LS,e=IS){const i=n[0]*n[1]*n[2],s=Math.max(t,Math.cbrt(i/e)),r=n.map(o=>Math.max(1,Math.round(o/s)));for(;r[0]*r[1]*r[2]>e;){const o=r.indexOf(Math.max(...r));r[o]-=1}return r}function BS(n,t,e,i=US){for(let s=0;s<4;s++){const r=t.find(a=>a.containsPoint(n));if(!r)break;const o=[];for(const a of["x","y","z"])for(const l of[r.min[a]-i,r.max[a]+i])l<e.min[a]||l>e.max[a]||o.push({to:n.clone().setComponent("xyz".indexOf(a),l),distance:Math.abs(l-n[a])});if(!o.length)break;o.sort((a,l)=>a.distance-l.distance),n.copy((o.find(a=>!t.some(l=>l.containsPoint(a.to)))??o[0]).to)}return n}class kS extends AS{constructor(e,i=zS(e)){super(e[0],e[1],e[2],...i);li(this,"obstacles",[]);this.position.set(0,0,e[2]/2),this.updateBoundingBox(),this.name="bounce light"}getProbePosition(e,i,s,r){return BS(super.getProbePosition(e,i,s,r),this.obstacles,this.boundingBox)}}function GS(n){const t=[];for(const e of n.things.values())e.userData.form!=="person"&&e.traverse(i=>{var s;i instanceof we&&i.castShadow&&((s=i.material.userData)!=null&&s.castsShadow)&&t.push(new $e().setFromObject(i))});return t}function bf(n,t=[]){var d;const e=Object.values(n.walls),i=e.map(u=>({z:u.scale.z,visible:u.visible})),s=n.ceiling.visible;for(const u of e)u.scale.z=1,u.visible=!0;n.ceiling.visible=!0;const r=[...n.exits,...n.markers.values(),...t];n.root.traverse(u=>{u.userData.part==="grid"&&r.push(u)});for(const u of n.things.values())u.userData.form==="person"&&r.push(u);const o=r.map(u=>u.visible);for(const u of r)u.visible=!1;const a=new Set;n.root.traverse(u=>{var f;u instanceof we&&((f=u.material.userData)!=null&&f.emitter)&&a.add(u.material)});const l=[...a].map(u=>[u,u.emissiveIntensity]);for(const[u]of l)u.emissiveIntensity=0;const c=(d=n.lights.sky)==null?void 0:d.material,h=c?[c.uniforms.sunRadiance.value.clone(),c.uniforms.moonRadiance.value.clone()]:[];return c&&(c.uniforms.sunRadiance.value.set(0,0,0),c.uniforms.moonRadiance.value.set(0,0,0)),n.root.updateMatrixWorld(!0),()=>{e.forEach((u,f)=>{u.scale.z=i[f].z,u.visible=i[f].visible}),n.ceiling.visible=s,r.forEach((u,f)=>{u.visible=o[f]});for(const[u,f]of l)u.emissiveIntensity=f;c&&(c.uniforms.sunRadiance.value.copy(h[0]),c.uniforms.moonRadiance.value.copy(h[1])),n.root.updateMatrixWorld(!0)}}const HS=n=>{let t=0;const e=()=>{n()&&(t=requestAnimationFrame(e))};return t=requestAnimationFrame(e),()=>cancelAnimationFrame(t)};function VS(n,t,e,i,s=()=>[],r=HS){const o=x=>{const S=bf(e,s()),v=x?tf(n,t,e.root,i.size,1,x):tf(n,t,e.root,i.size);return S(),n.shadowMap.needsUpdate=!0,v},a=new kS(i.size);a.visible=!1,e.root.add(a);let l=o(null);const c=a.resolution.x*a.resolution.y*a.resolution.z,h=Math.max(400,Math.hypot(...i.size)*2),d={probes:c,counts:[a.resolution.x,a.resolution.y,a.resolution.z],passes:Ef,elapsedMs:0,busyMs:0,longestMs:0,frames:0};let u=0,f=0,p=0,g=()=>{},m=!1;a.obstacles=GS(e);const _=new Promise((x,S)=>{const v=performance.now();g=r(()=>{if(m)return!1;const w=performance.now(),T=Math.min(c-f,p>0?Math.max(1,Math.floor(OS/p)):1),M=bf(e,s());try{a.bake(n,t,{start:f,count:T,pass:u,cubemapSize:NS,near:FS,far:h})}catch(R){return S(R),!1}finally{M(),n.shadowMap.needsUpdate=!0}f+=T,f===c&&(u+=1,f=0);const E=u===Ef;if(E){a.visible=!0;const R=l;l=o(R),R.dispose()}const P=performance.now()-w;return p=P/T,d.busyMs+=P,d.longestMs=Math.max(d.longestMs,P),d.frames+=1,E&&(d.elapsedMs=performance.now()-v,x(d)),!E})});return{get environment(){return l},grid:a,baked:_,dispose:()=>{m=!0,g(),a.removeFromParent(),a.dispose(),l.dispose()}}}const WS=3,XS=4;function YS(n,t){const e=`${n.className}
${n.textContent}`;let i=t.get(e);if(!i){const s=getComputedStyle(n),r=Number.parseFloat(s.fontSize),o=document.createElement("canvas").getContext("2d");if(!o||!(r>0))return{width:0,height:0};o.font=`${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;const a=Number.parseFloat(s.lineHeight);i={width:o.measureText(n.textContent??"").width,height:a>0?a:r*1.2},t.set(e,i)}return i}function qS(n,t,e){var s;n.post.setRoom(e.size,t.lights.adaptation,F0(ml(e)),t.exposure),(s=n.light)==null||s.dispose();const i=VS(n.renderer,n.scene,t,e,()=>n.selection?[n.selection]:[]);n.light=i,i.baked.then(()=>{n.light===i&&n.requestDraw()})}function $a(n,t){var s;n.selection&&ul(n.selection),n.selection=null;for(const[r,o]of n.labelObjects)o.element.classList.toggle("rl3d-label-selected",r===t);const e=t===null?void 0:n.placed.find(r=>r.thing.id===t),i=e&&((s=n.room)==null?void 0:s.things.get(e.thing.id));!e||!(i!=null&&i.visible)||(n.selection=JM(e.bounds,i),n.scene.add(n.selection))}function ZS(){const n=document.createElement("canvas");return!!(n.getContext("webgl2")??n.getContext("webgl"))}function Ja(n,t){n.camera.position.set(...t.position),n.controls.target.set(...t.target),n.camera.lookAt(n.controls.target)}const QS=({layout:n,placed:t,youId:e,label:i,mode:s,selectedId:r,onSelect:o,onExit:a,onFitting:l,onInspect:c})=>{var H;const h=Zn(null),d=Zn(null),u=Zn(s),f=Zn(a);f.current=a;const p=Zn(r);p.current=r;const[g]=I0(ZS),m=mh(L=>L.listenerPosition),_=mh(L=>L.listenerOrientation.forward),x=Zn([]);N0(()=>{const L=h.current;if(!L||!g)return;const{renderer:z,dispose:Y}=sS();z.domElement.setAttribute("aria-hidden","true"),L.appendChild(z.domElement);const X=new nv;X.domElement.className="room-layout-3d-labels",X.domElement.setAttribute("aria-hidden","true"),L.appendChild(X.domElement);const ot=new En(Oi,4/3,r0,200);ot.up.set(0,0,1);const Et=new Hx(ot,z.domElement);Et.maxPolarAngle=Math.PI/2-.05,Et.minDistance=Vn,Et.touches.TWO=null;const W=new jf;let rt=null,mt=0,At=0;function St(wt){rt=null,!(!pt.room||!pt.layout||!mt||!At)&&(pt.stepJoints&&(z.shadowMap.needsUpdate=!0,pt.stepJoints(wt)?pt.requestDraw():pt.stepJoints=null),ot.updateMatrixWorld(),zM(pt.room,pt.layout,ot.position,u.current),UM(pt.room,ot,mt,At,u.current),pt.post.render(),S(pt,mt,At),X.render(W,ot),pt.lastDrawn&&pt.lastDrawn!==pt.room&&ho(pt.lastDrawn),pt.lastDrawn=pt.room)}const pt={renderer:z,labels:X,camera:ot,controls:Et,scene:W,room:null,stepJoints:null,lastDrawn:null,layout:null,placed:[],youId:"",figures:new Vv,light:null,post:bS(z,W,ot),labelObjects:new Map,labelSizes:new Map,personLabels:[],selection:null,requestDraw:()=>{rt===null&&(rt=requestAnimationFrame(St))}};d.current=pt,Et.addEventListener("change",pt.requestDraw);const te=()=>{const wt=L.clientWidth,$=L.clientHeight;mt===wt&&At===$||(mt=wt,At=$,!(mt===0||At===0)&&(z.setSize(mt,At,!1),pt.post.setSize(mt,At),z.domElement.style.width="100%",z.domElement.style.height="100%",X.setSize(mt,At),ot.aspect=mt/At,ot.updateProjectionMatrix(),pt.requestDraw()))},Ht=typeof ResizeObserver>"u"?null:new ResizeObserver(te);Ht?Ht.observe(L):window.addEventListener("resize",te),te();const Ft=wt=>N.current(wt);return L.addEventListener("wheel",Ft,{capture:!0,passive:!1}),()=>{var wt;L.removeEventListener("wheel",Ft,{capture:!0}),Ht==null||Ht.disconnect(),Ht||window.removeEventListener("resize",te),Et.removeEventListener("change",pt.requestDraw),rt!==null&&cancelAnimationFrame(rt),Et.dispose(),pt.lastDrawn&&pt.lastDrawn!==pt.room&&ho(pt.lastDrawn),pt.selection&&ul(pt.selection),pt.room&&ho(pt.room),pt.figures.dispose(),(wt=pt.light)==null||wt.dispose(),pt.light=null,pt.post.dispose(),Y(),z.domElement.remove(),X.domElement.remove(),d.current=null}},[g]);function S(L,z,Y){var At,St,pt,te,Ht;const X=[],ot=new Map,Et=new b;for(const{id:Ft,text:wt,person:$}of O0(x.current,p.current)){const Mt=(At=L.room)==null?void 0:At.labelPoints.get(Ft),ft=L.labelObjects.get(Ft);if(!Mt||!ft||(ft.visible=!1,!((St=ft.parent)!=null&&St.visible)))continue;const Rt=OM(Mt,L.camera,z,Y);if(!Rt)continue;ft.getWorldPosition(Et).project(L.camera);const gt=YS(ft.element,L.labelSizes);if(gt.width===0)continue;const Zt=Ft===p.current?XS*2:0,Ot={width:gt.width+Zt,height:gt.height+Zt};ot.set(Ft,{x:(Et.x+1)/2*z,y:(1-Et.y)/2*Y,...Ot,person:$}),X.push({id:Ft,text:wt,x:Rt.x,top:Rt.top,...Ot})}const W=[];for(const[Ft,wt]of((pt=L.room)==null?void 0:pt.heads)??[]){if(!((Ht=(te=L.room)==null?void 0:te.things.get(Ft))!=null&&Ht.visible))continue;const $=sh(wt,L.camera,z,Y);$&&W.push({id:Ft,...$})}const rt=4,mt=z0(X,WS,{x0:rt,x1:z-rt,y0:rt,y1:Y-rt},W);L.personLabels=[];for(const Ft of mt){const wt=L.labelObjects.get(Ft.id),$=ot.get(Ft.id);!wt||!$||(wt.visible=!0,wt.element.style.translate=`${Ft.x-$.x}px ${Ft.y-$.y}px`,$.person&&L.personLabels.push({id:Ft.id,x0:Ft.x-$.width/2,x1:Ft.x+$.width/2,y0:Ft.y-$.height/2,y1:Ft.y+$.height/2}))}}Ir(()=>{var te,Ht,Ft;const L=d.current;if(!L)return;s==="dollhouse"&&(L.controls.maxDistance=cf(n));const z=L.layout,X=z&&z.num===n.num&&z.room_lifetime===n.room_lifetime&&Gi(z.size,n.size)&&Gi(z.exits,n.exits)&&Gi(z.finishes,n.finishes)&&Gi(z.light,n.light)&&(L.placed===t||Gi(Co(L.placed),Co(t)));if(L.room&&X&&(z==null?void 0:z.size)===n.size&&L.youId===e&&FM(L.room,L.placed,t)){L.layout=n,L.placed=t;for(const[$,Mt]of L.labelObjects){const ft=(te=L.room.labelPoints.get($))==null?void 0:te[0];ft&&Mt.parent&&Mt.position.copy(Mt.parent.worldToLocal(ft.clone()))}const wt=L.room.things.get(e);wt&&(wt.visible=s!=="eyes"),$a(L,p.current),L.renderer.shadowMap.needsUpdate=!0,L.requestDraw();return}const ot=L.room,Et=wt=>wt.filter($=>!ji($.thing)).map($=>$.thing),W=X&&Gi(Et(L.placed),Et(t)),rt=new Set;if(W){const wt=new Map(L.placed.map($=>[$.thing.id,$.thing]));for(const{thing:$}of t)$.id===L.youId==($.id===e)&&Gi(wt.get($.id),$)&&rt.add($.id)}L.selection&&ul(L.selection),L.selection=null;for(const[wt,$]of L.labelObjects)rt.has(wt)||($.removeFromParent(),L.labelObjects.delete(wt));let mt;if(ot&&W)mt=ot,n0(mt,t,e,L.figures,(Ht=L.light)==null?void 0:Ht.environment,rt);else{ot&&L.scene.remove(ot.root);const wt=ot?tM(ot):new Map;mt=CM({layout:n,placed:t,youId:e,figures:L.figures}),L.room=mt,L.scene.add(mt.root),qS(L,mt,n),L.stepJoints=eM(mt,wt,j3(typeof window.matchMedia=="function"?$=>window.matchMedia($):void 0)),ot&&ot!==L.lastDrawn&&ho(ot)}L.layout=n,L.placed=t,L.youId=e;const At=mt.things.get(e);At&&(At.visible=s!=="eyes");const St=U0(t,e),pt=[...St.filter(wt=>ji(wt.thing)).map(wt=>({id:wt.thing.id,text:ra(gh(wt.thing,e)),person:!0})),...St.filter(wt=>!ji(wt.thing)).map(({thing:wt})=>{var Rt;const $=((Rt=wt.form_parts)==null?void 0:Rt.flatMap(({fitting:gt})=>gt!=null&&gt.opened?gt.contents:[]))??[],Mt=ra(gh(wt,e)),ft=$.length?`${Mt} · ${ra($[0].name)}${$.length>1?` (+${$.length-1})`:""}`:Mt;return{id:wt.id,text:ft,person:!1}})];x.current=pt;for(const{id:wt,text:$,person:Mt}of pt){if(L.labelObjects.has(wt))continue;const ft=mt.labelPoints.get(wt),Rt=mt.things.get(wt);if(!ft||!Rt)continue;const gt=document.createElement("div");gt.className=wt===e?"rl3d-label rl3d-label-you":Mt?"rl3d-label rl3d-label-person":"rl3d-label",gt.textContent=$,gt.style.display="none",L.labels.domElement.appendChild(gt);const Zt=(Ft=mt.markers.get(wt))==null?void 0:Ft.material,Ot=Zt?getComputedStyle(gt).color:"";Zt&&Ot&&Zt.color.setStyle(Ot);const se=new ev(gt);Rt.updateWorldMatrix(!0,!1),se.position.copy(Rt.worldToLocal(ft[0].clone())),se.visible=!1,Rt.add(se),L.labelObjects.set(wt,se)}$a(L,p.current),L.renderer.shadowMap.needsUpdate=!0,L.requestDraw()},[n,t,e,s]),Ir(()=>{const L=d.current;L&&($a(L,r),L.requestDraw())},[r]);const v=(H=t.find(L=>L.thing.id===e))==null?void 0:H.bounds;Ir(()=>{const L=d.current;u.current=s,L&&(L.controls.enabled=s==="dollhouse",L.camera.fov=s==="eyes"?ih:Oi,L.camera.updateProjectionMatrix(),P.current=null,s==="dollhouse"&&(L.controls.maxDistance=cf(n),Ja(L,Bs(n)),L.controls.update(),L.requestDraw()))},[s,n.num]),Ir(()=>{const L=d.current;if(!L||s!=="eyes")return;const z=m?_h(m):null,Y=_?_h(_):null;Ja(L,iS(n,z,Y,v)),L.requestDraw()},[s,n,m,_,v==null?void 0:v.x0,v==null?void 0:v.y0,v==null?void 0:v.z1]);const w=Zn(null),T=L=>{I(L),w.current=L.isPrimary&&L.button===0?{id:L.pointerId,x:L.clientX,y:L.clientY}:null},M=L=>{var rt;I(L);const z=w.current;w.current=null;const Y=d.current;if(!(Y!=null&&Y.room)||!z||z.id!==L.pointerId||Math.hypot(L.clientX-z.x,L.clientY-z.y)>4)return;const X=Y.renderer.domElement.getBoundingClientRect();if(X.width===0||X.height===0)return;const ot=new ut((L.clientX-X.left)/X.width*2-1,-((L.clientY-X.top)/X.height)*2+1),Et=new Bo;Et.setFromCamera(ot,Y.camera);const W=ZM((rt=Et.intersectObjects(qM(Y.room),!0)[0])==null?void 0:rt.object);(W==null?void 0:W.kind)==="fitting"?l(W.lifetime):(W==null?void 0:W.kind)==="inspect"?c(W.id,W.lifetime,W.role):(W==null?void 0:W.kind)==="exit"?f.current(W.name):(W==null?void 0:W.kind)==="thing"&&o(W.id)},E=L=>{const z=d.current,Y=z?nS(z.camera.fov,L):void 0;return!z||Y===void 0?!1:(z.camera.fov=Y,z.camera.updateProjectionMatrix(),z.requestDraw(),!0)},P=Zn(null),R=L=>{const z=d.current;if(!z)return;L.preventDefault(),L.stopPropagation();const Y=L.deltaMode,X=L.deltaY;if(X===0)return;const ot=VM(X,Y)*(X<0?1:-1);if(s==="eyes"){z.camera.fov=fl(z.camera.fov,ot),z.camera.updateProjectionMatrix(),z.requestDraw();return}F(z,L.clientX,L.clientY,HM(n)**ot)},N=Zn(R);N.current=R;const F=(L,z,Y,X)=>{var W;const ot=P.current;if(!ot||Math.hypot(z-ot.x,Y-ot.y)>4){const rt=L.renderer.domElement.getBoundingClientRect(),mt=L.room?QM(L.camera,{x:z-rt.left,y:Y-rt.top},rt,L.room,t,n,L.personLabels):void 0;P.current={x:z,y:Y,pick:mt}}const Et=(W=P.current)==null?void 0:W.pick;eS(L.camera.position,L.controls.target,(Et==null?void 0:Et.point)??L.controls.target.clone(),X,(Et==null?void 0:Et.nearest)??Vn,Et==null?void 0:Et.pace),L.controls.minDistance=YM(Et),L.controls.update(),L.requestDraw()},U=Zn(new tS),I=L=>{const z=d.current;if(!(!z||L.pointerType!=="touch"||s!=="dollhouse"))if(L.type==="pointerdown")U.current.down(L.pointerId,L.clientX,L.clientY);else if(L.type==="pointerup"||L.type==="pointercancel")U.current.up(L.pointerId);else{const Y=U.current.move(L.pointerId,L.clientX,L.clientY);Y&&F(z,Y.at.x,Y.at.y,Y.scale)}},G=(L,z)=>{P.current=null;const Y=t.find(ot=>ot.thing.id===e),X=Y&&L.room?s0(L.room,Y,n):void 0;kM(L.camera,L.controls.target,X?X.point:i0(v,n)),L.controls.minDistance=X&&X.frame>0?Math.min(Vn,X.frame):Vn,L.controls.dollyIn(z)},K=L=>{const z=d.current;if(!z||L.altKey||L.ctrlKey||L.metaKey)return;if(s==="eyes"){E(L.key)&&L.preventDefault();return}const Y=Math.PI/18,ot={ArrowLeft:()=>z.controls.rotateLeft(-Y),ArrowRight:()=>z.controls.rotateLeft(Y),ArrowUp:()=>z.controls.rotateUp(Y/2),ArrowDown:()=>z.controls.rotateUp(-Y/2),"+":()=>G(z,rr),"=":()=>G(z,rr),"-":()=>G(z,1/rr),_:()=>G(z,1/rr),0:()=>{P.current=null,z.controls.minDistance=Vn,Ja(z,Bs(n)),z.controls.update()}}[L.key];ot&&(L.preventDefault(),ot(),z.requestDraw())};return g?xh("div",{ref:h,className:"room-layout-3d",role:"img","aria-label":i,tabIndex:0,"data-mode":s,onPointerDown:T,onPointerUp:M,onPointerMove:I,onPointerCancel:L=>{w.current=null,I(L)},onKeyDown:K}):xh("p",{role:"status",children:"This browser cannot draw 3D (it offers no WebGL). The Plan view and the lists below show the room."})};export{QS as default};
