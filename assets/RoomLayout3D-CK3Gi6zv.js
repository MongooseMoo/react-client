var Rd=Object.defineProperty;var Cd=(n,t,e)=>t in n?Rd(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var oi=(n,t,e)=>Cd(n,typeof t!="symbol"?t+"":t,e);import{aT as Ai,aU as An,aV as xo,aW as Pd,aX as Dd,aY as Ld,aZ as Id,a_ as Nd,a$ as kc,b0 as Ud,b1 as Od,b2 as Qu,b3 as ju,b4 as tf,b5 as Fd,b6 as Hc,b7 as zd,b8 as _s,b9 as rr,ba as Bd,bb as kd,bc as Hd,bd as vo,be as ef,bf as Ba,bg as nf,bh as Gc,bi as Gd,bj as Vd,bk as Zl,bl as sf,bm as Wd,bn as Xd,bo as Yd,bp as qd,bq as Zd,br as Kd,bs as $d,A as Un,d as Jd,aL as Vc,_ as Qd,bt as jd,bu as t0,h as wr,bv as e0,bw as qo,bx as Wc,by as Xc,u as Yc,bz as n0}from"./index-Bwo-_gay.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Kl="187",Ms={ROTATE:0,DOLLY:1,PAN:2},xs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},i0=0,qc=1,s0=2,Ks=1,r0=2,Gs=3,Yi=0,_n=1,kn=2,mn=0,$s=1,Zc=2,Kc=3,$c=4,rf=5,Jn=100,o0=101,a0=102,l0=103,c0=104,Vs=200,h0=201,u0=202,f0=203,of=204,af=205,ka=206,d0=207,Ha=208,p0=209,m0=210,g0=211,_0=212,x0=213,v0=214,Ga=0,Va=1,Wa=2,or=3,Xa=4,Ya=5,qa=6,Za=7,lf=0,M0=1,S0=2,mi=0,$l=1,Jl=2,Ql=3,jl=4,tc=5,zo=6,ec=7,cf=300,bs=301,ar=302,Zo=303,Ko=304,qi=1e3,fi=1001,Ka=1002,Ve=1003,y0=1004,Tr=1005,tn=1006,$o=1007,Ti=1008,yn=1009,hf=1010,uf=1011,lr=1012,nc=1013,ti=1014,Dn=1015,fn=1016,ic=1017,sc=1018,Zi=1020,ff=35902,df=35899,pf=1021,mf=1022,Ln=1023,Pi=1026,di=1027,gf=1028,rc=1029,Ki=1030,oc=1031,ac=1033,ao=33776,lo=33777,co=33778,ho=33779,$a=35840,Ja=35841,Qa=35842,ja=35843,tl=36196,el=37492,nl=37496,il=37488,sl=37489,Mo=37490,rl=37491,ol=37808,al=37809,ll=37810,cl=37811,hl=37812,ul=37813,fl=37814,dl=37815,pl=37816,ml=37817,gl=37818,_l=37819,xl=37820,vl=37821,Ml=36492,Sl=36494,yl=36495,El=36283,bl=36284,So=36285,wl=36286,E0=3200,yo=0,b0=1,bi="",Rn="srgb",ws="srgb-linear",Eo="linear",Ae="srgb",Jo=7680,w0=519,T0=512,A0=513,R0=514,_f=515,C0=516,P0=517,xf=518,vf=519,D0=35044,Jc="300 es",Gn=2e3,cr=2001;function L0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function bo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function I0(){const n=bo("canvas");return n.style.display="block",n}const Qc={};function jc(...n){const t="THREE."+n.shift();console.log(t,...n)}function Mf(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ee(...n){n=Mf(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ye(...n){n=Mf(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ss(...n){const t=n.join(" ");t in Qc||(Qc[t]=!0,ee(...n))}function N0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const U0={[Ga]:Ga,[Wa]:qa,[Xa]:Xa,[or]:Ya,[Va]:Va,[qa]:Wa,[Za]:Za,[Ya]:or};class Li{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let th=1234567;const Js=Math.PI/180,Ts=180/Math.PI;function ts(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function me(n,t,e){return Math.max(t,Math.min(e,n))}function lc(n,t){return(n%t+t)%t}function O0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function F0(n,t,e){return n!==t?(e-n)/(t-n):0}function Qs(n,t,e){return(1-e)*n+e*t}function z0(n,t,e,i){return Qs(n,t,1-Math.exp(-e*i))}function B0(n,t=1){return t-Math.abs(lc(n,t*2)-t)}function k0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function H0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function G0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function V0(n,t){return n+Math.random()*(t-n)}function W0(n){return n*(.5-Math.random())}function X0(n){n!==void 0&&(th=n);let t=th+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Y0(n){return n*Js}function q0(n){return n*Ts}function Z0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function K0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Sf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function $0(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),u=o((t-i)/2),f=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*d,c*u,a*l);break;case"YZY":n.set(c*u,a*h,c*d,a*l);break;case"ZXZ":n.set(c*d,c*u,a*h,a*l);break;case"XZX":n.set(a*h,c*p,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*p,a*l);break;case"ZYZ":n.set(c*p,c*f,a*h,a*l);break;default:ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function cc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yf(n,t){if(t.constructor===Float32Array)return n;const e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Ef(n,t){if(t.constructor===Float32Array)return n;const e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}const Tl={DEG2RAD:Js,RAD2DEG:Ts,generateUUID:ts,clamp:me,euclideanModulo:lc,mapLinear:O0,inverseLerp:F0,lerp:Qs,damp:z0,pingpong:B0,smoothstep:k0,smootherstep:H0,randInt:G0,randFloat:V0,randFloatSpread:W0,seededRandom:X0,degToRad:Y0,radToDeg:q0,isPowerOfTwo:Z0,ceilPowerOfTwo:K0,floorPowerOfTwo:Sf,setQuaternionFromProperEuler:$0,normalize:Ef,denormalize:yf},Uc=class Uc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uc.prototype.isVector2=!0;let ft=Uc;class Ne{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(d!==_||c!==u||l!==f||h!==p){let m=c*u+l*f+h*p+d*_;m<0&&(u=-u,f=-f,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){const x=Math.acos(m),S=Math.sin(x);g=Math.sin(g*x)/S,a=Math.sin(a*x)/S,c=c*g+u*a,l=l*g+f*a,h=h*g+p*a,d=d*g+_*a}else{c=c*g+u*a,l=l*g+f*a,h=h*g+p*a,d=d*g+_*a;const x=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=x,l*=x,h*=x,d*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+c*f-l*u,t[e+1]=c*p+h*u+l*d-a*f,t[e+2]=l*p+h*f+a*u-c*d,t[e+3]=h*p-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),d=a(r/2),u=c(i/2),f=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"YZX":this._x=u*h*d+l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d-u*f*p;break;case"XZY":this._x=u*h*d-l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d+u*f*p;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>d){const f=2*Math.sqrt(1+i-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-i-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){const l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Oc=class Oc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+c*l+o*d-a*h,this.y=i+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Qo.copy(this).projectOnVector(t),this.sub(Qo)}reflect(t){return this.sub(Qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Oc.prototype.isVector3=!0;let b=Oc;const Qo=new b,eh=new Ne,Fc=class Fc{constructor(t,e,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],_=s[0],m=s[3],g=s[6],x=s[1],S=s[4],v=s[7],T=s[2],w=s[5],M=s[8];return r[0]=o*_+a*x+c*T,r[3]=o*m+a*S+c*w,r[6]=o*g+a*v+c*M,r[1]=l*_+h*x+d*T,r[4]=l*m+h*S+d*w,r[7]=l*g+h*v+d*M,r[2]=u*_+f*x+p*T,r[5]=u*m+f*S+p*w,r[8]=u*g+f*v+p*M,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,p=e*d+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return t[0]=d*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Ss("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jo.makeScale(t,e)),this}rotate(t){return Ss("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jo.makeRotation(-t)),this}translate(t,e){return Ss("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Fc.prototype.isMatrix3=!0;let oe=Fc;const jo=new oe,nh=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ih=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function J0(){const n={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ae&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ae&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ws]:{primaries:t,whitePoint:i,transfer:Eo,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:t,whitePoint:i,transfer:Ae,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),n}const Me=J0();function gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ys(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ns;class Q0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ns===void 0&&(ns=bo("canvas")),ns.width=t.width,ns.height=t.height;const s=ns.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ns}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=bo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gi(e[i]/255)*255):e[i]=gi(e[i]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let j0=0;class hc{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=ts(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ta(s[o].image)):r.push(ta(s[o]))}else r=ta(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function ta(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Q0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}let tp=0;const ea=new b;class xn extends Li{constructor(t=xn.DEFAULT_IMAGE,e=xn.DEFAULT_MAPPING,i=fi,s=fi,r=tn,o=Ti,a=Ln,c=yn,l=xn.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=ts(),this.name="",this.source=new hc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ea).x}get height(){return this.source.getSize(ea).y}get depth(){return this.source.getSize(ea).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qi:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qi:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=cf;xn.DEFAULT_ANISOTROPY=1;const zc=class zc{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],p=c[9],_=c[2],m=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,v=(f+1)/2,T=(g+1)/2,w=(h+u)/4,M=(d+_)/4,E=(p+m)/4;return S>v&&S>T?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=w/i,r=M/i):v>T?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=w/s,r=E/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=M/r,s=E/r),this.set(i,s,r,e),this}let x=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(d-_)/x,this.z=(u-h)/x,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};zc.prototype.isVector4=!0;let Be=zc;class ep extends Li{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new hc(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class un extends ep{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class bf extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class uc extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class np extends un{constructor(t=1,e=1,i=1,s={}){super(t,e,s),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new uc(null,t,e,i),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}}const Fo=class Fo{constructor(t,e,i,s,r,o,a,c,l,h,d,u,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,d,u,f,p,_,m)}set(t,e,i,s,r,o,a,c,l,h,d,u,f,p,_,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fo().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/is.setFromMatrixColumn(t,0).length(),r=1/is.setFromMatrixColumn(t,1).length(),o=1/is.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,f=o*d,p=a*h,_=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+p*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=p+f*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,p=l*h,_=l*d;e[0]=u+_*a,e[4]=p*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,p=l*h,_=l*d;e[0]=u-_*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,f=o*d,p=a*h,_=a*d;e[0]=c*h,e[4]=p*l-f,e[8]=u*l+_,e[1]=c*d,e[5]=_*l+u,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,f=o*l,p=a*c,_=a*l;e[0]=c*h,e[4]=_-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+p,e[10]=u-_*d}else if(t.order==="XZY"){const u=o*c,f=o*l,p=a*c,_=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+_,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ip,t,sp)}lookAt(t,e,i){const s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),vi.crossVectors(i,wn),vi.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),vi.crossVectors(i,wn)),vi.normalize(),Ar.crossVectors(wn,vi),s[0]=vi.x,s[4]=Ar.x,s[8]=wn.x,s[1]=vi.y,s[5]=Ar.y,s[9]=wn.y,s[2]=vi.z,s[6]=Ar.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],_=i[6],m=i[10],g=i[14],x=i[3],S=i[7],v=i[11],T=i[15],w=s[0],M=s[4],E=s[8],D=s[12],R=s[1],I=s[5],O=s[9],G=s[13],U=s[2],N=s[6],H=s[10],V=s[14],rt=s[3],P=s[7],k=s[11],W=s[15];return r[0]=o*w+a*R+c*U+l*rt,r[4]=o*M+a*I+c*N+l*P,r[8]=o*E+a*O+c*H+l*k,r[12]=o*D+a*G+c*V+l*W,r[1]=h*w+d*R+u*U+f*rt,r[5]=h*M+d*I+u*N+f*P,r[9]=h*E+d*O+u*H+f*k,r[13]=h*D+d*G+u*V+f*W,r[2]=p*w+_*R+m*U+g*rt,r[6]=p*M+_*I+m*N+g*P,r[10]=p*E+_*O+m*H+g*k,r[14]=p*D+_*G+m*V+g*W,r[3]=x*w+S*R+v*U+T*rt,r[7]=x*M+S*I+v*N+T*P,r[11]=x*E+S*O+v*H+T*k,r[15]=x*D+S*G+v*V+T*W,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],_=t[7],m=t[11],g=t[15],x=c*f-l*u,S=a*f-l*d,v=a*u-c*d,T=o*f-l*h,w=o*u-c*h,M=o*d-a*h;return e*(_*x-m*S+g*v)-i*(p*x-m*T+g*w)+s*(p*S-_*T+g*M)-r*(p*v-_*w+m*M)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-i*(r*h-a*c)+s*(r*l-o*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],_=t[13],m=t[14],g=t[15],x=e*a-i*o,S=e*c-s*o,v=e*l-r*o,T=i*c-s*a,w=i*l-r*a,M=s*l-r*c,E=h*_-d*p,D=h*m-u*p,R=h*g-f*p,I=d*m-u*_,O=d*g-f*_,G=u*g-f*m,U=x*G-S*O+v*I+T*R-w*D+M*E;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/U;return t[0]=(a*G-c*O+l*I)*N,t[1]=(s*O-i*G-r*I)*N,t[2]=(_*M-m*w+g*T)*N,t[3]=(u*w-d*M-f*T)*N,t[4]=(c*R-o*G-l*D)*N,t[5]=(e*G-s*R+r*D)*N,t[6]=(m*v-p*M-g*S)*N,t[7]=(h*M-u*v+f*S)*N,t[8]=(o*O-a*R+l*E)*N,t[9]=(i*R-e*O-r*E)*N,t[10]=(p*w-_*v+g*x)*N,t[11]=(d*v-h*w-f*x)*N,t[12]=(a*D-o*I-c*E)*N,t[13]=(e*I-i*D+s*E)*N,t[14]=(_*S-p*T-m*x)*N,t[15]=(h*T-d*S+u*x)*N,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,p=r*d,_=o*h,m=o*d,g=a*d,x=c*l,S=c*h,v=c*d,T=i.x,w=i.y,M=i.z;return s[0]=(1-(_+g))*T,s[1]=(f+v)*T,s[2]=(p-S)*T,s[3]=0,s[4]=(f-v)*w,s[5]=(1-(u+g))*w,s[6]=(m+x)*w,s[7]=0,s[8]=(p+S)*M,s[9]=(m-x)*M,s[10]=(1-(u+_))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=is.set(s[0],s[1],s[2]).length();const a=is.set(s[4],s[5],s[6]).length(),c=is.set(s[8],s[9],s[10]).length();r<0&&(o=-o),On.copy(this);const l=1/o,h=1/a,d=1/c;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=d,On.elements[9]*=d,On.elements[10]*=d,e.setFromRotationMatrix(On),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=Gn,c=!1){const l=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s);let p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===Gn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===cr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Gn,c=!1){const l=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s);let p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===Gn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===cr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Fo.prototype.isMatrix4=!0;let $t=Fo;const is=new b,On=new $t,ip=new b(0,0,0),sp=new b(1,1,1),vi=new b,Ar=new b,wn=new b,sh=new $t,rh=new Ne;class Xe{constructor(t=0,e=0,i=0,s=Xe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rh.setFromEuler(this),this.setFromQuaternion(rh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xe.DEFAULT_ORDER="XYZ";class fc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let rp=0;const oh=new b,ss=new Ne,ai=new $t,Rr=new b,Ns=new b,op=new b,ap=new Ne,ah=new b(1,0,0),lh=new b(0,1,0),ch=new b(0,0,1),hh={type:"added"},lp={type:"removed"},rs={type:"childadded",child:null},na={type:"childremoved",child:null};class He extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=He.DEFAULT_UP.clone();const t=new b,e=new Xe,i=new Ne,s=new b(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new oe}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=He.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(ah,t)}rotateY(t){return this.rotateOnAxis(lh,t)}rotateZ(t){return this.rotateOnAxis(ch,t)}translateOnAxis(t,e){return oh.copy(t).applyQuaternion(this.quaternion),this.position.add(oh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ah,t)}translateY(t){return this.translateOnAxis(lh,t)}translateZ(t){return this.translateOnAxis(ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Rr.copy(t):Rr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Ns,Rr,this.up):ai.lookAt(Rr,Ns,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(ai),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ye("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hh),rs.child=t,this.dispatchEvent(rs),rs.child=null):ye("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lp),na.child=t,this.dispatchEvent(na),na.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hh),rs.child=t,this.dispatchEvent(rs),rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,op),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}He.DEFAULT_UP=new b(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Vn extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cp={type:"move"};class ia{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),g=this._getHandJoint(l,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;l.inputState.pinching&&u>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Vn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function sa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class ne{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=i,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Me.workingColorSpace){if(t=lc(t,1),e=me(e,0,1),i=me(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=sa(o,r,t+1/3),this.g=sa(o,r,t),this.b=sa(o,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=Rn){function i(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rn){const i=wf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rn){return Me.workingToColorSpace(hn.copy(this),t),Math.round(me(hn.r*255,0,255))*65536+Math.round(me(hn.g*255,0,255))*256+Math.round(me(hn.b*255,0,255))}getHexString(t=Rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(hn.copy(this),e);const i=hn.r,s=hn.g,r=hn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=Rn){Me.workingToColorSpace(hn.copy(this),t);const e=hn.r,i=hn.g,s=hn.b;return t!==Rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(Cr);const i=Qs(Mi.h,Cr.h,e),s=Qs(Mi.s,Cr.s,e),r=Qs(Mi.l,Cr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hn=new ne;ne.NAMES=wf;class Tf extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xe,this.environmentIntensity=1,this.environmentRotation=new Xe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Fn=new b,li=new b,ra=new b,ci=new b,os=new b,as=new b,uh=new b,oa=new b,aa=new b,la=new b,ca=new Be,ha=new Be,ua=new Be;class Pn{constructor(t=new b,e=new b,i=new b){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Fn.subVectors(t,e),s.cross(Fn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Fn.subVectors(s,e),li.subVectors(i,e),ra.subVectors(t,e);const o=Fn.dot(Fn),a=Fn.dot(li),c=Fn.dot(ra),l=li.dot(li),h=li.dot(ra),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-a*h)*u,p=(o*h-a*c)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ci.x),c.addScaledVector(o,ci.y),c.addScaledVector(a,ci.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return ca.setScalar(0),ha.setScalar(0),ua.setScalar(0),ca.fromBufferAttribute(t,e),ha.fromBufferAttribute(t,i),ua.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ca,r.x),o.addScaledVector(ha,r.y),o.addScaledVector(ua,r.z),o}static isFrontFacing(t,e,i,s){return Fn.subVectors(i,e),li.subVectors(t,e),Fn.cross(li).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Fn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Pn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;os.subVectors(s,i),as.subVectors(r,i),oa.subVectors(t,i);const c=os.dot(oa),l=as.dot(oa);if(c<=0&&l<=0)return e.copy(i);aa.subVectors(t,s);const h=os.dot(aa),d=as.dot(aa);if(h>=0&&d<=h)return e.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(i).addScaledVector(os,o);la.subVectors(t,r);const f=os.dot(la),p=as.dot(la);if(p>=0&&f<=p)return e.copy(r);const _=f*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(i).addScaledVector(as,a);const m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return uh.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(uh,a);const g=1/(m+_+u);return o=_*g,a=u*g,e.copy(i).addScaledVector(os,o).addScaledVector(as,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class en{constructor(t=new b(1/0,1/0,1/0),e=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pr.copy(i.boundingBox)),Pr.applyMatrix4(t.matrixWorld),this.union(Pr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Us),Dr.subVectors(this.max,Us),ls.subVectors(t.a,Us),cs.subVectors(t.b,Us),hs.subVectors(t.c,Us),Si.subVectors(cs,ls),yi.subVectors(hs,cs),Ui.subVectors(ls,hs);let e=[0,-Si.z,Si.y,0,-yi.z,yi.y,0,-Ui.z,Ui.y,Si.z,0,-Si.x,yi.z,0,-yi.x,Ui.z,0,-Ui.x,-Si.y,Si.x,0,-yi.y,yi.x,0,-Ui.y,Ui.x,0];return!fa(e,ls,cs,hs,Dr)||(e=[1,0,0,0,1,0,0,0,1],!fa(e,ls,cs,hs,Dr))?!1:(Lr.crossVectors(Si,yi),e=[Lr.x,Lr.y,Lr.z],fa(e,ls,cs,hs,Dr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const hi=[new b,new b,new b,new b,new b,new b,new b,new b],zn=new b,Pr=new en,ls=new b,cs=new b,hs=new b,Si=new b,yi=new b,Ui=new b,Us=new b,Dr=new b,Lr=new b,Oi=new b;function fa(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Oi.fromArray(n,r);const a=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),c=t.dot(Oi),l=e.dot(Oi),h=i.dot(Oi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const We=new b,Ir=new ft;let hp=0;class Xn extends Li{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=D0,this.updateRanges=[],this.gpuType=Dn,this.version=0,this._normalizationScale=t!==void 0?cc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ir.fromBufferAttribute(this,e),Ir.applyMatrix3(t),this.setXY(e,Ir.x,Ir.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yf(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ef(t,this.array)}}class Af extends Xn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Rf extends Xn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class he extends Xn{constructor(t,e,i){super(new Float32Array(t),e,i)}}const up=new en,Os=new b,da=new b;class Ps{constructor(t=new b,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):up.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);const e=Os.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Os,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(da.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(da)),this.expandByPoint(Os.copy(t.center).sub(da))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let fp=0;const Cn=new $t,pa=new He,us=new b,Tn=new en,Fs=new en,je=new b;class De extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(L0(t)?Rf:Af)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new oe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,i){return Cn.makeTranslation(t,e,i),this.applyMatrix4(Cn),this}scale(t,e,i){return Cn.makeScale(t,e,i),this.applyMatrix4(Cn),this}lookAt(t){return pa.lookAt(t),pa.updateMatrix(),this.applyMatrix4(pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new he(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new en);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(t){const i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Fs.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(Tn.min,Fs.min),Tn.expandByPoint(je),je.addVectors(Tn.max,Fs.max),Tn.expandByPoint(je)):(Tn.expandByPoint(Fs.min),Tn.expandByPoint(Fs.max))}Tn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)je.fromBufferAttribute(a,l),c&&(us.fromBufferAttribute(t,l),je.add(us)),s=Math.max(s,i.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Xn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],c=[],l=new Uint8Array(i.count);for(let D=0;D<i.count;D++)a[D]=new b,c[D]=new b;const h=new b,d=new b,u=new b,f=new ft,p=new ft,_=new ft,m=new b,g=new b;function x(D,R,I){l[D]=l[R]=l[I]=1,h.fromBufferAttribute(i,D),d.fromBufferAttribute(i,R),u.fromBufferAttribute(i,I),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,I),d.sub(h),u.sub(h),p.sub(f),_.sub(f);const O=1/(p.x*_.y-_.x*p.y);isFinite(O)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(O),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(O),a[D].add(m),a[R].add(m),a[I].add(m),c[D].add(g),c[R].add(g),c[I].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let D=0,R=S.length;D<R;++D){const I=S[D],O=I.start,G=I.count;for(let U=O,N=O+G;U<N;U+=3)x(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const v=new b,T=new b,w=new b,M=new b;function E(D){w.fromBufferAttribute(s,D),M.copy(w);const R=a[D];v.copy(R),v.sub(w.multiplyScalar(w.dot(R))).normalize(),T.crossVectors(M,R);const O=T.dot(c[D])<0?-1:1;o.setXYZW(D,v.x,v.y,v.z,O)}for(let D=0,R=i.count;D<R;++D)l[D]&&E(D);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Xn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new b,r=new b,o=new b,a=new b,c=new b,l=new b,h=new b,d=new b;if(t)for(let u=0,f=t.count;u<f;u+=3){const p=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let f=0,p=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let g=0;g<h;g++)u[p++]=l[f++]}return new Xn(u,h,d)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new De,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ma=new b,dp=new b,pp=new oe;class Kn{constructor(t=new b(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=ma.subVectors(i,e).cross(dp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(ma),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||pp.getNormalMatrix(t),s=this.coplanarPoint(ma).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let mp=0;class es extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=$s,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=of,this.blendDst=af,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=w0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jo,this.stencilZFail=Jo,this.stencilZPass=Jo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Kn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ft().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const ui=new b,ga=new b,Nr=new b,Ur=new b;class gr{constructor(t=new b,e=new b(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ga.copy(t).add(e).multiplyScalar(.5),Nr.copy(e).sub(t).normalize(),Ur.copy(this.origin).sub(ga);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Nr),a=Ur.dot(this.direction),c=-Ur.dot(Nr),l=Ur.lengthSq(),h=Math.abs(1-o*o);let d,u,f,p;if(h>0)if(d=o*c-a,u=o*a-c,p=r*h,d>=0)if(u>=-p)if(u<=p){const _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=p?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ga).addScaledVector(Nr,u),f}intersectSphere(t,e){if(t.radius<0)return null;ui.subVectors(t.center,this.origin);const i=ui.dot(this.direction),s=ui.dot(ui)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,i,s,r){const o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=i.x-o.x,x=i.y-o.y,S=i.z-o.z,v=Math.abs(c),T=Math.abs(l),w=Math.abs(h);let M,E,D,R,I,O,G,U,N,H,V,rt;if(v>=T&&v>=w?(D=c,O=d,N=p,rt=g,c>=0?(M=l,E=h,R=u,I=f,G=_,U=m,H=x,V=S):(M=h,E=l,R=f,I=u,G=m,U=_,H=S,V=x)):T>=w?(D=l,O=u,N=_,rt=x,l>=0?(M=h,E=c,R=f,I=d,G=m,U=p,H=S,V=g):(M=c,E=h,R=d,I=f,G=p,U=m,H=g,V=S)):(D=h,O=f,N=m,rt=S,h>=0?(M=c,E=l,R=d,I=u,G=p,U=_,H=g,V=x):(M=l,E=c,R=u,I=d,G=_,U=p,H=x,V=g)),D===0)return null;const P=M/D,k=E/D,W=1/D,ot=R-P*O,xt=I-k*O,Y=G-P*N,it=U-k*N,ht=H-P*rt,Ct=V-k*rt,gt=ht*it-Ct*Y,Ut=ot*Ct-xt*ht,Nt=Y*xt-it*ot;if(s){if(gt<0||Ut<0||Nt<0)return null}else if((gt<0||Ut<0||Nt<0)&&(gt>0||Ut>0||Nt>0))return null;const Ft=gt+Ut+Nt;if(Ft===0)return null;const Yt=W*(gt*O+Ut*N+Nt*rt);return(Ft>0?Yt<0:Yt>0)?null:this.at(Yt/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _r extends es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.combine=lf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const fh=new $t,Fi=new gr,Or=new Ps,dh=new b,Fr=new b,zr=new b,Br=new b,_a=new b,kr=new b,ph=new b,Hr=new b;let Ce=class extends He{constructor(t=new De,e=new _r){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){kr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(_a.fromBufferAttribute(d,t),o?kr.addScaledVector(_a,h):kr.addScaledVector(_a.sub(e),h))}e.add(kr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Or.copy(i.boundingSphere),Or.applyMatrix4(r),Fi.copy(t.ray).recast(t.near),!(Or.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(Or,dh)===null||Fi.origin.distanceToSquared(dh)>(t.far-t.near)**2))&&(fh.copy(r).invert(),Fi.copy(t.ray).applyMatrix4(fh),!(i.boundingBox!==null&&Fi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){const m=u[p],g=o[m.materialIndex],x=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,T=S;v<T;v+=3){const w=a.getX(v),M=a.getX(v+1),E=a.getX(v+2);s=Gr(this,g,t,i,l,h,d,w,M,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){const x=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);s=Gr(this,o,t,i,l,h,d,x,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){const m=u[p],g=o[m.materialIndex],x=Math.max(m.start,f.start),S=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,T=S;v<T;v+=3){const w=v,M=v+1,E=v+2;s=Gr(this,g,t,i,l,h,d,w,M,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){const x=m,S=m+1,v=m+2;s=Gr(this,o,t,i,l,h,d,x,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function gp(n,t,e,i,s,r,o,a){let c;if(t.side===_n?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Yi,a),c===null)return null;Hr.copy(a),Hr.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Hr);return l<e.near||l>e.far?null:{distance:l,point:Hr.clone(),object:n}}function Gr(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Fr),n.getVertexPosition(c,zr),n.getVertexPosition(l,Br);const h=gp(n,t,e,i,Fr,zr,Br,ph);if(h){const d=new b;Pn.getBarycoord(ph,Fr,zr,Br,d),s&&(h.uv=Pn.getInterpolatedAttribute(s,a,c,l,d,new ft)),r&&(h.uv1=Pn.getInterpolatedAttribute(r,a,c,l,d,new ft)),o&&(h.normal=Pn.getInterpolatedAttribute(o,a,c,l,d,new b),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new b,materialIndex:0};Pn.getNormal(Fr,zr,Br,u.normal),h.face=u,h.barycoord=d}return h}class dc extends xn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Ve,h=Ve,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const zi=new Ps,_p=new ft(.5,.5),Vr=new b;class hr{constructor(t=new Kn,e=new Kn,i=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Gn,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],x=r[12],S=r[13],v=r[14],T=r[15];if(s[0].setComponents(l-o,f-h,g-p,T-x).normalize(),s[1].setComponents(l+o,f+h,g+p,T+x).normalize(),s[2].setComponents(l+a,f+d,g+_,T+S).normalize(),s[3].setComponents(l-a,f-d,g-_,T-S).normalize(),i)s[4].setComponents(c,u,m,v).normalize(),s[5].setComponents(l-c,f-u,g-m,T-v).normalize();else if(s[4].setComponents(l-c,f-u,g-m,T-v).normalize(),e===Gn)s[5].setComponents(l+c,f+u,g+m,T+v).normalize();else if(e===cr)s[5].setComponents(c,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){zi.center.set(0,0,0);const e=_p.distanceTo(t.center);return zi.radius=.7071067811865476+e,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Vr.x=s.normal.x>0?t.max.x:t.min.x,Vr.y=s.normal.y>0?t.max.y:t.min.y,Vr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const mh=new $t;class pc{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];mh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new hr),i[s].setFromProjectionMatrix(mh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new hr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new pc().copy(this)}}class Bo extends es{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const wo=new b,To=new b,gh=new $t,zs=new gr,Wr=new Ps,xa=new b,_h=new b;class xp extends He{constructor(t=new De,e=new Bo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)wo.fromBufferAttribute(e,s-1),To.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=wo.distanceTo(To);t.setAttribute("lineDistance",new he(i,1))}else ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wr.copy(i.boundingSphere),Wr.applyMatrix4(s),Wr.radius+=r,t.ray.intersectsSphere(Wr)===!1)return;gh.copy(s).invert(),zs.copy(t.ray).applyMatrix4(gh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=l){const g=h.getX(_),x=h.getX(_+1),S=Xr(this,t,zs,c,g,x,_);S&&e.push(S)}if(this.isLineLoop){const _=h.getX(p-1),m=h.getX(f),g=Xr(this,t,zs,c,_,m,p-1);g&&e.push(g)}}else{const f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=l){const g=Xr(this,t,zs,c,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){const _=Xr(this,t,zs,c,p-1,f,p-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Xr(n,t,e,i,s,r,o){const a=n.geometry.attributes.position;if(wo.fromBufferAttribute(a,s),To.fromBufferAttribute(a,r),e.distanceSqToSegment(wo,To,xa,_h)>i)return;xa.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(xa);if(!(l<t.near||l>t.far))return{distance:l,point:_h.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const xh=new b,vh=new b;class xr extends xp{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)xh.fromBufferAttribute(e,s),vh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+xh.distanceTo(vh);t.setAttribute("lineDistance",new he(i,1))}else ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Cf extends xn{constructor(t=[],e=bs,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class $i extends xn{constructor(t,e,i=ti,s,r,o,a=Ve,c=Ve,l,h=Pi,d=1){if(h!==Pi&&h!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Pf extends $i{constructor(t,e=ti,i=bs,s,r,o=Ve,a=Ve,c,l=Pi){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Df extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class _i extends De{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(d,2));function p(_,m,g,x,S,v,T,w,M,E,D){const R=v/M,I=T/E,O=v/2,G=T/2,U=w/2,N=M+1,H=E+1;let V=0,rt=0;const P=new b;for(let k=0;k<H;k++){const W=k*I-G;for(let ot=0;ot<N;ot++){const xt=ot*R-O;P[_]=xt*x,P[m]=W*S,P[g]=U,l.push(P.x,P.y,P.z),P[_]=0,P[m]=0,P[g]=w>0?1:-1,h.push(P.x,P.y,P.z),d.push(ot/M),d.push(1-k/E),V+=1}}for(let k=0;k<E;k++)for(let W=0;W<M;W++){const ot=u+W+N*k,xt=u+W+N*(k+1),Y=u+(W+1)+N*(k+1),it=u+(W+1)+N*k;c.push(ot,xt,it),c.push(xt,Y,it),rt+=6}a.addGroup(f,rt,D),f+=rt,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class mc extends De{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,p=i*2+r,_=s+1,m=new b,g=new b;for(let x=0;x<=p;x++){let S=0,v=0,T=0,w=0;if(x<=i){const D=x/i,R=D*Math.PI/2;v=-h-t*Math.cos(R),T=t*Math.sin(R),w=-t*Math.cos(R),S=D*d}else if(x<=i+r){const D=(x-i)/r;v=-h+D*e,T=t,w=0,S=d+D*u}else{const D=(x-i-r)/i,R=D*Math.PI/2;v=h+t*Math.sin(R),T=t*Math.cos(R),w=t*Math.sin(R),S=d+u+D*d}const M=Math.max(0,Math.min(1,S/f));let E=0;x===0?E=.5/s:x===p&&(E=-.5/s);for(let D=0;D<=s;D++){const R=D/s,I=R*Math.PI*2,O=Math.sin(I),G=Math.cos(I);g.x=-T*G,g.y=v,g.z=T*O,a.push(g.x,g.y,g.z),m.set(-T*G,w,T*O),m.normalize(),c.push(m.x,m.y,m.z),l.push(R+E,M)}if(x>0){const D=(x-1)*_;for(let R=0;R<s;R++){const I=D+R,O=D+R+1,G=x*_+R,U=x*_+R+1;o.push(I,O,G),o.push(O,U,G)}}}this.setIndex(o),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mc(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Qn extends De{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let p=0;const _=[],m=i/2;let g=0;x(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(f,2));function x(){const v=new b,T=new b;let w=0;const M=(e-t)/i;for(let E=0;E<=r;E++){const D=[],R=E/r,I=R*(e-t)+t;for(let O=0;O<=s;O++){const G=O/s,U=G*c+a,N=Math.sin(U),H=Math.cos(U);T.x=I*N,T.y=-R*i+m,T.z=I*H,d.push(T.x,T.y,T.z),v.set(N,M,H).normalize(),u.push(v.x,v.y,v.z),f.push(G,1-R),D.push(p++)}_.push(D)}for(let E=0;E<s;E++)for(let D=0;D<r;D++){const R=_[D][E],I=_[D+1][E],O=_[D+1][E+1],G=_[D][E+1];(t>0||D!==0)&&(h.push(R,I,G),w+=3),(e>0||D!==r-1)&&(h.push(I,O,G),w+=3)}l.addGroup(g,w,0),g+=w}function S(v){const T=p,w=new ft,M=new b;let E=0;const D=v===!0?t:e,R=v===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,m*R,0),u.push(0,R,0),f.push(.5,.5),p++;const I=p;for(let O=0;O<=s;O++){const U=O/s*c+a,N=Math.cos(U),H=Math.sin(U);M.x=D*H,M.y=m*R,M.z=D*N,d.push(M.x,M.y,M.z),u.push(0,R,0),w.x=N*.5+.5,w.y=H*.5*R+.5,f.push(w.x,w.y),p++}for(let O=0;O<s;O++){const G=T+O,U=I+O;v===!0?h.push(U,U+1,G):h.push(U+1,U,G),E+=3}l.addGroup(g,E,v===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ri extends Qn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ri(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class vr extends De{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const S=new b,v=new b,T=new b;for(let w=0;w<e.length;w+=3)f(e[w+0],S),f(e[w+1],v),f(e[w+2],T),c(S,v,T,x)}function c(x,S,v,T){const w=T+1,M=[];for(let E=0;E<=w;E++){M[E]=[];const D=x.clone().lerp(v,E/w),R=S.clone().lerp(v,E/w),I=w-E;for(let O=0;O<=I;O++)O===0&&E===w?M[E][O]=D:M[E][O]=D.clone().lerp(R,O/I)}for(let E=0;E<w;E++)for(let D=0;D<2*(w-E)-1;D++){const R=Math.floor(D/2);D%2===0?(u(M[E][R+1]),u(M[E+1][R]),u(M[E][R])):(u(M[E][R+1]),u(M[E+1][R+1]),u(M[E+1][R]))}}function l(x){const S=new b;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(x),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){const x=new b;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];const v=m(x)/2/Math.PI+.5,T=g(x)/Math.PI+.5;o.push(v,1-T)}p(),d()}function d(){for(let x=0;x<o.length;x+=6){const S=o[x+0],v=o[x+2],T=o[x+4],w=Math.max(S,v,T),M=Math.min(S,v,T);w>.9&&M<.1&&(S<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),T<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,S){const v=x*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function p(){const x=new b,S=new b,v=new b,T=new b,w=new ft,M=new ft,E=new ft;for(let D=0,R=0;D<r.length;D+=9,R+=6){x.set(r[D+0],r[D+1],r[D+2]),S.set(r[D+3],r[D+4],r[D+5]),v.set(r[D+6],r[D+7],r[D+8]),w.set(o[R+0],o[R+1]),M.set(o[R+2],o[R+3]),E.set(o[R+4],o[R+5]),T.copy(x).add(S).add(v).divideScalar(3);const I=m(T);_(w,R+0,x,I),_(M,R+2,S,I),_(E,R+4,v,I)}}function _(x,S,v,T){T<0&&x.x===1&&(o[S]=x.x-1),v.x===0&&v.z===0&&(o[S]=T/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vr(t.vertices,t.indices,t.radius,t.detail)}}class ei{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const h=i[s],u=i[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ft:new b);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new b,s=[],r=[],o=[],a=new b,c=new $t;for(let f=0;f<=t;f++){const p=f/t;s[f]=this.getTangentAt(p,new b)}r[0]=new b,o[0]=new b;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(me(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(me(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class gc extends ei{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ft){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class vp extends gc{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function _c(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const Mh=new b,Sh=new b,va=new _c,Ma=new _c,Sa=new _c;class xc extends ei{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new b){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Sh.subVectors(s[0],s[1]).add(s[0]),l=Sh);const d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Mh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Mh),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),va.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,p,_,m),Ma.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,p,_,m),Sa.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(va.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Ma.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Sa.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return i.set(va.calc(c),Ma.calc(c),Sa.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new b().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function yh(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Mp(n,t){const e=1-n;return e*e*t}function Sp(n,t){return 2*(1-n)*n*t}function yp(n,t){return n*n*t}function js(n,t,e,i){return Mp(n,t)+Sp(n,e)+yp(n,i)}function Ep(n,t){const e=1-n;return e*e*e*t}function bp(n,t){const e=1-n;return 3*e*e*n*t}function wp(n,t){return 3*(1-n)*n*n*t}function Tp(n,t){return n*n*n*t}function tr(n,t,e,i,s){return Ep(n,t)+bp(n,e)+wp(n,i)+Tp(n,s)}class Lf extends ei{constructor(t=new ft,e=new ft,i=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ft){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(tr(t,s.x,r.x,o.x,a.x),tr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ap extends ei{constructor(t=new b,e=new b,i=new b,s=new b){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new b){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(tr(t,s.x,r.x,o.x,a.x),tr(t,s.y,r.y,o.y,a.y),tr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class If extends ei{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rp extends ei{constructor(t=new b,e=new b){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new b){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new b){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nf extends ei{constructor(t=new ft,e=new ft,i=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ft){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(js(t,s.x,r.x,o.x),js(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cp extends ei{constructor(t=new b,e=new b,i=new b){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new b){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(js(t,s.x,r.x,o.x),js(t,s.y,r.y,o.y),js(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Uf extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(yh(a,c.x,l.x,h.x,d.x),yh(a,c.y,l.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ft().fromArray(s))}return this}}var Al=Object.freeze({__proto__:null,ArcCurve:vp,CatmullRomCurve3:xc,CubicBezierCurve:Lf,CubicBezierCurve3:Ap,EllipseCurve:gc,LineCurve:If,LineCurve3:Rp,QuadraticBezierCurve:Nf,QuadraticBezierCurve3:Cp,SplineCurve:Uf});class Pp extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Al[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Al[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Eh extends Pp{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new If(this.currentPoint.clone(),new ft(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new Nf(this.currentPoint.clone(),new ft(t,e),new ft(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new Lf(this.currentPoint.clone(),new ft(t,e),new ft(i,s),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Uf(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){const l=new gc(t,e,i,s,r,o,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Of extends Eh{constructor(t){super(t),this.uuid=ts(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Eh().fromJSON(s))}return this}}function Dp(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Ff(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Op(n,t,r,e)),n.length>80*e){a=n[0],c=n[1];let h=a,d=c;for(let u=e;u<s;u+=e){const f=n[u],p=n[u+1];f<a&&(a=f),p<c&&(c=p),f>h&&(h=f),p>d&&(d=p)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return ur(r,o,e,a,c,l,0),o}function Ff(n,t,e,i,s){let r;if(s===qp(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=bh(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=bh(o/i|0,n[o],n[o+1],r);return r&&As(r,r.next)&&(dr(r),r=r.next),r}function Ji(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(As(e,e.next)||ke(e.prev,e,e.next)===0)){if(dr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ur(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Hp(n,i,s,r);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?Ip(n,i,s,r):Lp(n)){t.push(c.i,n.i,l.i),dr(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Np(Ji(n),t),ur(n,t,e,i,s,r,2)):o===2&&Up(n,t,e,i,s,r):ur(Ji(n),t,e,i,s,r,1);break}}}function Lp(n){const t=n.prev,e=n,i=n.next;if(ke(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),d=Math.min(a,c,l),u=Math.max(s,r,o),f=Math.max(a,c,l);let p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Ws(s,a,r,c,o,l,p.x,p.y)&&ke(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ip(n,t,e,i){const s=n.prev,r=n,o=n.next;if(ke(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,c,l),p=Math.min(h,d,u),_=Math.max(a,c,l),m=Math.max(h,d,u),g=Rl(f,p,t,e,i),x=Rl(_,m,t,e,i);let S=n.prevZ,v=n.nextZ;for(;S&&S.z>=g&&v&&v.z<=x;){if(S.x>=f&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&Ws(a,h,c,d,l,u,S.x,S.y)&&ke(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=f&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Ws(a,h,c,d,l,u,v.x,v.y)&&ke(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=g;){if(S.x>=f&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&Ws(a,h,c,d,l,u,S.x,S.y)&&ke(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=x;){if(v.x>=f&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Ws(a,h,c,d,l,u,v.x,v.y)&&ke(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Np(n,t){let e=n;do{const i=e.prev,s=e.next.next;!As(i,s)&&Bf(i,e,e.next,s)&&fr(i,s)&&fr(s,i)&&(t.push(i.i,e.i,s.i),dr(e),dr(e.next),e=n=s),e=e.next}while(e!==n);return Ji(e)}function Up(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Wp(o,a)){let c=kf(o,a);o=Ji(o,o.next),c=Ji(c,c.next),ur(o,t,e,i,s,r,0),ur(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Op(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Ff(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Vp(l))}s.sort(Fp);for(let r=0;r<s.length;r++)e=zp(s[r],e);return e}function Fp(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function zp(n,t){const e=Bp(n,t);if(!e)return t;const i=kf(e,n);return Ji(i,i.next),Ji(e,e.next)}function Bp(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(As(n,e))return e;do{if(As(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&zf(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){const d=Math.abs(s-e.y)/(i-e.x);fr(e,n)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&kp(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function kp(n,t){return ke(n.prev,n,t.prev)<0&&ke(t.next,n,n.next)<0}function Hp(n,t,e,i){let s=n;do s.z===0&&(s.z=Rl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Gp(s)}function Gp(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Rl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Vp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function zf(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Ws(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&zf(n,t,e,i,s,r,o,a)}function Wp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Xp(n,t)&&(fr(n,t)&&fr(t,n)&&Yp(n,t)&&(ke(n.prev,n,t.prev)||ke(n,t.prev,t))||As(n,t)&&ke(n.prev,n,n.next)>0&&ke(t.prev,t,t.next)>0)}function ke(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function As(n,t){return n.x===t.x&&n.y===t.y}function Bf(n,t,e,i){const s=qr(ke(n,t,e)),r=qr(ke(n,t,i)),o=qr(ke(e,i,n)),a=qr(ke(e,i,t));return!!(s!==r&&o!==a||s===0&&Yr(n,e,t)||r===0&&Yr(n,i,t)||o===0&&Yr(e,n,i)||a===0&&Yr(e,t,i))}function Yr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function qr(n){return n>0?1:n<0?-1:0}function Xp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Bf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function fr(n,t){return ke(n.prev,n,n.next)<0?ke(n,t,n.next)>=0&&ke(n,n.prev,t)>=0:ke(n,t,n.prev)<0||ke(n,n.next,t)<0}function Yp(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function kf(n,t){const e=Cl(n.i,n.x,n.y),i=Cl(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function bh(n,t,e,i){const s=Cl(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function dr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Cl(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qp(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class Zp{static triangulate(t,e,i=2){return Dp(t,e,i)}}class pi{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return pi.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];wh(t),Th(i,t);let o=t.length;e.forEach(wh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Th(i,e[c]);const a=Zp.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function wh(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Th(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class vc extends De{constructor(t=new Of([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Kp;let S,v=!1,T,w,M,E;if(g){S=g.getSpacedPoints(h),v=!0,u=!1;const J=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,J),w=new b,M=new b,E=new b}u||(m=0,f=0,p=0,_=0);const D=a.extractPoints(l);let R=D.shape;const I=D.holes;if(!pi.isClockWise(R)){R=R.reverse();for(let J=0,dt=I.length;J<dt;J++){const pt=I[J];pi.isClockWise(pt)&&(I[J]=pt.reverse())}}function G(J){const pt=10000000000000001e-36;let bt=J[0];for(let yt=1;yt<=J.length;yt++){const Jt=yt%J.length,zt=J[Jt],re=zt.x-bt.x,ae=zt.y-bt.y,xe=re*re+ae*ae,L=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(bt.x),Math.abs(bt.y)),ut=pt*L*L;if(xe<=ut){J.splice(Jt,1),yt--;continue}bt=zt}}G(R),I.forEach(G);const U=I.length,N=R;for(let J=0;J<U;J++){const dt=I[J];R=R.concat(dt)}function H(J,dt,pt){return dt||ye("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(dt,pt)}const V=R.length;function rt(J,dt,pt){let bt,yt,Jt;const zt=J.x-dt.x,re=J.y-dt.y,ae=pt.x-J.x,xe=pt.y-J.y,L=zt*zt+re*re,ut=zt*xe-re*ae;if(Math.abs(ut)>Number.EPSILON){const St=Math.sqrt(L),qt=Math.sqrt(ae*ae+xe*xe),at=dt.x-re/St,Kt=dt.y+zt/St,Tt=pt.x-xe/qt,At=pt.y+ae/qt,C=((Tt-at)*xe-(At-Kt)*ae)/(zt*xe-re*ae);bt=at+zt*C-J.x,yt=Kt+re*C-J.y;const y=bt*bt+yt*yt;if(y<=2)return new ft(bt,yt);Jt=Math.sqrt(y/2)}else{let St=!1;zt>Number.EPSILON?ae>Number.EPSILON&&(St=!0):zt<-Number.EPSILON?ae<-Number.EPSILON&&(St=!0):Math.sign(re)===Math.sign(xe)&&(St=!0),St?(bt=-re,yt=zt,Jt=Math.sqrt(L)):(bt=zt,yt=re,Jt=Math.sqrt(L/2))}return new ft(bt/Jt,yt/Jt)}const P=[];for(let J=0,dt=N.length,pt=dt-1,bt=J+1;J<dt;J++,pt++,bt++)pt===dt&&(pt=0),bt===dt&&(bt=0),P[J]=rt(N[J],N[pt],N[bt]);const k=[];let W,ot=P.concat();for(let J=0,dt=U;J<dt;J++){const pt=I[J];W=[];for(let bt=0,yt=pt.length,Jt=yt-1,zt=bt+1;bt<yt;bt++,Jt++,zt++)Jt===yt&&(Jt=0),zt===yt&&(zt=0),W[bt]=rt(pt[bt],pt[Jt],pt[zt]);k.push(W),ot=ot.concat(W)}let xt;if(m===0)xt=pi.triangulateShape(N,I);else{const J=[],dt=[];for(let pt=0;pt<m;pt++){const bt=pt/m,yt=f*Math.cos(bt*Math.PI/2),Jt=p*Math.sin(bt*Math.PI/2)+_;for(let zt=0,re=N.length;zt<re;zt++){const ae=H(N[zt],P[zt],Jt);Ut(ae.x,ae.y,-yt),bt===0&&J.push(ae)}for(let zt=0,re=U;zt<re;zt++){const ae=I[zt];W=k[zt];const xe=[];for(let L=0,ut=ae.length;L<ut;L++){const St=H(ae[L],W[L],Jt);Ut(St.x,St.y,-yt),bt===0&&xe.push(St)}bt===0&&dt.push(xe)}}xt=pi.triangulateShape(J,dt)}const Y=xt.length,it=p+_;for(let J=0;J<V;J++){const dt=u?H(R[J],ot[J],it):R[J];v?(M.copy(T.normals[0]).multiplyScalar(dt.x),w.copy(T.binormals[0]).multiplyScalar(dt.y),E.copy(S[0]).add(M).add(w),Ut(E.x,E.y,E.z)):Ut(dt.x,dt.y,0)}for(let J=1;J<=h;J++)for(let dt=0;dt<V;dt++){const pt=u?H(R[dt],ot[dt],it):R[dt];v?(M.copy(T.normals[J]).multiplyScalar(pt.x),w.copy(T.binormals[J]).multiplyScalar(pt.y),E.copy(S[J]).add(M).add(w),Ut(E.x,E.y,E.z)):Ut(pt.x,pt.y,d/h*J)}for(let J=m-1;J>=0;J--){const dt=J/m,pt=f*Math.cos(dt*Math.PI/2),bt=p*Math.sin(dt*Math.PI/2)+_;for(let yt=0,Jt=N.length;yt<Jt;yt++){const zt=H(N[yt],P[yt],bt);Ut(zt.x,zt.y,d+pt)}for(let yt=0,Jt=I.length;yt<Jt;yt++){const zt=I[yt];W=k[yt];for(let re=0,ae=zt.length;re<ae;re++){const xe=H(zt[re],W[re],bt);v?Ut(xe.x,xe.y+S[h-1].y,S[h-1].x+pt):Ut(xe.x,xe.y,d+pt)}}}ht(),Ct();function ht(){const J=s.length/3;if(u){let dt=0,pt=V*dt;for(let bt=0;bt<Y;bt++){const yt=xt[bt];Nt(yt[2]+pt,yt[1]+pt,yt[0]+pt)}dt=h+m*2,pt=V*dt;for(let bt=0;bt<Y;bt++){const yt=xt[bt];Nt(yt[0]+pt,yt[1]+pt,yt[2]+pt)}}else{for(let dt=0;dt<Y;dt++){const pt=xt[dt];Nt(pt[2],pt[1],pt[0])}for(let dt=0;dt<Y;dt++){const pt=xt[dt];Nt(pt[0]+V*h,pt[1]+V*h,pt[2]+V*h)}}i.addGroup(J,s.length/3-J,0)}function Ct(){const J=s.length/3;let dt=0;gt(N,dt),dt+=N.length;for(let pt=0,bt=I.length;pt<bt;pt++){const yt=I[pt];gt(yt,dt),dt+=yt.length}i.addGroup(J,s.length/3-J,1)}function gt(J,dt){let pt=J.length;for(;--pt>=0;){const bt=pt;let yt=pt-1;yt<0&&(yt=J.length-1);for(let Jt=0,zt=h+m*2;Jt<zt;Jt++){const re=V*Jt,ae=V*(Jt+1),xe=dt+bt+re,L=dt+yt+re,ut=dt+yt+ae,St=dt+bt+ae;Ft(xe,L,ut,St)}}}function Ut(J,dt,pt){c.push(J),c.push(dt),c.push(pt)}function Nt(J,dt,pt){Yt(J),Yt(dt),Yt(pt);const bt=s.length/3,yt=x.generateTopUV(i,s,bt-3,bt-2,bt-1);Qt(yt[0]),Qt(yt[1]),Qt(yt[2])}function Ft(J,dt,pt,bt){Yt(J),Yt(dt),Yt(bt),Yt(dt),Yt(pt),Yt(bt);const yt=s.length/3,Jt=x.generateSideWallUV(i,s,yt-6,yt-3,yt-2,yt-1);Qt(Jt[0]),Qt(Jt[1]),Qt(Jt[3]),Qt(Jt[1]),Qt(Jt[2]),Qt(Jt[3])}function Yt(J){s.push(c[J*3+0]),s.push(c[J*3+1]),s.push(c[J*3+2])}function Qt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return $p(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Al[s.type]().fromJSON(s)),new vc(i,t.options)}}const Kp={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new ft(r,o),new ft(a,c),new ft(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ft(o,1-c),new ft(l,1-d),new ft(u,1-p),new ft(_,1-g)]:[new ft(a,1-c),new ft(h,1-d),new ft(f,1-p),new ft(m,1-g)]}};function $p(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Mc extends vr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Mc(t.radius,t.detail)}}class ko extends De{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=me(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,d=new b,u=new ft,f=new b,p=new b,_=new b;let m=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-m,f.z=g*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:m=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(p)}for(let x=0;x<=e;x++){const S=i+x*h*s,v=Math.sin(S),T=Math.cos(S);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*v,d.y=t[w].y,d.z=t[w].x*T,o.push(d.x,d.y,d.z),u.x=x/e,u.y=w/(t.length-1),a.push(u.x,u.y);const M=c[3*w+0]*v,E=c[3*w+1],D=c[3*w+0]*T;l.push(M,E,D)}}for(let x=0;x<e;x++)for(let S=0;S<t.length-1;S++){const v=S+x*t.length,T=v,w=v+t.length,M=v+t.length+1,E=v+1;r.push(T,w,E),r.push(M,E,w)}this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("uv",new he(a,2)),this.setAttribute("normal",new he(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ko(t.points,t.segments,t.phiStart,t.phiLength)}}class Sc extends vr{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Sc(t.radius,t.detail)}}class Mr extends De{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){const x=g*u-o;for(let S=0;S<l;S++){const v=S*d-r;p.push(v,-x,0),_.push(0,0,1),m.push(S/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<a;x++){const S=x+l*g,v=x+l*(g+1),T=x+1+l*(g+1),w=x+1+l*g;f.push(S,v,w),f.push(v,T,w)}this.setIndex(f),this.setAttribute("position",new he(p,3)),this.setAttribute("normal",new he(_,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mr(t.width,t.height,t.widthSegments,t.heightSegments)}}class yc extends De{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let d=t;const u=(e-t)/s,f=new b,p=new ft;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const g=r+m/i*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let _=0;_<s;_++){const m=_*(i+1);for(let g=0;g<i;g++){const x=g+m,S=x,v=x+i+1,T=x+i+2,w=x+1;a.push(S,v,w),a.push(v,T,w)}}this.setIndex(a),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class En extends De{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new b,u=new b,f=[],p=[],_=[],m=[];for(let g=0;g<=i;g++){const x=[],S=g/i,v=o+S*a,T=t*Math.cos(v),w=Math.sqrt(t*t-T*T);let M=0;g===0&&o===0?M=.5/e:g===i&&c===Math.PI&&(M=-.5/e);for(let E=0;E<=e;E++){const D=E/e,R=s+D*r;d.x=-w*Math.cos(R),d.y=T,d.z=w*Math.sin(R),p.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(D+M,1-S),x.push(l++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<e;x++){const S=h[g][x+1],v=h[g][x],T=h[g+1][x],w=h[g+1][x+1];(g!==0||o>0)&&f.push(S,v,w),(g!==i-1||c<Math.PI)&&f.push(v,T,w)}this.setIndex(f),this.setAttribute("position",new he(p,3)),this.setAttribute("normal",new he(_,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ec extends vr{constructor(t=1,e=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ec(t.radius,t.detail)}}class Wn extends De{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const c=[],l=[],h=[],d=[],u=new b,f=new b,p=new b;for(let _=0;_<=i;_++){const m=o+_/i*a;for(let g=0;g<=s;g++){const x=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),l.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/s),d.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){const g=(s+1)*_+m-1,x=(s+1)*(_-1)+m-1,S=(s+1)*(_-1)+m,v=(s+1)*_+m;c.push(g,x,v),c.push(x,S,v)}this.setIndex(c),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Rs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(Ah(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Ah(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function pn(n){const t={};for(let e=0;e<n.length;e++){const i=Rs(n[e]);for(const s in i)t[s]=i[s]}return t}function Ah(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Jp(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Hf(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}const wi={clone:Rs,merge:pn};var Qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class on extends es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qp,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=Jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ne().setHex(s.value);break;case"v2":this.uniforms[i].value=new ft().fromArray(s.value);break;case"v3":this.uniforms[i].value=new b().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[i].value=new oe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new $t().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Gf extends on{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class er extends es{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class tm extends er{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return me(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ss('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ss('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class em extends es{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class nm extends es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=E0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class im extends es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ds extends He{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Rh extends Ds{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const ya=new $t,Ch=new b,Ph=new b;class bc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Ch.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ch),Ph.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ph),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){ya.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ya,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===cr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(ya)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Zr=new b,Kr=new Ne,qn=new b;class Vf extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Zr,Kr,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zr,Kr,qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Zr,Kr,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zr,Kr,qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ei=new b,Dh=new ft,Lh=new ft;class Sn extends Vf{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ts*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,Dh,Lh),e.subVectors(Lh,Dh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Js*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class sm extends bc{constructor(){super(new Sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=Ts*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class wc extends Ds{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new sm}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class rm extends bc{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0}}class om extends Ds{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new rm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Ho extends Vf{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class am extends bc{constructor(){super(new Ho(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wf extends Ds{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new am}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const fs=-90,ds=1;class Ao extends He{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Sn(fs,ds,t,e);s.layers=this.layers,this.add(s);const r=new Sn(fs,ds,t,e);r.layers=this.layers,this.add(r);const o=new Sn(fs,ds,t,e);o.layers=this.layers,this.add(o);const a=new Sn(fs,ds,t,e);a.layers=this.layers,this.add(a);const c=new Sn(fs,ds,t,e);c.layers=this.layers,this.add(c);const l=new Sn(fs,ds,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Gn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===cr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class lm extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class cm{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=hm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function hm(){this._document.hidden===!1&&this.reset()}const Ih=new $t;class Ro{constructor(t,e,i=0,s=1/0){this.ray=new gr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new fc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ye("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ih.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ih),this}intersectObject(t,e=!0,i=[]){return Pl(t,this,i,e),i.sort(Nh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Pl(t[s],this,i,e);return i.sort(Nh),i}}function Nh(n,t){return n.distance-t.distance}function Pl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Pl(r[o],t,e,!0)}}class Uh{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=me(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(me(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class um extends Li{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Oh(n,t,e,i){const s=fm(i);switch(e){case pf:return n*t;case gf:return n*t/s.components*s.byteLength;case rc:return n*t/s.components*s.byteLength;case Ki:return n*t*2/s.components*s.byteLength;case oc:return n*t*2/s.components*s.byteLength;case mf:return n*t*3/s.components*s.byteLength;case Ln:return n*t*4/s.components*s.byteLength;case ac:return n*t*4/s.components*s.byteLength;case ao:case lo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case co:case ho:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ja:case ja:return Math.max(n,16)*Math.max(t,8)/4;case $a:case Qa:return Math.max(n,8)*Math.max(t,8)/2;case tl:case el:case il:case sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case nl:case Mo:case rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ll:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case cl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case hl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ul:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case fl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case dl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case pl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ml:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case gl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case _l:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case xl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case vl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ml:case Sl:case yl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case El:case bl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case So:case wl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fm(n){switch(n){case yn:case hf:return{byteLength:1,components:1};case lr:case uf:case fn:return{byteLength:2,components:1};case ic:case sc:return{byteLength:2,components:4};case ti:case nc:case Dn:return{byteLength:4,components:1};case ff:case df:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kl}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Xf(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function dm(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){const h=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){const p=d[u],_=d[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){const _=d[f];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mm=`#ifdef USE_ALPHAHASH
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
#endif`,gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mm=`#ifdef USE_AOMAP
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
#endif`,Sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ym=`#ifdef USE_BATCHING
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
#endif`,Em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Am=`#ifdef USE_IRIDESCENCE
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
#endif`,Rm=`#ifdef USE_BUMPMAP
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fm=`#define PI 3.141592653589793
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
} // validated`,zm=`vec3 transformedNormal = objectNormal;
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
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t1=`#ifdef USE_GRADIENTMAP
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
}`,e1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,r1=`#ifdef USE_ENVMAP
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
#endif`,o1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h1=`PhysicalMaterial material;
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
#endif`,u1=`uniform sampler2D dfgLUT;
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
}`,f1=`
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
#endif`,d1=`#if defined( RE_IndirectDiffuse )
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
#endif`,p1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,g1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E1=`#if defined( USE_POINTS_UV )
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
#endif`,b1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A1=`#if defined( USE_MORPHCOLORS )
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
#endif`,R1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C1=`#ifdef USE_MORPHTARGETS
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
#endif`,P1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O1=`#ifdef USE_NORMALMAP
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
#endif`,F1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q1=`float getShadowMask() {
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
}`,j1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pg=`uniform sampler2D t2D;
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`uniform float backgroundBlurriness;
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`#include <common>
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
}`,Mg=`#if DEPTH_PACKING == 3200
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
}`,Sg=`#define DISTANCE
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
}`,yg=`#define DISTANCE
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`uniform float scale;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#define LAMBERT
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
}`,Pg=`#define LAMBERT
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
}`,Dg=`#define MATCAP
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
}`,Lg=`#define MATCAP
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
}`,Ig=`#define NORMAL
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
}`,Ng=`#define NORMAL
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
}`,Ug=`#define PHONG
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
}`,Og=`#define PHONG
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
}`,Fg=`#define STANDARD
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
}`,zg=`#define STANDARD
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
}`,Bg=`#define TOON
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
}`,kg=`#define TOON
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
}`,Hg=`uniform float size;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Vg=`#include <common>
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
}`,Wg=`uniform vec3 color;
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
}`,Xg=`uniform float rotation;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:pm,alphahash_pars_fragment:mm,alphamap_fragment:gm,alphamap_pars_fragment:_m,alphatest_fragment:xm,alphatest_pars_fragment:vm,aomap_fragment:Mm,aomap_pars_fragment:Sm,batching_pars_vertex:ym,batching_vertex:Em,begin_vertex:bm,beginnormal_vertex:wm,bsdfs:Tm,iridescence_fragment:Am,bumpmap_pars_fragment:Rm,clipping_planes_fragment:Cm,clipping_planes_pars_fragment:Pm,clipping_planes_pars_vertex:Dm,clipping_planes_vertex:Lm,color_fragment:Im,color_pars_fragment:Nm,color_pars_vertex:Um,color_vertex:Om,common:Fm,defaultnormal_vertex:zm,displacementmap_pars_vertex:Bm,displacementmap_vertex:km,emissivemap_fragment:Hm,emissivemap_pars_fragment:Gm,colorspace_fragment:Vm,colorspace_pars_fragment:Wm,envmap_fragment:Xm,envmap_common_pars_fragment:Ym,envmap_pars_fragment:qm,envmap_pars_vertex:Zm,envmap_physical_pars_fragment:r1,envmap_vertex:Km,fog_vertex:$m,fog_pars_vertex:Jm,fog_fragment:Qm,fog_pars_fragment:jm,gradientmap_pars_fragment:t1,lightmap_pars_fragment:e1,lights_lambert_fragment:n1,lights_lambert_pars_fragment:i1,lights_pars_begin:s1,lights_toon_fragment:o1,lights_toon_pars_fragment:a1,lights_phong_fragment:l1,lights_phong_pars_fragment:c1,lights_physical_fragment:h1,lights_physical_pars_fragment:u1,lights_fragment_begin:f1,lights_fragment_maps:d1,lights_fragment_end:p1,lightprobes_pars_fragment:m1,logdepthbuf_fragment:g1,logdepthbuf_pars_fragment:_1,logdepthbuf_pars_vertex:x1,logdepthbuf_vertex:v1,map_fragment:M1,map_pars_fragment:S1,map_particle_fragment:y1,map_particle_pars_fragment:E1,metalnessmap_fragment:b1,metalnessmap_pars_fragment:w1,morphinstance_vertex:T1,morphcolor_vertex:A1,morphnormal_vertex:R1,morphtarget_pars_vertex:C1,morphtarget_vertex:P1,normal_fragment_begin:D1,normal_fragment_maps:L1,normal_pars_fragment:I1,normal_pars_vertex:N1,normal_vertex:U1,normalmap_pars_fragment:O1,clearcoat_normal_fragment_begin:F1,clearcoat_normal_fragment_maps:z1,clearcoat_pars_fragment:B1,iridescence_pars_fragment:k1,opaque_fragment:H1,packing:G1,premultiplied_alpha_fragment:V1,project_vertex:W1,dithering_fragment:X1,dithering_pars_fragment:Y1,roughnessmap_fragment:q1,roughnessmap_pars_fragment:Z1,shadowmap_pars_fragment:K1,shadowmap_pars_vertex:$1,shadowmap_vertex:J1,shadowmask_pars_fragment:Q1,skinbase_vertex:j1,skinning_pars_vertex:tg,skinning_vertex:eg,skinnormal_vertex:ng,specularmap_fragment:ig,specularmap_pars_fragment:sg,tonemapping_fragment:rg,tonemapping_pars_fragment:og,transmission_fragment:ag,transmission_pars_fragment:lg,uv_pars_fragment:cg,uv_pars_vertex:hg,uv_vertex:ug,worldpos_vertex:fg,background_vert:dg,background_frag:pg,backgroundCube_vert:mg,backgroundCube_frag:gg,cube_vert:_g,cube_frag:xg,depth_vert:vg,depth_frag:Mg,distance_vert:Sg,distance_frag:yg,equirect_vert:Eg,equirect_frag:bg,linedashed_vert:wg,linedashed_frag:Tg,meshbasic_vert:Ag,meshbasic_frag:Rg,meshlambert_vert:Cg,meshlambert_frag:Pg,meshmatcap_vert:Dg,meshmatcap_frag:Lg,meshnormal_vert:Ig,meshnormal_frag:Ng,meshphong_vert:Ug,meshphong_frag:Og,meshphysical_vert:Fg,meshphysical_frag:zg,meshtoon_vert:Bg,meshtoon_frag:kg,points_vert:Hg,points_frag:Gg,shadow_vert:Vg,shadow_frag:Wg,sprite_vert:Xg,sprite_frag:Yg},Bt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},$n={basic:{uniforms:pn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:pn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:pn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:pn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:pn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new ne(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:pn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:pn([Bt.points,Bt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:pn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:pn([Bt.common,Bt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:pn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:pn([Bt.sprite,Bt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:pn([Bt.common,Bt.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:pn([Bt.lights,Bt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};$n.physical={uniforms:pn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};const $r={r:0,b:0,g:0},qg=new $t,Yf=new oe;Yf.set(-1,0,0,0,1,0,0,0,1);function Zg(n,t,e,i,s,r){const o=new ne(0);let a=s===!0?0:1,c,l,h=null,d=0,u=null;function f(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){const v=x.backgroundBlurriness>0;S=t.get(S,v)}return S}function p(x){let S=!1;const v=f(x);v===null?m(o,a):v&&v.isColor&&(m(v,1),S=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(x,S){const v=f(S);v&&v.isCubeTexture?(l===void 0&&(l=new Ce(new _i(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Rs($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,w,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(qg.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Yf),l.material.toneMapped=Me.getTransfer(v.colorSpace)!==Ae,(h!==v||d!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ce(new Mr(2,2),new on({name:"BackgroundMaterial",uniforms:Rs($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Me.getTransfer(v.colorSpace)!==Ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,S){x.getRGB($r,Hf(n)),e.buffers.color.setClear($r.r,$r.g,$r.b,S,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,S=1){o.set(x),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:p,addToRenderList:_,dispose:g}}function Kg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,o=!1;function a(I,O,G,U,N){let H=!1;const V=d(I,U,G,O);r!==V&&(r=V,l(r.object)),H=f(I,U,G,N),H&&p(I,U,G,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,v(I,O,G,U),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return n.createVertexArray()}function l(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function d(I,O,G,U){const N=U.wireframe===!0;let H=i[O.id];H===void 0&&(H={},i[O.id]=H);const V=I.isInstancedMesh===!0?I.id:0;let rt=H[V];rt===void 0&&(rt={},H[V]=rt);let P=rt[G.id];P===void 0&&(P={},rt[G.id]=P);let k=P[N];return k===void 0&&(k=u(c()),P[N]=k),k}function u(I){const O=[],G=[],U=[];for(let N=0;N<e;N++)O[N]=0,G[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:G,attributeDivisors:U,object:I,attributes:{},index:null}}function f(I,O,G,U){const N=r.attributes,H=O.attributes;let V=0;const rt=G.getAttributes();for(const P in rt)if(rt[P].location>=0){const W=N[P];let ot=H[P];if(ot===void 0&&(P==="instanceMatrix"&&I.instanceMatrix&&(ot=I.instanceMatrix),P==="instanceColor"&&I.instanceColor&&(ot=I.instanceColor)),W===void 0||W.attribute!==ot||ot&&W.data!==ot.data)return!0;V++}return r.attributesNum!==V||r.index!==U}function p(I,O,G,U){const N={},H=O.attributes;let V=0;const rt=G.getAttributes();for(const P in rt)if(rt[P].location>=0){let W=H[P];W===void 0&&(P==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),P==="instanceColor"&&I.instanceColor&&(W=I.instanceColor));const ot={};ot.attribute=W,W&&W.data&&(ot.data=W.data),N[P]=ot,V++}r.attributes=N,r.attributesNum=V,r.index=U}function _(){const I=r.newAttributes;for(let O=0,G=I.length;O<G;O++)I[O]=0}function m(I){g(I,0)}function g(I,O){const G=r.newAttributes,U=r.enabledAttributes,N=r.attributeDivisors;G[I]=1,U[I]===0&&(n.enableVertexAttribArray(I),U[I]=1),N[I]!==O&&(n.vertexAttribDivisor(I,O),N[I]=O)}function x(){const I=r.newAttributes,O=r.enabledAttributes;for(let G=0,U=O.length;G<U;G++)O[G]!==I[G]&&(n.disableVertexAttribArray(G),O[G]=0)}function S(I,O,G,U,N,H,V){V===!0?n.vertexAttribIPointer(I,O,G,N,H):n.vertexAttribPointer(I,O,G,U,N,H)}function v(I,O,G,U){_();const N=U.attributes,H=G.getAttributes(),V=O.defaultAttributeValues;for(const rt in H){const P=H[rt];if(P.location>=0){let k=N[rt];if(k===void 0&&(rt==="instanceMatrix"&&I.instanceMatrix&&(k=I.instanceMatrix),rt==="instanceColor"&&I.instanceColor&&(k=I.instanceColor)),k!==void 0){const W=k.normalized,ot=k.itemSize,xt=t.get(k);if(xt===void 0)continue;const Y=xt.buffer,it=xt.type,ht=xt.bytesPerElement,Ct=it===n.INT||it===n.UNSIGNED_INT||k.gpuType===nc;if(k.isInterleavedBufferAttribute){const gt=k.data,Ut=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,Nt=k.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Ft=0;Ft<P.locationSize;Ft++)g(P.location+Ft,gt.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Ft=0;Ft<P.locationSize;Ft++)m(P.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Ft=0;Ft<P.locationSize;Ft++)S(P.location+Ft,ot/P.locationSize,it,W,Ut*ht,(Nt+ot/P.locationSize*Ft)*ht,Ct)}else{if(k.isInstancedBufferAttribute){for(let gt=0;gt<P.locationSize;gt++)g(P.location+gt,k.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let gt=0;gt<P.locationSize;gt++)m(P.location+gt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let gt=0;gt<P.locationSize;gt++)S(P.location+gt,ot/P.locationSize,it,W,ot*ht,ot/P.locationSize*gt*ht,Ct)}}else if(V!==void 0){const W=V[rt];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(P.location,W);break;case 3:n.vertexAttrib3fv(P.location,W);break;case 4:n.vertexAttrib4fv(P.location,W);break;default:n.vertexAttrib1fv(P.location,W)}}}}x()}function T(){D();for(const I in i){const O=i[I];for(const G in O){const U=O[G];for(const N in U){const H=U[N];for(const V in H)h(H[V].object),delete H[V];delete U[N]}}delete i[I]}}function w(I){if(i[I.id]===void 0)return;const O=i[I.id];for(const G in O){const U=O[G];for(const N in U){const H=U[N];for(const V in H)h(H[V].object),delete H[V];delete U[N]}}delete i[I.id]}function M(I){for(const O in i){const G=i[O];for(const U in G){const N=G[U];if(N[I.id]===void 0)continue;const H=N[I.id];for(const V in H)h(H[V].object),delete H[V];delete N[I.id]}}}function E(I){for(const O in i){const G=i[O],U=I.isInstancedMesh===!0?I.id:0,N=G[U];if(N!==void 0){for(const H in N){const V=N[H];for(const rt in V)h(V[rt].object),delete V[rt];delete N[H]}delete G[U],Object.keys(G).length===0&&delete i[O]}}}function D(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:M,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function $g(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Jg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const M=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==Ln&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){const E=M===fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==yn&&M!==Dn&&!E&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(ee("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:v,maxSamples:T,samples:w}}function Qg(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Kn,a=new oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{const x=r?0:i,S=x*4;let v=g.clippingState||null;c.value=v,v=h(p,u,S,f);for(let T=0;T!==S;++T)v[T]=e[T];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=c.value,p!==!0||m===null){const g=f+_*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,v=f;S!==_;++S,v+=4)o.copy(d[S]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}class Go extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Cf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _i(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:Rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:mn});r.uniforms.tEquirect.value=e;const o=new Ce(s,r),a=e.minFilter;return e.minFilter===Ti&&(e.minFilter=tn),new Ao(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const Fh=256,jg=3,t_=20,qf=256,Zf=16,e_=3,n_=new b,i_=new ne;class pr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ao(1,10,null),this._boxMesh=new Ce(new _i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=n_}=r,c=this._renderer;this._setSize(o);const l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(i_));const m=new Ao(i,s,h);return m.position.copy(a),m.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Fh,Sf(t))}_fromTexture(t,e){t.mapping===bs||t.mapping===ar?this._setSize(t.image.length===0?Fh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=zh(t,!1,!1),i=Math.log2(t)-jg;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=zh(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===bs||t.mapping===ar?(this._cubemapMaterial===null&&(this._cubemapMaterial=kh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=s_(),this._integrationMaterial=r_());const e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Zf);for(let o=0;o<=i;o++){const a=pr.lodToRoughness(o,i);if(o>i-e_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{const c=a>0?Math.log2(e)+.5*Math.log2(6/(qf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=o_());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}}function zh(n,t,e){return new Go(n,{minFilter:Ti,generateMipmaps:t,type:fn,colorSpace:ws,depthBuffer:e})}function Sr(n,t,e){return new on({name:n,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:_n,blending:mn,depthTest:!1,depthWrite:!1})}function s_(){return Sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qf}u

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
	`)}function r_(){return Sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zf}},`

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
	`)}function o_(){return Sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${t_}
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
	`)}function Bh(){return Sr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kh(){return Sr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function a_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===Zo||f===Ko)if(t.has(u)){const p=t.get(u).texture;return a(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const _=new Go(p.height);return _.fromEquirectangularTexture(n,u),t.set(u,_),u.addEventListener("dispose",l),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,p=f===Zo||f===Ko,_=f===bs||f===ar;if(p||_){let m=e.get(u);const g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new pr(n)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{const x=u.image;return p&&x&&x.height>0||_&&x&&c(x)?(i===null&&(i=new pr(n)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===Zo?u.mapping=bs:f===Ko&&(u.mapping=ar),u}function c(u){let f=0;const p=6;for(let _=0;_<p;_++)u[_]!==void 0&&f++;return f===p}function l(u){const f=u.target;f.removeEventListener("dispose",l);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function l_(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ss("WebGLRenderer: "+i+" extension not supported."),s}}}function c_(n,t,e,i){const s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);const _=r.get(p);_&&(t.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(p){const _=p.attributes;for(const m in _)t.update(_[m],n.ARRAY_BUFFER)}function d(p){const _=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const x=_!==null?_.array.length:m.array.length/3-1,S=m.count>=65535?Rf:Af,v=new S(Math.ceil(x/3)*6,1),T=v.array;if(_!==null){const M=_.array;g=_.version;for(let E=0,D=0;E<x;E+=3){const R=M[E+0],I=M[E+1],O=M[E+2];T[D++]=R,T[D++]=I,T[D++]=I,T[D++]=O,T[D++]=O,T[D++]=R}}else{g=m.version;for(let M=0,E=0;M<x;M+=3){const D=M+0,R=M+1,I=M+2;T[E++]=D,T[E++]=R,T[E++]=R,T[E++]=I,T[E++]=I,T[E++]=D}}v.version=g;const w=r.get(p);w&&t.remove(w),r.set(p,v)}function u(p){const _=r.get(p);if(_){const m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(const p in s){const _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function h_(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*o),e.update(u,i,1)}function l(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*o,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function u_(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ye("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function f_(n,t,e){const i=new WeakMap,s=new Be;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(a);if(u===void 0||u.count!==d){let D=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let S=0;f===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let v=a.attributes.position.count*S,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const w=new Float32Array(v*T*4*d),M=new bf(w,v,T,d);M.type=Dn,M.needsUpdate=!0;const E=S*4;for(let R=0;R<d;R++){const I=m[R],O=g[R],G=x[R],U=v*T*4*R;for(let N=0;N<I.count;N++){const H=N*E;f===!0&&(s.fromBufferAttribute(I,N),w[U+H+0]=s.x,w[U+H+1]=s.y,w[U+H+2]=s.z,w[U+H+3]=0),p===!0&&(s.fromBufferAttribute(O,N),w[U+H+4]=s.x,w[U+H+5]=s.y,w[U+H+6]=s.z,w[U+H+7]=0),_===!0&&(s.fromBufferAttribute(G,N),w[U+H+8]=s.x,w[U+H+9]=s.y,w[U+H+10]=s.z,w[U+H+11]=G.itemSize===4?s.w:1)}}u={count:d,texture:M,size:new ft(v,T)},i.set(a,u),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];const p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function d_(n,t,e,i,s){let r=new WeakMap;function o(l){const h=s.render.frame,d=l.geometry,u=t.get(l,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}const p_={[$l]:"LINEAR_TONE_MAPPING",[Jl]:"REINHARD_TONE_MAPPING",[Ql]:"CINEON_TONE_MAPPING",[jl]:"ACES_FILMIC_TONE_MAPPING",[zo]:"AGX_TONE_MAPPING",[ec]:"NEUTRAL_TONE_MAPPING",[tc]:"CUSTOM_TONE_MAPPING"};function m_(n,t,e,i,s,r){const o=new un(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null,l=null;const h=new De;h.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new he([0,2,0,0,2,0],2));const d=new Gf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ce(h,d),f=new Ho(-1,1,1,-1,0,1);let p=null,_=null,m=!1,g,x=null,S=[],v=!1;this.setSize=function(T,w){o.setSize(T,w),a!==null&&a.setSize(T,w),c!==null&&c.setSize(T,w);for(let M=0;M<S.length;M++){const E=S[M];E.setSize&&E.setSize(T,w)}},this.setEffects=function(T){S=T,v=S.length>0&&S[0].isRenderPass===!0;const w=o.width,M=o.height;S.length>0&&a===null&&(a=new un(w,M,{type:fn,depthBuffer:!1,stencilBuffer:!1}),c=new un(w,M,{type:fn,depthBuffer:!1,stencilBuffer:!1}));const E=s===!0&&S.some(D=>D.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&l===null&&(l=new $i(w,M),r===!0&&(l.format=di,l.type=Zi)),o.dispose(),o.depthTexture=E?l:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let D=0;D<S.length;D++){const R=S[D];R.setSize&&R.setSize(w,M),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(T,w){if(m||T.toneMapping===mi&&S.length===0)return!1;if(x=w,w!==null){const M=w.width,E=w.height;(o.width!==M||o.height!==E)&&this.setSize(M,E)}return v===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=mi,!0},this.hasRenderPass=function(){return v},this.end=function(T,w){T.toneMapping=g,m=!0;let M=o,E=a;for(let D=0;D<S.length;D++){const R=S[D];R.enabled!==!1&&(R.render(T,E,M,w),R.needsSwap!==!1&&(M=E,E=E===a?c:a))}if(p!==T.outputColorSpace||_!==T.toneMapping){p=T.outputColorSpace,_=T.toneMapping,d.defines={},Me.getTransfer(p)===Ae&&(d.defines.SRGB_TRANSFER="");const D=p_[_];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=M.texture,T.setRenderTarget(x),T.render(u,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}const Kf=new xn,$f=new $i(1,1),Jf=new Pf(1),Qf=new bf,jf=new uc,td=new Cf,Hh=[],Gh=[],Vh=new Float32Array(16),Wh=new Float32Array(9),Xh=new Float32Array(4);function Ls(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Hh[s];if(r===void 0&&(r=new Float32Array(s),Hh[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function $e(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Vo(n,t){let e=Gh[t];e===void 0&&(e=new Int32Array(t),Gh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function g_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function __(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2fv(this.addr,t),$e(e,t)}}function x_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;n.uniform3fv(this.addr,t),$e(e,t)}}function v_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4fv(this.addr,t),$e(e,t)}}function M_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ke(e,i))return;Xh.set(i),n.uniformMatrix2fv(this.addr,!1,Xh),$e(e,i)}}function S_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ke(e,i))return;Wh.set(i),n.uniformMatrix3fv(this.addr,!1,Wh),$e(e,i)}}function y_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ke(e,i))return;Vh.set(i),n.uniformMatrix4fv(this.addr,!1,Vh),$e(e,i)}}function E_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function b_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2iv(this.addr,t),$e(e,t)}}function w_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3iv(this.addr,t),$e(e,t)}}function T_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4iv(this.addr,t),$e(e,t)}}function A_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function R_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2uiv(this.addr,t),$e(e,t)}}function C_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3uiv(this.addr,t),$e(e,t)}}function P_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4uiv(this.addr,t),$e(e,t)}}function Wo(n){return n.version===0&&(n.compareFunction=vf,n.needsUpdate=!0),n}function D_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Wo($f):r=Kf,e.setTexture2D(t||r,s)}function L_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||jf,s)}function I_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Wo(Jf):r=td,e.setTextureCube(t||r,s)}function N_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Qf,s)}function U_(n){switch(n){case 5126:return g_;case 35664:return __;case 35665:return x_;case 35666:return v_;case 35674:return M_;case 35675:return S_;case 35676:return y_;case 5124:case 35670:return E_;case 35667:case 35671:return b_;case 35668:case 35672:return w_;case 35669:case 35673:return T_;case 5125:return A_;case 36294:return R_;case 36295:return C_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return I_;case 36289:case 36303:case 36311:case 36292:return N_}}function O_(n,t){n.uniform1fv(this.addr,t)}function F_(n,t){const e=Ls(t,this.size,2);n.uniform2fv(this.addr,e)}function z_(n,t){const e=Ls(t,this.size,3);n.uniform3fv(this.addr,e)}function B_(n,t){const e=Ls(t,this.size,4);n.uniform4fv(this.addr,e)}function k_(n,t){const e=Ls(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function H_(n,t){const e=Ls(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function G_(n,t){const e=Ls(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function V_(n,t){n.uniform1iv(this.addr,t)}function W_(n,t){n.uniform2iv(this.addr,t)}function X_(n,t){n.uniform3iv(this.addr,t)}function Y_(n,t){n.uniform4iv(this.addr,t)}function q_(n,t){n.uniform1uiv(this.addr,t)}function Z_(n,t){n.uniform2uiv(this.addr,t)}function K_(n,t){n.uniform3uiv(this.addr,t)}function $_(n,t){n.uniform4uiv(this.addr,t)}function J_(n,t,e){const i=this.cache,s=t.length,r=Vo(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Wo($f):o=Kf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Q_(n,t,e){const i=this.cache,s=t.length,r=Vo(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||jf,r[o])}function j_(n,t,e){const i=this.cache,s=t.length,r=Vo(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Wo(Jf):o=td;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function t2(n,t,e){const i=this.cache,s=t.length,r=Vo(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Qf,r[o])}function e2(n){switch(n){case 5126:return O_;case 35664:return F_;case 35665:return z_;case 35666:return B_;case 35674:return k_;case 35675:return H_;case 35676:return G_;case 5124:case 35670:return V_;case 35667:case 35671:return W_;case 35668:case 35672:return X_;case 35669:case 35673:return Y_;case 5125:return q_;case 36294:return Z_;case 36295:return K_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return J_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return j_;case 36289:case 36303:case 36311:case 36292:return t2}}class n2{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=U_(e.type)}}class i2{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=e2(e.type)}}class s2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Ea=/(\w+)(\])?(\[|\.)?/g;function Yh(n,t){n.seq.push(t),n.map[t.id]=t}function r2(n,t,e){const i=n.name,s=i.length;for(Ea.lastIndex=0;;){const r=Ea.exec(i),o=Ea.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Yh(e,l===void 0?new n2(a,n,t):new i2(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new s2(a),Yh(e,d)),e=d}}}class uo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);r2(a,c,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function qh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const o2=37297;let a2=0;function l2(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Zh=new oe;function c2(n){Me._getMatrix(Zh,Me.workingColorSpace,n);const t=`mat3( ${Zh.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(n)){case Eo:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Kh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+l2(n.getShaderSource(t),a)}else return r}function h2(n,t){const e=c2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const u2={[$l]:"Linear",[Jl]:"Reinhard",[Ql]:"Cineon",[jl]:"ACESFilmic",[zo]:"AgX",[ec]:"Neutral",[tc]:"Custom"};function f2(n,t){const e=u2[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Jr=new b;function d2(){Me.getLuminanceCoefficients(Jr);const n=Jr.x.toFixed(4),t=Jr.y.toFixed(4),e=Jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function m2(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function g2(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Xs(n){return n!==""}function $h(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const _2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dl(n){return n.replace(_2,x2)}function x2(n,t){const e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Dl(e)}const v2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qh(n){return n.replace(v2,M2)}function M2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}const S2={[Ks]:"SHADOWMAP_TYPE_PCF",[Gs]:"SHADOWMAP_TYPE_VSM"};function y2(n){return S2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const E2={[ar]:"ENVMAP_MODE_REFRACTION"};function b2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":E2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const w2={[lf]:"ENVMAP_BLENDING_MULTIPLY",[M0]:"ENVMAP_BLENDING_MIX",[S0]:"ENVMAP_BLENDING_ADD"};function T2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":w2[n.combine]||"ENVMAP_BLENDING_NONE"}function A2(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=y2(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=b2(e),d=T2(e),u=p2(e),f=m2(r),p=s.createProgram();let _,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Xs).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Xs).join(`
`),m.length>0&&(m+=`
`)):(_=[jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),m=[jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?de.tonemapping_pars_fragment:"",e.toneMapping!==mi?f2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,h2("linearToOutputTexel",e.outputColorSpace),d2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xs).join(`
`)),o=Dl(o),o=$h(o,e),o=Jh(o,e),a=Dl(a),a=$h(a,e),a=Jh(a,e),o=Qh(o),a=Qh(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=g+_+o,S=g+m+a,v=qh(s,s.VERTEX_SHADER,x),T=qh(s,s.FRAGMENT_SHADER,S);s.attachShader(p,v),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(R){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(v)||"",G=s.getShaderInfoLog(T)||"",U=I.trim(),N=O.trim(),H=G.trim();let V=!0,rt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,v,T);else{const P=Kh(s,v,"vertex"),k=Kh(s,T,"fragment");ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+P+`
`+k)}else U!==""?ee("WebGLProgram: Program Info Log:",U):(N===""||H==="")&&(rt=!1);rt&&(R.diagnostics={runnable:V,programLog:U,vertexShader:{log:N,prefix:_},fragmentShader:{log:H,prefix:m}})}s.deleteShader(v),s.deleteShader(T),M=new uo(s,p),E=g2(s,p)}let M;this.getUniforms=function(){return M===void 0&&w(this),M};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,o2)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=a2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=T,this}let R2=0;class C2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new P2(t),e.set(t,i)),i}}class P2{constructor(t){this.id=R2++,this.code=t,this.usedTimes=0}}function D2(n){return n===Ki||n===Mo||n===So}function L2(n,t,e,i,s,r){const o=new fc,a=new C2,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,E,D,R,I,O){const G=R.fog,U=I.geometry,N=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?R.environment:null,H=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,V=t.get(M.envMap||N,H),rt=u[M.type];let P=i.precision;M.precision!==null&&(P=i.getMaxPrecision(M.precision),P!==M.precision&&ee("WebGLProgram.getParameters:",M.precision,"not supported, using",P,"instead."));const k=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,W=k!==void 0?k.length:0;let ot=0;U.morphAttributes.position!==void 0&&(ot=1),U.morphAttributes.normal!==void 0&&(ot=2),U.morphAttributes.color!==void 0&&(ot=3);let xt,Y,it,ht;if(rt){const Dt=$n[rt];xt=Dt.vertexShader,Y=Dt.fragmentShader}else{xt=M.vertexShader,Y=M.fragmentShader;const Dt=a.getVertexShaderStage(M),ge=a.getFragmentShaderStage(M);a.update(M,Dt,ge),it=Dt.id,ht=ge.id}const Ct=n.getRenderTarget(),gt=n.state.buffers.depth.getReversed(),Ut=I.isInstancedMesh===!0,Nt=I.isBatchedMesh===!0,Ft=!!M.map,Yt=!!M.matcap,Qt=!!V,J=Qt&&V.isPMREMTexture===!0,dt=!!M.aoMap,pt=!!M.lightMap,bt=!!M.bumpMap&&M.wireframe===!1,yt=!!M.normalMap,Jt=!!M.displacementMap,zt=!!M.emissiveMap,re=!!M.metalnessMap,ae=!!M.roughnessMap,xe=M.anisotropy>0,L=M.clearcoat>0,ut=M.diffuseRoughness>0,St=M.dispersion>0,qt=M.retroreflectivity>0,at=M.iridescence>0,Kt=M.sheen>0,Tt=M.transmission>0,At=xe&&!!M.anisotropyMap,C=L&&!!M.clearcoatMap,y=L&&!!M.clearcoatNormalMap,X=L&&!!M.clearcoatRoughnessMap,ct=ut&&!!M.diffuseRoughnessMap,nt=at&&!!M.iridescenceMap,vt=at&&!!M.iridescenceThicknessMap,Mt=Kt&&!!M.sheenColorMap,K=Kt&&!!M.sheenRoughnessMap,$=!!M.specularMap,mt=!!M.specularColorMap,F=!!M.specularIntensityMap,st=Tt&&!!M.transmissionMap,j=Tt&&!!M.thicknessMap,_t=!!M.gradientMap,Et=!!M.alphaMap,et=M.alphaTest>0,wt=!!M.alphaHash,kt=!!M.extensions;let lt=mi;M.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(lt=n.toneMapping);const Gt=J?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,jt={shaderID:rt,shaderType:M.type,shaderName:M.name,vertexShader:xt,fragmentShader:Y,defines:M.defines,customVertexShaderID:it,customFragmentShaderID:ht,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:P,batching:Nt,batchingColor:Nt&&I._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&I.instanceColor!==null,instancingMorph:Ut&&I.morphTexture!==null,outputColorSpace:Ct===null?n.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Ft,matcap:Yt,envMap:Qt,envMapMode:Qt&&V.mapping,envMapPMREM:J,envMapMaxLod:J?Gt.length-1:null,envMapSize:J?Gt[0].width:null,aoMap:dt,lightMap:pt,bumpMap:bt,normalMap:yt,displacementMap:Jt,emissiveMap:zt,normalMapObjectSpace:yt&&M.normalMapType===b0,normalMapTangentSpace:yt&&M.normalMapType===yo,packedNormalMap:yt&&M.normalMapType===yo&&D2(M.normalMap.format),metalnessMap:re,roughnessMap:ae,anisotropy:xe,anisotropyMap:At,clearcoat:L,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:X,diffuseRoughness:ut,diffuseRoughnessMap:ct,dispersion:St,retroreflection:qt,iridescence:at,iridescenceMap:nt,iridescenceThicknessMap:vt,sheen:Kt,sheenColorMap:Mt,sheenRoughnessMap:K,specularMap:$,specularColorMap:mt,specularIntensityMap:F,transmission:Tt,transmissionMap:st,thicknessMap:j,gradientMap:_t,opaque:M.transparent===!1&&M.blending===$s&&M.alphaToCoverage===!1,alphaMap:Et,alphaTest:et,alphaHash:wt,combine:M.combine,mapUv:Ft&&f(M.map.channel),aoMapUv:dt&&f(M.aoMap.channel),lightMapUv:pt&&f(M.lightMap.channel),bumpMapUv:bt&&f(M.bumpMap.channel),normalMapUv:yt&&f(M.normalMap.channel),displacementMapUv:Jt&&f(M.displacementMap.channel),emissiveMapUv:zt&&f(M.emissiveMap.channel),metalnessMapUv:re&&f(M.metalnessMap.channel),roughnessMapUv:ae&&f(M.roughnessMap.channel),anisotropyMapUv:At&&f(M.anisotropyMap.channel),clearcoatMapUv:C&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&f(M.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(M.sheenRoughnessMap.channel),specularMapUv:$&&f(M.specularMap.channel),specularColorMapUv:mt&&f(M.specularColorMap.channel),specularIntensityMapUv:F&&f(M.specularIntensityMap.channel),transmissionMapUv:st&&f(M.transmissionMap.channel),thicknessMapUv:j&&f(M.thicknessMap.channel),alphaMapUv:Et&&f(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(yt||xe),vertexNormals:!!U.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(Ft||Et),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||U.attributes.normal===void 0&&yt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:gt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:ot,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:O.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:lt,decodeVideoTexture:Ft&&M.map.isVideoTexture===!0&&Me.getTransfer(M.map.colorSpace)===Ae,decodeVideoTextureEmissive:zt&&M.emissiveMap.isVideoTexture===!0&&Me.getTransfer(M.emissiveMap.colorSpace)===Ae,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===kn,flipSided:M.side===_n,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:kt&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&M.extensions.multiDraw===!0||Nt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return jt.vertexUv1s=c.has(1),jt.vertexUv2s=c.has(2),jt.vertexUv3s=c.has(3),c.clear(),jt}function _(M){const E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(const D in M.defines)E.push(D),E.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(m(E,M),g(E,M),E.push(n.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function m(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapPMREM),M.push(E.envMapMaxLod),M.push(E.envMapSize),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.diffuseRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.numSunLights),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numSunLightShadows),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.numLightProbeGrids),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function g(M,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function x(M){const E=u[M.type];let D;if(E){const R=$n[E];D=wi.clone(R.uniforms)}else D=M.uniforms;return D}function S(M,E){let D=h.get(E);return D!==void 0?++D.usedTimes:(D=new A2(n,E,M,s),l.push(D),h.set(E,D)),D}function v(M){if(--M.usedTimes===0){const E=l.indexOf(M);l[E]=l[l.length-1],l.pop(),h.delete(M.cacheKey),M.destroy()}}function T(M){a.remove(M)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:S,releaseProgram:v,releaseShaderCache:T,programs:l,dispose:w}}function I2(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function N2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function tu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function eu(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,_,m,g){let x=n[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},n[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=p,x.materialVariant=o(u),x.groupOrder=_,x.renderOrder=u.renderOrder,x.z=m,x.group=g),t++,x}function c(u,f,p,_,m,g,x){x.reversedDepth===!0&&(m=-m);const S=a(u,f,p,_,m,g);p.transmission>0?i.push(S):p.transparent===!0?s.push(S):e.push(S)}function l(u,f,p,_,m,g){const x=a(u,f,p,_,m,g);p.transmission>0?i.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,f){e.length>1&&e.sort(u||N2),i.length>1&&i.sort(f||tu),s.length>1&&s.sort(f||tu)}function d(){for(let u=t,f=n.length;u<f;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function U2(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new eu,n.set(i,[o])):s>=r.length?(o=new eu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function O2(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new b,color:new ne};break;case"SpotLight":e={position:new b,direction:new b,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new b,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new b,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new b,halfWidth:new b,halfHeight:new b};break}return n[t.id]=e,e}}}function F2(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let z2=0;function B2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function k2(n){const t=new O2,e=F2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new b);const s=new b,r=new $t,o=new $t;function a(l){let h=0,d=0,u=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let f=0,p=0,_=0,m=0,g=0,x=0,S=0,v=0,T=0,w=0,M=0,E=0,D=0,R=0;l.sort(B2);for(let O=0,G=l.length;O<G;O++){const U=l[O],N=U.color,H=U.intensity,V=U.distance;let rt=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Ki?rt=U.shadow.map.texture:rt=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=N.r*H,d+=N.g*H,u+=N.b*H;else if(U.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(U.sh.coefficients[P],H);R++}else if(U.isSunLight){const P=t.get(U);if(P.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const k=U.shadow,W=e.get(U);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[p]=W,i.sunShadowMap[p]=rt;const ot=k.getViewportCount();for(let xt=0;xt<ot;xt++)i.sunShadowMatrix[_+xt]=k.getMatrix(xt),i.sunShadowCascade[_+xt]=k._cascadeData[xt];_+=ot,p++}i.sun[f]=P,f++}else if(U.isDirectionalLight){const P=t.get(U);if(P.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const k=U.shadow,W=e.get(U);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,i.directionalShadow[m]=W,i.directionalShadowMap[m]=rt,i.directionalShadowMatrix[m]=U.shadow.matrix,T++}i.directional[m]=P,m++}else if(U.isSpotLight){const P=t.get(U);P.position.setFromMatrixPosition(U.matrixWorld),P.color.copy(N).multiplyScalar(H),P.distance=V,P.coneCos=Math.cos(U.angle),P.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),P.decay=U.decay,i.spot[x]=P;const k=U.shadow;if(U.map&&(i.spotLightMap[E]=U.map,E++,k.updateMatrices(U),U.castShadow&&D++),i.spotLightMatrix[x]=k.matrix,U.castShadow){const W=e.get(U);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=rt,M++}x++}else if(U.isRectAreaLight){const P=t.get(U);P.color.copy(N).multiplyScalar(H),P.halfWidth.set(U.width*.5,0,0),P.halfHeight.set(0,U.height*.5,0),i.rectArea[S]=P,S++}else if(U.isPointLight){const P=t.get(U);if(P.color.copy(U.color).multiplyScalar(U.intensity),P.distance=U.distance,P.decay=U.decay,U.castShadow){const k=U.shadow,W=e.get(U);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,W.shadowCameraNear=k.camera.near,W.shadowCameraFar=k.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=rt,i.pointShadowMatrix[g]=U.shadow.matrix,w++}i.point[g]=P,g++}else if(U.isHemisphereLight){const P=t.get(U);P.skyColor.copy(U.color).multiplyScalar(H),P.groundColor.copy(U.groundColor).multiplyScalar(H),i.hemi[v]=P,v++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Bt.LTC_FLOAT_1,i.rectAreaLTC2=Bt.LTC_FLOAT_2):(i.rectAreaLTC1=Bt.LTC_HALF_1,i.rectAreaLTC2=Bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const I=i.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==S||I.hemiLength!==v||I.numSunShadows!==p||I.numDirectionalShadows!==T||I.numPointShadows!==w||I.numSpotShadows!==M||I.numSpotMaps!==E||I.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=m,i.spot.length=x,i.rectArea.length=S,i.point.length=g,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+E-D,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=R,I.sunLength=f,I.directionalLength=m,I.pointLength=g,I.spotLength=x,I.rectAreaLength=S,I.hemiLength=v,I.numSunShadows=p,I.numDirectionalShadows=T,I.numPointShadows=w,I.numSpotShadows=M,I.numSpotMaps=E,I.numLightProbes=R,i.version=z2++)}function c(l,h){let d=0,u=0,f=0,p=0,_=0,m=0;const g=h.matrixWorldInverse;for(let x=0,S=l.length;x<S;x++){const v=l[x];if(v.isSunLight){const T=i.sun[d];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),d++}else if(v.isDirectionalLight){const T=i.directional[u];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(v.isSpotLight){const T=i.spot[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(v.isRectAreaLight){const T=i.rectArea[_];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){const T=i.point[f];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){const T=i.hemi[m];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:i}}function nu(n){const t=new k2(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){i.push(d)}function c(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function H2(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new nu(n),t.set(s,[a])):r>=o.length?(a=new nu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const G2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V2=`uniform sampler2D shadow_pass;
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
}`,W2=[new b(1,0,0),new b(-1,0,0),new b(0,1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1)],X2=[new b(0,-1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1),new b(0,-1,0),new b(0,-1,0)],iu=new $t,Bs=new b,ba=new b;function Y2(n,t,e){let i=new hr;const s=new ft,r=new ft,o=new Be,a=new nm,c=new im,l={},h=e.maxTextureSize,d={[Yi]:_n,[_n]:Yi,[kn]:kn},u=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:G2,fragmentShader:V2}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new De;p.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ce(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ks;let g=this.type;this.render=function(w,M,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===r0&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ks);const D=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),O=n.state;O.setBlending(mn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const G=g!==this.type;G&&M.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(N=>N.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,N=w.length;U<N;U++){const H=w[U],V=H.shadow;if(V===void 0){ee("WebGLShadowMap:",H,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const rt=V.getFrameExtents();s.multiply(rt),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,V.mapSize.y=r.y));const P=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=P,V.map===null||G===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Gs){if(H.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new un(s.x,s.y,{format:Ki,type:fn,minFilter:tn,magFilter:tn,generateMipmaps:!1}),V.map.texture.name=H.name+".shadowMap",V.map.depthTexture=new $i(s.x,s.y,Dn),V.map.depthTexture.name=H.name+".shadowMapDepth",V.map.depthTexture.format=Pi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ve,V.map.depthTexture.magFilter=Ve}else H.isPointLight?(V.map=new Go(s.x),V.map.depthTexture=new Pf(s.x,ti)):(V.map=new un(s.x,s.y),V.map.depthTexture=new $i(s.x,s.y,ti)),V.map.depthTexture.name=H.name+".shadowMap",V.map.depthTexture.format=Pi,this.type===Ks?(V.map.depthTexture.compareFunction=P?xf:_f,V.map.depthTexture.minFilter=tn,V.map.depthTexture.magFilter=tn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ve,V.map.depthTexture.magFilter=Ve);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);const k=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();H.isPointLight!==!0&&V.updateMatrices(H,E);const W=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:E.layers;for(let ot=0;ot<k;ot++){const xt=V.getCamera(ot);if(H.isPointLight){const Y=V.camera,it=V.matrix,ht=H.distance||Y.far;ht!==Y.far&&(Y.far=ht,Y.updateProjectionMatrix()),Bs.setFromMatrixPosition(H.matrixWorld),Y.position.copy(Bs),ba.copy(Y.position),ba.add(W2[ot]),Y.up.copy(X2[ot]),Y.lookAt(ba),Y.updateMatrixWorld(),it.makeTranslation(-Bs.x,-Bs.y,-Bs.z),iu.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),V._frustum.setFromProjectionMatrix(iu,Y.coordinateSystem,Y.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,ot),n.clear();else{ot===0&&(n.setRenderTarget(V.map),n.clear());const Y=V.getViewport(ot);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),O.viewport(o)}i=V.getFrustum(ot),v(M,E,xt,H,W,this.type)}V.isPointLightShadow!==!0&&this.type===Gs&&x(V,E),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(D,R,I)};function x(w,M){const E=t.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new un(s.x,s.y,{format:Ki,type:fn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(M,null,E,u,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(M,null,E,f,_,null)}function S(w,M,E,D){let R=null;const I=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)R=I;else if(R=E.isPointLight===!0?c:a,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const O=R.uuid,G=M.uuid;let U=l[O];U===void 0&&(U={},l[O]=U);let N=U[G];N===void 0&&(N=R.clone(),U[G]=N,M.addEventListener("dispose",T)),R=N}if(R.visible=M.visible,R.wireframe=M.wireframe,D===Gs?R.side=M.shadowSide!==null?M.shadowSide:M.side:R.side=M.shadowSide!==null?M.shadowSide:d[M.side],R.alphaMap=M.alphaMap,R.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,R.map=M.map,R.clipShadows=M.clipShadows,R.clippingPlanes=M.clippingPlanes,R.clipIntersection=M.clipIntersection,R.displacementMap=M.displacementMap,R.displacementScale=M.displacementScale,R.displacementBias=M.displacementBias,R.wireframeLinewidth=M.wireframeLinewidth,R.linewidth=M.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const O=n.properties.get(R);O.light=E}return R}function v(w,M,E,D,R,I){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Gs)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);const U=t.update(w),N=w.material;if(Array.isArray(N)){const H=U.groups;for(let V=0,rt=H.length;V<rt;V++){const P=H[V],k=N[P.materialIndex];if(k&&k.visible){const W=S(w,k,D,I);w.onBeforeShadow(n,w,M,E,U,W,P),n.renderBufferDirect(E,null,U,W,w,P),w.onAfterShadow(n,w,M,E,U,W,P)}}}else if(N.visible){const H=S(w,N,D,I);w.onBeforeShadow(n,w,M,E,U,H,null),n.renderBufferDirect(E,null,U,H,w,null),w.onAfterShadow(n,w,M,E,U,H,null)}}const G=w.children;for(let U=0,N=G.length;U<N;U++)v(G[U],M,E,D,R,I)}function T(w){w.target.removeEventListener("dispose",T);for(const E in l){const D=l[E],R=w.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function q2(n,t){function e(){let F=!1;const st=new Be;let j=null;const _t=new Be(0,0,0,0);return{setMask:function(Et){j!==Et&&!F&&(n.colorMask(Et,Et,Et,Et),j=Et)},setLocked:function(Et){F=Et},setClear:function(Et,et,wt,kt,lt){lt===!0&&(Et*=kt,et*=kt,wt*=kt),st.set(Et,et,wt,kt),_t.equals(st)===!1&&(n.clearColor(Et,et,wt,kt),_t.copy(st))},reset:function(){F=!1,j=null,_t.set(-1,0,0,0)}}}function i(){let F=!1,st=!1,j=null,_t=null,Et=null;return{setReversed:function(et){if(st!==et){const wt=t.get("EXT_clip_control");et?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),st=et;const kt=Et;Et=null,this.setClear(kt)}},getReversed:function(){return st},setTest:function(et){et?gt(n.DEPTH_TEST):Ut(n.DEPTH_TEST)},setMask:function(et){j!==et&&!F&&(n.depthMask(et),j=et)},setFunc:function(et){if(st&&(et=U0[et]),_t!==et){switch(et){case Ga:n.depthFunc(n.NEVER);break;case Va:n.depthFunc(n.ALWAYS);break;case Wa:n.depthFunc(n.LESS);break;case or:n.depthFunc(n.LEQUAL);break;case Xa:n.depthFunc(n.EQUAL);break;case Ya:n.depthFunc(n.GEQUAL);break;case qa:n.depthFunc(n.GREATER);break;case Za:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_t=et}},setLocked:function(et){F=et},setClear:function(et){Et!==et&&(Et=et,st&&(et=1-et),n.clearDepth(et))},reset:function(){F=!1,j=null,_t=null,Et=null,st=!1}}}function s(){let F=!1,st=null,j=null,_t=null,Et=null,et=null,wt=null,kt=null,lt=null;return{setTest:function(Gt){F||(Gt?gt(n.STENCIL_TEST):Ut(n.STENCIL_TEST))},setMask:function(Gt){st!==Gt&&!F&&(n.stencilMask(Gt),st=Gt)},setFunc:function(Gt,jt,Dt){(j!==Gt||_t!==jt||Et!==Dt)&&(n.stencilFunc(Gt,jt,Dt),j=Gt,_t=jt,Et=Dt)},setOp:function(Gt,jt,Dt){(et!==Gt||wt!==jt||kt!==Dt)&&(n.stencilOp(Gt,jt,Dt),et=Gt,wt=jt,kt=Dt)},setLocked:function(Gt){F=Gt},setClear:function(Gt){lt!==Gt&&(n.clearStencil(Gt),lt=Gt)},reset:function(){F=!1,st=null,j=null,_t=null,Et=null,et=null,wt=null,kt=null,lt=null}}}const r=new e,o=new i,a=new s;let c={};const l=new WeakMap;let h={},d={},u={},f=new WeakMap,p=[],_=null,m=!1,g=null,x=null,S=null,v=null,T=null,w=null,M=null,E=new ne(0,0,0),D=0,R=!1,I=null,O=null,G=null,U=null,N=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,rt=0;const P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(P)[1]),V=rt>=1):P.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),V=rt>=2);let k=null,W={};const ot=n.getParameter(n.SCISSOR_BOX),xt=n.getParameter(n.VIEWPORT),Y=new Be().fromArray(ot),it=new Be().fromArray(xt);function ht(F,st,j,_t){const Et=new Uint8Array(4),et=n.createTexture();n.bindTexture(F,et),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let wt=0;wt<j;wt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,_t,0,n.RGBA,n.UNSIGNED_BYTE,Et):n.texImage2D(st+wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Et);return et}const Ct={};Ct[n.TEXTURE_2D]=ht(n.TEXTURE_2D,n.TEXTURE_2D,1),Ct[n.TEXTURE_CUBE_MAP]=ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[n.TEXTURE_2D_ARRAY]=ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ct[n.TEXTURE_3D]=ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(n.DEPTH_TEST),o.setFunc(or),bt(!1),yt(qc),gt(n.CULL_FACE),dt(mn);function gt(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function Ut(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Nt(F,st){return u[F]!==st?(n.bindFramebuffer(F,st),u[F]=st,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=st),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=st),!0):!1}function Ft(F,st){let j=p,_t=!1;if(F){j=f.get(st),j===void 0&&(j=[],f.set(st,j));const Et=F.textures;if(j.length!==Et.length||j[0]!==n.COLOR_ATTACHMENT0){for(let et=0,wt=Et.length;et<wt;et++)j[et]=n.COLOR_ATTACHMENT0+et;j.length=Et.length,_t=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,_t=!0);_t&&n.drawBuffers(j)}function Yt(F){return _!==F?(n.useProgram(F),_=F,!0):!1}const Qt={[Jn]:n.FUNC_ADD,[o0]:n.FUNC_SUBTRACT,[a0]:n.FUNC_REVERSE_SUBTRACT};Qt[l0]=n.MIN,Qt[c0]=n.MAX;const J={[Vs]:n.ZERO,[h0]:n.ONE,[u0]:n.SRC_COLOR,[of]:n.SRC_ALPHA,[m0]:n.SRC_ALPHA_SATURATE,[Ha]:n.DST_COLOR,[ka]:n.DST_ALPHA,[f0]:n.ONE_MINUS_SRC_COLOR,[af]:n.ONE_MINUS_SRC_ALPHA,[p0]:n.ONE_MINUS_DST_COLOR,[d0]:n.ONE_MINUS_DST_ALPHA,[g0]:n.CONSTANT_COLOR,[_0]:n.ONE_MINUS_CONSTANT_COLOR,[x0]:n.CONSTANT_ALPHA,[v0]:n.ONE_MINUS_CONSTANT_ALPHA};function dt(F,st,j,_t,Et,et,wt,kt,lt,Gt){if(F===mn){m===!0&&(Ut(n.BLEND),m=!1);return}if(m===!1&&(gt(n.BLEND),m=!0),F!==rf){if(F!==g||Gt!==R){if((x!==Jn||T!==Jn)&&(n.blendEquation(n.FUNC_ADD),x=Jn,T=Jn),Gt)switch(F){case $s:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zc:n.blendFunc(n.ONE,n.ONE);break;case Kc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $c:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ye("WebGLState: Invalid blending: ",F);break}else switch(F){case $s:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Kc:ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $c:ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ye("WebGLState: Invalid blending: ",F);break}S=null,v=null,w=null,M=null,E.set(0,0,0),D=0,g=F,R=Gt}return}Et=Et||st,et=et||j,wt=wt||_t,(st!==x||Et!==T)&&(n.blendEquationSeparate(Qt[st],Qt[Et]),x=st,T=Et),(j!==S||_t!==v||et!==w||wt!==M)&&(n.blendFuncSeparate(J[j],J[_t],J[et],J[wt]),S=j,v=_t,w=et,M=wt),(kt.equals(E)===!1||lt!==D)&&(n.blendColor(kt.r,kt.g,kt.b,lt),E.copy(kt),D=lt),g=F,R=!1}function pt(F,st){F.side===kn?Ut(n.CULL_FACE):gt(n.CULL_FACE);let j=F.side===_n;st&&(j=!j),bt(j),F.blending===$s&&F.transparent===!1?dt(mn):dt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const _t=F.stencilWrite;a.setTest(_t),_t&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),zt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?gt(n.SAMPLE_ALPHA_TO_COVERAGE):Ut(n.SAMPLE_ALPHA_TO_COVERAGE)}function bt(F){I!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),I=F)}function yt(F){F!==i0?(gt(n.CULL_FACE),F!==O&&(F===qc?n.cullFace(n.BACK):F===s0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ut(n.CULL_FACE),O=F}function Jt(F){F!==G&&(V&&n.lineWidth(F),G=F)}function zt(F,st,j){F?(gt(n.POLYGON_OFFSET_FILL),(U!==st||N!==j)&&(U=st,N=j,o.getReversed()&&(st=-st,j=-j),n.polygonOffset(st,j))):Ut(n.POLYGON_OFFSET_FILL)}function re(F){F?gt(n.SCISSOR_TEST):Ut(n.SCISSOR_TEST)}function ae(F){F===void 0&&(F=n.TEXTURE0+H-1),k!==F&&(n.activeTexture(F),k=F)}function xe(F,st,j){j===void 0&&(k===null?j=n.TEXTURE0+H-1:j=k);let _t=W[j];_t===void 0&&(_t={type:void 0,texture:void 0},W[j]=_t),(_t.type!==F||_t.texture!==st)&&(k!==j&&(n.activeTexture(j),k=j),n.bindTexture(F,st||Ct[F]),_t.type=F,_t.texture=st)}function L(){const F=W[k];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ut(){try{n.compressedTexImage2D(...arguments)}catch(F){ye("WebGLState:",F)}}function St(){try{n.compressedTexImage3D(...arguments)}catch(F){ye("WebGLState:",F)}}function qt(){try{n.texSubImage2D(...arguments)}catch(F){ye("WebGLState:",F)}}function at(){try{n.texSubImage3D(...arguments)}catch(F){ye("WebGLState:",F)}}function Kt(){try{n.compressedTexSubImage2D(...arguments)}catch(F){ye("WebGLState:",F)}}function Tt(){try{n.compressedTexSubImage3D(...arguments)}catch(F){ye("WebGLState:",F)}}function At(){try{n.texStorage2D(...arguments)}catch(F){ye("WebGLState:",F)}}function C(){try{n.texStorage3D(...arguments)}catch(F){ye("WebGLState:",F)}}function y(){try{n.texImage2D(...arguments)}catch(F){ye("WebGLState:",F)}}function X(){try{n.texImage3D(...arguments)}catch(F){ye("WebGLState:",F)}}function ct(F){return d[F]!==void 0?d[F]:n.getParameter(F)}function nt(F,st){d[F]!==st&&(n.pixelStorei(F,st),d[F]=st)}function vt(F){Y.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Y.copy(F))}function Mt(F){it.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),it.copy(F))}function K(F,st){let j=l.get(st);j===void 0&&(j=new WeakMap,l.set(st,j));let _t=j.get(F);_t===void 0&&(_t=n.getUniformBlockIndex(st,F.name),n.uniformBlockBinding(st,_t,_t),j.set(F,_t))}function $(F,st,j){const Et=l.get(st).get(F);c[Et]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,Et,j),c[Et]=j)}function mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},k=null,W={},u={},c={},f=new WeakMap,p=[],_=null,m=!1,g=null,x=null,S=null,v=null,T=null,w=null,M=null,E=new ne(0,0,0),D=0,R=!1,I=null,O=null,G=null,U=null,N=null,Y.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:Ut,bindFramebuffer:Nt,drawBuffers:Ft,useProgram:Yt,setBlending:dt,setMaterial:pt,setFlipSided:bt,setCullFace:yt,setLineWidth:Jt,setPolygonOffset:zt,setScissorTest:re,activeTexture:ae,bindTexture:xe,unbindTexture:L,compressedTexImage2D:ut,compressedTexImage3D:St,texImage2D:y,texImage3D:X,pixelStorei:nt,getParameter:ct,updateUBOMapping:K,uniformBlockBinding:$,texStorage2D:At,texStorage3D:C,texSubImage2D:qt,texSubImage3D:at,compressedTexSubImage2D:Kt,compressedTexSubImage3D:Tt,scissor:vt,viewport:Mt,reset:mt}}function Z2(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ft,h=new WeakMap,d=new Set;let u;const f=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return m?new OffscreenCanvas(C,y):bo("canvas")}function x(C,y,X){let ct=1;const nt=At(C);if((nt.width>X||nt.height>X)&&(ct=X/Math.max(nt.width,nt.height)),ct<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const vt=Math.floor(ct*nt.width),Mt=Math.floor(ct*nt.height);u===void 0&&(u=g(vt,Mt));const K=y?g(vt,Mt):u;return K.width=vt,K.height=Mt,K.getContext("2d").drawImage(C,0,0,vt,Mt),ee("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+vt+"x"+Mt+")."),K}else return"data"in C&&ee("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),C;return C}function S(C){return C.generateMipmaps}function v(C){n.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(C,y,X,ct,nt,vt=!1){if(C!==null){if(n[C]!==void 0)return n[C];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Mt;ct&&(Mt=t.get("EXT_texture_norm16"),Mt||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=y;if(y===n.RED&&(X===n.FLOAT&&(K=n.R32F),X===n.HALF_FLOAT&&(K=n.R16F),X===n.UNSIGNED_BYTE&&(K=n.R8),X===n.UNSIGNED_SHORT&&Mt&&(K=Mt.R16_EXT),X===n.SHORT&&Mt&&(K=Mt.R16_SNORM_EXT)),y===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.R8UI),X===n.UNSIGNED_SHORT&&(K=n.R16UI),X===n.UNSIGNED_INT&&(K=n.R32UI),X===n.BYTE&&(K=n.R8I),X===n.SHORT&&(K=n.R16I),X===n.INT&&(K=n.R32I)),y===n.RG&&(X===n.FLOAT&&(K=n.RG32F),X===n.HALF_FLOAT&&(K=n.RG16F),X===n.UNSIGNED_BYTE&&(K=n.RG8),X===n.UNSIGNED_SHORT&&Mt&&(K=Mt.RG16_EXT),X===n.SHORT&&Mt&&(K=Mt.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RG8UI),X===n.UNSIGNED_SHORT&&(K=n.RG16UI),X===n.UNSIGNED_INT&&(K=n.RG32UI),X===n.BYTE&&(K=n.RG8I),X===n.SHORT&&(K=n.RG16I),X===n.INT&&(K=n.RG32I)),y===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RGB8UI),X===n.UNSIGNED_SHORT&&(K=n.RGB16UI),X===n.UNSIGNED_INT&&(K=n.RGB32UI),X===n.BYTE&&(K=n.RGB8I),X===n.SHORT&&(K=n.RGB16I),X===n.INT&&(K=n.RGB32I)),y===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),X===n.UNSIGNED_INT&&(K=n.RGBA32UI),X===n.BYTE&&(K=n.RGBA8I),X===n.SHORT&&(K=n.RGBA16I),X===n.INT&&(K=n.RGBA32I)),y===n.RGB&&(X===n.UNSIGNED_SHORT&&Mt&&(K=Mt.RGB16_EXT),X===n.SHORT&&Mt&&(K=Mt.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),y===n.RGBA){const $=vt?Eo:Me.getTransfer(nt);X===n.FLOAT&&(K=n.RGBA32F),X===n.HALF_FLOAT&&(K=n.RGBA16F),X===n.UNSIGNED_BYTE&&(K=$===Ae?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&Mt&&(K=Mt.RGBA16_EXT),X===n.SHORT&&Mt&&(K=Mt.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(C,y){let X;return C?y===null||y===ti||y===Zi?X=n.DEPTH24_STENCIL8:y===Dn?X=n.DEPTH32F_STENCIL8:y===lr&&(X=n.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ti||y===Zi?X=n.DEPTH_COMPONENT24:y===Dn?X=n.DEPTH_COMPONENT32F:y===lr&&(X=n.DEPTH_COMPONENT16),X}function E(C,y){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ve&&C.minFilter!==tn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function D(C){const y=new WeakRef(C);i.get(C).__ref=y,p.add(y),_.register(C,y,y)}function R(C){const y=i.get(C).__ref;y!==void 0&&(p.delete(y),_.unregister(y))}function I(C){G(C.target)}function O(C){U(C.target)}function G(C){C.removeEventListener("dispose",I),R(C),H(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function U(C){C.removeEventListener("dispose",O),R(C),rt(C)}function N(){for(const C of p){const y=C.deref();y!==void 0&&(y.isRenderTarget===!0?U(y):G(y))}p.clear(),d.clear()}function H(C){const y=i.get(C);if(y.__webglInit===void 0)return;const X=C.source,ct=f.get(X);if(ct){const nt=ct[y.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&V(C),Object.keys(ct).length===0&&f.delete(X)}i.remove(C)}function V(C){const y=i.get(C);n.deleteTexture(y.__webglTexture);const X=C.source,ct=f.get(X);delete ct[y.__cacheKey],o.memory.textures--}function rt(C){const y=i.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();const X=C.depthTexture;if(X&&X.renderTarget===C&&G(X),C.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(y.__webglFramebuffer[nt]))for(let vt=0;vt<y.__webglFramebuffer[nt].length;vt++)n.deleteFramebuffer(y.__webglFramebuffer[nt][vt]);else n.deleteFramebuffer(y.__webglFramebuffer[nt]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[nt])}else{if(Array.isArray(y.__webglFramebuffer))for(let nt=0;nt<y.__webglFramebuffer.length;nt++)n.deleteFramebuffer(y.__webglFramebuffer[nt]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let nt=0;nt<y.__webglColorRenderbuffer.length;nt++)y.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[nt]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const ct=C.textures;for(let nt=0,vt=ct.length;nt<vt;nt++){const Mt=i.get(ct[nt]);Mt.__webglTexture&&(n.deleteTexture(Mt.__webglTexture),o.memory.textures--),i.remove(ct[nt])}i.remove(C)}let P=0;function k(){P=0}function W(){return P}function ot(C){P=C}function xt(){const C=P;return C>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function Y(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function it(C,y){const X=i.get(C);if(C.isVideoTexture&&Kt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){const ct=C.image;if(ct===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(X,C,y);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+y)}function ht(C,y){const X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){pt(X,C,y);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+y)}function Ct(C,y){const X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){pt(X,C,y);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+y)}function gt(C,y){const X=i.get(C);if(C.version>0&&X.__version!==C.version){bt(X,C,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+y)}const Ut={[qi]:n.REPEAT,[fi]:n.CLAMP_TO_EDGE,[Ka]:n.MIRRORED_REPEAT},Nt={[Ve]:n.NEAREST,[y0]:n.NEAREST_MIPMAP_NEAREST,[Tr]:n.NEAREST_MIPMAP_LINEAR,[tn]:n.LINEAR,[$o]:n.LINEAR_MIPMAP_NEAREST,[Ti]:n.LINEAR_MIPMAP_LINEAR},Ft={[T0]:n.NEVER,[vf]:n.ALWAYS,[A0]:n.LESS,[_f]:n.LEQUAL,[R0]:n.EQUAL,[xf]:n.GEQUAL,[C0]:n.GREATER,[P0]:n.NOTEQUAL};function Yt(C,y){if(y.type===Dn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===tn||y.magFilter===$o||y.magFilter===Tr||y.magFilter===Ti||y.minFilter===tn||y.minFilter===$o||y.minFilter===Tr||y.minFilter===Ti)&&ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Ut[y.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Ut[y.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Ut[y.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Nt[y.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Nt[y.minFilter]),y.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Ft[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ve||y.minFilter!==Tr&&y.minFilter!==Ti||y.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Qt(C,y){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",I),D(y));const ct=y.source;let nt=f.get(ct);nt===void 0&&(nt={},f.set(ct,nt));const vt=Y(y);if(vt!==C.__cacheKey){nt[vt]===void 0&&(nt[vt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),nt[vt].usedTimes++;const Mt=nt[C.__cacheKey];Mt!==void 0&&(nt[C.__cacheKey].usedTimes--,Mt.usedTimes===0&&V(y)),C.__cacheKey=vt,C.__webglTexture=nt[vt].texture}return X}function J(C,y,X){return Math.floor(Math.floor(C/X)/y)}function dt(C,y,X,ct){const vt=C.updateRanges;if(vt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,X,ct,y.data);else{vt.sort((F,st)=>F.start-st.start);let Mt=0;for(let F=1;F<vt.length;F++){const st=vt[Mt],j=vt[F],_t=st.start+st.count,Et=J(j.start,y.width,4),et=J(st.start,y.width,4);j.start<=_t+1&&Et===et&&J(j.start+j.count-1,y.width,4)===Et?st.count=Math.max(st.count,j.start+j.count-st.start):(++Mt,vt[Mt]=j)}vt.length=Mt+1;const K=e.getParameter(n.UNPACK_ROW_LENGTH),$=e.getParameter(n.UNPACK_SKIP_PIXELS),mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let F=0,st=vt.length;F<st;F++){const j=vt[F],_t=Math.floor(j.start/4),Et=Math.ceil(j.count/4),et=_t%y.width,wt=Math.floor(_t/y.width),kt=Et,lt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,et),e.pixelStorei(n.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(n.TEXTURE_2D,0,et,wt,kt,lt,X,ct,y.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,K),e.pixelStorei(n.UNPACK_SKIP_PIXELS,$),e.pixelStorei(n.UNPACK_SKIP_ROWS,mt)}}function pt(C,y,X){let ct=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ct=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ct=n.TEXTURE_3D);const nt=Qt(C,y),vt=y.source;e.bindTexture(ct,C.__webglTexture,n.TEXTURE0+X);const Mt=i.get(vt);if(vt.version!==Mt.__version||nt===!0){if(e.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const lt=Me.getPrimaries(Me.workingColorSpace),Gt=y.colorSpace===bi?null:Me.getPrimaries(y.colorSpace),jt=y.colorSpace===bi||lt===Gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let $=x(y.image,!1,s.maxTextureSize);$=Tt(y,$);const mt=r.convert(y.format,y.colorSpace),F=r.convert(y.type);let st=w(y.internalFormat,mt,F,y.normalized,y.colorSpace,y.isVideoTexture);Yt(ct,y);let j;const _t=y.mipmaps,Et=y.isVideoTexture!==!0,et=Mt.__version===void 0||nt===!0,wt=vt.dataReady,kt=E(y,$);if(y.isDepthTexture)st=M(y.format===di,y.type),et&&(Et?e.texStorage2D(n.TEXTURE_2D,1,st,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,st,$.width,$.height,0,mt,F,null));else if(y.isDataTexture)if(_t.length>0){Et&&et&&e.texStorage2D(n.TEXTURE_2D,kt,st,_t[0].width,_t[0].height);for(let lt=0,Gt=_t.length;lt<Gt;lt++)j=_t[lt],Et?wt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,j.width,j.height,mt,F,j.data):e.texImage2D(n.TEXTURE_2D,lt,st,j.width,j.height,0,mt,F,j.data);y.generateMipmaps=!1}else Et?(et&&e.texStorage2D(n.TEXTURE_2D,kt,st,$.width,$.height),wt&&dt(y,$,mt,F)):e.texImage2D(n.TEXTURE_2D,0,st,$.width,$.height,0,mt,F,$.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Et&&et&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,st,_t[0].width,_t[0].height,$.depth);for(let lt=0,Gt=_t.length;lt<Gt;lt++)if(j=_t[lt],y.format!==Ln)if(mt!==null)if(Et){if(wt)if(y.layerUpdates.size>0){const jt=Oh(j.width,j.height,y.format,y.type);for(const Dt of y.layerUpdates){const ge=j.data.subarray(Dt*jt/j.data.BYTES_PER_ELEMENT,(Dt+1)*jt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,Dt,j.width,j.height,1,mt,ge)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,$.depth,mt,j.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,lt,st,j.width,j.height,$.depth,0,j.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?wt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,$.depth,mt,F,j.data):e.texImage3D(n.TEXTURE_2D_ARRAY,lt,st,j.width,j.height,$.depth,0,mt,F,j.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Et&&et&&e.texStorage2D(n.TEXTURE_2D,kt,st,_t[0].width,_t[0].height);for(let lt=0,Gt=_t.length;lt<Gt;lt++)j=_t[lt],y.format!==Ln?mt!==null?Et?wt&&e.compressedTexSubImage2D(n.TEXTURE_2D,lt,0,0,j.width,j.height,mt,j.data):e.compressedTexImage2D(n.TEXTURE_2D,lt,st,j.width,j.height,0,j.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?wt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,j.width,j.height,mt,F,j.data):e.texImage2D(n.TEXTURE_2D,lt,st,j.width,j.height,0,mt,F,j.data)}else if(y.isDataArrayTexture)if(Et){if(et&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,st,$.width,$.height,$.depth),wt)if(y.layerUpdates.size>0){const lt=Oh($.width,$.height,y.format,y.type);for(const Gt of y.layerUpdates){const jt=$.data.subarray(Gt*lt/$.data.BYTES_PER_ELEMENT,(Gt+1)*lt/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Gt,$.width,$.height,1,mt,F,jt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,mt,F,$.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,st,$.width,$.height,$.depth,0,mt,F,$.data);else if(y.isData3DTexture)Et?(et&&e.texStorage3D(n.TEXTURE_3D,kt,st,$.width,$.height,$.depth),wt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,mt,F,$.data)):e.texImage3D(n.TEXTURE_3D,0,st,$.width,$.height,$.depth,0,mt,F,$.data);else if(y.isFramebufferTexture){if(et)if(Et)e.texStorage2D(n.TEXTURE_2D,kt,st,$.width,$.height);else{let lt=$.width,Gt=$.height;for(let jt=0;jt<kt;jt++)e.texImage2D(n.TEXTURE_2D,jt,st,lt,Gt,0,mt,F,null),lt>>=1,Gt>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){const lt=n.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),$.parentNode!==lt){lt.appendChild($),d.add(y),lt.onpaint=Gt=>{const jt=Gt.changedElements;for(const Dt of d)jt.includes(Dt.image)&&(Dt.needsUpdate=!0)},lt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,$);else{const jt=n.RGBA,Dt=n.RGBA,ge=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,jt,Dt,ge,$)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(_t.length>0){if(Et&&et){const lt=At(_t[0]);e.texStorage2D(n.TEXTURE_2D,kt,st,lt.width,lt.height)}for(let lt=0,Gt=_t.length;lt<Gt;lt++)j=_t[lt],Et?wt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,mt,F,j):e.texImage2D(n.TEXTURE_2D,lt,st,mt,F,j);y.generateMipmaps=!1}else if(Et){if(et){const lt=At($);e.texStorage2D(n.TEXTURE_2D,kt,st,lt.width,lt.height)}wt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,F,$)}else e.texImage2D(n.TEXTURE_2D,0,st,mt,F,$);S(y)&&y.mipmapsAutoUpdate===!0&&v(ct),Mt.__version=vt.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function bt(C,y,X){if(y.image.length!==6)return;const ct=Qt(C,y),nt=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+X);const vt=i.get(nt);if(nt.version!==vt.__version||ct===!0){e.activeTexture(n.TEXTURE0+X);const Mt=Me.getPrimaries(Me.workingColorSpace),K=y.colorSpace===bi?null:Me.getPrimaries(y.colorSpace),$=y.colorSpace===bi||Mt===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const mt=y.isCompressedTexture||y.image[0].isCompressedTexture,F=y.image[0]&&y.image[0].isDataTexture,st=[];for(let Dt=0;Dt<6;Dt++)!mt&&!F?st[Dt]=x(y.image[Dt],!0,s.maxCubemapSize):st[Dt]=F?y.image[Dt].image:y.image[Dt],st[Dt]=Tt(y,st[Dt]);const j=st[0],_t=r.convert(y.format,y.colorSpace),Et=r.convert(y.type);let et=w(y.internalFormat,_t,Et,y.normalized,y.colorSpace);const wt=y.isVideoTexture!==!0,kt=vt.__version===void 0||ct===!0,lt=nt.dataReady;let Gt=E(y,j);Yt(n.TEXTURE_CUBE_MAP,y);let jt;if(y.isDepthTexture){if(et=M(y.format===di,y.type),kt)if(wt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,et,j.width,j.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,et,j.width,j.height,0,_t,Et,null)}else if(mt){wt&&kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,et,j.width,j.height);for(let Dt=0;Dt<6;Dt++){jt=st[Dt].mipmaps;for(let ge=0;ge<jt.length;ge++){const Ie=jt[ge];y.format!==Ln?_t!==null?wt?lt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ge,0,0,Ie.width,Ie.height,_t,Ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ge,et,Ie.width,Ie.height,0,Ie.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ge,0,0,Ie.width,Ie.height,_t,Et,Ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ge,et,Ie.width,Ie.height,0,_t,Et,Ie.data)}}}else{if(jt=y.mipmaps,wt&&kt){jt.length>0&&Gt++;const Dt=At(st[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,et,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(F){wt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,st[Dt].width,st[Dt].height,_t,Et,st[Dt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,et,st[Dt].width,st[Dt].height,0,_t,Et,st[Dt].data);for(let ge=0;ge<jt.length;ge++){const Ht=jt[ge].image[Dt].image;wt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ge+1,0,0,Ht.width,Ht.height,_t,Et,Ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ge+1,et,Ht.width,Ht.height,0,_t,Et,Ht.data)}}else{wt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,_t,Et,st[Dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,et,_t,Et,st[Dt]);for(let ge=0;ge<jt.length;ge++){const Ie=jt[ge];wt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ge+1,0,0,_t,Et,Ie.image[Dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ge+1,et,_t,Et,Ie.image[Dt])}}}S(y)&&y.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),vt.__version=nt.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function yt(C,y,X,ct,nt,vt){const Mt=r.convert(X.format,X.colorSpace),K=r.convert(X.type),$=w(X.internalFormat,Mt,K,X.normalized,X.colorSpace),mt=i.get(y),F=i.get(X);if(F.__renderTarget=y,!mt.__hasExternalTextures){const st=Math.max(1,y.width>>vt),j=Math.max(1,y.height>>vt);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,vt,$,st,j,y.depth,0,Mt,K,null):e.texImage2D(nt,vt,$,st,j,0,Mt,K,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),at(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,nt,F.__webglTexture,0,qt(y)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ct,nt,F.__webglTexture,vt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(C,y,X){if(n.bindRenderbuffer(n.RENDERBUFFER,C),y.depthBuffer){const ct=y.depthTexture,nt=ct&&ct.isDepthTexture?ct.type:null,vt=M(y.stencilBuffer,nt),Mt=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;at(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt(y),vt,y.width,y.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt(y),vt,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,vt,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,C)}else{const ct=y.textures;for(let nt=0;nt<ct.length;nt++){const vt=ct[nt],Mt=r.convert(vt.format,vt.colorSpace),K=r.convert(vt.type),$=w(vt.internalFormat,Mt,K,vt.normalized,vt.colorSpace);at(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt(y),$,y.width,y.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt(y),$,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,$,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zt(C,y,X){const ct=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const nt=i.get(y.depthTexture);nt.__renderTarget=y;const vt=ct?y.depthTexture.image[0]:y.depthTexture.image;(!nt.__webglTexture||vt.width!==y.width||vt.height!==y.height)&&(vt.width=y.width,vt.height=y.height,y.depthTexture.needsUpdate=!0),ct?gt(y.depthTexture,0):it(y.depthTexture,0);const Mt=nt.__webglTexture,K=qt(y),$=ct?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,mt=y.depthTexture.format===di?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===Pi)at(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,$,Mt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,mt,$,Mt,0);else if(y.depthTexture.format===di)at(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,$,Mt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,mt,$,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(C){const y=i.get(C),X=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const ct=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ct){const nt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ct.removeEventListener("dispose",nt)};ct.addEventListener("dispose",nt),y.__depthDisposeCallback=nt}y.__boundDepthTexture=ct}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(X)for(let ct=0;ct<6;ct++)zt(y.__webglFramebuffer[ct],C,ct);else C.texture.mipmaps.length>0?zt(y.__webglFramebuffer[0],C,0):zt(y.__webglFramebuffer,C,0);else if(X){y.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[ct]),y.__webglDepthbuffer[ct]===void 0)y.__webglDepthbuffer[ct]=n.createRenderbuffer(),Jt(y.__webglDepthbuffer[ct],C,!1);else{const nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=y.__webglDepthbuffer[ct];n.bindRenderbuffer(n.RENDERBUFFER,vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,vt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Jt(y.__webglDepthbuffer,C,!1);else{const nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,vt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(C,y,X){const ct=i.get(C);y!==void 0&&yt(ct.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&re(C)}function xe(C){const y=C.texture,X=i.get(C),ct=i.get(y);C.addEventListener("dispose",O),D(C);const nt=C.textures,vt=C.isWebGLCubeRenderTarget===!0,Mt=nt.length>1;if(Mt||(ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture()),ct.__version=y.version,o.memory.textures++),vt){X.__webglFramebuffer=[];for(let K=0;K<6;K++)if(y.mipmaps.length>0){X.__webglFramebuffer[K]=[];for(let $=0;$<y.mipmaps.length;$++)X.__webglFramebuffer[K][$]=n.createFramebuffer()}else X.__webglFramebuffer[K]=n.createFramebuffer()}else{if(y.mipmaps.length>0){X.__webglFramebuffer=[];for(let K=0;K<y.mipmaps.length;K++)X.__webglFramebuffer[K]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Mt)for(let K=0,$=nt.length;K<$;K++){const mt=i.get(nt[K]);mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&at(C)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let K=0;K<nt.length;K++){const $=nt[K];X.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[K]);const mt=r.convert($.format,$.colorSpace),F=r.convert($.type),st=w($.internalFormat,mt,F,$.normalized,$.colorSpace,C.isXRRenderTarget===!0),j=qt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,st,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,X.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Jt(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(vt){e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture),Yt(n.TEXTURE_CUBE_MAP,y);for(let K=0;K<6;K++)if(y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)yt(X.__webglFramebuffer[K][$],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,$);else yt(X.__webglFramebuffer[K],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);S(y)?v(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let K=0,$=nt.length;K<$;K++){const mt=nt[K],F=i.get(mt);let st=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(st=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,F.__webglTexture),Yt(st,mt),yt(X.__webglFramebuffer,C,mt,n.COLOR_ATTACHMENT0+K,st,0),S(mt)&&v(st)}e.unbindTexture()}else{let K=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(K,ct.__webglTexture),Yt(K,y),y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)yt(X.__webglFramebuffer[$],C,y,n.COLOR_ATTACHMENT0,K,$);else yt(X.__webglFramebuffer,C,y,n.COLOR_ATTACHMENT0,K,0);S(y)?v(K):y.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&re(C)}function L(C){const y=C.textures;for(let X=0,ct=y.length;X<ct;X++){const nt=y[X];if(S(nt)&&nt.mipmapsAutoUpdate===!0){const vt=T(C),Mt=i.get(nt).__webglTexture;e.bindTexture(vt,Mt),v(vt),e.unbindTexture()}}}const ut=[];function St(C){if(C.samples>0){if(at(C)===!1){const y=C.textures,X=C.width,ct=C.height;let nt=n.COLOR_BUFFER_BIT;const vt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=i.get(C),K=y.length>1;if(K)for(let mt=0;mt<y.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let mt=0;mt<y.length;mt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[mt]);const F=i.get(y[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,X,ct,0,0,X,ct,nt,n.NEAREST),c===!0&&(ut.length=0,ut.push(n.COLOR_ATTACHMENT0+mt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ut.push(vt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let mt=0;mt<y.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[mt]);const F=i.get(y[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,F,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){const y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function qt(C){return Math.min(s.maxSamples,C.samples)}function at(C){const y=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Kt(C){const y=o.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function Tt(C,y){const X=C.colorSpace,ct=C.format,nt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==ws&&X!==bi&&(Me.getTransfer(X)===Ae?(ct!==Ln||nt!==yn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ye("WebGLTextures: Unsupported texture color space:",X)),y}function At(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=xt,this.resetTextureUnits=k,this.getTextureUnits=W,this.setTextureUnits=ot,this.setTexture2D=it,this.setTexture2DArray=ht,this.setTexture3D=Ct,this.setTextureCube=gt,this.rebindTextures=ae,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=at,this.dispose=N}function K2(n,t){function e(i,s=bi){let r;const o=Me.getTransfer(s);if(i===yn)return n.UNSIGNED_BYTE;if(i===ic)return n.UNSIGNED_SHORT_4_4_4_4;if(i===sc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ff)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===df)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===hf)return n.BYTE;if(i===uf)return n.SHORT;if(i===lr)return n.UNSIGNED_SHORT;if(i===nc)return n.INT;if(i===ti)return n.UNSIGNED_INT;if(i===Dn)return n.FLOAT;if(i===fn)return n.HALF_FLOAT;if(i===pf)return n.ALPHA;if(i===mf)return n.RGB;if(i===Ln)return n.RGBA;if(i===Pi)return n.DEPTH_COMPONENT;if(i===di)return n.DEPTH_STENCIL;if(i===gf)return n.RED;if(i===rc)return n.RED_INTEGER;if(i===Ki)return n.RG;if(i===oc)return n.RG_INTEGER;if(i===ac)return n.RGBA_INTEGER;if(i===ao||i===lo||i===co||i===ho)if(o===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$a||i===Ja||i===Qa||i===ja)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tl||i===el||i===nl||i===il||i===sl||i===Mo||i===rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===tl||i===el)return o===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===il)return r.COMPRESSED_R11_EAC;if(i===sl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Mo)return r.COMPRESSED_RG11_EAC;if(i===rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ol||i===al||i===ll||i===cl||i===hl||i===ul||i===fl||i===dl||i===pl||i===ml||i===gl||i===_l||i===xl||i===vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ol)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===al)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ll)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ul)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ml)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_l)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ml||i===Sl||i===yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ml)return o===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===El||i===bl||i===So||i===wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===El)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===So)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const $2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J2=`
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

}`;class Q2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Df(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new on({vertexShader:$2,fragmentShader:J2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new Mr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class j2 extends Li{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,p=null;const _=typeof XRWebGLBinding<"u",m=new Q2,g={},x=e.getContextAttributes();let S=null,v=null;const T=[],w=[],M=new ft;let E=null,D=null;const R=new Sn;R.viewport=new Be;const I=new Sn;I.viewport=new Be;const O=[R,I],G=new lm;let U=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let it=T[Y];return it===void 0&&(it=new ia,T[Y]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Y){let it=T[Y];return it===void 0&&(it=new ia,T[Y]=it),it.getGripSpace()},this.getHand=function(Y){let it=T[Y];return it===void 0&&(it=new ia,T[Y]=it),it.getHandSpace()};function H(Y){const it=w.indexOf(Y.inputSource);if(it===-1)return;const ht=T[it];ht!==void 0&&(ht.update(Y.inputSource,Y.frame,l||o),ht.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",rt);for(let Y=0;Y<T.length;Y++){const it=w[Y];it!==null&&(w[Y]=null,T[Y].disconnect(it))}U=null,N=null,m.reset();for(const Y in g)delete g[Y];if(t.setRenderTarget(S),f=null,u=null,d=null,s=null,v=null,xt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(M.width,M.height,!1),D!==null){const Y=D.camera;Y.fov=D.fov,Y.zoom=D.zoom,Y.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",V),s.addEventListener("inputsourceschange",rt),x.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(M),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,Ct=null,gt=null;x.depth&&(gt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=x.stencil?di:Pi,Ct=x.stencil?Zi:ti);const Ut={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new un(u.textureWidth,u.textureHeight,{format:Ln,type:yn,depthTexture:new $i(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const ht={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new un(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),xt.setContext(s),xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function rt(Y){for(let it=0;it<Y.removed.length;it++){const ht=Y.removed[it],Ct=w.indexOf(ht);Ct>=0&&(w[Ct]=null,T[Ct].disconnect(ht))}for(let it=0;it<Y.added.length;it++){const ht=Y.added[it];let Ct=w.indexOf(ht);if(Ct===-1){for(let Ut=0;Ut<T.length;Ut++)if(Ut>=w.length){w.push(ht),Ct=Ut;break}else if(w[Ut]===null){w[Ut]=ht,Ct=Ut;break}if(Ct===-1)break}const gt=T[Ct];gt&&gt.connect(ht)}}function P(Y,it){it===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(it.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let it=Y.near,ht=Y.far;m.texture!==null&&(m.depthNear>0&&(it=m.depthNear),m.depthFar>0&&(ht=m.depthFar)),G.near=I.near=R.near=it,G.far=I.far=R.far=ht,(U!==G.near||N!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),U=G.near,N=G.far),G.layers.mask=Y.layers.mask|6,R.layers.mask=G.layers.mask&-5,I.layers.mask=G.layers.mask&-3;const Ct=Y.parent,gt=G.cameras;P(G,Ct);for(let Ut=0;Ut<gt.length;Ut++)P(gt[Ut],Ct);G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&Y.isPerspectiveCamera&&(D={camera:Y,fov:Y.fov,zoom:Y.zoom}),k(Y,G,Ct)};function k(Y,it,ht){ht===null?Y.matrix.copy(it.matrixWorld):(Y.matrix.copy(ht.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(it.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(it.projectionMatrix),Y.projectionMatrixInverse.copy(it.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ts*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(Y){return g[Y]};let W=null;function ot(Y,it){if(h=it.getViewerPose(l||o),p=it,h!==null){const ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Ct=!1;ht.length!==G.cameras.length&&(G.cameras.length=0,Ct=!0);for(let Ft=0;Ft<ht.length;Ft++){const Yt=ht[Ft];let Qt=null;if(f!==null)Qt=f.getViewport(Yt);else{const dt=d.getViewSubImage(u,Yt);Qt=dt.viewport,Ft===0&&(t.setRenderTargetTextures(v,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(v))}let J=O[Ft];J===void 0&&(J=new Sn,J.layers.enable(Ft),J.viewport=new Be,O[Ft]=J),J.matrix.fromArray(Yt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Yt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Ft===0&&(G.matrix.copy(J.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Ct===!0&&G.cameras.push(J)}const gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();const Ft=d.getDepthInformation(ht[0]);Ft&&Ft.isValid&&Ft.texture&&m.init(Ft,s.renderState)}if(gt&&gt.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let Ft=0;Ft<ht.length;Ft++){const Yt=ht[Ft].camera;if(Yt){let Qt=g[Yt];Qt||(Qt=new Df,g[Yt]=Qt);const J=d.getCameraImage(Yt);Qt.sourceTexture=J}}}}for(let ht=0;ht<T.length;ht++){const Ct=w[ht],gt=T[ht];Ct!==null&&gt!==void 0&&gt.update(Ct,it,l||o)}W&&W(Y,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),p=null}const xt=new Xf;xt.setAnimationLoop(ot),this.setAnimationLoop=function(Y){W=Y},this.dispose=function(){}}}const tx=new $t,ed=new oe;ed.set(-1,0,0,0,1,0,0,0,1);function ex(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Hf(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,S,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,x,S):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===_n&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===_n&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const x=t.get(g),S=x.envMap,v=x.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(tx.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ed),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,x,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===_n&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){const x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function nx(n,t,e,i){let s={},r={};function o(x,S){const v=S.program;i.uniformBlockBinding(x,v,s[x.id])}function a(x,S){let v=s[x.id];v===void 0&&(p(x),v=c(x),s[x.id]=v,x.addEventListener("dispose",m));const T=S.program;i.updateUBOMapping(x,T);const w=t.render.frame;r[x.id]!==w&&(l(x),r[x.id]=w)}function c(x){const S=n.createBuffer(),v=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,v,T),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function l(x){const S=s[x.id],v=x.uniforms,T=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,M=v.length;w<M;w++){const E=v[w];if(Array.isArray(E))for(let D=0,R=E.length;D<R;D++)h(E[D],w,D,T);else h(E,w,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,S,v,T){if(u(x,S,v,T)===!0){const w=x.__offset,M=x.value;if(Array.isArray(M)){let E=0;for(let D=0;D<M.length;D++){const R=M[D],I=_(R,!0);d(R,x.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(M,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,x.__data)}}function d(x,S,v){typeof x=="number"||typeof x=="boolean"?S[v]=x:x.isMatrix3?(S[v]=x.elements[0],S[v+1]=x.elements[1],S[v+2]=x.elements[2],S[v+3]=0,S[v+4]=x.elements[3],S[v+5]=x.elements[4],S[v+6]=x.elements[5],S[v+7]=0,S[v+8]=x.elements[6],S[v+9]=x.elements[7],S[v+10]=x.elements[8],S[v+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-v),v):x.toArray(S,v)}function u(x,S,v,T){const w=x.value,M=S+"_"+v;if(Array.isArray(w)){T[M]===void 0&&(T[M]=[]);const E=T[M];let D=!1;for(let R=0;R<w.length;R++)f(w[R],E,R)===!0&&(D=!0);return D}return f(w,T,M)}function f(x,S,v){if(S[v]===void 0)return typeof x=="number"||typeof x=="boolean"?S[v]=x:ArrayBuffer.isView(x)?S[v]=x.slice():S[v]=x.clone(),!0;{const T=S[v];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return S[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function p(x){const S=x.uniforms;let v=0;const T=16;for(let M=0,E=S.length;M<E;M++){const D=Array.isArray(S[M])?S[M]:[S[M]];for(let R=0,I=D.length;R<I;R++){const O=D[R],G=Array.isArray(O.value)?O.value:[O.value],U=Array.isArray(S[M])||Array.isArray(O.value);let N=v;for(let V=0,rt=G.length;V<rt;V++){const P=G[V],k=_(P,U),W=v%T,ot=W%k.boundary,xt=W+ot;v+=ot,xt!==0&&T-xt<k.storage&&(v+=T-xt),V===0&&(N=v),v+=k.storage}const H=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new H((v-N)/Float32Array.BYTES_PER_ELEMENT),O.__offset=N}}const w=v%T;return w>0&&(v+=T-w),x.__size=v,x.__cache={},this}function _(x,S){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(x){const S=x.target;S.removeEventListener("dispose",m),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(const x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}const ix=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Zn=null;function sx(){return Zn===null&&(Zn=new dc(ix,16,16,Ki,fn),Zn.name="DFG_LUT",Zn.minFilter=tn,Zn.magFilter=tn,Zn.wrapS=fi,Zn.wrapT=fi,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}class rx{constructor(t={}){const{canvas:e=I0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=yn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const _=f,m=new Set([ac,oc,rc]),g=new Set([yn,ti,lr,Zi,ic,sc]),x=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]};let T=null,w=null;const M=[],E=[];let D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let I=!1,O=null,G=null,U=null,N=null;this._outputColorSpace=Rn;let H=0,V=0,rt=null,P=-1,k=null;const W=new Be,ot=new Be;let xt=null;const Y=new ne(0);let it=0,ht=e.width,Ct=e.height,gt=1,Ut=null,Nt=null;const Ft=new Be(0,0,ht,Ct),Yt=new Be(0,0,ht,Ct);let Qt=!1;const J=new hr,dt=new pc;let pt=!1,bt=!1;const yt=new $t,Jt=new b,zt=new Be,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ae=!1;function xe(){return rt===null?gt:1}let L=i;function ut(A,B){return e.getContext(A,B)}let St,qt,at,Kt,Tt,At,C,y,X,ct,nt,vt,Mt,K,$,mt,F,st,j,_t,Et,et,wt;try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Kl}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),L===null){const B="webgl2";if(L=ut(B,A),L===null)throw ut(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(A){throw e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),ye("WebGLRenderer: "+A.message),A}function kt(){St=new l_(L),St.init(),Et=new K2(L,St),qt=new Jg(L,St,t,Et),at=new q2(L,St),qt.reversedDepthBuffer&&u&&at.buffers.depth.setReversed(!0),G=L.createFramebuffer(),U=L.createFramebuffer(),N=L.createFramebuffer(),Kt=new u_(L),Tt=new I2,At=new Z2(L,St,at,Tt,qt,Et,Kt),C=new a_(R),y=new dm(L),et=new Kg(L,y),X=new c_(L,y,Kt,et),ct=new d_(L,X,y,et,Kt),st=new f_(L,qt,At),$=new Qg(Tt),nt=new L2(R,C,St,qt,et,$),vt=new ex(R,Tt),Mt=new U2,K=new H2(St),F=new Zg(R,C,at,ct,p,c),mt=new Y2(R,ct,qt),wt=new nx(L,Kt,qt,at),j=new $g(L,St,Kt),_t=new h_(L,St,Kt),Kt.programs=nt.programs,R.capabilities=qt,R.extensions=St,R.properties=Tt,R.renderLists=Mt,R.shadowMap=mt,R.state=at,R.info=Kt}_!==yn&&(D=new m_(_,e.width,e.height,a,s,r));const lt=new j2(R,L);this.xr=lt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const A=St.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=St.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(A){A!==void 0&&(gt=A,this.setSize(ht,Ct,!1))},this.getSize=function(A){return A.set(ht,Ct)},this.setSize=function(A,B,Q=!0){if(lt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=A,Ct=B,e.width=Math.floor(A*gt),e.height=Math.floor(B*gt),Q===!0&&(e.style.width=A+"px",e.style.height=B+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(ht*gt,Ct*gt).floor()},this.setDrawingBufferSize=function(A,B,Q){ht=A,Ct=B,gt=Q,e.width=Math.floor(A*Q),e.height=Math.floor(B*Q),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(_===yn){ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(W)},this.getViewport=function(A){return A.copy(Ft)},this.setViewport=function(A,B,Q,q){A.isVector4?Ft.set(A.x,A.y,A.z,A.w):Ft.set(A,B,Q,q),at.viewport(W.copy(Ft).multiplyScalar(xe()).round())},this.getScissor=function(A){return A.copy(Yt)},this.setScissor=function(A,B,Q,q){A.isVector4?Yt.set(A.x,A.y,A.z,A.w):Yt.set(A,B,Q,q),at.scissor(ot.copy(Yt).multiplyScalar(xe()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(A){at.setScissorTest(Qt=A)},this.setOpaqueSort=function(A){Ut=A},this.setTransparentSort=function(A){Nt=A},this.getClearColor=function(A){return A.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,Q=!0){let q=0;if(A){let Z=!1;if(rt!==null){const Pt=rt.texture.format;Z=m.has(Pt)}if(Z){const Pt=rt.texture.type,Xt=g.has(Pt),Rt=F.getClearColor(),Ot=F.getClearAlpha(),Vt=Rt.r,te=Rt.g,le=Rt.b;Xt?(x[0]=Vt,x[1]=te,x[2]=le,x[3]=Ot,L.clearBufferuiv(L.COLOR,0,x)):(S[0]=Vt,S[1]=te,S[2]=le,S[3]=Ot,L.clearBufferiv(L.COLOR,0,S))}else q|=L.COLOR_BUFFER_BIT}B&&(q|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),F.dispose(),Mt.dispose(),K.dispose(),At.dispose(),Tt.dispose(),C.dispose(),ct.dispose(),X.dispose(),et.dispose(),wt.dispose(),nt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",ve),lt.removeEventListener("sessionend",Oe),_e.stop()};function Gt(A){A.preventDefault(),jc("WebGLRenderer: Context Lost."),I=!0}function jt(){jc("WebGLRenderer: Context Restored."),I=!1;const A=Kt.autoReset,B=mt.enabled,Q=mt.autoUpdate,q=mt.needsUpdate,Z=mt.type;kt(),Kt.autoReset=A,mt.enabled=B,mt.autoUpdate=Q,mt.needsUpdate=q,mt.type=Z}function Dt(A){ye("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ge(A){const B=A.target;B.removeEventListener("dispose",ge),Ie(B)}function Ie(A){Ht(A),Tt.remove(A)}function Ht(A){const B=Tt.get(A).programs;B!==void 0&&(B.forEach(function(Q){nt.releaseProgram(Q)}),A.isShaderMaterial&&nt.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,Q,q,Z,Pt){B===null&&(B=re);const Xt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Rt=sn(A,B,Q,q,Z);at.setMaterial(q,Xt);let Ot=Q.index,Vt=1;if(q.wireframe===!0){if(Ot=X.getWireframeAttribute(Q),Ot===void 0)return;Vt=2}const te=Q.drawRange,le=Q.attributes.position;let It=te.start*Vt,ue=(te.start+te.count)*Vt;Pt!==null&&(It=Math.max(It,Pt.start*Vt),ue=Math.min(ue,(Pt.start+Pt.count)*Vt)),Ot!==null?(It=Math.max(It,0),ue=Math.min(ue,Ot.count)):le!=null&&(It=Math.max(It,0),ue=Math.min(ue,le.count));const we=ue-It;if(we<0||we===1/0)return;et.setup(Z,q,Rt,Q,Ot);let Re,Te=j;if(Ot!==null&&(Re=y.get(Ot),Te=_t,Te.setIndex(Re)),Z.isMesh)q.wireframe===!0?(at.setLineWidth(q.wireframeLinewidth*xe()),Te.setMode(L.LINES)):Te.setMode(L.TRIANGLES);else if(Z.isLine){let qe=q.linewidth;qe===void 0&&(qe=1),at.setLineWidth(qe*xe()),Z.isLineSegments?Te.setMode(L.LINES):Z.isLineLoop?Te.setMode(L.LINE_LOOP):Te.setMode(L.LINE_STRIP)}else Z.isPoints?Te.setMode(L.POINTS):Z.isSprite&&Te.setMode(L.TRIANGLES);if(Z.isBatchedMesh)if(St.get("WEBGL_multi_draw"))Te.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const qe=Z._multiDrawStarts,Zt=Z._multiDrawCounts,dn=Z._multiDrawCount,Ee=Ot?y.get(Ot).bytesPerElement:1,Ii=Tt.get(q).currentProgram.getUniforms();for(let ln=0;ln<dn;ln++)Ii.setValue(L,"_gl_DrawID",ln),Te.render(qe[ln]/Ee,Zt[ln])}else if(Z.isInstancedMesh)Te.renderInstances(It,we,Z.count);else if(Q.isInstancedBufferGeometry){const qe=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Zt=Math.min(Q.instanceCount,qe);Te.renderInstances(It,we,Zt)}else Te.render(It,we)};function Wt(A,B,Q,q){O!==null&&A.isNodeMaterial&&O.setObject(q,A),pt===!0&&$.setState(A,Q,!1),A.transparent===!0&&A.side===kn&&A.forceSinglePass===!1?(A.side=_n,A.needsUpdate=!0,Fe(A,B,q),A.side=Yi,A.needsUpdate=!0,Fe(A,B,q),A.side=kn):Fe(A,B,q)}this.compile=function(A,B,Q=null){Q===null&&(Q=A),O!==null&&O.renderStart(A,B,Q),w=K.get(Q),w.init(B),E.push(w),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),A!==Q&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),bt=this.localClippingEnabled,pt=$.init(this.clippingPlanes,bt),pt===!0&&$.setGlobalState(this.clippingPlanes,B),O!==null&&mt.render(w.state.shadowsArray,Q,B);const q=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Pt=Z.material;if(Pt)if(Array.isArray(Pt))for(let Xt=0;Xt<Pt.length;Xt++){const Rt=Pt[Xt];Wt(Rt,Q,B,Z),q.add(Rt)}else Wt(Pt,Q,B,Z),q.add(Pt)}),w=E.pop(),O!==null&&O.renderEnd(),q},this.compileAsync=function(A,B,Q=null){const q=this.compile(A,B,Q);return new Promise(Z=>{function Pt(){if(q.forEach(function(Xt){const Ot=Tt.get(Xt).currentProgram;(Ot===void 0||Ot.isReady())&&q.delete(Xt)}),q.size===0){Z(A);return}setTimeout(Pt,10)}St.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let ie=null;function Le(A){ie&&ie(A)}function ve(){_e.stop()}function Oe(){_e.start()}const _e=new Xf;_e.setAnimationLoop(Le),typeof self<"u"&&_e.setContext(self),this.setAnimationLoop=function(A){ie=A,lt.setAnimationLoop(A),A===null?_e.stop():_e.start()},lt.addEventListener("sessionstart",ve),lt.addEventListener("sessionend",Oe),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(A,B);const Q=lt.enabled===!0&&lt.isPresenting===!0,q=D!==null&&(rt===null||Q)&&D.begin(R,rt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(B),B=lt.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,B,rt),w=K.get(A,E.length),w.init(B),w.state.textureUnits=At.getTextureUnits(),E.push(w),yt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?dt.setFromArrayCamera(B):J.setFromProjectionMatrix(yt,Gn,B.reversedDepth),bt=this.localClippingEnabled,pt=$.init(this.clippingPlanes,bt),T=Mt.get(A,M.length),T.init(),M.push(T),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){const Xt=R.xr.getDepthSensingMesh();Xt!==null&&se(Xt,B,-1/0,R.sortObjects)}se(A,B,0,R.sortObjects),T.finish(),O!==null&&O.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(Ut,Nt),ae=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,ae&&F.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),pt===!0&&$.beginShadows();const Z=w.state.shadowsArray;if(mt.render(Z,A,B),pt===!0&&$.endShadows(),(q&&D.hasRenderPass())===!1){const Xt=T.opaque,Rt=T.transmissive;if(w.setupLights(),B.isArrayCamera){const Ot=B.cameras;if(Rt.length>0)for(let Vt=0,te=Ot.length;Vt<te;Vt++){const le=Ot[Vt];In(Xt,Rt,A,le)}ae&&F.render(A);for(let Vt=0,te=Ot.length;Vt<te;Vt++){const le=Ot[Vt];Ye(T,A,le,le.viewport)}}else Rt.length>0&&In(Xt,Rt,A,B),ae&&F.render(A),Ye(T,A,B)}rt!==null&&V===0&&(At.updateMultisampleRenderTarget(rt),At.updateRenderTargetMipmap(rt)),q&&D.end(R),A.isScene===!0&&A.onAfterRender(R,A,B),et.resetDefaultState(),P=-1,k=null,E.pop(),E.length>0?(w=E[E.length-1],At.setTextureUnits(w.state.textureUnits),pt===!0&&$.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,M.pop(),M.length>0?T=M[M.length-1]:T=null,O!==null&&O.renderEnd()};function se(A,B,Q,q){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const Xt=B.isArrayCamera?dt:J;if(!A.frustumCulled||A.intersectsFrustum(Xt)){q&&zt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(yt);const Rt=ct.update(A),Ot=A.material;Ot.visible&&T.push(A,Rt,Ot,Q,zt.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){const Xt=B.isArrayCamera?dt:J;if(!A.frustumCulled||A.intersectsFrustum(Xt)){const Rt=ct.update(A),Ot=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),zt.copy(A.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),zt.copy(Rt.boundingSphere.center)),zt.applyMatrix4(A.matrixWorld).applyMatrix4(yt)),Array.isArray(Ot)){const Vt=Rt.groups;for(let te=0,le=Vt.length;te<le;te++){const It=Vt[te],ue=Ot[It.materialIndex];ue&&ue.visible&&T.push(A,Rt,ue,Q,zt.z,It,B)}}else Ot.visible&&T.push(A,Rt,Ot,Q,zt.z,null,B)}}}const Pt=A.children;for(let Xt=0,Rt=Pt.length;Xt<Rt;Xt++)se(Pt[Xt],B,Q,q)}function Ye(A,B,Q,q){const{opaque:Z,transmissive:Pt,transparent:Xt}=A;w.setupLightsView(Q),pt===!0&&$.setGlobalState(R.clippingPlanes,Q),q&&at.viewport(W.copy(q)),Z.length>0&&nn(Z,B,Q),Pt.length>0&&nn(Pt,B,Q),Xt.length>0&&nn(Xt,B,Q),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function In(A,B,Q,q){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){const It=St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new un(1,1,{generateMipmaps:!0,type:It?fn:yn,minFilter:Ti,samples:Math.max(4,qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}const Pt=w.state.transmissionRenderTarget[q.id],Xt=q.viewport||W;Pt.setSize(Xt.z*R.transmissionResolutionScale,Xt.w*R.transmissionResolutionScale);const Rt=R.getRenderTarget(),Ot=R.getActiveCubeFace(),Vt=R.getActiveMipmapLevel();R.setRenderTarget(Pt),R.getClearColor(Y),it=R.getClearAlpha(),it<1&&R.setClearColor(16777215,.5),R.clear(),ae&&F.render(Q);const te=R.toneMapping;R.toneMapping=mi;const le=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),pt===!0&&$.setGlobalState(R.clippingPlanes,q),nn(A,Q,q),At.updateMultisampleRenderTarget(Pt),At.updateRenderTargetMipmap(Pt),St.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let ue=0,we=B.length;ue<we;ue++){const Re=B[ue],{object:Te,geometry:qe,material:Zt,group:dn}=Re;if(Zt.side===kn&&Te.layers.test(q.layers)){const Ee=Zt.side;Zt.side=_n,Zt.needsUpdate=!0,ni(Te,Q,q,qe,Zt,dn),Zt.side=Ee,Zt.needsUpdate=!0,It=!0}}It===!0&&(At.updateMultisampleRenderTarget(Pt),At.updateRenderTargetMipmap(Pt))}R.setRenderTarget(Rt,Ot,Vt),R.setClearColor(Y,it),le!==void 0&&(q.viewport=le),R.toneMapping=te}function nn(A,B,Q){const q=B.isScene===!0?B.overrideMaterial:null;for(let Z=0,Pt=A.length;Z<Pt;Z++){const Xt=A[Z],{object:Rt,geometry:Ot,group:Vt}=Xt;let te=Xt.material;te.allowOverride===!0&&q!==null&&(te=q),Rt.layers.test(Q.layers)&&ni(Rt,B,Q,Ot,te,Vt)}}function ni(A,B,Q,q,Z,Pt){O!==null&&Z.isNodeMaterial&&O.setObject(A,Z),A.onBeforeRender(R,B,Q,q,Z,Pt),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(R,B,Q,q,A,Pt),Z.transparent===!0&&Z.side===kn&&Z.forceSinglePass===!1?(Z.side=_n,Z.needsUpdate=!0,R.renderBufferDirect(Q,B,q,Z,A,Pt),Z.side=Yi,Z.needsUpdate=!0,R.renderBufferDirect(Q,B,q,Z,A,Pt),Z.side=kn):R.renderBufferDirect(Q,B,q,Z,A,Pt),A.onAfterRender(R,B,Q,q,Z,Pt)}function Ge(A){let B=0;for(const Q of A)Q.texture!==null&&B++;return B}function Fe(A,B,Q){B.isScene!==!0&&(B=re);const q=Tt.get(A),Z=w.state.lights,Pt=w.state.shadowsArray,Xt=Z.state.version,Rt=nt.getParameters(A,Z.state,Pt,B,Q,w.state.lightProbeGridArray),Ot=nt.getProgramCacheKey(Rt);let Vt=q.programs;q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;const te=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;q.envMap=C.get(A.envMap||q.environment,te),q.envMapRotation=q.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Vt===void 0&&(A.addEventListener("dispose",ge),Vt=new Map,q.programs=Vt,q.programVariants=new Map);let le=Vt.get(Ot);if(le!==void 0){if(q.currentProgram===le&&q.lightsStateVersion===Xt)return an(A,Rt),le}else Rt.uniforms=nt.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,Q,Rt),A.onBeforeCompile(Rt,R),le=nt.acquireProgram(Rt,Ot),Vt.set(Ot,le),q.uniforms=Rt.uniforms;const It=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(It.clippingPlanes=$.uniform),an(A,Rt),q.needsLights=si(A),q.lightsStateVersion=Xt,q.needsLights&&(It.ambientLightColor.value=Z.state.ambient,It.lightProbe.value=Z.state.probe,It.sunLights.value=Z.state.sun,It.sunLightShadows.value=Z.state.sunShadow,It.directionalLights.value=Z.state.directional,It.directionalLightShadows.value=Z.state.directionalShadow,It.spotLights.value=Z.state.spot,It.spotLightShadows.value=Z.state.spotShadow,It.rectAreaLights.value=Z.state.rectArea,It.ltc_1.value=Z.state.rectAreaLTC1,It.ltc_2.value=Z.state.rectAreaLTC2,It.pointLights.value=Z.state.point,It.pointLightShadows.value=Z.state.pointShadow,It.hemisphereLights.value=Z.state.hemi,It.sunShadowMatrix.value=Z.state.sunShadowMatrix,It.sunShadowCascade.value=Z.state.sunShadowCascade,It.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,It.spotLightMatrix.value=Z.state.spotLightMatrix,It.spotLightMap.value=Z.state.spotLightMap,It.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=Ge(w.state.lightProbeGridArray),q.currentProgram=le,q.uniformsList=null,le}function Je(A,B,Q,q,Z){const Pt=Tt.get(A),Xt=Pt.currentProgram.id+","+q+","+Z;let Rt=Pt.programVariants.get(Xt);return Rt===void 0?(Rt=Fe(A,B,Q),Pt.programVariants.set(Xt,Rt)):(Pt.currentProgram=Rt,Pt.uniformsList=null,Pt.outputColorSpace=q,Pt.toneMapping=Z),Rt}function ii(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=uo.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function an(A,B){const Q=Tt.get(A);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function sn(A,B,Q,q,Z){B.isScene!==!0&&(B=re),At.resetTextureUnits();const Pt=B.fog,Xt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,Rt=rt===null?R.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Me.workingColorSpace,Ot=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Vt=C.get(q.envMap||Xt,Ot),te=q.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,le=!!Q.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),It=!!Q.morphAttributes.position,ue=!!Q.morphAttributes.normal,we=!!Q.morphAttributes.color;let Re=mi;q.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Re=R.toneMapping);const Te=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,qe=Te!==void 0?Te.length:0,Zt=Tt.get(q),dn=w.state.lights;if(pt===!0&&(bt===!0||A!==k)){const ze=A===k&&q.id===P;$.setState(q,A,ze)}let Ee=!1,Ii=!1;q.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==dn.state.version||Z.isBatchedMesh&&Zt.batching===!1||!Z.isBatchedMesh&&Zt.batching===!0||Z.isBatchedMesh&&Zt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Zt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Zt.instancing===!1||!Z.isInstancedMesh&&Zt.instancing===!0||Z.isSkinnedMesh&&Zt.skinning===!1||!Z.isSkinnedMesh&&Zt.skinning===!0||Z.isInstancedMesh&&Zt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Zt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Zt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Zt.instancingMorph===!1&&Z.morphTexture!==null||Zt.envMap!==Vt||q.fog===!0&&Zt.fog!==Pt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==$.numPlanes||Zt.numIntersection!==$.numIntersection)||Zt.vertexAlphas!==te||Zt.vertexTangents!==le||Zt.morphTargets!==It||Zt.morphNormals!==ue||Zt.morphColors!==we||Zt.morphTargetsCount!==qe||Zt.numLightProbeGrids!==Ge(w.state.lightProbeGridArray)?Ee=!0:(Zt.outputColorSpace!==Rt||Zt.toneMapping!==Re)&&(Ii=!0):(Ee=!0,Zt.__version=q.version);let ln=Zt.currentProgram;(Ee===!0||Ii===!0)&&(ln=Ii===!0?Je(q,B,Z,Rt,Re):Fe(q,B,Z),O&&q.isNodeMaterial&&O.onUpdateProgram(q,ln,Zt));let br=!1,xi=!1,Ni=!1;const Se=ln.getUniforms(),rn=Zt.uniforms;if(at.useProgram(ln.program)&&(br=!0,xi=!0,Ni=!0),q.id!==P&&(P=q.id,xi=!0),br||k!==A){at.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Se.setValue(L,"projectionMatrix",A.projectionMatrix),Se.setValue(L,"viewMatrix",A.matrixWorldInverse);const Qe=Se.map.cameraPosition;Qe!==void 0&&Qe.setValue(L,Jt.setFromMatrixPosition(A.matrixWorld)),qt.logarithmicDepthBuffer&&Se.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Se.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),k!==A&&(k=A,xi=!0,Ni=!0)}if(Zt.needsLights&&(dn.state.sunShadowMap.length>0&&Se.setValue(L,"sunShadowMap",dn.state.sunShadowMap,At),dn.state.directionalShadowMap.length>0&&Se.setValue(L,"directionalShadowMap",dn.state.directionalShadowMap,At),dn.state.spotShadowMap.length>0&&Se.setValue(L,"spotShadowMap",dn.state.spotShadowMap,At),dn.state.pointShadowMap.length>0&&Se.setValue(L,"pointShadowMap",dn.state.pointShadowMap,At)),Z.isSkinnedMesh){Se.setOptional(L,Z,"bindMatrix"),Se.setOptional(L,Z,"bindMatrixInverse");const ze=Z.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),Se.setValue(L,"boneTexture",ze.boneTexture,At))}Z.isBatchedMesh&&(Se.setOptional(L,Z,"batchingTexture"),Se.setValue(L,"batchingTexture",Z._matricesTexture,At),Se.setOptional(L,Z,"batchingIdTexture"),Se.setValue(L,"batchingIdTexture",Z._indirectTexture,At),Se.setOptional(L,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Se.setValue(L,"batchingColorTexture",Z._colorsTexture,At));const Nn=Q.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&st.update(Z,Q,ln),(xi||Zt.receiveShadow!==Z.receiveShadow)&&(Zt.receiveShadow=Z.receiveShadow,Se.setValue(L,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(rn.envMapIntensity.value=B.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=sx()),xi){if(Se.setValue(L,"toneMappingExposure",R.toneMappingExposure),Zt.needsLights&&vn(rn,Ni),Pt&&q.fog===!0&&vt.refreshFogUniforms(rn,Pt),vt.refreshMaterialUniforms(rn,q,gt,Ct,w.state.transmissionRenderTarget[A.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){const ze=v;let Qe=0;for(const ri of w.state.lightProbeGridArray)ri.texture!==null&&(ze.textures[Qe]=ri.texture,ze.min[Qe]=ri.boundingBox.min,ze.max[Qe]=ri.boundingBox.max,ze.resolution[Qe]=ri.resolution,Qe++);for(const ri in ze)ze[ri].length=Qe;rn.probesSH.value=ze.textures,rn.probesMin.value=ze.min,rn.probesMax.value=ze.max,rn.probesResolution.value=ze.resolution}uo.upload(L,ii(Zt),rn,At)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(uo.upload(L,ii(Zt),rn,At),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Se.setValue(L,"center",Z.center),Se.setValue(L,"modelViewMatrix",Z.modelViewMatrix),Se.setValue(L,"normalMatrix",Z.normalMatrix),Se.setValue(L,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){const ze=q.uniformsGroups;for(let Qe=0,ri=ze.length;Qe<ri;Qe++){const Bc=ze[Qe];wt.update(Bc,ln),wt.bind(Bc,ln)}}return ln}function vn(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function si(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(A,B,Q){const q=Tt.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Tt.get(A.texture).__webglTexture=B,Tt.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Q,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){const Q=Tt.get(A);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,Q=0){rt=A,H=B,V=Q;let q=null,Z=!1,Pt=!1;if(A){const Rt=Tt.get(A);if(Rt.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(L.FRAMEBUFFER,Rt.__webglFramebuffer),W.copy(A.viewport),ot.copy(A.scissor),xt=A.scissorTest,at.viewport(W),at.scissor(ot),at.setScissorTest(xt),P=-1;return}else if(Rt.__webglFramebuffer===void 0)At.setupRenderTarget(A);else if(Rt.__hasExternalTextures)At.rebindTextures(A,Tt.get(A.texture).__webglTexture,Tt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const te=A.depthTexture;if(Rt.__boundDepthTexture!==te){if(te!==null&&Tt.has(te)&&(A.width!==te.image.width||A.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");At.setupDepthRenderbuffer(A)}}const Ot=A.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Pt=!0);const Vt=Tt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Vt[B])?q=Vt[B][Q]:q=Vt[B],Z=!0):A.samples>0&&At.useMultisampledRTT(A)===!1?q=Tt.get(A).__webglMultisampledFramebuffer:Array.isArray(Vt)?q=Vt[Q]:q=Vt,W.copy(A.viewport),ot.copy(A.scissor),xt=A.scissorTest}else W.copy(Ft).multiplyScalar(gt).floor(),ot.copy(Yt).multiplyScalar(gt).floor(),xt=Qt;if(Q!==0&&(q=G),at.bindFramebuffer(L.FRAMEBUFFER,q)&&at.drawBuffers(A,q),at.viewport(W),at.scissor(ot),at.setScissorTest(xt),Z){const Rt=Tt.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,Rt.__webglTexture,Q)}else if(Pt){const Rt=B;for(let Ot=0;Ot<A.textures.length;Ot++){const Vt=Tt.get(A.textures[Ot]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ot,Vt.__webglTexture,Q,Rt)}}else if(A!==null&&Q!==0){const Rt=Tt.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Rt.__webglTexture,Q)}P=-1};function Yn(A){const B=Tt.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=qt.textureFormatReadable(A.format),B.__typeReadable=qt.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,Q,q,Z,Pt,Xt,Rt=0){if(!(A&&A.isWebGLRenderTarget)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Tt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ot=Ot[Xt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot){at.bindFramebuffer(L.FRAMEBUFFER,Ot);try{const Vt=A.textures[Rt],te=Vt.format,le=Vt.type;A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Rt);const It=Yn(Vt);if(It.__formatReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-q&&Q>=0&&Q<=A.height-Z&&L.readPixels(B,Q,q,Z,Et.convert(te),Et.convert(le),Pt)}finally{const Vt=rt!==null?Tt.get(rt).__webglFramebuffer:null;at.bindFramebuffer(L.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(A,B,Q,q,Z,Pt,Xt,Rt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Tt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ot=Ot[Xt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot)if(B>=0&&B<=A.width-q&&Q>=0&&Q<=A.height-Z){at.bindFramebuffer(L.FRAMEBUFFER,Ot);const Vt=A.textures[Rt],te=Vt.format,le=Vt.type;A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Rt);const It=Yn(Vt);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ue=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ue),L.bufferData(L.PIXEL_PACK_BUFFER,Pt.byteLength,L.STREAM_READ),L.readPixels(B,Q,q,Z,Et.convert(te),Et.convert(le),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);const we=rt!==null?Tt.get(rt).__webglFramebuffer:null;at.bindFramebuffer(L.FRAMEBUFFER,we);const Re=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await N0(L,Re,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ue),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Pt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(ue),L.deleteSync(Re),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,Q=0){const q=Math.pow(2,-Q),Z=Math.floor(A.image.width*q),Pt=Math.floor(A.image.height*q),Xt=B!==null?B.x:0,Rt=B!==null?B.y:0;At.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,Q,0,0,Xt,Rt,Z,Pt),at.unbindTexture()},this.copyTextureToTexture=function(A,B,Q=null,q=null,Z=0,Pt=0){let Xt,Rt,Ot,Vt,te,le,It,ue,we;const Re=A.isCompressedTexture?A.mipmaps[Pt]:A.image;if(Q!==null)Xt=Q.max.x-Q.min.x,Rt=Q.max.y-Q.min.y,Ot=Q.isBox3?Q.max.z-Q.min.z:1,Vt=Q.min.x,te=Q.min.y,le=Q.isBox3?Q.min.z:0;else{const Se=Math.pow(2,-Z);Xt=Math.floor(Re.width*Se),Rt=Math.floor(Re.height*Se),A.isDataArrayTexture?Ot=Re.depth:A.isData3DTexture?Ot=Math.floor(Re.depth*Se):Ot=1,Vt=0,te=0,le=0}q!==null?(It=q.x,ue=q.y,we=q.z):(It=0,ue=0,we=0);const Te=Et.convert(B.format),qe=Et.convert(B.type);let Zt;B.isData3DTexture?(At.setTexture3D(B,0),Zt=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(At.setTexture2DArray(B,0),Zt=L.TEXTURE_2D_ARRAY):(At.setTexture2D(B,0),Zt=L.TEXTURE_2D),at.activeTexture(L.TEXTURE0),at.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),at.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),at.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);const dn=at.getParameter(L.UNPACK_ROW_LENGTH),Ee=at.getParameter(L.UNPACK_IMAGE_HEIGHT),Ii=at.getParameter(L.UNPACK_SKIP_PIXELS),ln=at.getParameter(L.UNPACK_SKIP_ROWS),br=at.getParameter(L.UNPACK_SKIP_IMAGES);at.pixelStorei(L.UNPACK_ROW_LENGTH,Re.width),at.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Re.height),at.pixelStorei(L.UNPACK_SKIP_PIXELS,Vt),at.pixelStorei(L.UNPACK_SKIP_ROWS,te),at.pixelStorei(L.UNPACK_SKIP_IMAGES,le);const xi=A.isDataArrayTexture||A.isData3DTexture,Ni=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){const Se=Tt.get(A),rn=Tt.get(B),Nn=Tt.get(Se.__renderTarget),ze=Tt.get(rn.__renderTarget);at.bindFramebuffer(L.READ_FRAMEBUFFER,Nn.__webglFramebuffer),at.bindFramebuffer(L.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Qe=0;Qe<Ot;Qe++)xi&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.get(A).__webglTexture,Z,le+Qe),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.get(B).__webglTexture,Pt,we+Qe)),L.blitFramebuffer(Vt,te,Vt+Xt,te+Rt,It,ue,It+Xt,ue+Rt,L.DEPTH_BUFFER_BIT,L.NEAREST);at.bindFramebuffer(L.READ_FRAMEBUFFER,null),at.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||Tt.has(A)){const Se=Tt.get(A),rn=Tt.get(B);at.bindFramebuffer(L.READ_FRAMEBUFFER,U),at.bindFramebuffer(L.DRAW_FRAMEBUFFER,N);for(let Nn=0;Nn<Ot;Nn++)xi?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Se.__webglTexture,Z,le+Nn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Se.__webglTexture,Z),Ni?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,rn.__webglTexture,Pt,we+Nn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,rn.__webglTexture,Pt),Z!==0?L.blitFramebuffer(Vt,te,Vt+Xt,te+Rt,It,ue,It+Xt,ue+Rt,L.COLOR_BUFFER_BIT,L.NEAREST):Ni?L.copyTexSubImage3D(Zt,Pt,It,ue,we+Nn,Vt,te,Xt,Rt):L.copyTexSubImage2D(Zt,Pt,It,ue,Vt,te,Xt,Rt);at.bindFramebuffer(L.READ_FRAMEBUFFER,null),at.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ni?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Zt,Pt,It,ue,we,Xt,Rt,Ot,Te,qe,Re.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(Zt,Pt,It,ue,we,Xt,Rt,Ot,Te,Re.data):L.texSubImage3D(Zt,Pt,It,ue,we,Xt,Rt,Ot,Te,qe,Re):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Pt,It,ue,Xt,Rt,Te,qe,Re.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Pt,It,ue,Re.width,Re.height,Te,Re.data):L.texSubImage2D(L.TEXTURE_2D,Pt,It,ue,Xt,Rt,Te,qe,Re);at.pixelStorei(L.UNPACK_ROW_LENGTH,dn),at.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ee),at.pixelStorei(L.UNPACK_SKIP_PIXELS,Ii),at.pixelStorei(L.UNPACK_SKIP_ROWS,ln),at.pixelStorei(L.UNPACK_SKIP_IMAGES,br),Pt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&L.generateMipmap(Zt),at.unbindTexture()},this.initRenderTarget=function(A){Tt.get(A).__webglFramebuffer===void 0&&At.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?At.setTextureCube(A,0):A.isData3DTexture?At.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?At.setTexture2DArray(A,0):At.setTexture2D(A,0),at.unbindTexture()},this.resetState=function(){H=0,V=0,rt=null,at.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}}const su={type:"change"},Tc={type:"start"},nd={type:"end"},Qr=new gr,ru=new Kn,ox=Math.cos(70*Tl.DEG2RAD),Ze=new b,Mn=2*Math.PI,be={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},wa=1e-6;class ax extends um{constructor(t,e=null){super(t,e),this.state=be.NONE,this.target=new b,this.cursor=new b,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ms.ROTATE,MIDDLE:Ms.DOLLY,RIGHT:Ms.PAN},this.touches={ONE:xs.ROTATE,TWO:xs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new b,this._lastQuaternion=new Ne,this._lastTargetPosition=new b,this._quat=new Ne().setFromUnitVectors(t.up,new b(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Uh,this._sphericalDelta=new Uh,this._scale=1,this._panOffset=new b,this._rotateStart=new ft,this._rotateEnd=new ft,this._rotateDelta=new ft,this._panStart=new ft,this._panEnd=new ft,this._panDelta=new ft,this._dollyStart=new ft,this._dollyEnd=new ft,this._dollyDelta=new ft,this._dollyDirection=new b,this._mouse=new ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=cx.bind(this),this._onPointerDown=lx.bind(this),this._onPointerUp=hx.bind(this),this._onContextMenu=_x.bind(this),this._onMouseWheel=dx.bind(this),this._onKeyDown=px.bind(this),this._onTouchStart=mx.bind(this),this._onTouchMove=gx.bind(this),this._onMouseDown=ux.bind(this),this._onMouseMove=fx.bind(this),this._interceptControlDown=xx.bind(this),this._interceptControlUp=vx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=be.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(su),this.update(),this.state=be.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;Ze.copy(e).sub(this.target),Ze.applyQuaternion(this._quat),this._spherical.setFromVector3(Ze),this.autoRotate&&this.state===be.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Mn:i>Math.PI&&(i-=Mn),s<-Math.PI?s+=Mn:s>Math.PI&&(s-=Mn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ze.setFromSpherical(this._spherical),Ze.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ze),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Ze.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new b(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new b(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Ze.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Qr.origin.copy(this.object.position),Qr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Qr.direction))<ox?this.object.lookAt(this.target):(ru.setFromNormalAndCoplanarPoint(this.object.up,this.target),Qr.intersectPlane(ru,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>wa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>wa||this._lastTargetPosition.distanceToSquared(this.target)>wa?(this.dispatchEvent(su),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Mn/60*this.autoRotateSpeed*t:Mn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ze.setFromMatrixColumn(e,0),Ze.multiplyScalar(-t),this._panOffset.add(Ze)}_panUp(t,e){this.screenSpacePanning===!0?Ze.setFromMatrixColumn(e,1):(Ze.setFromMatrixColumn(e,0),Ze.crossVectors(this.object.up,Ze)),Ze.multiplyScalar(t),this._panOffset.add(Ze)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ze.copy(s).sub(this.target);let r=Ze.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function lx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function cx(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function hx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(nd),this.state=be.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ux(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ms.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=be.DOLLY;break;case Ms.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=be.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=be.ROTATE}break;case Ms.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=be.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=be.PAN}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(Tc)}function fx(n){switch(this.state){case be.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case be.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case be.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function dx(n){this.enabled===!1||this.enableZoom===!1||this.state!==be.NONE||(n.preventDefault(),this.dispatchEvent(Tc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(nd))}function px(n){this.enabled!==!1&&this._handleKeyDown(n)}function mx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case xs.ROTATE:if(this.enableRotate===!1){this.state=be.NONE;break}this._handleTouchStartRotate(n),this.state=be.TOUCH_ROTATE;break;case xs.PAN:if(this.enablePan===!1){this.state=be.NONE;break}this._handleTouchStartPan(n),this.state=be.TOUCH_PAN;break;default:this.state=be.NONE}break;case 2:switch(this.touches.TWO){case xs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=be.TOUCH_DOLLY_PAN;break;case xs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=be.TOUCH_DOLLY_ROTATE;break;default:this.state=be.NONE}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(Tc)}function gx(n){switch(this._trackPointer(n),this.state){case be.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case be.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case be.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case be.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=be.NONE}}function _x(n){this.enabled!==!1&&n.preventDefault()}function xx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function vx(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Mx extends He{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new ft(.5,.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(e){e.element&&e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this.rotation2D=t.rotation2D,this}}const ps=new b,ou=new $t,au=new $t,lu=new b,cu=new b;class Sx{constructor(t={}){const e=this;let i,s,r,o;const a={objects:new WeakMap},c=t.element!==void 0?t.element:document.createElement("div");c.style.overflow="hidden",this.domElement=c,this.sortObjects=!0,this.getSize=function(){return{width:i,height:s}},this.render=function(p,_){p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),ou.copy(_.matrixWorldInverse),au.multiplyMatrices(_.projectionMatrix,ou),h(p,p,_),this.sortObjects&&f(p)},this.setSize=function(p,_){i=p,s=_,r=i/2,o=s/2,c.style.width=p+"px",c.style.height=_+"px"};function l(p){p.isCSS2DObject&&(p.element.style.display="none");for(let _=0,m=p.children.length;_<m;_++)l(p.children[_])}function h(p,_,m){if(p.visible===!1){l(p);return}if(p.isCSS2DObject){ps.setFromMatrixPosition(p.matrixWorld),ps.applyMatrix4(au);const g=ps.z>=-1&&ps.z<=1&&p.layers.test(m.layers)===!0,x=p.element;if(x.style.display=g===!0?"":"none",g===!0){p.onBeforeRender(e,_,m);const v=100*p.center.x,T=100*p.center.y;x.style.transformOrigin=`${v}% ${T}%`;const w=-p.rotation2D,M=ps.x*r+r,E=-ps.y*o+o;x.style.transform=`translate(${-v}%, ${-T}%) translate(${M}px, ${E}px) rotate(${w}rad)`,x.parentNode!==c&&c.appendChild(x),p.onAfterRender(e,_,m)}const S={distanceToCameraSquared:d(m,p)};a.objects.set(p,S)}for(let g=0,x=p.children.length;g<x;g++)h(p.children[g],_,m)}function d(p,_){return lu.setFromMatrixPosition(p.matrixWorld),cu.setFromMatrixPosition(_.matrixWorld),lu.distanceToSquared(cu)}function u(p){const _=[];return p.traverseVisible(function(m){m.isCSS2DObject&&_.push(m)}),_}function f(p){const _=u(p).sort(function(g,x){if(g.renderOrder!==x.renderOrder)return x.renderOrder-g.renderOrder;const S=a.objects.get(g).distanceToCameraSquared,v=a.objects.get(x).distanceToCameraSquared;return S-v}),m=_.length;for(let g=0,x=_.length;g<x;g++)_[g].element.style.zIndex=m-g}}}function Xo(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new De;c.morphTargetsRelative=a;let l=0;for(let h=0;h<n.length;++h){const d=n[h];let u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0;const d=[];for(let u=0;u<n.length;++u){const f=n[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=n[u].attributes.position.count}c.setIndex(d)}for(const h in r){const d=hu(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][u]);const p=hu(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function hu(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){const h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Xn(o,e,i);let c=0;for(let l=0;l<n.length;++l){const h=n[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){const _=h.getComponent(u,p);a.setComponent(u+d,p,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function yx(n,t=Math.PI/3){const e=n.index?n.toNonIndexed():n,i=e.attributes.position,s=i.count;let r;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)r=i.array;else{r=new Float64Array(s*3);for(let v=0;v<s;v++)r[3*v+0]=i.getX(v),r[3*v+1]=i.getY(v),r[3*v+2]=i.getZ(v)}const o=Math.cos(t),a=(1+1e-10)*100,c=s/3,l=new Float64Array(c*3);for(let v=0;v<c;v++){const T=9*v,w=r[T+0],M=r[T+1],E=r[T+2],D=r[T+3],R=r[T+4],I=r[T+5],O=r[T+6],G=r[T+7],U=r[T+8],N=O-D,H=G-R,V=U-I,rt=w-D,P=M-R,k=E-I,W=H*k-V*P,ot=V*rt-N*k,xt=N*P-H*rt,Y=1/(Math.sqrt(W*W+ot*ot+xt*xt)||1);l[3*v+0]=W*Y,l[3*v+1]=ot*Y,l[3*v+2]=xt*Y}const h=new Int32Array(s),d=new Float64Array(s*3);let u=1;for(;u<s*2;)u<<=1;const f=u-1,p=new Int32Array(u);let _=0;for(let v=0;v<s;v++){const T=3*v,w=Math.trunc(r[T+0]*a),M=Math.trunc(r[T+1]*a),E=Math.trunc(r[T+2]*a);let D=(Math.imul(w,73856093)^Math.imul(M,19349663)^Math.imul(E,83492791))&f;for(;;){const R=p[D];if(R===0){const O=3*_;d[O+0]=w,d[O+1]=M,d[O+2]=E,p[D]=_+1,h[v]=_++;break}const I=3*(R-1);if(d[I+0]===w&&d[I+1]===M&&d[I+2]===E){h[v]=R-1;break}D=D+1&f}}const m=new Int32Array(_+1);for(let v=0;v<s;v++)m[h[v]+1]++;for(let v=0;v<_;v++)m[v+1]+=m[v];const g=new Int32Array(s),x=m.slice(0,_);for(let v=0;v<c;v++){const T=3*v;g[x[h[T+0]]++]=v,g[x[h[T+1]]++]=v,g[x[h[T+2]]++]=v}const S=new Float32Array(s*3);for(let v=0;v<c;v++){const T=3*v,w=l[T+0],M=l[T+1],E=l[T+2];for(let D=0;D<3;D++){const R=T+D,I=h[R];let O=0,G=0,U=0;for(let H=m[I],V=m[I+1];H<V;H++){const rt=3*g[H],P=l[rt+0],k=l[rt+1],W=l[rt+2];w*P+M*k+E*W>o&&(O+=P,G+=k,U+=W)}const N=1/(Math.sqrt(O*O+G*G+U*U)||1);S[3*R+0]=O*N,S[3*R+1]=G*N,S[3*R+2]=U*N}}return e.setAttribute("normal",new Xn(S,3,!1)),e}const Ex=new b(0,.04,.62),bx=new b(0,-.05,.14),Pe=(n,t,e)=>new b(n,t,e),Ll=Pe(-1,0,0),wx=Pe(0,-1,0),gn=n=>n.origin.clone().addScaledVector(n.z,n.size.z);function ms(n,t,e,i){const s=t.clone().sub(n),r=s.length();s.normalize();const o=Ll.clone().addScaledVector(s,-Ll.dot(s)).normalize();return{origin:n.clone(),x:o,y:s.clone().cross(o),z:s,size:Pe(e,i,r)}}function jr(n,t,e){const i=s=>e?s.clone().transformDirection(e):s.clone();return{origin:n,x:i(Ll),y:i(wx),z:i(Pe(0,0,1)),size:t}}function Yo(n){const t=n.plan.kind==="humanoid"?n.plan:n.plan.kind==="human"?void 0:null;if(t===null)return;const e=n.height,i=e/1.75,s=n.posture==="sitting",r=e*n.legShare,o=.26*e,a=s?r-o:0,c=r-a,l=n.headHeight/2,h=n.limbRadius*1.15,d=n.hipHalf*.55,u=.06*i,f={};for(const[R,I]of[[-1,"left"],[1,"right"]]){const O=R*d,G=Pe(O,0,c);let U,N,H=h,V=h,rt;s?(U=Pe(O,.24*e,o),N=Pe(O,.24*e,u+h),H=h*.9,rt=jr(Pe(O,.24*e+.04*i,0),Pe(h*2.2,.16*i,u))):t!=null&&t.digitigrade?(U=Ex.clone().multiply(Pe(1,e,c)).setX(O),N=bx.clone().multiplyScalar(e).setX(O),V=h*1.15,H=h*.85,rt=jr(Pe(O,.06*e,0),Pe(h*2.1,h*3.57,u))):(N=Pe(O,0,u+h),U=N.clone().lerp(Pe(O,0,c-h*.5),.5),rt=jr(Pe(O,.04*i,0),Pe(h*2.2,.16*i,u))),f[`${I}_thigh`]=ms(U,G,V*2,V*2),f[`${I}_shin`]=ms(N,U,H*2,H*2),f[`${I}_foot`]=rt}const p=(t==null?void 0:t.hunch)??0,_=new $t().makeTranslation(0,0,c).multiply(new $t().makeRotationX(-p)),m=(R,I,O)=>Pe(R,I,O).applyMatrix4(_),g=(e-a-c)/Math.cos(p),x=g-n.headHeight-.045*e,S=.05*e,v=x-n.limbRadius*1.2,T=.045*i*(t?t.shape.limbs*(t.neckScale??1):1),w=(R,I,O,G)=>ms(m(R.x,R.y,R.z),m(I.x,I.y,I.z),O,G);f.waist=w(Pe(0,0,-.07*e),Pe(0,0,S),n.hipHalf*2,Math.max(n.hipHalf,n.waistHalf)*2*.62),f.torso=w(Pe(0,0,S),Pe(0,0,x),n.shoulderHalf*2,Math.max(n.waistHalf,n.shoulderHalf*.92)*2*.55),f.neck=w(Pe(0,0,x-.01),Pe(0,0,g-l*1.6),T*2,T*2);const M=m(0,0,g-l),E=t?new $t().makeRotationFromEuler(new Xe(-t.droop,t.droop*.6,0)):void 0,D=Pe(0,0,1).transformDirection(E??new $t);f.head=jr(M.clone().addScaledVector(D,-l),Pe(2*.84*l,2*.95*l,n.headHeight),E);for(const[R,I]of[[-1,"left"],[1,"right"]]){const O=m(R*n.shoulderHalf,0,v);let G;if(t){const V=s?c+.02*e:Math.max(.05*e,t.wristShare*e),rt=Math.max(.12*e,O.z-V);G=Pe(R*(n.hipHalf+n.limbRadius*1.6),O.y+Math.tan(t.reach)*rt+(s?.08*i:0),O.z-rt)}else G=Pe(R*(n.hipHalf+n.limbRadius*1.6),s?.08*i:0,c-.02*e);const U=O.clone().lerp(G,.5),N=n.limbRadius;f[`${I}_upper_arm`]=ms(U,O,N*2,N*2),f[`${I}_forearm`]=ms(G,U,N*2,N*2);const H=t?G.clone().sub(O).normalize():Pe(0,0,-1);f[`${I}_hand`]=ms(G.clone().addScaledVector(H,N*2.55),G,N*2.5,N*2.5)}return f}function id(n){return new $t().makeTranslation(0,n.height/2,.13*(n.height/1.75)).multiply(new $t().makeRotationX(Math.PI/2))}function Tx(n){const t=Yo(n);if(!t||n.posture!=="reclining")return t;const e=id(n);for(const i of Object.values(t)){i.origin.applyMatrix4(e);for(const s of[i.x,i.y,i.z])s.transformDirection(e)}return t}function Ax(n){return new $t().makeBasis(n.x.clone().multiplyScalar(n.size.x),n.y.clone().multiplyScalar(n.size.y),n.z.clone().multiplyScalar(n.size.z)).setPosition(n.origin)}const z=(n,t,e)=>new b(n,t,e),tt=(n,t)=>({...n,name:t});function Il(n,t){for(const e of n)e.geometry.applyMatrix4(t);return n}function Rx(n){const t=n.plan;return t.kind==="humanoid"?Lx(n,t):t.kind==="animal"?Ix(n,t):Cx(n)}function Cx(n){const t=n.height,e=n.footprint?Math.min(n.footprint.width,n.footprint.depth):.36*(t/1.75),i=Math.max(.02,Math.min(e*.45,t/4));return[tt(ce(z(0,0,i),z(0,0,Math.max(i*1.01,t-i)),i,n.colours.skin),"placeholder")]}const uu=[.8,.4,.1,-.25,.6,-.1,.25];function Px(n,t){const e=n.geometry.index?n.geometry.toNonIndexed():n.geometry;e!==n.geometry&&n.geometry.dispose();const i=e.getAttribute("position").count;e.setIndex([...Array(i).keys()]),e.computeVertexNormals();const s=new Float32Array(i);for(let r=0;r<i/3;r++)s.fill(uu[r*3%uu.length],r*3,r*3+3);return{...n,geometry:e,shade:s,tone:t}}const Ta=new b(.85,1.35,.85);function Dx(n,t,e,i){const s=n.colours,r=t.headColour??s.skin,o=s.eyes??An,a=[],c=l=>[-1,1].map(l);switch(t.head){case"wolf":{a.push(tt(Lt(z(0,0,0),e,r,z(.92,.95,.9),12),"skull")),a.push(tt(Lt(z(0,e*.95,-e*.28),e*.5,t.accent,z(.72,1.55,.68),10),"muzzle")),a.push(tt(Lt(z(0,e*.8,-e*.58),e*.36,t.accent,z(.66,1.3,.45),8),"jaw")),a.push(tt(Lt(z(0,e*1.7,-e*.18),e*.15,An,void 0,8),"nose")),a.push(...c(l=>tt(bn(z(l*e*.5,-e*.1,e*.6),z(l*.32,-.1,1).normalize(),e*.28,e*.85,r,4),"ear"))),a.push(...c(l=>tt(Lt(z(l*e*.36,e*.74,e*.16),e*.11,o,void 0,8),"eye")));break}case"slack":{a.push(tt(Lt(z(0,0,0),e,r,z(.84,.95,1),12),"skull")),a.push(...c(l=>tt(Lt(z(l*e*.32,e*.84,e*(l<0?.14:.06)),e*.11,o,void 0,8),"eye"))),a.push(...c(l=>tt(Lt(z(l*e*.32,e*.93,e*(l<0?.14:.06)),e*.04,An,void 0,6),"pupil"))),a.push(tt(Ue(new Ri(e*.13,e*.3,6),r,z(0,e*.98,-e*.08)),"nose")),a.push(tt(Lt(z(0,e*.84,-e*.48),e*.16,t.accent,z(1.2,.5,1),8),"mouth")),a.push(...c(l=>tt(Lt(z(l*e*.84,0,0),e*.22,r,z(.5,1,1.3),8),"ear")));break}case"ghoul":{a.push(tt(Lt(z(0,0,e*.08),e,r,z(.8,.92,1),12),"skull")),a.push(tt(Lt(z(0,e*.32,-e*.55),e*.62,t.accent,z(1.08,.95,.72),10),"jaw")),a.push(tt(Qi(z(0,e*.92,-e*.58),z(e*.7,e*.06,e*.07),An),"mouth")),a.push(...c(l=>tt(Lt(z(l*e*.3,e*.78,e*.18),e*.09,o,void 0,8),"eye"))),a.push(...c(l=>tt(bn(z(l*e*.74,0,e*.1),z(l,-.3,.5).normalize(),e*.16,e*.4,r,4),"ear")));break}case"primate":{a.push(tt(Lt(z(0,0,0),e,r,z(.95,.9,.95),12),"skull")),a.push(tt(Lt(z(0,e*.42,-e*.08),e*.7,t.accent,z(.85,.75,.95),10),"face")),a.push(tt(ce(z(-e*.46,e*.82,e*.26),z(e*.46,e*.82,e*.26),e*.14,r,!1),"brow")),a.push(tt(Lt(z(0,e*.86,-e*.36),e*.38,t.accent,z(1.1,.8,.75),8),"muzzle")),a.push(...c(l=>tt(Lt(z(l*e*.12,e*1.15,-e*.3),e*.05,An,void 0,6),"nostril"))),a.push(...c(l=>tt(Lt(z(l*e*.3,e*.92,e*.1),e*.09,o,void 0,8),"eye"))),a.push(...c(l=>tt(Lt(z(l*e*.95,0,0),e*.26,t.accent,z(.5,1,1.1),8),"ear")));break}case"crystal":{a.push(tt(Ue(new Mc(e,0),r,z(0,0,0),void 0,z(.86,.95,1.05)),"skull")),a.push(...c(l=>tt(Ue(new Sc(e*.12,0),o,z(l*e*.32,e*.82,e*.12)),"eye"))),a.push(tt(bn(z(e*.15,-e*.2,e*.75),z(.25,-.35,1).normalize(),e*.2,e*.7,t.accent,4),"spur"));break}case"shark":{a.push(tt(Lt(z(0,e*.25,0),e,r,Ta,12),"snout")),a.push(tt(Lt(z(0,e*.32,-e*.3),e,t.accent,z(.78,1.25,.58),10),"underside"));const l=1.9,h=new Wn(1,.06,3,16,l);h.rotateZ(Math.PI/2-l/2),h.scale(e*.8,e*1.27,e),h.translate(0,e*.32,-e*.36),a.push(tt({geometry:h,colour:An},"mouth"));for(const _ of[-1,1]){const m=48*Math.PI/180;a.push(tt(Lt(z(_*e*Ta.x*Math.sin(m),e*.25+e*Ta.y*Math.cos(m),e*.08),e*.12,o,void 0,8),"eye")),a.push(tt(Lt(z(_*e*.17,e*1.54,-e*.1),e*.045,An,void 0,6),"nostril"));for(let g=0;g<3;g++)a.push(tt(Qi(z(_*e*.5,-e*(.05+g*.14),-e*.82),z(e*.05,e*.035,e*.3),xo(r,An,.55)),"gill"))}const d=-e*.45,u=-e*1.2,f=new Qn(e*.6,i*1.05,d-u,12,1);f.rotateX(Math.PI/2),f.translate(0,e*.05,(d+u)/2),a.push(tt({geometry:f,colour:r},"taper"));const p=new Ri(e*.42,e*.95,4);p.scale(.22,1,1),p.rotateX(Math.PI/2-.45),a.push(tt(Ue(p,r,z(0,-e*.2,e*.95)),"fin"));break}}if(n.headCovered){const l=new En(e*1.08,12,5,0,Math.PI*2,0,Math.PI/2);l.rotateX(-.5),a.push(tt({geometry:l,colour:s.head},"hood"))}return a}function Lx(n,t){const e=n.colours,i=n.height,s=i/1.75,r=t.covering==="crystal",o=n.posture==="sitting",a=Yo(n),c=gn(a.left_thigh).z,l=a.head.size.z/2,h=n.limbRadius*1.15,d=a.left_foot.size.z,u=[];for(const D of["left","right"]){const R=a[`${D}_thigh`],I=a[`${D}_shin`],O=a[`${D}_foot`],G=O.origin.x;o||!t.digitigrade?(o?(u.push(tt(ce(gn(R),R.origin,h,e.legs,!r),"thigh")),u.push(tt(ce(R.origin,I.origin,I.size.x/2,e.legs,!r),"shin"))):u.push(...Co(gn(R).addScaledVector(R.z,-h*.5),R.origin,I.origin,h,e.legs,["thigh","shin"],!r)),u.push(Qi(z(G,O.origin.y,d/2),O.size.clone(),e.feet))):(u.push(tt(ce(gn(R),R.origin,R.size.x/2,e.legs,!r),"thigh")),u.push(tt(ce(R.origin,I.origin,I.size.x/2,e.legs,!r),"shin")),u.push(tt(ce(I.origin,z(G,.03*i,d),h*.65,e.feet,!r),"heel")),u.push(tt(Lt(O.origin.clone().setZ(d*.6),h*1.05,e.feet,z(1,1.7,.6),8),"paw")))}const f=new $t().makeBasis(a.waist.x.clone().negate(),a.waist.y.clone().negate(),a.waist.z).setPosition(0,0,c),p=a.waist.origin.clone().sub(z(0,0,c)).dot(a.waist.z),_=p+a.waist.size.z,m=_+a.torso.size.z,g=m-n.limbRadius*1.2,x=a.neck.size.x/2,S=r?6:void 0,v=[jn(p,_,n.hipHalf,n.waistHalf,.62,e.hips,0,S),jn(_,m,n.waistHalf,n.shoulderHalf*.92,.55,e.torso,0,S),ce(z(-n.shoulderHalf*.9,0,g),z(n.shoulderHalf*.9,0,g),n.limbRadius*1.35,e.torso,!r),jn(m-.01,m-.01+a.neck.size.z,x,x,1,e.neck,0,S)];if(t.chest&&e.torso===e.skin){const D=m-_;v.push(tt(Lt(z(0,n.shoulderHalf*.1,_+D*.7),1,t.accent,z(n.shoulderHalf*.72,n.shoulderHalf*.42,D*.24),12),"chest")),v.push(tt(Lt(z(0,n.waistHalf*.12,_+D*.35),1,t.accent,z(n.waistHalf*.6,n.waistHalf*.45,D*.3),12),"chest"))}if(r)for(const[D,R,I,O,G]of[[-.75,-.1,-.5,-.3,1],[.7,-.15,.45,-.4,.8],[.25,-.45,.2,-.8,.9],[-.3,-.4,-.3,-.7,.7]])v.push(tt(bn(z(D*n.shoulderHalf,R*n.shoulderHalf,g+n.limbRadius*.4),z(I,O,1).normalize(),.035*s*G,.16*s*G,t.accent,4),"shard"));u.push(...Il(v,f));const T=a.head,w=T.origin.clone().addScaledVector(T.z,l);u.push(...Il(Dx(n,t,l,x),new $t().makeBasis(T.x.clone().negate(),T.y.clone().negate(),T.z).setPosition(w)));for(const D of["left","right"]){const R=a[`${D}_upper_arm`],I=a[`${D}_hand`];u.push(...Co(gn(R),R.origin,a[`${D}_forearm`].origin,n.limbRadius,e.arms,["upper arm","forearm"],!r)),u.push(tt(Lt(I.origin.clone().addScaledVector(I.z,n.limbRadius*1.25),n.limbRadius*1.25,e.hands,void 0,8),"hand"))}const M=e.skin,E=w.z+l*.8;for(const D of n.extras)if(D==="tail"){const R=z(0,-n.hipHalf*.6,c),I=z(0,R.y-.3*s,o?.04:c-.16*i);u.push(tt(ce(R,I,n.limbRadius*(t.covering==="fur"?.85:.6),M,!1),"tail"))}else if(D==="horns"||D==="antlers")for(const R of[-1,1]){const I=z(w.x+R*l*.45,w.y,E);D==="horns"?u.push(tt(bn(I,z(R*.35,.2,1).normalize(),l*.16,l*.7,Ai,6),"horn")):u.push(tt(ce(I,I.clone().add(z(R*l,-l*.2,l*1.4)),l*.07,Ai,!1),"antler"))}else if(D==="wings")for(const R of[-1,1])u.push(tt(Ac(R,s,z(R*n.shoulderHalf*.45,-.1*s,g-.04*i).applyMatrix4(f),M),"wing"));return r?u.map(D=>Px(D,t.accent)):u}function Ix(n,t){var d,u,f,p;const e=n.height,i=t.animal==="snake",s=i?Wx(t,((d=n.footprint)==null?void 0:d.width)??e*2,((u=n.footprint)==null?void 0:u.depth)??e*8,e):Nx(t),r=new en;for(const _ of s)_.geometry.computeBoundingBox(),_.geometry.boundingBox&&r.union(_.geometry.boundingBox);const o=r.getSize(new b),a=r.getCenter(new b),c=((f=n.footprint)==null?void 0:f.width)??e*(o.x/o.z),l=((p=n.footprint)==null?void 0:p.depth)??e*(o.y/o.z),h=i?1:t.animal==="songbird"?Math.min(c/o.x,e/o.z):Math.min(c/o.x,l/o.y,e/o.z);return Il(s,new $t().makeScale(h,h,h).multiply(new $t().makeTranslation(-a.x,-a.y,-r.min.z)))}function Nx(n){switch(n.animal){case"duck":return kx(n);case"quadruped":return n.quad?Ux(n,n.quad):fu(n);case"fish":return Ox(n,n.swim??{girth:.25});case"arthropod":return Fx(n,n.bug??{legs:6,segments:3});case"tentacled":return zx(n,n.arms??{count:8});case"mollusc":return Bx(n,n.shell??"none");default:return fu(n)}}function Ux(n,t){const e=[],i=t.girth,s=.5,o=(t.sprawl?i*.35:Math.max(t.leg*2,t.height-i))+i/2,a=i*(t.sprawl?.6:.42);e.push(tt(Lt(z(0,0,o),1,n.skin,z(a,s,i/2),12),"body")),e.push(tt(Lt(z(0,.04,o-i*.2),1,n.accent,z(a*.82,s*.72,i*.32),10),"belly"));for(const p of[.32,-.32])for(const _ of[-1,1]){const m=z(_*a*.6,p,o-i*.1);if(t.sprawl){const g=z(_*(a+i*.45),p,o),x=z(_*(a+i*.7),p+.05,t.leg);e.push(tt(ce(m,g,t.leg,n.skin,!1),"leg"),tt(ce(g,x,t.leg*.85,n.skin,!1),"leg")),e.push(tt(Lt(x.clone().setZ(t.leg*.5),t.leg*1.4,n.feet,z(1.2,1.4,.4),6),"foot"))}else{const g=z(_*a*.6,p,t.leg);e.push(tt(ce(m,g,t.leg,n.skin,!1),"leg")),e.push(tt(Lt(g.clone().setZ(t.leg*.5),t.leg*1.15,n.feet,z(1,1.2,.5),6),"foot"))}}const c=z(0,s*.8,o+i*.2),l=t.neck>.12?.9:.25,h=c.clone().add(z(0,Math.cos(l)*t.neck,Math.sin(l)*t.neck));t.neck>.03&&e.push(tt(ce(c,h,Math.max(t.leg*1.1,i*.2),n.skin,!1),"neck"));const d=t.head/2,u=h.clone().add(z(0,d*.7,d*.2));e.push(tt(Lt(u,d,n.head,z(.75,1,.75),10),"head")),e.push(tt(Lt(u.clone().add(z(0,d*.75,-d*.25)),d*.45,n.accent,z(.9,1.1,.8),8),"muzzle")),e.push(tt(Lt(u.clone().add(z(0,d*1.18,-d*.2)),d*.12,n.beak,void 0,6),"nose"));for(const p of[-1,1]){e.push(tt(Lt(u.clone().add(z(p*d*.55,d*.35,d*.25)),d*.12,n.eyes,void 0,6),"eye"));const _=(m,g,x)=>u.clone().add(z(p*m*d,g*d,x*d));switch(t.ears){case"pointed":e.push(tt(bn(_(.45,-.2,.55),z(p*.3,-.1,1).normalize(),d*.22,d*.6,n.head,4),"ear"));break;case"round":e.push(tt(Lt(_(.6,-.2,.6),d*.25,n.head,z(1,.5,1),6),"ear"));break;case"long":e.push(tt(bn(_(.3,-.3,.6),z(p*.15,-.3,1).normalize(),d*.2,d*1.8,n.head,5),"ear"));break;case"floppy":e.push(tt(Lt(_(.75,-.1,0),d*.3,n.head,z(.35,.8,1.3),6),"ear"));break;case"fan":e.push(tt(Lt(_(.85,-.4,0),d*1.1,n.head,z(.12,.8,1),8),"ear"));break}}const f=t.parts??[];if(f.includes("trunk")){const p=u.clone().add(z(0,d*.85,-d*.3)),_=p.clone().add(z(0,d*.25,-p.z*.5)),m=z(0,_.y+d*.2,Math.max(t.leg,p.z*.12));e.push(tt(ce(p,_,d*.24,n.head,!1),"trunk"),tt(ce(_,m,d*.16,n.head,!1),"trunk"))}for(const p of[-1,1]){const _=(m,g,x)=>u.clone().add(z(p*m*d,g*d,x*d));if(f.includes("tusks")&&e.push(tt(bn(_(.35,.6,-.45),z(p*.15,.8,-.35).normalize(),d*.1,d*1.1,Dd,6),"tusk")),f.includes("horns")&&e.push(tt(bn(_(.35,-.1,.65),z(p*.6,.2,.8).normalize(),d*.12,d*.7,Ai,6),"horn")),f.includes("antlers")){const m=_(.3,-.1,.65),g=m.clone().add(z(p*d*.8,-d*.4,d*1.8)),x=m.clone().lerp(g,.5);e.push(tt(ce(m,g,d*.06,Ai,!1),"antler"),tt(ce(x,x.clone().add(z(0,d*.5,d*.6)),d*.05,Ai,!1),"antler"))}f.includes("wings")&&e.push(tt(Ac(p,.75,z(p*a*.6,s*.2,o+i*.45),n.wing),"wing"))}if(f.includes("shell")){const p=new En(1,12,5,0,Math.PI*2,0,Math.PI/2);p.rotateX(Math.PI/2),e.push(tt(Ue(p,n.accent,z(0,0,o-i*.15),void 0,z(a*1.15,s*1.05,i*.75)),"shell"))}if(t.tail>0){const p=z(0,-s*.95,o+i*.15),_=p.clone().add(z(0,-t.tail*.85,-t.tail*.45));_.z=Math.max(t.sprawl?i*.12:i*.08,_.z);const m=t.sprawl?i*.25:n.covering==="fur"?i*.1:i*.05;e.push(tt(ce(p,_,m,n.skin,!1),"tail"))}return e}function Ox(n,t){const e=t.girth,i=e*(t.fluke?.45:.3),s=[tt(Lt(z(0,0,e/2),1,n.skin,z(i,.5,e/2),12),"body"),tt(Lt(z(0,.04,e*.32),1,n.accent,z(i*.85,.42,e*.3),10),"belly"),tt(Lt(z(0,.33,e*.52),1,n.head,z(i*.9,.2,e*.42),10),"head"),tt(bn(z(0,-.05,e*.9),z(0,-.5,1).normalize(),e*.18,e*.45,n.skin,4),"fin"),tt(ce(z(0,-.4,e*.5),z(0,-.55,e*.5),e*.12,n.skin,!1),"tail")];for(const r of[-1,1])s.push(tt(Lt(z(r*i*.8,.4,e*.6),e*.06,n.eyes,void 0,6),"eye")),s.push(tt(Lt(z(r*i,.15,e*.25),e*.25,n.skin,z(1.2,1,.15),6),"fin")),t.fluke&&s.push(tt(Lt(z(r*e*.4,-.58,e*.5),e*.35,n.skin,z(1.2,.6,.15),8),"tail"));return t.fluke?s.push(tt(Lt(z(0,.22,e*.98),e*.05,An,void 0,6),"blowhole")):s.push(tt(Lt(z(0,-.6,e*.5),e*.5,n.skin,z(.12,.5,1.1),8),"tail")),s}function Fx(n,t){const e=Pd,i=[],s=t.segments===3?.36:.32;if(t.segments===3){i.push(tt(Lt(z(0,.12,e),.11,n.skin,z(.9,1.1,.85),8),"thorax")),i.push(tt(Lt(z(0,-.22,e),.17,n.skin,z(.9,1.4,.85),10),"abdomen"));for(const r of[-.15,-.3]){const o=new Wn(.15,.025,4,12);o.rotateX(Math.PI/2),o.scale(1,1,.85),i.push(tt(Ue(o,n.accent,z(0,r,e)),"band"))}}else i.push(tt(Lt(z(0,.12,e),.17,n.skin,z(1.1,1,.7),10),"body")),i.push(tt(Lt(z(0,-.2,e),.22,n.accent,z(1,1.1,.85),10),"abdomen"));i.push(tt(Lt(z(0,s,e),.08,n.head,void 0,8),"head"));for(const r of[-1,1]){i.push(tt(Lt(z(r*.05,s+.05,e+.04),.03,n.eyes,void 0,6),"eye"));for(let o=0;o<t.legs/2;o++){const a=.2-o*.3/(t.legs/2),c=(o-(t.legs/2-1)/2)*.12,l=z(r*.08,a,e),h=z(r*.32,a-c*.5,e+.12),d=z(r*.48,a-c,.012);i.push(tt(ce(l,h,.016,n.feet,!1),"leg"),tt(ce(h,d,.013,n.feet,!1),"leg"))}if(t.claws){const o=z(r*.12,.28,e),a=z(r*.3,.42,e);i.push(tt(ce(o,a,.03,n.skin,!1),"claw"),tt(Lt(z(r*.3,.56,e),.08,n.skin,z(.7,1.4,.6),8),"claw"))}t.wings&&i.push(tt(Lt(z(r*.17,-.05,e+.14),.25,"#e6eef2",z(.6,1.2,.05),8),"wing")),t.antennae&&i.push(tt(ce(z(r*.03,s+.06,e+.04),z(r*.15,s+.36,e+.22),.008,An,!1),"antenna"))}return i}function zx(n,t){const e=[];if(!t.mantle){const i=new En(.5,12,6,0,Math.PI*2,0,Math.PI/2);i.rotateX(Math.PI/2),e.push(tt(Ue(i,n.skin,z(0,0,.6),void 0,z(1,1,.8)),"bell")),e.push(tt(Lt(z(0,0,.62),.3,n.accent,z(1,1,.45),8),"bell"));for(let s=0;s<t.count;s++){const r=s/t.count*Math.PI*2;e.push(tt(ce(z(.35*Math.cos(r),.35*Math.sin(r),.6),z(.25*Math.cos(r),.25*Math.sin(r),.04),.018,n.accent,!1),"tentacle"))}return e}e.push(tt(Lt(z(0,-.15,.45),.3,n.skin,z(.9,1.1,1.2),10),"mantle")),e.push(tt(Lt(z(0,.1,.25),.2,n.head,void 0,10),"head"));for(const i of[-1,1])e.push(tt(Lt(z(i*.14,.22,.32),.05,n.eyes,void 0,6),"eye"));for(let i=0;i<t.count;i++){const s=i/t.count*Math.PI*2,r=z(.12*Math.cos(s),.1+.12*Math.sin(s),.12),o=z(.45*Math.cos(s),.1+.45*Math.sin(s),.035),a=z(.7*Math.cos(s+.3),.1+.7*Math.sin(s+.3),.02);e.push(tt(ce(r,o,.04,n.skin,!1),"arm"),tt(ce(o,a,.022,n.skin,!1),"arm"))}return e}function Bx(n,t){if(t==="valves"){const i=new En(1,12,5,0,Math.PI*2,0,Math.PI/2);i.rotateX(Math.PI/2);const s=i.clone();return s.rotateX(Math.PI),[tt(Ue(i,n.accent,z(0,0,.2),void 0,z(.5,.45,.18)),"shell"),tt(Ue(s,n.skin,z(0,0,.2),void 0,z(.5,.45,.18)),"shell")]}const e=[tt(ce(z(0,-.42,.08),z(0,.38,.08),.08,n.skin,!1),"body"),tt(Lt(z(0,-.02,.025),1,n.accent,z(.12,.5,.025),8),"foot"),tt(Lt(z(0,.44,.1),.08,n.head,void 0,8),"head")];for(const i of[-1,1]){const s=z(i*.07,.52,.3);e.push(tt(ce(z(i*.03,.47,.14),s,.012,n.head,!1),"stalk")),e.push(tt(Lt(s,.022,An,void 0,6),"eye"))}if(t==="coil"){const i=new Wn(.18,.09,6,14);i.rotateY(Math.PI/2),e.push(tt(Ue(i,n.accent,z(0,-.08,.27)),"shell"),tt(Lt(z(0,-.08,.27),.12,n.accent,z(.8,1,1),8),"shell"))}return e}function kx(n){const t=xo(n.skin,An,.65),e=[tt(Lt(z(0,-.02,.32),.2,n.skin,z(1.1,2.05,.95),12),"body"),tt(Lt(z(0,.24,.3),.17,n.accent,z(1.05,1,1.05),10),"breast"),...[-1,1].map(i=>tt(Lt(z(i*.16,-.08,.38),.13,n.wing,z(.55,2.1,.75),10),"wing")),tt(bn(z(0,-.38,.37),z(0,-1,.4).normalize(),.09,.17,t,5),"tail"),tt(ce(z(0,.3,.42),z(0,.36,.6),.065,n.head,!1),"neck"),tt(Ue(new Wn(.068,.014,3,10),"#f2f0ea",z(0,.31,.45)),"ring"),tt(Lt(z(0,.38,.65),.1,n.head,z(.9,1.15,.95),10),"head"),tt(Lt(z(0,.53,.61),.06,n.beak,z(.9,1.6,.38),8),"bill"),...[-1,1].map(i=>tt(Lt(z(i*.072,.42,.68),.013,n.eyes,void 0,6),"eye"))];for(const i of[-1,1])e.push(tt(ce(z(i*.07,.02,.15),z(i*.07,.04,.02),.018,n.feet,!1),"leg")),e.push(tt(Qi(z(i*.07,.08,.008),z(.08,.1,.016),n.feet),"foot"));return e}function fu(n){const t=[tt(Lt(z(0,0,.33),.2,n.skin,z(.9,1.35,1),12),"body"),tt(Lt(z(0,.17,.31),.15,n.accent,z(.9,.95,1),10),"breast"),tt(Lt(z(0,.2,.57),.12,n.head,void 0,10),"head"),tt(bn(z(0,.29,.57),z(0,1,-.15).normalize(),.045,.13,n.beak,5),"beak"),tt(Qi(z(0,-.4,.41),z(.16,.26,.025),n.wing,new Xe(-.5,0,0)),"tail"),...[-1,1].map(e=>tt(Lt(z(e*.085,.28,.61),.02,n.eyes,void 0,6),"eye")),...[-1,1].map(e=>tt(Lt(z(e*.15,-.1,.39),.12,n.wing,z(.35,2,.75),8),"wing"))];for(const e of[-1,1])t.push(tt(ce(z(e*.05,.03,.16),z(e*.05,.05,.02),.012,n.feet,!1),"leg")),t.push(tt(Qi(z(e*.05,.08,.006),z(.03,.08,.012),n.feet),"foot"));return t}const Hx=.03,Gx=.6,Vx=.022;function Wx(n,t,e,i){const s=Math.max(Gx,t,e,i),r=Math.max(Hx,s*Vx),o=r*1.3,a=Math.max(s*.1,Math.min(s*.15,i-2*r-o)),c=[];if(e>=s*.8){const x=e*.85,S=Math.max(r*1.5,Math.min(t/2-r*1.2,s*.12));for(let v=0;v<=14;v++)c.push(z(S*Math.sin(v/14*Math.PI*2.5),-x/2+v/14*x*.9,r))}else{const x=r*2.3,S=r*2.2,T=(Math.sqrt(s*.85*x/Math.PI+S*S)-S)/x,w=Math.max(16,Math.min(40,Math.round(T*14)));for(let M=0;M<=w;M++){const E=T*Math.PI*2*(1-M/w),D=S+x*E/(Math.PI*2);c.push(z(D*Math.sin(E),D*Math.cos(E),r))}}const l=c[c.length-1],h=z(0,1,0),d=x=>l.clone().addScaledVector(h,s*.06*Math.sin(x*Math.PI/2)).setZ(r+a*(1-Math.cos(x*Math.PI/2))),u=[1,2,3,4].map(x=>d(x/4)),f=[...c,...u],p=[];for(let x=0;x<f.length-1;x++){const S=(x+.5)/(f.length-1),v=x>=c.length-1,T=r*(.3+.7*Math.min(1,S/.3))*(v?.85:1);p.push(tt(ce(f[x],f[x+1],T,!v&&Math.floor(x/2)%2?n.accent:n.skin,!1),"segment"))}const _=f[f.length-1].clone().addScaledVector(h,o*.9),m=new Xe(0,0,0);p.push(tt(Ue(new En(o,10,8),n.head,_,m,z(1,1.5,.7)),"head"));for(const x of[-1,1]){const S=z(x*o*.75,o*.45,o*.3).applyEuler(m).add(_);p.push(tt(Lt(S,o*.2,n.eyes,void 0,6),"eye"))}const g=_.clone().addScaledVector(h,o*1.45);return p.push(tt(ce(g,g.clone().addScaledVector(h,o*1.1),o*.08,n.beak,!1),"tongue")),p}const pe=(n,t)=>({...n,name:t}),yr=10,Aa="#ece8e0",Xx=1.3,Yx=An,Nl=.006,ks=1.03,Ra=.005,qx=.66;function Ue(n,t,e,i,s){const r=new $t().compose(e,new Ne().setFromEuler(i??new Xe),s??new b(1,1,1));return n.applyMatrix4(r),{geometry:n,colour:t}}const sd=.05,Zx=14,Kx=1.45,$x=.15,Jx=1.8;function fo(n,t,e,i,s=1,r,o=()=>1,a=0,c={swing:1.6,lobes:5,strands:0}){if(e==="straight")return;const l=new Float32Array(n.getAttribute("position").count),h=n.getAttribute("position"),d=new b,u=new b,f=new b;for(let p=0;p<h.count;p++){d.fromBufferAttribute(h,p),u.subVectors(d,t(d)),f.copy(d);const _=Math.atan2(f.y-t(d).y,f.x-t(d).x),m=((f.z-a)*s+a)/i,[g,x]=e==="wavy"?[sd,Math.sin(m*7+c.swing*Math.sin(_*c.lobes)+c.strands*Math.sin(_*17))]:e==="curly"?[.09,Math.sin(_*7)*Math.sin(m*9)]:[.1,Math.sin(_*11)*Math.sin(m*14)];l[p]=.5+.5*x;const S=i*g*l[p]*o(d,p)/Math.max(1e-6,u.length());d.addScaledVector(u,S),h.setXYZ(p,d.x,d.y,d.z)}return h.needsUpdate=!0,n.computeVertexNormals(),l}function Qx(n,t,e,i,s,r,o,a){const c=n.getAttribute("position"),l=c.count/2,h=l/(t+1)-1,d=new Float32Array(c.count),u=new b,f=new b;for(let p=0;p<c.count;p++){const _=p%l,[m,g]=[_%(t+1),Math.floor(_/(t+1))],x=Math.floor(m/2),S=m%2===1,v=O=>{const G=Math.sin(x*12.9898+O*78.233)*43758.5453;return G-Math.floor(G)},T=2*Math.PI*g/(e*(.67+.83*v(1)))+2*Math.PI*v(2),w=Math.min(1,Math.min(m,t-m)/2),M=(S?.45+.3*v(3)+.3*Math.sin(T):.12)*w,E=S?(.2+.15*v(4))*Math.cos(T)*w:0;u.fromBufferAttribute(c,p),f.subVectors(u,i(u));const D=Math.max(1e-6,Math.hypot(f.x,f.y)),R=a(u,m),I=E*D*s/t;u.x+=(f.x/D*r*.12*M+-f.y/D*I)*R,u.y+=(f.y/D*r*.12*M+f.x/D*I)*R,g===h&&S&&(u.z-=o*v(5)),c.setXYZ(p,u.x,u.y,u.z),d[p]=M}return c.needsUpdate=!0,n.computeVertexNormals(),d}const Es=.75,Ca={straight:0,wavy:Es*.375,curly:Es*.3125,coily:Es*.3125};function jx(n,t,e){return!t||!e?n:{...n,shade:t.map(i=>Es*i*i),tone:e}}function Ul(n,t){const e=new Float32Array(n);for(let i=0;i<n;i++)e[i]=i%t%2?1:.15;return e}const du=16,pu=4,fe=n=>{const t=Math.min(1,Math.max(0,n));return t*t*(3-2*t)};function to(n){const t=Math.abs(n-Math.PI/2);return .96+.79*fe((t-.25)/.9)-.79*fe((t-1.5)/.5)}function mu(n,t,e,i,s,r,o){const a=[],c=[];for(let d=0;d<=e;d++)for(let u=0;u<=t;u++){const f=i+s*u/t,p=r(f)+(o(f)-r(f))*d/e;a.push(-n*Math.cos(f)*Math.sin(p),n*Math.cos(p),n*Math.sin(f)*Math.sin(p))}const l=(d,u)=>u*(t+1)+d;for(let d=0;d<e;d++)for(let u=0;u<t;u++){const f=l(u+1,d),p=l(u,d),_=l(u,d+1),m=l(u+1,d+1);c.push(f,p,m,p,_,m)}const h=new De;return h.setAttribute("position",new he(a,3)),h.setIndex(c),h.computeVertexNormals(),h}function t3(n,t){const e=n.getIndex();if(e){for(let i=0;i<e.count;i++){const s=e.getX(i),[r,o]=[s%(t+1),Math.floor(s/(t+1))];o===0?e.setX(i,0):r===t&&e.setX(i,o*(t+1))}e.needsUpdate=!0,n.computeVertexNormals(),Ol(n,t)}}function Ol(n,t){const e=n.getAttribute("normal");for(let i=0;i<e.count;i++){const[s,r]=[i%(t+1),Math.floor(i/(t+1))],o=r===0?0:s===t?r*(t+1):i;o!==i&&e.setXYZ(i,e.getX(o),e.getY(o),e.getZ(o))}e.needsUpdate=!0}function Fl(n){const t=n.clone(),e=t.getIndex();if(e){const r=e.array,o=new Uint32Array(r.length);for(let a=0;a<r.length;a+=3)o[a]=r[a],o[a+1]=r[a+2],o[a+2]=r[a+1];t.setIndex(new Xn(o,1))}const i=t.getAttribute("normal");for(let r=0;r<i.count;r++)i.setXYZ(r,-i.getX(r),-i.getY(r),-i.getZ(r));const s=Xo([n,t],!1);if(n.dispose(),t.dispose(),!s)throw new Error("hair could not be made two-sided");return s}function e3(n,t,e,i,s){const r=n.getAttribute("position"),o=[],a=new b;for(let f=0;f<=t;f++)o.push(r.getX(e*(t+1)+f),r.getY(e*(t+1)+f),r.getZ(e*(t+1)+f));for(let f=0;f<=t;f++){a.set(o[f*3],o[f*3+1],o[f*3+2]).sub(i);const p=Math.min(a.length(),s(a.clone().normalize()));a.setLength(p).add(i),o.push(a.x,a.y,a.z)}const c=[];for(let f=0;f<t;f++){const p=f+1===t?0:f+1,[_,m,g,x]=[f,p,t+1+f,t+1+p];c.push(_,g,m,m,g,x)}const l=new De;l.setAttribute("position",new he(o,3)),l.setIndex(c),l.computeVertexNormals();const h=Fl(l),d=h.getAttribute("normal"),u=n.getAttribute("normal");for(let f=0;f<d.count;f++){const p=e*(t+1)+f%(t+1);d.setXYZ(f,u.getX(p),u.getY(p),u.getZ(p))}return h}function Ac(n,t,e,i){const s=new Of;s.moveTo(0,0),s.quadraticCurveTo(.15,.32,.62,.44),s.quadraticCurveTo(.56,.26,.5,.2),s.quadraticCurveTo(.46,.05,.37,.08),s.quadraticCurveTo(.33,-.1,.23,-.05),s.quadraticCurveTo(.18,-.26,.08,-.22),s.quadraticCurveTo(.04,-.1,0,-.08),s.closePath();const r=new vc(s,{depth:.015,bevelEnabled:!1,curveSegments:4});return r.setIndex([...Array(r.getAttribute("position").count).keys()]),r.translate(0,0,-.0075),r.rotateX(Math.PI/2),n<0&&r.rotateZ(Math.PI),r.rotateZ(-n*.5),r.scale(t,t,t),r.translate(e.x,e.y,e.z),{geometry:r,colour:i}}const Hi=(n,t,e,i)=>ce(n,t,e,i,!1);function ce(n,t,e,i,s=!0){const r=n.distanceTo(t),o=new mc(e,Math.max(.001,r),s?2:1,s?yr:6),a=new b().subVectors(t,n).normalize(),c=new Ne().setFromUnitVectors(new b(0,1,0),a);return o.applyMatrix4(new $t().compose(n.clone().add(t).multiplyScalar(.5),c,new b(1,1,1))),{geometry:o,colour:i}}function Co(n,t,e,i,s,r,o=!0){const a=o?2:1,c=(l,h)=>{const d=t.distanceTo(l),u=[new ft(i,0),new ft(i,d)];for(let _=1;_<=a;_++){const m=_/a*(Math.PI/2);u.push(new ft(_===a?0:i*Math.cos(m),d+i*Math.sin(m)))}const f=new ko(u,o?yr:6),p=new b().subVectors(l,t).normalize();return f.applyMatrix4(new $t().compose(t,new Ne().setFromUnitVectors(new b(0,1,0),p),new b(1,1,1))),pe({geometry:f,colour:s},h)};return[c(n,r[0]),c(e,r[1])]}function jn(n,t,e,i,s,r,o=0,a=yr*2){const c=new Qn(i,e,Math.max(.001,t-n),a);return Ue(c,r,new b(0,o,(n+t)/2),new Xe(Math.PI/2,0,0),new b(1,1,s))}function Lt(n,t,e,i,s=yr){return Ue(new En(t,s,Math.max(4,s-2)),e,n,void 0,i)}function Qi(n,t,e,i){return Ue(new _i(t.x,t.y,t.z),e,n,i)}function Hs(n,t,e,i,s,r){const o=new Qn(i,i,Nl,yr*2,1,!0);return Ue(o,r,new b(n,t,e),new Xe(Math.PI/2,0,0),new b(1,1,s))}function bn(n,t,e,i,s,r=5){const o=new Ri(e,i,r,1,!0);return o.applyMatrix4(new $t().compose(n.clone().addScaledVector(t,i/2),new Ne().setFromUnitVectors(new b(0,1,0),t),new b(1,1,1))),{geometry:o,colour:s}}function n3(n,t,e,i){const[s,r]=[1.25,-2.3],o=14,a=[],c=[];for(let d=0;d<=o;d++){const u=d/o,f=s+(r-s)*u,p=Math.min(1,u/.12,(1-u)/.12),_=1+i*Math.sqrt(Math.max(0,p)),[m,g]=[Math.sin(f),Math.cos(f)];for(const[x,S]of[[1,.1],[_,.055]])for(const v of[-1,1])a.push(v*S*n,m*x*n*t.y,e+g*x*n*t.z)}const l=(d,u)=>d*4+u;for(let d=0;d<o;d++)for(const[u,f]of[[1,3],[2,0],[3,2]])c.push(l(d,u),l(d+1,f),l(d+1,u),l(d,u),l(d,f),l(d+1,f));c.push(l(0,0),l(0,3),l(0,1),l(0,0),l(0,2),l(0,3)),c.push(l(o,0),l(o,1),l(o,3),l(o,0),l(o,3),l(o,2));const h=new De;return h.setAttribute("position",new he(a,3)),h.setIndex(c),h.computeVertexNormals(),h}const rd=8;function i3(n,t,e){const i=rd,s=2,r=[];for(let l=0;l<=s;l++)for(let h=0;h<=i;h++){const d=h/i,u=-.45+1.55*d,f=.95-.5*Math.min(1,d/.6)+.45*l/s,p=new b(Math.cos(f)*Math.sin(u)*n.x,Math.cos(f)*Math.cos(u)*n.y,Math.sin(f)*n.z).normalize(),_=e(p).multiplyScalar(1.03);r.push(_.x,_.y,t+_.z)}const o=[],a=(l,h)=>h*(i+1)+l;for(let l=0;l<s;l++)for(let h=0;h<i;h++)o.push(a(h,l),a(h+1,l+1),a(h+1,l),a(h,l),a(h,l+1),a(h+1,l+1));const c=new De;return c.setAttribute("position",new he(r,3)),c.setIndex(o),c.computeVertexNormals(),c}function s3(n,t,e,i,s,r,o){const a=n.height/1.75,c=n.colours.head,l=n.colours.hairSheen,h={none:0,shaved:0,cropped:.04,short:.08,"chin-length":.18,"shoulder-length":.28,long:.42,"waist-length":.58}[n.hair]*a,d=(f,p,_,m=1.08)=>{const g=new b(f,p,_).normalize();return new b(g.x*i*s.x*m,g.y*i*s.y*m,e+g.z*i*s.z*m)},u=[];switch(t){case"ponytail":{const f=d(0,-1,.25,1.05),p=new b(0,f.y-i*.35,f.z-Math.max(h,.1*a));u.push(pe(ce(f,p,i*.2,c),"ponytail")),u.push(pe(Lt(f,i*.14,n.colours.ink,void 0,6),"ponytail"));break}case"braided":for(const f of[-1,1]){const p=d(f*.75,-.55,-.35,1.02),_=new b(f*i*.85,-i*.95,p.z-Math.max(h,.12*a));u.push(pe(ce(p,_,i*.13,c),"braid"));const m=7;for(let g=0;g<m;g++)u.push(pe(Lt(p.clone().lerp(_,g/(m-1)),i*.17,c,void 0,6),"braid"))}break;case"bun":{const f=i*.46,p=d(0,-.65,.76,r+.36),_=pe(Lt(p,f,c,void 0,12),"bun"),m=fo(_.geometry,()=>p,n.hairTexture,i*.6),g=_.geometry.getAttribute("normal"),x=new b(0,-.35,1).normalize(),S=new Float32Array(g.count);for(let w=0;w<g.count;w++){const M=Math.max(0,g.getX(w)*x.x+g.getY(w)*x.y+g.getZ(w)*x.z);S[w]=Math.min(1,.55*M*M+(m?.4*m[w]*m[w]:0))}u.push(l?{..._,shade:S,tone:l}:_);const v=d(0,-.65,.76,r+.02),T=new Wn(f*.62,i*.06,4,14);T.applyQuaternion(new Ne().setFromUnitVectors(new b(0,0,1),p.clone().sub(v).normalize())),T.translate(...v.clone().lerp(p,.45).toArray()),u.push(pe({geometry:T,colour:l??n.colours.ink},"bun"));break}case"topknot":{const f=d(0,-.1,1,1.22);u.push(pe(Lt(f,i*.26,c,void 0,8),"topknot")),u.push(pe(Lt(d(0,-.1,1,1.05),i*.14,n.colours.ink,void 0,6),"topknot"));break}case"dreadlocks":for(let f=0;f<11;f++){const p=Math.PI*(.9+1.2*f/10),_=d(Math.cos(p),Math.sin(p),.15,1.02),m=new b(_.x*1.2,_.y*1.2,_.z-Math.max(h,.1*a)*(f%2?.85:1));u.push(pe(Hi(_,m,i*.11,c),"lock"))}break;case"spiky":for(let f=0;f<9;f++){const p=f*Math.PI*2/8,_=f===8?new b(0,0,1):new b(Math.cos(p)*.7,Math.sin(p)*.7,.75).normalize();u.push(pe(bn(d(_.x,_.y,_.z,1),_,i*.14,i*.55,c),"spike"))}break;case"mohawk":u.push(pe({geometry:n3(i,s,e,n.hair==="cropped"?.5:.65),colour:c},"crest"));break;case"brushed":{u.push(pe(Hi(d(-.32,.45,.85,1.07),d(-.32,-.45,.85,1.07),i*.035,n.colours.skin),"parting"));const f=i3(s,e,o),p=l?{shade:Ul(f.getAttribute("position").count,rd+1).map(_=>_*.5),tone:l}:{};u.push(pe({geometry:f,colour:c,...p},"fringe"));break}}return u}const r3={average:{half:.26,depth:.16},small:{half:.19,depth:.12},large:{half:.34,depth:.2},pointed:{half:.26,depth:.15}};function o3(n){const t=n.colours,e=n.height,i=e/1.75,s=[],r=n.posture==="sitting",o=Yo(n),a=gn(o.left_thigh).z,c=gn(o.torso).z,l=o.head.size.z/2,h=o.head.origin.z+l,d=o.left_thigh.size.x/2,u=o.left_foot.size.z,f=new Set(n.outlined);for(const L of["left","right"]){const ut=o[`${L}_thigh`],St=o[`${L}_shin`],qt=o[`${L}_foot`],at=qt.origin.x;r?(s.push(pe(ce(gn(ut),ut.origin,d,t.legs),"thigh")),s.push(pe(ce(ut.origin,St.origin,St.size.x/2,t.legs),"shin"))):s.push(...Co(gn(ut).addScaledVector(ut.z,-d*.5),ut.origin,St.origin,d,t.legs,["thigh","shin"])),s.push(Qi(new b(at,qt.origin.y,u/2),qt.size.clone(),t.feet)),f.has("ankles")&&s.push(pe(Hs(at,St.origin.y,u+.02*i,d*ks,1,t.ink),"band")),f.has("hips")&&s.push(pe(Hs(at,r?.06*i:0,o.waist.origin.z-Nl,d*ks,1,t.ink),"band"))}const p=o.torso.origin.z;s.push(jn(o.waist.origin.z,p,n.hipHalf,n.waistHalf,.62,t.hips)),s.push(jn(p,c,n.waistHalf,n.shoulderHalf*.92,.55,t.torso));const _=gn(o.left_upper_arm).z;s.push(ce(new b(-n.shoulderHalf*.9,0,_),new b(n.shoulderHalf*.9,0,_),n.limbRadius*1.35,t.torso)),f.has("waist")&&s.push(pe(Hs(0,0,p,n.waistHalf*ks,.62,t.ink),"band"));for(const L of["left","right"]){const ut=o[`${L}_upper_arm`],St=o[`${L}_forearm`],qt=o[`${L}_hand`],at=St.origin;s.push(...Co(gn(ut),ut.origin,at,n.limbRadius,t.arms,["upper arm","forearm"])),s.push(Lt(qt.origin.clone().addScaledVector(qt.z,n.limbRadius*1.25),n.limbRadius*1.25,t.hands,void 0,8)),f.has("wrists")&&s.push(pe(Hs(at.x,at.y,at.z,n.limbRadius*ks,1,t.ink),"band"))}const m=o.neck.size.x/2;s.push(jn(o.neck.origin.z,gn(o.neck).z,m,m,1,t.neck));const g=c+n.limbRadius*.15+Nl;f.has("neck")&&s.push(pe(Hs(0,0,g,m*ks,1,t.collarEdge),"band"));const x=new b(.84,.95,1);s.push(Lt(new b(0,0,h),l,t.skin,x,14)),s.push(Ue(new Ri(l*.13,l*.3,6),t.skin,new b(0,l*.98,h-l*.08),new Xe(0,0,0)));const S=(L,ut)=>l*x.y*Math.sqrt(Math.max(0,1-(L/(l*x.x))**2-(ut/(l*x.z))**2));if(n.described&&!n.faceHidden){const L=l*.1,ut=Ld(t.skin,Aa)<Xx?Id(t.skin,Aa):void 0;for(const Kt of[-1,1]){const Tt=Kt*l*.32,At=l*.12,C=new b(Tt,S(Tt,At),h+At),y=new b(Kt*.47,1,.12).normalize(),X=new Ne().setFromUnitVectors(new b(0,1,0),y),ct=.6,nt=L/Math.sin(ct),vt=C.clone().addScaledVector(y,-nt*Math.cos(ct)+L*.05),Mt=(_t,Et,et,wt)=>{const kt=new En(_t,wt,Et>.4?2:1,0,Math.PI*2,0,Et);return kt.applyQuaternion(X),kt.translate(vt.x,vt.y,vt.z),pe({geometry:kt,colour:et},"eye")};if(s.push(Mt(nt,ct,Aa,12)),s.push(Mt(nt*1.015,Math.asin(Math.min(1,L*.6/(nt*1.015))),t.eyes??Yx,10)),ut){const _t=new Wn(L*1.1,L*.2,3,12);_t.applyQuaternion(new Ne().setFromUnitVectors(new b(0,0,1),y)),_t.translate(C.x,C.y+L*.06,C.z),s.push(pe({geometry:_t,colour:ut},"eyelid"))}const K=Kt*l*.16,$=Kt*l*.48,mt=l*.285,F=t.brow,st=new b(K,S(K,mt),h+mt),j=new b($,S($,mt-l*.015),h+mt-l*.015);s.push(pe(Hi(st,j,l*.045,F),"brow"))}const St=-l*.45,qt=l*.24,at=new b(0,S(0,St-l*.04),h+St-l*.04);for(const Kt of[-1,1]){const Tt=new b(Kt*qt,S(qt,St),h+St);s.push(pe(Hi(at,Tt,l*.04,t.faceInk),"mouth"))}}const v=n.headCovered?"loose":n.hairStyle,T=!n.headCovered&&(v==="mohawk"||n.hair==="shaved"),w=T||v==="brushed"||v==="swept_back"?"straight":n.hairTexture,M=!n.headCovered&&!T&&v!=="voluminous"&&(n.hair==="cropped"||n.hair==="short"),E=n.headCovered?1.06:T?1.04:M?n.hair==="cropped"?1.035:1.05:1.05*n.hairVolume*(v==="voluminous"?1.25:1),D=n.hairTexture==="straight"||n.hairTexture==="wavy",R=M?n.hair==="short"?E*(D?1.32:n.hairVolume*1.065):E*n.hairVolume:E,I=L=>fe((L.z/L.length()-.1)/.8),O=L=>1+(R/E-1)*I(L);let G=L=>L.clone().multiplyScalar(l),U=(L,ut,St)=>0,N=L=>L.clone().normalize(),H=L=>0,V=(L,ut)=>Number.NEGATIVE_INFINITY,rt=(L,ut,St)=>{};const P=Nd.includes(v),W={"chin-length":h-l*(n.hairTexture==="coily"?.85:n.hairTexture==="curly"?.95:1.15),"shoulder-length":_-.03*e,long:_-.12*e,"waist-length":p+.02*e}[n.hair],ot=!n.headCovered&&P&&W!==void 0,xt=h+l*.1,Y=ot&&n.hair==="chin-length"&&(n.hairTexture==="curly"||n.hairTexture==="coily"),it=ot&&!Y&&w===n.hairTexture&&n.hairTexture!=="straight",ht=ot&&n.hair!=="chin-length"&&(n.hairTexture==="curly"||n.hairTexture==="coily"),Ct=L=>ht?l*$x*fe((L-.5)/.5)*(1-fe((L-1.8)/.3)):0,gt=(L,ut)=>{const St=Math.abs(Math.atan2(L,-ut));return n.hair!=="chin-length"?xt-l*.25*fe((St-1.6)/.3)+Ct(St):xt},Ut=(L,ut)=>1-fe((Math.abs(Math.atan2(L,-ut))-(ht?Jx:.8))/.4),Nt=(L,ut)=>{if(Y&&n.hairTexture==="curly")return 1-fe((xt-(L.z+h))/(l*.1));if(!ot||Y)return 1;const St=1-fe((xt+l*ut-(L.z+h))/(l*ut))*fe((.45-L.y/l)/.3);return it?St+(1-fe((gt(L.x,L.y)+l*.03-(L.z+h))/(l*.08))-St)*Ut(L.x,L.y):St},Ft=L=>Nt(L,.15),Yt=L=>Nt(L,.3);if(n.headCovered||n.hair!=="none"){const L=!n.headCovered&&w!=="straight",ut=L&&w==="coily",St=f.has("hairline")&&!T&&!n.headCovered,qt=Math.PI*(St&&!L?.53:.55),at=ut?28:L?24:St?32:16,Kt=L?12:9,Tt=new En(l,at,Kt,0,Math.PI*2,0,qt);t3(Tt,at);const At=new b(0,0,h),C=new Xe(Math.PI/2+qx+(v==="swept_back"||v==="brushed"?.3:0),0,0),y=new b(0,0,1).applyEuler(C),X=1/Math.hypot(y.x/x.x,y.y/x.y,y.z/x.z),ct=new b(x.x*E,E,X*E),nt=new Ne().setFromEuler(C).invert();G=et=>{const wt=et.clone().applyQuaternion(nt);return et.clone().multiplyScalar(l/Math.hypot(wt.x/ct.x,wt.y/ct.y,wt.z/ct.z)*O(et))};const vt=et=>{if(R===E)return;const wt=et.getAttribute("position"),kt=new b;for(let lt=0;lt<wt.count;lt++)kt.fromBufferAttribute(wt,lt).sub(At),kt.multiplyScalar(O(kt)).add(At),wt.setXYZ(lt,kt.x,kt.y,kt.z);wt.needsUpdate=!0,et.computeVertexNormals()},Mt=et=>{if(!M)return 1;const wt=et.clone().sub(At);return fe((wt.z/wt.length()-.05)/.45)},K=T?xo(t.skin,t.head,kc):t.head,$=pe(Ue(Tt,K,At,C,ct),"cap");vt($.geometry);const mt=et=>{const wt=et.clone().sub(At).applyQuaternion(nt).divide(ct);return Math.acos(Math.max(-1,Math.min(1,wt.y/(wt.length()||1))))/qt},F=et=>n.headCovered?0:fe((mt(et)-.6)/.4),st=et=>{if(!it||n.hairTexture!=="wavy")return 0;const wt=Math.abs(Math.atan2(et.x,-et.y));return .5*fe((gt(et.x,et.y)-l*.06-et.z)/(l*.2))*(1-fe((wt-1.6)/.35))};H=et=>Mt(et)*(1-.7*F(et));const j=et=>{const wt=Math.max(F(et),st(et));if(wt<=0)return 1;const kt=et.clone().sub(At),lt=kt.length(),Gt=l*1.03/Math.hypot(kt.x/(lt*x.x),kt.y/(lt*x.y),kt.z/(lt*x.z));return Gt>=lt?1:(lt+(Gt-lt)*wt)/lt};{const et=$.geometry.getAttribute("position"),wt=new b;for(let kt=0;kt<et.count;kt++){const lt=j(wt.fromBufferAttribute(et,kt));lt!==1&&et.setXYZ(kt,At.x+(wt.x-At.x)*lt,At.y+(wt.y-At.y)*lt,wt.z)}et.needsUpdate=!0,$.geometry.computeVertexNormals()}const _t=new Ne().setFromEuler(C).invert();U=(et,wt,kt)=>{const lt=Math.hypot(et,wt)||1,Gt=new b(et/lt,wt/lt,0).applyQuaternion(_t).divide(ct),jt=new b(0,0,kt-At.z).applyQuaternion(_t).divide(ct),[Dt,ge,Ie]=[Gt.dot(Gt),2*Gt.dot(jt),jt.dot(jt)-l*l],Ht=ge*ge-4*Dt*Ie;if(Ht<0)return 0;const Wt=(-ge+Math.sqrt(Ht))/(2*Dt);return Wt*j(new b(et/lt*Wt,wt/lt*Wt,kt))};const Et=new Ne().setFromEuler(C);if(N=et=>et.clone().sub(At).applyQuaternion(_t).divide(ct).divide(ct).applyQuaternion(Et).normalize(),Ol($.geometry,at),n.headCovered)s.push($);else{const et=$.geometry.getAttribute("position"),wt=new b,kt=Array.from({length:et.count},(Wt,ie)=>Ft(wt.fromBufferAttribute(et,ie).sub(At))),lt=it?$.geometry.clone():void 0,Gt=fo($.geometry,()=>At,w,l,1,void 0,Wt=>Mt(Wt)*Yt(Wt.clone().sub(At))*(1-.7*F(Wt)));Ol($.geometry,at);const jt=new Float32Array(et.count);if(Gt)for(let Wt=0;Wt<et.count;Wt++)jt[Wt]=Es*Gt[Wt]*Gt[Wt]*kt[Wt]+Ca[w]*(1-kt[Wt]);const Dt=lt?fo(lt,()=>At,w,l,1,void 0,Wt=>H(Wt)):void 0;if(lt&&Dt&&Gt){const Wt=(ve,Oe)=>{const _e=ve.getIndex(),se=ve.getAttribute("position"),Ye=sn=>se.getZ(sn)>xt-l*.5&&se.getZ(sn)<xt+l*.35&&se.getY(sn)<l*(ht?.7:.2),In=[];for(let sn=0;sn<_e.count;sn+=3){const[vn,si,Yn]=[_e.getX(sn),_e.getX(sn+1),_e.getX(sn+2)];(Ye(vn)||Ye(si)||Ye(Yn))&&In.push(vn,si,Yn)}const nn=new De;nn.setAttribute("position",se),nn.setAttribute("normal",ve.getAttribute("normal")),nn.setIndex(In);const ni=new Ce(nn,new _r({side:kn})),Ge=new Ro,Fe=new Pn,Je=new b,ii=ve.getAttribute("position"),an=ve.getAttribute("normal");return(sn,vn,si)=>{const Yn=Math.hypot(sn,vn)||1;Ge.set(new b(0,0,si),new b(sn/Yn,vn/Yn,0));const A=Ge.intersectObject(ni,!1).at(-1);if(!(A!=null&&A.face))return;const{a:B,b:Q,c:q}=A.face;Fe.setFromAttributeAndIndices(ii,B,Q,q).getBarycoord(A.point,Je);const Z=new b().addScaledVector(new b().fromBufferAttribute(an,B),Je.x).addScaledVector(new b().fromBufferAttribute(an,Q),Je.y).addScaledVector(new b().fromBufferAttribute(an,q),Je.z).normalize();return{r:A.distance,shade:Je.x*Oe(B)+Je.y*Oe(Q)+Je.z*Oe(q),normal:Z}}},ie=Wt($.geometry,ve=>jt[ve]),Le=Wt(lt,ve=>Es*Dt[ve]*Dt[ve]);rt=(ve,Oe,_e)=>{const[se,Ye]=[ie(ve,Oe,_e),Le(ve,Oe,_e)];return se&&Ye?{r:se.r,shade:se.shade,normal:se.normal,fullR:Ye.r,fullShade:Ye.shade}:void 0}}if(St)for(let Wt=0;Wt<=Kt;Wt++)for(let ie=0;ie<=at;ie++){const Le=(ie>>1)*3%4/3,ve=fe((Wt/Kt-(.79+.12*Le))/.1),Oe=Wt*(at+1)+ie,_e=fe(((et.getY(Oe)-At.y)/l-.05)/.3);jt[Oe]=Math.max(jt[Oe],.9*ve*_e*(ie%2?1:.15))}const ge=St?t.hairEdge:t.hairSheen;s.push(Gt||St?{...$,shade:jt,tone:ge}:$);{const Wt=Array.from({length:at},(ie,Le)=>{const ve=Kt*(at+1)+Le;return[Math.atan2(et.getX(ve),-et.getY(ve)),et.getZ(ve)]}).sort((ie,Le)=>ie[0]-Le[0]);V=(ie,Le)=>{const ve=Math.atan2(ie,-Le),Oe=Wt.findIndex(nn=>nn[0]>=ve),[_e,se]=Oe<=0?[Wt[Wt.length-1],Wt[0]]:[Wt[Oe-1],Wt[Oe]],Ye=(se[0]-_e[0]+2*Math.PI)%(2*Math.PI)||1,In=(ve-_e[0]+2*Math.PI)%(2*Math.PI)/Ye;return _e[1]+(se[1]-_e[1])*Math.min(1,Math.max(0,In))}}const Ie=e3($.geometry,at,Kt,At,Wt=>l*.97/Math.hypot(Wt.x/x.x,Wt.y/x.y,Wt.z/x.z)),Ht=new Float32Array(4*(at+1));for(let Wt=0;Wt<4;Wt++)for(let ie=0;ie<=at;ie++)Ht[Wt*(at+1)+ie]=jt[Kt*(at+1)+ie];s.push(pe(Gt||St?{geometry:Ie,colour:K,shade:Ht,tone:ge}:{geometry:Ie,colour:K},"rim"))}}if(ot&&W!==void 0){const L=1.04*n.hairVolume*(v==="voluminous"?1.2:1),ut=xt,St=n.hair!=="chin-length",qt=3.8,at=n.hairTexture!=="straight",Kt=St&&(n.hairTexture==="curly"||n.hairTexture==="coily"),Tt=St&&n.hairTexture==="wavy",At=Kt?n.hairTexture==="coily"?12:14:Y?10:it&&n.hairTexture==="wavy"?Zx:at?12:8,C=Kt&&n.hairTexture==="curly"?16:20,y=new Qn(l,l,ut-W,C,At,!0,-qt/2,qt);if(y.rotateX(Math.PI/2),y.translate(0,0,(ut+W)/2),St){const Ht=y.getAttribute("position"),Wt=it&&n.hairTexture==="wavy"?Kx:at?1.25:1.6;for(let ie=0;ie<Ht.count;ie++)Ht.setZ(ie,ut-(ut-W)*Math.max(0,(ut-Ht.getZ(ie))/(ut-W))**Wt)}const X=Math.max(h-l*1.05,W+.35*(ut-W)),ct=St?1.3:1.12,nt=St?0:{coily:.3,curly:.2}[n.hairTexture]??0,vt=Ht=>Ht>=X?1-.1*fe((ut-Ht)/(ut-X)):.9+(ct-.9)*fe((X-Ht)/(X-W)),Mt=Ht=>St?-l*.25*fe((X-Ht)/(.5*(X-W))):0,K=y.getAttribute("position"),$=Ht=>{const Wt=Math.floor(Math.min(Ht,C-1)/2),ie=Math.sin(Wt*12.9898+7*78.233)*43758.5453;return l*(.05+.25*(ie-Math.floor(ie)))},mt=new Float64Array(C+1),F=new Float32Array(K.count).fill(1),st=new Float32Array(K.count).fill(Ca[n.hairTexture]),j=new Array(K.count);for(let Ht=0;Ht<K.count;Ht++){const Wt=Math.abs(Math.atan2(K.getX(Ht),-K.getY(Ht))),ie=it&&n.hairTexture==="wavy"?fe((Wt-.9)/.5):0,Le=Ht%(C+1),ve=Math.sin(Math.floor(Math.min(Le,C-1)/2)*12.9898+13*78.233)*43758.5453,Oe=it?l*(Le%2===1?.05+.1*(ve-Math.floor(ve)):.015)*(1-fe((Wt-.4)/.4)):0,_e=(St?Math.max(ut-l*.25*fe((Wt-1.6)/.3),at?Number.NEGATIVE_INFINITY:Math.min(ut,V(K.getX(Ht),K.getY(Ht))-l*.03)):ut)+Oe+Ct(Wt);mt[Ht%(C+1)]=_e;const se=_e-(_e-W)*(ut-K.getZ(Ht))/(ut-W),Ye=vt(se),In=!at&&Math.abs(se-W)<1e-5&&Ht%(C+1)%2?-.012*i:0;let[nn,ni]=[K.getX(Ht),K.getY(Ht)];if(St){const Vt=Math.min(Ht%(C+1),C-Ht%(C+1)),te=Math.max(0,1-Vt/3)*(.8+.2*Math.sin(Vt*2.3+(Ht%(C+1)>C/2?1:0))),[le,It]=Kt?[1.1,.25]:[.85,.45],ue=fe((h-l*.05-se)/(l*.35))*(1-fe((h-l*le-se)/(l*It))),we=.3*te*ue*Math.sign(nn);[nn,ni]=[nn*Math.cos(we)-ni*Math.sin(we),nn*Math.sin(we)+ni*Math.cos(we)]}let[Ge,Fe]=[nn*x.x*L*Ye,ni*x.y*L*Ye+Mt(se)];const Je=Math.hypot(Ge,Fe),ii=1.012+.013*fe(((ht?_e:ut)-se)/(l*.06));let an=U(Ge,Fe,se)*ii,sn=0;if(it&&an>0){const Vt=Ht%(C+1),te=Math.floor(Math.min(Vt,C-1)/2),le=Math.sin(te*12.9898+11*78.233)*43758.5453;F[Ht]=fe((_e-se)/(l*(.08+.14*(le-Math.floor(le)))*(1+2*ie)));const It=se>_e-l*.3&&Ut(Ge,Fe)>0?rt(Ge,Fe,se):void 0;if(It&&se>Math.min(_e,ut)-l*.01){const ue=qt/C;for(const we of[-.5,-.25,.25,.5]){const[Re,Te]=[Math.cos(we*ue),Math.sin(we*ue)],qe=rt(Ge*Re-Fe*Te,Ge*Te+Fe*Re,se);qe&&(It.r=Math.max(It.r,qe.r))}}if(It){const ue=ht?1:Ut(Ge,Fe),we=fe((_e-se)/(l*.06))*(1-F[Ht]);an=Math.max(an,an+(Math.max(It.r,It.r+(It.fullR-It.r)*we)*ii-an)*ue),st[Ht]=It.shade+(It.fullShade-It.shade)*fe((_e-se)/(l*.06)),j[Ht]=It.normal,sn=It.r*ii}}const vn=Ht%(C+1),si=Math.min(1,Math.min(vn,C-vn)/2)+(1-Math.min(1,Math.min(vn,C-vn)/2))*fe((h-l*.2-se)/(l*.5)),Yn=fe((ut-se)/(l*.6))*si,A=(ut-se)/(ut-W),B=(se-h)/(l*x.z),Q=Je>0&&Math.abs(B)<1?l*1.02*Math.sqrt(1-B*B)/Math.hypot(Ge/Je/x.x,Fe/Je/x.y):0,q=1-Math.min(1,Math.min(vn,C-vn)/2),Z=an>0?an*(1-.06*q*fe((se-(_e-l*.2))/(l*.15))):Q,Pt=an>0&&n.hairTexture!=="curly"?l*.06*fe((ut-se)/(l*.12)):0,Xt=n.hairTexture==="curly"?A:A*A,Rt=nt?Z+Pt+(Math.max(Z+Pt,U(Ge,Fe,ut)*1.012*(1-nt*Xt))-Z-Pt)*si:Z>0?Z+(Math.max(Je,Z)-Z)*Yn:Je;let Ot=Rt;if(it&&n.hairTexture==="wavy"){let Vt=0;for(let le=0;le<=6;le++)Vt=Math.max(Vt,U(Ge,Fe,se+(_e+l*.25-se)*le/6));const te=F[Ht]*fe((gt(Ge,Fe)-l*.06-se)/(l*.1))*(1-fe((_e-l*.45-se)/(l*.3)));Ot=Math.max(Rt-(Rt-Math.min(Rt,Vt*1.012)+l*sd*.5)*te,an>0?Math.max(U(Ge,Fe,se)*ii,sn):Q)}Je>0&&([Ge,Fe]=[Ge*Math.min(Rt,Ot)/Je,Fe*Math.min(Rt,Ot)/Je]),K.setXYZ(Ht,Ge,Fe,se+In)}y.computeVertexNormals();const _t={geometry:Fl(y),colour:t.head},Et=Ht=>fe((ut-Ht)/(l*(Kt?.1:.2))),et=Y?n.hairTexture==="coily"?1.3:1.6:n.hairTexture==="wavy"&&St?Math.max(.4,Math.min(1.6,24*Math.PI/(21*((ut-W)/l)))):.4,wt=Ht=>new b(0,Mt(Ht.z),Ht.z),kt=_t.geometry.getAttribute("position").count/2,lt=Float32Array.from({length:kt*2},(Ht,Wt)=>F[Wt%kt]),Gt=Kt?Qx(_t.geometry,C,n.hairTexture==="coily"?2:2.5,wt,qt,l,.03*i,(Ht,Wt)=>fe((mt[Wt]-Ht.z)/(l*.45))):fo(_t.geometry,wt,n.hairTexture,l,et,void 0,(Ht,Wt)=>Y?fe((ut-Ht.z)/(l*.12)):it?lt[Wt]:Et(Ht.z),Y||Tt?ut:0,Tt?{swing:1.3,lobes:2,strands:.3}:void 0);{const Ht=_t.geometry.getAttribute("position"),Wt=_t.geometry.getAttribute("normal"),ie=new b,Le=new b;for(let ve=0;ve<Ht.count;ve++){ie.fromBufferAttribute(Ht,ve);const Oe=ve%(Ht.count/2)%(C+1),_e=(1-Math.min(1,Math.min(Oe,C-Oe)/2))*(1-fe((h-l*.2-ie.z)/(l*.5))),se=it?j[ve%(Ht.count/2)]:void 0,Ye=se?Math.max(1-fe((mt[Oe]-ie.z)/(l*.12)),_e):it?_e:Math.max(1-fe((ut-ie.z)/(l*.35)),_e);if(Ye<=0)continue;const In=(se&&Ye>_e?se.clone():N(ie)).multiplyScalar(ve<Ht.count/2?1:-1);Le.fromBufferAttribute(Wt,ve).lerp(In,Ye).normalize(),Wt.setXYZ(ve,Le.x,Le.y,Le.z)}}const jt=_t.geometry.getAttribute("position"),Dt=!at&&t.hairSheen?{shade:Ul(jt.count,C+1).map((Ht,Wt)=>Ht*.45*fe((ut-jt.getZ(Wt))/l)),tone:t.hairSheen}:{},ge=jx(pe({..._t,...Dt},"hair"),Gt,t.hairSheen),Ie=Kt?.55:Tt?.7:1;if(Gt&&ge.shade&&!Y){const Ht=ie=>{if(it)return lt[ie];const Le=ie%kt%(C+1);return Kt?fe((mt[Le]-jt.getZ(ie))/$(Le)):Et(jt.getZ(ie))},Wt=ie=>it?st[ie%kt]:Ca[n.hairTexture];ge.shade=ge.shade.map((ie,Le)=>ie*Ie*Ht(Le)+Wt(Le)*(1-Ht(Le)))}s.push(ge)}!n.headCovered&&n.hair!=="none"&&s.push(...s3(n,v,h,l,x,E,G));const Qt=h+l*.02,J=l*.07,dt=L=>{const ut=L.geometry.getAttribute("normal"),St=new Float32Array(ut.count);for(let qt=0;qt<ut.count;qt++)St[qt]=.9*Math.min(1,Math.max(0,ut.getY(qt)*1.2));return{...L,shade:St,tone:t.earEdge}};if(n.described&&!n.earsHidden){const L=r3[n.ears];for(const ut of[-1,1]){const St=new b(ut*(l*x.x+J*.6),-l*.08,Qt);if(s.push(dt(pe(Ue(new En(1,8,6),t.skin,St,new Xe(.15,0,ut*.3),new b(J,l*L.depth,l*L.half)),"ear"))),n.ears==="pointed"){const qt=St.clone().add(new b(0,-l*.05,l*L.half*.8));s.push(dt(pe(bn(qt,new b(ut*.25,-.35,1).normalize(),l*.06,l*.38,t.skin,4),"ear")))}}}if(t.facialHair&&n.facialHair!=="none"){const L=t.facialHair,ut=(Tt,At,C=1)=>(Tt.rotateX(-Math.PI/2),Tt.scale(x.x*At,x.y*At,x.z*At*C),Tt.translate(0,0,h),Tt),St=(Tt,At,C,y,X,ct=1,nt=16)=>({geometry:ut(new En(l,nt,6,At-C/2,C,0,Tt),y,ct),colour:X}),qt=(Tt,At,C,y,X=1)=>{const ct=Tt-Ra/l/2,nt=l*Math.sin(ct)*1.006,vt=new Qn(nt,nt,Ra,16,1,!0,At-C/2-Math.PI/2,C);return vt.translate(0,l*Math.cos(ct),0),{geometry:ut(vt,y,X),colour:t.facialHairEdge??t.ink}},at=Math.PI/2,Kt=4;if(n.facialHair==="beard"||n.facialHair==="stubble"){const Tt=n.facialHair==="beard",At=n.beardReach===void 0?.12:.06+.06*Math.min(1,n.beardReach*4),C=Tt?1+At:1.012,y=Tt?1+At:1,X=Tt?L:xo(t.skin,L,kc),ct=20,nt=ut(mu(l,ct,6,at-Kt/2,Kt,()=>0,to),C,y),vt=(Mt,K)=>t.facialHairEdge?{shade:Ul(Mt.getAttribute("position").count,K),tone:t.facialHairEdge}:{};if(s.push(pe({geometry:nt,colour:X,...Tt?vt(nt,ct+1):{}},Tt?"beard":"stubble")),Tt&&f.has("jawline")){const Mt=Ra/l,K=mu(l*1.006,20,1,at-Kt/2,Kt,$=>to($)-Mt,to);s.push(pe({geometry:ut(K,C,y),colour:t.facialHairEdge??t.ink},"jawline"))}if(!Tt){const Mt=t.facialHairEdge??L,K=l*.028;for(let $=0;$<du;$++)for(let mt=0;mt<pu;mt++){const F=Math.sin($*12.9898+mt*78.233)*43758.5453,st=($+.5+.35*Math.sin(F))/du,j=at-Kt/2+Kt*st;if(Math.abs(j-at)>1.45)continue;const _t=to(j)*(mt+.5+.3*Math.cos(F))/(pu+.3),Et=new b(-Math.cos(j)*Math.sin(_t),Math.cos(_t),Math.sin(j)*Math.sin(_t)).multiplyScalar(l*1.02),et=new Ec(K*1.2,0);et.setIndex([...Array(et.getAttribute("position").count).keys()]),et.translate(Et.x,Et.y,Et.z),s.push(pe({geometry:ut(et,1,1),colour:Mt},"stubble-dot"))}}if(Tt&&n.beardLength!==void 0&&n.beardLength>10){const Mt=Math.min((n.beardLength-10)/100,e/3),K=h-l*C*y,$=new b(0,l*.75,K+l*.6),mt=new b(0,n.shoulderHalf*.92*.55+l*.3,K-Mt),F=10,st=new Ri(l*.62,$.distanceTo(mt),F,1,!0);st.scale(1,1,.4),st.applyMatrix4(new $t().compose($.clone().add(mt).multiplyScalar(.5),new Ne().setFromUnitVectors(new b(0,1,0),new b().subVectors(mt,$).normalize()),new b(1,1,1)));const j=Fl(st);s.push(pe({geometry:j,colour:L,...vt(j,F+1)},"beard"))}}else n.facialHair==="goatee"&&(s.push(pe(St(.75,at,.9,1.1,L,1.08),"beard")),f.has("jawline")&&s.push(pe(qt(.75,at,.9,1.1,1.08),"jawline")));if(n.facialHair==="moustache"||n.facialHair==="beard"||n.facialHair==="goatee"){const Tt=-l*.32,At=new b(0,S(0,Tt)+l*.02,h+Tt);for(const C of[-1,1]){const y=new b(C*l*.28,S(l*.28,-l*.43)+l*.02,h-l*.43);s.push(pe(Hi(At,y,l*.06,L),"moustache"))}}}const pt=t.faceInk,bt=h+l*.12,yt=l*1,Jt=l*.2,zt=l*.04,re=L=>l*x.x*Math.sqrt(Math.max(0,1-((L-h)/(l*x.z))**2));for(const L of n.features)if(L==="glasses"||L==="sunglasses"){for(const ut of[-1,1]){const St=new b(ut*l*.32,yt,bt);L==="glasses"?s.push(Ue(new Wn(Jt,zt,4,12),pt,St,new Xe(Math.PI/2,0,0))):s.push(Ue(new Qn(Jt*1.1,Jt*1.1,zt*1.5,12),pt,St)),s.push(Hi(new b(ut*(l*.32+Jt),yt-zt,bt),new b(ut*re(bt),0,bt),zt*.8,pt))}s.push(Hi(new b(-l*.32+Jt,yt,bt),new b(l*.32-Jt,yt,bt),zt*.8,pt))}else if(L==="eyepatch"){const ut=new b(-l*.32,yt,bt);s.push(Ue(new Qn(Jt*1.15,Jt*1.15,zt*1.5,12),pt,ut));const St=new b(ut.x/x.x,ut.y/x.y,(ut.z-h)/x.z).normalize(),qt=new b(1,0,.5).normalize(),at=new b().crossVectors(St,qt).normalize(),Kt=new Wn(1,zt*.8/l,3,24);Kt.applyQuaternion(new Ne().setFromUnitVectors(new b(0,0,1),at)),Kt.scale(l*x.x*1.03,l*x.y*1.03,l*x.z*1.03),Kt.translate(0,0,h),s.push(pe({geometry:Kt,colour:pt},"strap"))}else if(L==="earrings")for(const ut of[-1,1]){const St=h-l*.35,qt=new b(ut*(re(St)+zt),0,St);s.push(pe(Ue(new Wn(l*.12,zt*.9,3,8),pt,qt,new Xe(0,Math.PI/2,0)),"earring"))}const ae=h+l*.8,xe=t.hair??t.skin;for(const L of n.extras)if(L==="tail")s.push(ce(new b(0,-n.hipHalf*.55,a-.02*e),new b(0,-n.hipHalf*.55-.35*i,r?.03:a-.3*e),n.limbRadius*.6,xe,!1));else if(L==="wings")for(const ut of[-1,1])s.push(pe(Ac(ut,i,new b(ut*n.shoulderHalf*.45,-.1*i,_-.04*e),xe),"wing"));else if(L==="antlers")for(const ut of[-1,1]){const St=new b(ut*l*.45,0,ae),qt=new b(ut*l*1.5,-l*.2,ae+l*1.4);s.push(pe(ce(St,qt,l*.07,Ai,!1),"antler")),s.push(pe(ce(St.clone().lerp(qt,.5),new b(ut*l*.7,l*.3,ae+l*1.2),l*.06,Ai,!1),"antler"))}else if(L==="horns")for(const ut of[-1,1]){const St=Ue(new Ri(l*.16,l*.7,6),Ai,new b(ut*l*.45,l*.15,ae+l*.2),new Xe(Math.PI/2,0,-ut*.35));s.push(pe(St,"horn"))}return s}function a3(n){const t=Yo(n),e=n.height/1.75,i=gn(t.torso).z,s=t.head.size.z/2,r=gn(t.left_upper_arm).z,o=t.neck.size.x/2;return[jn(0,.03*e,.17*e,.19*e,1,""),ce(new b(0,0,.03*e),new b(0,0,t.waist.origin.z+.02*e),.025*e,""),jn(t.waist.origin.z,t.torso.origin.z,n.hipHalf,n.waistHalf,.62,""),jn(t.torso.origin.z,i,n.waistHalf,n.shoulderHalf*.92,.55,""),ce(new b(-n.shoulderHalf*.9,0,r),new b(n.shoulderHalf*.9,0,r),n.limbRadius*1.35,""),jn(t.neck.origin.z,gn(t.neck).z,o,o,1,""),Lt(new b(0,0,t.head.origin.z+s),s,"",new b(.84,.95,1),14)]}function od(n){const t=new ne,e=new ne,i=(n.plan.kind==="human"?o3(n):Rx(n)).map(({geometry:r,colour:o,shade:a,tone:c})=>{r.deleteAttribute("uv"),t.set(o),c&&e.set(c);const l=r.getAttribute("position").count,h=new Float32Array(l*3);for(let d=0;d<l;d++){const u=a&&c?a[d]:0,f=(p,_)=>Math.min(1,Math.max(0,p+(_-p)*u));h.set([f(t.r,e.r),f(t.g,e.g),f(t.b,e.b)],d*3)}return r.setAttribute("color",new Xn(h,3)),r}),s=Xo(i,!1);for(const r of i)r.dispose();if(!s)throw new Error("figure parts could not be merged");return n.posture==="reclining"&&s.applyMatrix4(id(n)),s.computeBoundingBox(),s.computeBoundingSphere(),s}class l3{constructor(){oi(this,"geometries",new Map);oi(this,"used",new Set)}geometry(t){const e=JSON.stringify(t);let i=this.geometries.get(e);return i||(i=od(t),this.geometries.set(e,i)),this.used.add(e),i}sweep(){for(const[t,e]of this.geometries)this.used.has(t)||(e.dispose(),this.geometries.delete(t));this.used.clear()}get size(){return this.geometries.size}dispose(){for(const t of this.geometries.values())t.dispose();this.geometries.clear(),this.used.clear()}}function ad(n,t){if(n.userData.headOutline)return n.userData.headOutline;const e=n.getAttribute("position"),i=[];let s=Number.NEGATIVE_INFINITY;for(let a=0;a<e.count;a++){const c=e.getZ(a);c<t||(i.push(e.getX(a),e.getY(a),c),s=Math.max(s,c))}if(i.length===0&&e.count>0)return ad(n,Number.NEGATIVE_INFINITY);const r=new Set;for(const a of[-60,-40,-20,0,10,20,30,40,50,60,70,80,90]){const c=a*Math.PI/180;for(let l=0;l<24;l++){const h=l/24*2*Math.PI,d=-Math.sin(c)*Math.cos(h),u=-Math.sin(c)*Math.sin(h),f=Math.cos(c);let p=0,_=Number.NEGATIVE_INFINITY;for(let m=0;m<i.length;m+=3){const g=i[m]*d+i[m+1]*u+i[m+2]*f;g>_&&(_=g,p=m)}i.length&&r.add(p)}}const o=[new b(0,0,s),...[...r].map(a=>new b(i[a],i[a+1],i[a+2]))];return n.userData.headOutline=o,o}function c3(n,t,e,i,s,r,o){const a=new Ce(o?o.geometry(n):od(n),r);o&&(a.userData.keptGeometry=!0);const c=0,l=0;return a.rotation.z=Math.hypot(c,l)>1e-6?Math.atan2(-c,l):Math.PI,a.position.set(t,e,i),a.userData.part="body",a}const ld=40,gu=24,eo=6,_u=6,cd=8;class Er{constructor(){oi(this,"points",[]);oi(this,"triangles",[])}add(t){return this.points.push(t),this.points.length-1}band(t,e){for(let i=0;i+1<t.length;i++){const s=t[i].length;for(let r=0;r<s;r++){if(e!=null&&e(i,r))continue;const o=t[i][r],a=t[i][(r+1)%s],c=t[i+1][(r+1)%s],l=t[i+1][r];this.triangles.push(o,a,c,o,c,l)}}}cap(t,e){const i=t.filter((r,o)=>{const a=this.points[r],c=this.points[t[(o+1)%t.length]];return Math.hypot(a[0]-c[0],a[1]-c[1])>1e-9});if(i.length<3)return;const s=i.map(r=>new ft(this.points[r][0],this.points[r][1]));for(const[r,o,a]of pi.triangulateShape(s,[])){const c=pi.area([s[r],s[o],s[a]])>0;this.triangles.push(...c===e?[i[r],i[o],i[a]]:[i[r],i[a],i[o]])}}ring(t){return t.map(e=>this.add(e))}}function ji(n,t,e){const i=new De;i.setAttribute("position",new he(n.points.flatMap(([c,l,h])=>[c*1e3,l*1e3,h*1e3]),3)),i.setIndex(n.triangles);const s=yx(i,ld*Math.PI/180);i.dispose();const r=s.getAttribute("position"),o=s.getAttribute("normal"),a=new b;for(let c=0;c<r.count;c++)r.setXYZ(c,r.getX(c)/(1e3*t[0]),r.getY(c)/(1e3*t[1]),r.getZ(c)/(1e3*t[2])),a.set(o.getX(c)*t[0],o.getY(c)*t[1],o.getZ(c)*t[2]).normalize(),o.setXYZ(c,a.x,a.y,a.z);return s.userData.open=e,s}const Xi=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],po=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]],Bi=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],Po=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],mo=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Do=n=>Math.hypot(n[0],n[1],n[2]),Gi=n=>Bi(n,1/(Do(n)||1)),Rc=n=>(t,e)=>(t-.5)*n[e];function zl(n,t){const e=n.length;return n.map(([i,s],r)=>{const[o,a]=n[(r+e-1)%e],[c,l]=n[(r+1)%e],h=[i-o,s-a],d=[c-i,l-s],u=Math.hypot(h[0],h[1])||1,f=Math.hypot(d[0],d[1])||1,p=[-h[1]/u,h[0]/u],_=[-d[1]/f,d[0]/f],m=[p[0]+_[0],p[1]+_[1]],g=1+p[0]*_[0]+p[1]*_[1],x=Math.min(t/Math.max(g,1e-9),4*t/(Math.hypot(m[0],m[1])||1));return[i+m[0]*x,s+m[1]*x]})}function h3(n,t){const e=r=>{const o=zl(n,r);return Ud(o)<=0||!Od(o)?!1:o.every(([a,c],l)=>{const[h,d]=o[(l+1)%o.length],[u,f]=n[l],[p,_]=n[(l+1)%n.length];return(h-a)*(p-u)+(d-c)*(_-f)>0})};if(e(t))return t;let i=0,s=t;for(let r=0;r<30;r++){const o=(i+s)/2;e(o)?i=o:s=o}return i}function u3(n){const t=n.size,e=Rc(t),i=(n.outline??[]).map(([u,f])=>[e(u,0),e(f,1)]),s=t[2]/2,[r,o]=n.bevel??[0,0],a=Math.min(o,s),c=r>0&&a>0?h3(i,r):0,l=new Er,h=(u,f)=>l.ring(u.map(([p,_])=>[p,_,f])),d=c>0?[h(zl(i,c),-s),h(i,-s+a),h(i,s-a),h(zl(i,c),s)]:[h(i,-s),h(i,s)];return l.band(d),l.cap(d[0],!1),l.cap(d[d.length-1],!0),ji(l,t,!1)}function f3(n,t,e){const i=n.map((r,o)=>({p:r,r:t[o]})).filter(({p:r},o)=>o===0||Do(Xi(r,n[o-1]))>1e-9);if(i.length<2)return[];if(e&&i.length>2){const r=new xc(i.map(({p:a})=>new b(...a)),!1,"centripetal"),o=(i.length-1)*cd;return Array.from({length:o+1},(a,c)=>{const l=c/o,h=r.getTangent(l),d=l*(i.length-1),u=Math.min(Math.floor(d),i.length-2),f=d-u;return{at:r.getPoint(l).toArray(),along:h.toArray(),r:i[u].r+(i[u+1].r-i[u].r)*f}})}const s=[];for(let r=0;r+1<i.length;r++){const o=Gi(Xi(i[r+1].p,i[r].p));if(r>0){const a=s[s.length-1].along,c=Math.acos(Math.max(-1,Math.min(1,Po(a,o)))),l=Math.ceil(c/(15*Math.PI/180)),h=new b(...a),d=new b(...o),u=new Ne().setFromUnitVectors(h,d);for(let f=1;f<l;f++){const p=h.clone().applyQuaternion(new Ne().slerp(u,f/l));s.push({at:i[r].p,along:p.toArray(),r:i[r].r})}}s.push({at:i[r].p,along:o,r:i[r].r},{at:i[r+1].p,along:o,r:i[r+1].r})}return s}function d3(n){const t=n.size,e=Rc(t),i=(n.path??[]).map(f=>[e(f[0],0),e(f[1],1),e(f[2],2)]),s=f3(i,n.radius??[],n.smooth===!0),r=n.aspect??1,o=new Er;if(!s.length)return ji(o,t,!1);let a;const c=s.map(({along:f})=>{const p=mo([0,0,1],f);let _=Do(p)>1e-6?Gi(p):Gi(a?Xi(a,Bi(f,Po(a,f))):Xi([1,0,0],Bi(f,f[0])));return Do(_)<1e-6&&(_=Gi(mo(f,[0,1,0]))),a&&Po(_,a)<0&&(_=Bi(_,-1)),a=_,{w:_,h:mo(f,_)}}),l=(f,p,_,m)=>o.ring(Array.from({length:gu},(g,x)=>{const S=2*Math.PI*x/gu;return po(f,po(Bi(p,m*r*Math.cos(S)),Bi(_,m*Math.sin(S))))})),h=(f,p)=>Array.from({length:_u},(_,m)=>{const g=Math.PI/2*(1-m/_u),{at:x,along:S,r:v}=s[f];return l(po(x,Bi(S,p*v*Math.sin(g))),c[f].w,c[f].h,v*Math.cos(g))}),d=s.length-1,u=[...h(0,-1),...s.map(({at:f,r:p},_)=>l(f,c[_].w,c[_].h,p)),...h(d,1).reverse()];return o.band(u),ji(o,t,!1)}function p3(n){var f;const t=n.size,e=Rc(t),i=n.sections??[],s=((f=i[0])==null?void 0:f.outline.length)??0,r=n.smooth&&i.length>2?cd:1,o=r>1?Array.from({length:s},(p,_)=>new xc(i.map(({z:m,outline:g})=>new b(e(g[_][0],0),e(g[_][1],1),e(m,2))),!1,"centripetal")):[],a=[];for(let p=0;p<=(i.length-1)*r;p++)a.push(Array.from({length:s},(_,m)=>{if(r>1)return o[m].getPoint(p/((i.length-1)*r)).toArray();const{z:g,outline:x}=i[p];return[e(x[m][0],0),e(x[m][1],1),e(g,2)]}));const c=n.holes??[],l=(p,_)=>{const m=Math.floor(p/r);return c.some(([g,x,S,v])=>m>=g&&m<x&&(S<v?_>=S&&_<v:_>=S||_<v))},h=n.caps??"both",d=new Er,u=a.map(p=>d.ring(p));return d.band(u,l),(h==="both"||h==="bottom")&&d.cap(u[0],!1),(h==="both"||h==="top")&&d.cap(u[u.length-1],!0),n.wall?ji(m3(d,n.wall),t,!1):ji(d,t,c.length>0||h!=="both")}function m3(n,t){const e=n.points.length,i=Array.from({length:e},()=>[0,0,0]),s=[],r=n.triangles;for(let u=0;u<r.length;u+=3){const[f,p,_]=[n.points[r[u]],n.points[r[u+1]],n.points[r[u+2]]],m=mo(Xi(p,f),Xi(_,f));s.push(Gi(m));for(const g of[r[u],r[u+1],r[u+2]])i[g]=po(i[g],m)}const o=new Array(e).fill(1),a=i.map(Gi);for(let u=0;u<r.length;u+=3)for(const f of[r[u],r[u+1],r[u+2]])o[f]=Math.min(o[f],Po(a[f],s[u/3]));const c=new Er;c.points=[...n.points],c.triangles=[...r];const l=n.points.map((u,f)=>{const p=a[f],_=1/Math.max(.35,o[f]);return c.add(Xi(u,[p[0]*t[0]*_,p[1]*t[1]*_,p[2]*t[2]*_]))});for(let u=0;u<r.length;u+=3)c.triangles.push(l[r[u]],l[r[u+2]],l[r[u+1]]);const h=new Map,d=(u,f)=>u<f?`${u}:${f}`:`${f}:${u}`;for(let u=0;u<r.length;u+=3)for(let f=0;f<3;f++){const p=d(r[u+f],r[u+(f+1)%3]);h.set(p,(h.get(p)??0)+1)}for(let u=0;u<r.length;u+=3)for(let f=0;f<3;f++){const p=r[u+f],_=r[u+(f+1)%3];h.get(d(p,_))===1&&c.triangles.push(_,p,l[p],_,l[p],l[_])}return c}function g3(n){const t=n.size,[e,i,s]=t,r=Math.min(n.round??0,e/2,i/2,s/2),o=new Er,a=(S,v,T,w)=>o.ring([[1,1],[-1,1],[-1,-1],[1,-1]].flatMap(([M,E],D)=>Array.from({length:eo+1},(R,I)=>{const O=Math.PI/2*(D+I/eo);return[M*S+T*Math.cos(O),E*v+T*Math.sin(O),w]}))),c=(S,v)=>Array.from({length:eo+1},(T,w)=>S+(v-S)*w/eo),l=e/2-r,h=i/2-r,d=c(0,Math.PI/2).map(S=>a(l,h,r*Math.sin(S),-s/2+r*(1-Math.cos(S))));if(!n.wall)return d.push(...c(Math.PI/2,Math.PI).map(S=>a(l,h,r*Math.sin(S),s/2-r*(1+Math.cos(S))))),o.band(d),o.cap(d[0],!1),o.cap(d[d.length-1],!0),ji(o,t,!1);const[u,f,p]=n.wall,_=Math.max(0,Math.min(r-Math.max(u,f),e/2-u,i/2-f,(s-p)/2)),m=e/2-u-_,g=i/2-f-_,x=-s/2+p;return d.push(a(l,h,r,s/2),a(m,g,_,s/2)),d.push(..._>0?c(Math.PI/2,0).map(S=>a(m,g,_*Math.sin(S),x+_*(1-Math.cos(S)))):[a(m,g,0,x)]),o.band(d),o.cap(d[0],!1),o.cap(d[d.length-1],!0),ji(o,t,!1)}const Pa=1e3,xu=25e3,vu=100,Mu=[4.57048,.03934,0,4.23541,.13897,0,3.94041,.22668,0,3.68075,.30388,0,3.45185,.37194,0,3.24949,.43211,0,3.07001,.48548,0,2.91022,.53298,0,2.76743,.57544,0,2.63933,.61353,0,2.52027,.64686,.02042,2.41238,.67674,.04228,2.31429,.70358,.0653,2.22482,.72776,.08929,2.14298,.74959,.11408,2.06789,.76935,.13951,1.99881,.78727,.16546,1.9351,.80355,.1918,1.8762,.81838,.21841,1.82162,.8319,.24519,1.77093,.84426,.27207,1.72377,.85557,.29897,1.67979,.86593,.32582,1.63872,.87545,.35256,1.6003,.88419,.37915,1.56428,.89223,.40554,1.53048,.89964,.4317,1.49871,.90647,.45759,1.4688,.91278,.48319,1.44061,.91861,.50847,1.414,.92401,.53342,1.38886,.929,.55802,1.36507,.93362,.58226,1.34255,.93791,.60612,1.32119,.94189,.62961,1.30092,.94558,.65271,1.28167,.94902,.67542,1.26336,.95221,.69774,1.24594,.95517,.71967,1.22934,.95793,.74121,1.21352,.96051,.76235,1.19842,.9629,.7831,1.184,.96513,.80346,1.17023,.96721,.82344,1.15705,.96915,.84304,1.14445,.97096,.86227,1.13237,.97264,.88112,1.1208,.97422,.8996,1.10971,.97568,.91773,1.09907,.97706,.9355,1.08885,.97834,.95291,1.07903,.97953,.96999,1.0696,.98065,.98673,1.06052,.98169,1.00313,1.05179,.98266,1.01921,1.04338,.98357,1.03497,1.03529,.98442,1.05042,1.02748,.98521,1.06556,1.01996,.98595,1.08041,1.0127,.98664,1.09496,1.00569,.98728,1.10922,.99893,.98788,1.1232,.99239,.98844,1.1369,.98607,.98897,1.15034,.97997,.98945,1.16351,.97406,.9899,1.17642,.96835,.99032,1.18908,.96281,.99072,1.2015,.95745,.99108,1.21368,.95226,.99142,1.22562,.94723,.99173,1.23733,.94235,.99202,1.24882,.93762,.99229,1.26009,.93303,.99254,1.27114,.92858,.99277,1.28198,.92425,.99298,1.29262,.92005,.99318,1.30307,.91597,.99336,1.31331,.91201,.99352,1.32337,.90815,.99367,1.33323,.9044,.99381,1.34292,.90076,.99393,1.35243,.89721,.99404,1.36177,.89376,.99415,1.37093,.89039,.99424,1.37994,.88712,.99432,1.38877,.88393,.99439,1.39746,.88082,.99445,1.40598,.87779,.99451,1.41436,.87484,.99456,1.42259,.87196,.9946,1.43067,.86915,.99463,1.43862,.86641,.99466,1.44642,.86374,.99468,1.45409,.86113,.99469,1.46163,.85858,.9947,1.46905,.85609,.99471,1.47633,.85366,.9947,1.4835,.85128,.9947,1.49054,.84896,.99469,1.49746,.84669,.99468,1.50428,.84448,.99466,1.51097,.84231,.99464,1.51756,.84019,.99462,1.52404,.83811,.99459,1.53042,.83608,.99456,1.5367,.8341,.99453,1.54287,.83215,.99449,1.54894,.83025,.99446,1.55492,.82838,.99442,1.56081,.82656,.99437,1.5666,.82477,.99433,1.5723,.82302,.99428,1.57791,.8213,.99424,1.58344,.81962,.99419,1.58888,.81797,.99414,1.59424,.81635,.99409,1.59952,.81476,.99403,1.60472,.81321,.99398,1.60984,.81168,.99392,1.61489,.81019,.99387,1.61986,.80872,.99381,1.62475,.80728,.99375,1.62958,.80587,.99369,1.63433,.80448,.99363,1.63902,.80311,.99357,1.64364,.80178,.99351,1.64819,.80046,.99344,1.65268,.79917,.99338,1.6571,.7979,.99332,1.66146,.79666,.99325,1.66576,.79543,.99319,1.67,.79423,.99313,1.67419,.79305,.99306,1.67831,.79189,.993,1.68238,.79074,.99293,1.68639,.78962,.99286,1.69035,.78852,.9928,1.69425,.78743,.99273,1.6981,.78636,.99267,1.7019,.78531,.9926,1.70565,.78428,.99254,1.70936,.78326,.99247,1.71301,.78226,.9924,1.71661,.78127,.99234,1.72017,.7803,.99227,1.72368,.77935,.9922,1.72715,.77841,.99214,1.73057,.77748,.99207,1.73395,.77657,.99201,1.73729,.77567,.99194,1.74058,.77479,.99188,1.74383,.77392,.99181,1.74705,.77306,.99175,1.75022,.77221,.99168,1.75335,.77138,.99162,1.75645,.77056,.99155,1.7595,.76975,.99149,1.76252,.76895,.99142,1.76551,.76817,.99136,1.76846,.76739,.99129,1.77137,.76663,.99123,1.77425,.76588,.99117,1.77709,.76514,.9911,1.7799,.7644,.99104,1.78268,.76368,.99098,1.78543,.76297,.99092,1.78814,.76227,.99086,1.79082,.76158,.99079,1.79347,.76089,.99073,1.79609,.76022,.99067,1.79868,.75955,.99061,1.80125,.7589,.99055,1.80378,.75825,.99049,1.80628,.75761,.99043,1.80876,.75698,.99037,1.81121,.75635,.99031,1.81363,.75574,.99025,1.81603,.75513,.99019,1.8184,.75453,.99014,1.82074,.75394,.99008,1.82306,.75335,.99002,1.82535,.75278,.98996,1.82762,.75221,.98991,1.82987,.75164,.98985,1.83209,.75109,.98979,1.83428,.75054,.98974,1.83646,.74999,.98968,1.83861,.74946,.98963,1.84074,.74893,.98957,1.84285,.7484,.98952,1.84493,.74789,.98946,1.84699,.74738,.98941,1.84904,.74687,.98935,1.85106,.74637,.9893,1.85306,.74588,.98925,1.85504,.74539,.98919,1.857,.74491,.98914,1.85894,.74443,.98909,1.86086,.74396,.98904,1.86276,.74349,.98899,1.86465,.74303,.98893,1.86651,.74257,.98888,1.86836,.74212,.98883,1.87019,.74168,.98878,1.872,.74124,.98873,1.87379,.7408,.98868,1.87557,.74037,.98863,1.87733,.73994,.98858,1.87907,.73952,.98854,1.8808,.7391,.98849,1.88251,.73869,.98844,1.8842,.73828,.98839,1.88588,.73788,.98834,1.88754,.73748,.9883,1.88919,.73708,.98825,1.89082,.73669,.9882,1.89244,.7363,.98816,1.89404,.73592,.98811,1.89562,.73554,.98806,1.8972,.73516,.98802,1.89875,.73479,.98797,1.9003,.73442,.98793,1.90183,.73406,.98788,1.90334,.7337,.98784,1.90485,.73334,.9878,1.90634,.73298,.98775,1.90781,.73263,.98771,1.90927,.73229,.98767,1.91072,.73194,.98762,1.91216,.7316,.98758,1.91359,.73127,.98754,1.915,.73093,.9875,1.9164,.7306,.98745,1.91779,.73027,.98741,1.91917,.72995,.98737,1.92053,.72963,.98733,1.92188,.72931,.98729,1.92322,.729,.98725,1.92456,.72868,.98721,1.92587,.72837,.98717,1.92718],_3=[.05821,1.25048,1.05382],x3=.4423;function Ci(n){const e=(Math.min(xu,Math.max(Pa,n))-Pa)/vu,i=Math.min(Math.floor(e),(xu-Pa)/vu-1),s=e-i,r=c=>Mu[i*3+c]*(1-s)+Mu[(i+1)*3+c]*s,o=[r(0),r(1),r(2)],a=hd(o);return[o[0]/a,o[1]/a,o[2]/a]}const hd=([n,t,e])=>.212639*n+.7151687*t+.0721923*e,v3=[[-1.099459,-.1335146,-4.083223,5.919603,-.1104166,1.600158,-1326538e-12,4.917807,.5127716,-1.169858,-.1832793,.9694744,.09495762,-.04738918,.2194171,.1095749,3.603604,.3815119,-.9665225,-.1403888,5.194457,-1.107607,-.8135181,4.969661,-.2300508,-2.48935,1.279158,-1.292508,-.1299552,-2.071404,-.04752482,1.215598,-1.904179,.3027985,8.707768,.06332446,-.9264666,-.169678,4.57407,-.4232936,-7.575833,5.079755,-.2576343,-4.506805,.6908129,-1.139072,-.1796056,1.923311,6.788529,-2.364389,-1.064041,.171701,1.534681,.501581,-1.107257,-.1384411,-4.285744,5.713157,-.1015992,1.372638,.06555893,5.127514,.6550471,-1.187337,-.1969013,.8551048,.05289708,-.07626406,.01733153,.1779454,3.801038,.4742709,-.9685321,-.1553308,4.732492,-1.178935,-.7852791,4.604492,-.2666518,-2.367663,1.177527,-1.252817,-.05129949,-2.800433,-.01295992,1.308964,-2.204331,.7276011,8.699265,.1188388,-.9459509,-.2322133,4.375041,-.1712018,-7.451681,5.078019,-.4223538,-4.595561,1.074719,-1.125092,-.179675,1.626399,6.989743,-2.406382,-.9060383,.2961611,1.337715,.543814,-1.135338,-.171616,-1.499253,2.373491,-.1654023,.9566404,.1113453,4.528473,.6579439,-1.13278,-.1456214,-1.736672,1.756589,-.1087003,.3757927,.252507,7.178513,.5003814,-1.167176,-.2927225,5.727667,-3.139244,-.6425204,2.822634,-.1457812,-6.78708,1.017072,-1.042529,.04110823,-4.000629,4.362364,1.09054,-1.338674,.8246964,10.95249,.2912211,-1.061598,-.2096143,3.803155,-7.977069,-3.63788,3.707671,-.1903128,-3.397953,.99715,-1.07356,-.2077964,1.492052,16.26322,-5.015304,-.4059889,.2659782,.639538,.5634436,-1.172794,-.2111186,-1.360013,1.60408,-.08473723,.7217312,.154803,4.25701,.6328974,-1.238374,-.2670827,.3247678,.5466311,-.7425952,.527644,.02678026,5.484169,.6814734,-1.176923,-.2574586,2.304045,-2.797678,1.464405,1.998552,.2550559,-4.199772,.7544892,-1.003284,.01943984,-2.145066,10.30924,-15.25413,-2.02301,.5448699,8.159497,.5539148,-1.060017,-.2037206,2.483018,-4.595459,6.526991,4.031804,.1206513,-2.586527,.7875752,-1.081141,-.2123302,1.092275,2.683841,-4.166938,-1.396582,.4371205,1.030233,.6664862,-1.222392,-.2651924,-.4625037,.3521964,.02148855,.5078494,.179159,3.852516,.5998216,-1.42461,-.4710155,-.1826815,1.786277,-1.952442,.5277612,-.01773629,2.415874,.6701272,-1.130655,-.1358609,.9171203,-4.660394,6.251162,1.904529,.2639668,1.85613,.822844,-.9739015,-.06674749,-.4768897,12.48589,-19.94688,-2.353043,.5885575,1.287251,.4830135,-1.082178,-.1974495,1.050245,-4.792855,8.663406,3.246969,.1556731,.8117442,.8050376,-1.063354,-.1727108,.9681592,2.736077,-4.969269,-.836057,.5994612,1.024039,.6786935,-1.261936,-.3053676,-.4262222,.4000196,-.02059388,.4721802,.1480028,3.505343,.6121337,-1.681088,-.6971919,-.1105652,.7437426,-.6594399,.2254221,.08710195,1.263913,.5681865,-.9453001,.03460388,.6067038,-1.985128,3.457236,2.655483,-.01162354,3.304716,1.00195,-1.086609,-.2029011,-.639917,6.926885,-15.12189,-3.793051,.945612,.2222222,.2893725,-1.041259,-.138879,1.147331,6.282086,3.679836,4.398314,-.1355232,1.031134,.9273509,-1.063473,-.1916051,.6556979,-.003371891,-3.699664,-1.926783,.7371154,1.179975,.6367068,-1.33639,-.3778927,-.7259477,.2270247,.4627513,.1366459,.2637347,3.292059,.4998211,-2.119878,-1.055472,.5422052,.7826648,-1.286065,.9517905,-.1432358,-.2379816,.5910513,-.7761432,.2124336,-.6845184,-.9812342,4.347257,.967198,.377315,5.789529,.9646598,-1.118734,-.3513815,.5500918,.9449627,-12.6207,-1.82528,.473126,-3.326892,.3568768,-1.026437,-.08257946,.3221701,11.98372,1.55513,2.560304,.1406465,2.912858,.8643181,-1.069949,-.2029607,.5825042,-.002398595,-3.278335,-1.349882,.7208433,.8505164,.6625391,-1.392309,-.4454945,-.5664,.6283393,-.3761727,.6949802,.07748178,3.192797,.5968661,-2.713405,-1.395112,.202923,.1877272,-.3715859,-.1652929,.2385861,-.4150768,.1375467,-.9588644,.024339,-1.527493,-.9632874,5.496269,1.094931,.2004044,6.084554,1.369604,-.8028546,-.2473563,1.617898,2.073591,-11.49446,-.8394131,.2726847,-4.634538,.1367293,-1.198326,-.1804865,-.3565414,4.0732,1.662086,1.23977,.3367978,2.997402,.9360383,-1.013531,-.185906,.5799857,13.31883,-4.346873,-1.11382,.5275714,.8045177,.6496373,-1.530103,-.6107468,-.3841771,1.881508,-1.464807,.665469,-5950797e-12,2.738912,.8101012,-2.415469,-1.057499,-.4161968,-2.357548,.6300296,.6224915,.01545048,2.038561,-.1339415,-3.096796,-1.465688,-1.199232,4.567061,3.26098,-.9794907,.8950491,2.049235,1.331015,.2713904,.2852852,1.20209,-8.206784,-5.805762,1.804431,-.6090648,-1.990902,.3288858,-1.45658,-.345596,-.06409257,16.67697,-2.311094,-.9771104,.6759863,1.245136,.7911932,-.9860389,-.2099564,.294665,-.0035478,-2.268313,-.06205647,.4705185,.8657995,.6856284,-1.971736,-.9414047,-.3400557,1.468763,-1.474284,.5501062,-110975e-10,2.35637,.9001702,-1.589845,-.7797079,-.558224,-.8137376,.5846617,.1129459,-.02658005,2.707248,-.2112486,-6.940173,-2.823963,-1.620848,1.090696,2.39173,1.370047,.5890462,1.7284,1.331253,1.293144,-.001919778,1.644206,-.8666967,-7.161953,-1.385018,-.1505374,-1.388643,.2530122,-1.48888,-.2495496,-.2377137,11.67714,-.8617124,1.053828,.1992744,.3633564,.8553304,-1.060891,-.4035829,.2823207,-.002369798,-1.876577,-.5950265,.4241017,.3140802,.6631669,-1.101204,-.1351353,-4.030882,6.096353,-.1148599,1.606507,-1555474e-12,4.436084,.5973715,-1.154597,-.1923378,.8512132,.2934895,-.06522777,.1389077,.09091469,3.133307,.2108541,-1.031588,-.1546804,5.266214,-.949139,-.7184867,4.875626,-.1911907,-2.865642,1.087895,-1.159454,-.09546699,-1.508146,-.02031411,1.040653,-2.333508,.2540592,8.594981,.0931677,-1.03594,-.2021151,4.719343,-.9019318,-7.858046,3.901234,-.2233137,-4.344739,.6550733,-1.096669,-.1558196,2.057553,6.274495,-2.678352,-1.814927,.1550676,1.903276,.4998989,-1.114209,-.1473531,-7.602914,8.973685,-.04980074,1.289198,.08366906,4.557987,.6118757,-1.149397,-.1981628,4.914096,-3.498986,-.0625709,.1667401,.104898,2.284689,.5935965,-1.056121,-.1456172,.4272656,2.912649,-.5501745,4.406542,-.138768,1.245555,.9733011,-1.125047,-.04003662,1.058457,-3.462236,.4395278,-2.395805,.5177589,4.866247,.4253189,-1.051444,-.2804541,3.364668,3.293787,-10.15741,3.807407,-.3592377,-3.367415,.7900825,-1.093847,-.1436965,2.38478,5.78707,-2.445987,-1.311171,.2326563,1.158439,.5555416,-1.134824,-.1680468,-3.32562,4.458596,-.1135063,1.1045,.07794544,4.609952,.6854854,-1.143017,-.1565926,.3014687,-.1763027,-.03557925,-.2342406,.2528705,5.884085,.4750602,-1.136801,-.2907502,3.682423,-.4061202,-.8728159,4.00151,-.1522202,-5.528713,1.044847,-1.063652,.07808107,-1.983678,.3648078,2.102276,-3.06505,.8431951,10.3883,.2662834,-1.061015,-.2859814,4.223615,-2.290138,-8.31401,4.405718,-.4613627,-4.50291,1.008383,-1.106302,-.1697123,2.087196,8.238929,-2.992416,-1.821776,.3434859,.7755179,.534119,-1.17111,-.2106304,-1.614361,2.378103,-.1625969,.8504483,.1059312,4.046256,.6618227,-1.20048,-.2235733,1.01439,-1.174074,-.444018,.2262406,.1665868,5.461829,.567631,-1.223587,-.3502622,1.699106,.6724266,1.268567,2.135102,.0008039374,-5.221111,.944569,-.9452673,.1468459,-1.335034,4.346628,-12.85652,-1.807046,.8175243,9.301065,.3656798,-1.134681,-.3310951,3.571244,-2.208948,6.04158,3.107577,-.3112127,-4.186351,.9188333,-1.083237,-.1831394,2.062654,1.385424,-5.00495,-1.332669,.3627352,.332315,.6191181,-1.211527,-.2590617,-.1660874,.3627905,-.1039258,.4697924,.1671653,3.507497,.6022506,-1.433017,-.4733592,.1724445,.9953236,-1.874457,.4432099,.0171581,2.339272,.644147,-1.08492,-.1587903,.8999585,-2.537516,5.877859,2.014554,.09689141,.3177242,.9030399,-1.008242,.00279303,-.3507469,10.283,-20.80454,-2.781026,.899509,3.366951,.3473867,-1.103151,-.2799598,2.525791,-4.255704,9.903388,3.722668,-.3603941,-1.303292,.9369454,-1.102235,-.2025061,2.08566,1.686787,-5.010957,-1.656458,.4584029,-.2751759,.6184162,-1.25613,-.3104904,.163935,.1315502,-.7297583,.477848,.1259265,3.012108,.6202728,-1.620114,-.655267,-.2877157,1.094371,.2818914,.369683,.09428521,1.450951,.5681308,-.9686204,-.03755647,1.46998,-3.103414,2.856583,1.883209,-.05746099,1.286383,1.001751,-1.089377,-.1023062,-1.498891,10.66455,-17.20184,-2.759314,1.061258,2.910211,.2624701,-1.044681,-.2156857,3.230136,-.5863862,6.09664,3.550019,-.4255773,-1.500033,.9687696,-1.133658,-.2505101,1.71784,.008480428,-5.011789,-1.740989,.498343,-.2081829,.6088641,-1.335366,-.3863319,-.5279971,.3638324,.3230699,.08339707,.2483293,2.678646,.4998346,-2.004511,-.9957121,1.250807,.01625025,-.3410754,.7858244,-.09506757,.02651876,.5788643,-.8714157,.1192051,-.8486879,-.3702497,1.818277,1.103427,.2454866,3.841575,.984735,-1.042618,-.2285793,.3620175,2.983368,-9.776844,-1.971587,.6691674,-.7901947,.32132,-1.099112,-.1869868,2.044065,2.062964,1.265668,2.71013,-.1099443,.2179353,.9024108,-1.106985,-.2396881,1.809807,8.523319,-5.011788,-1.590086,.3248449,-.1003187,.6550606,-1.421285,-.4767024,-.3885004,.827459,-.3644229,.6999513,.0519671,2.578431,.624631,-2.611217,-1.398846,.4527425,-.5932142,.2224617,-.5593581,.3389633,-.7767112,.06536004,-.9881543,.04684782,-.8616613,.8799807,4.00313,1.739543,-.08098378,5.524802,1.499673,-.7544759,-.2314808,.812577,-.7724135,-9.577645,-1.629433,.6790832,-4.193895,-.02526624,-1.273719,-.218703,1.401798,5.231832,.7405093,1.775166,-.07269476,1.996087,1.05745,-1.046864,-.2247559,1.679449,11.40057,-4.948829,-1.182664,.3241038,-.2470012,.61159,-1.514607,-.598543,-.187761,1.75693,-1.314206,.611581,-597046e-11,2.412975,.8124304,-2.308414,-1.083797,-.1179959,-1.728246,.7784742,.5494505,.006203168,.9326251,-.1419518,-3.230837,-1.43867,-.9868286,2.974393,1.949339,-.6337857,.8160271,3.278606,1.354373,.5149378,.2754789,1.040965,-4.501186,-3.399057,.9661861,-.4736173,-4.037574,.2794847,-1.62187,-.3192763,.8786242,9.785565,-2.727652,.01903691,.5521261,2.138764,.8419871,-.9951701,-.2550607,1.498952,-.002737197,-3.101832,-.5921329,.2864422,-.4405218,.663141,-1.902954,-.9056918,-.206957,1.191499,-1.092577,.5849556,-9649602e-12,2.048407,.9001527,-1.271627,-.7193923,-.01136606,-.1167951,.003286175,-.05262827,-.02473874,1.716125,-.2187133,-7.647175,-3.114129,-1.490128,-.5266488,3.06309,1.474262,.5481458,2.052174,1.353089,2.191403,.342112,1.44651,2.170943,-7.768187,-1.471207,-.1456708,-1.753574,.2310576,-1.932296,-.3814739,.6245422,6.748294,-.3060171,1.067747,.2500671,-.1252596,.8614611,-.9471101,-.405264,1.300174,-.003951536,-1.908284,-.5385721,.2133578,-.6250292,.6658012],[-1.14053,-.1982747,-7.51273,8.403899,-.05699038,.9015907,.03392161,4.772522,.5111184,-1.165117,-.1852955,2.963684,-2.262274,-.1571683,.6339974,.04977879,7.243307,.4220053,-1.169936,-.3357429,1.911291,-.2391074,-.4791643,1.446113,-.09178108,-4.700239,.8096219,-1.060246,-.1051633,.5013829,2.832309,-.3707855,1.523131,.09163749,5.604183,.7208566,-1.089753,-.2382167,2.360312,-5.902562,-8.799894,1.377692,-.06131633,-1.415472,.6124057,-1.075481,-.1242391,1.425781,8.810319,-2.922646,1.48652,.0327058,3.889783,.4999482,-1.149342,-.2076337,-7.446587,8.014559,-.04866227,.8203043,.06386483,4.894198,.5452051,-1.120531,-.1513311,2.735504,-2.417591,-.1361114,.4296342,.09427488,8.171403,.4102448,-1.226964,-.3516378,1.308298,-.05097487,-.4846783,1.654619,-.113494,-3.347854,1.131147,-.9664377,.02767589,.1658235,2.407439,-.1300304,.9170958,.2742895,6.642633,.2550064,-1.153358,-.3126223,2.078934,-5.857733,-8.659848,1.758505,-.09616094,-1.230863,.9663832,-1.05385,-.1330743,1.481738,10.49485,-3.528854,.9142363,.124488,2.644615,.5001048,-1.173687,-.2360362,-3.741454,4.088507,-.07528205,.6645237,.07718265,4.65122,.5586318,-1.213757,-.2589561,.7132551,-.4259327,-.1980821,.3627815,.0466656,5.807984,.5847377,-1.108794,-.225987,1.574179,-.3753731,-.5984743,1.659414,-.01681021,.6785219,.8647325,-1.060896,-.0134669,-.7529656,1.711319,-.9792435,.2022433,.3826487,5.725157,.5290714,-1.085145,-.2840715,2.088029,-4.935097,-9.056542,1.976149,-.03912485,-.8636064,.7452125,-1.077983,-.1416633,1.100848,10.15875,-2.943712,.5255135,.2164224,2.941143,.6699937,-1.223293,-.2867444,-1.624136,1.668299,-.09537589,.5015947,.1130741,4.244812,.5082152,-1.325342,-.4280991,.470549,.06926592,-.4572587,.5344144,-.02554192,3.093939,.6639401,-1.113581,-.1192133,.4011536,.7011889,.2052842,.9880724,.01807533,4.69016,.857624,-1.016063,-.1038138,-.2280391,.7898918,-11.27333,.2074545,.5388182,1.364263,.4660455,-1.099582,-.2228607,1.332648,5.135188,1.653152,1.41702,-.1087532,1.809275,.8080874,-1.064357,-.1520775,.8207368,-.001323565,-5.009523,.3946298,.4337902,2.593198,.6719172,-1.278702,-.3512866,-.4511055,.389576,-.2429672,.4270577,.1135348,3.71913,.4998867,-1.580069,-.7095475,-.3198904,1.715748,-1.185915,.4523161,-.01026159,.7927188,.553835,-.9474023,.1173703,.4881381,-2.618684,3.251661,1.213931,-.01736274,8.000768,1.025998,-1.129091,-.3287694,-.3524077,3.352892,-14.16073,-.8485617,.6560766,-2.820937,.3111303,-1.030884,-.1137581,1.109855,8.082276,1.519214,2.112433,-.1592299,3.675905,.8703367,-1.075192,-.1627166,.351491,1.168164,-4.255822,-.6015348,.6265776,2.884818,.6548384,-1.316017,-.3889652,-.5030854,.4488704,-.31868,.4570763,.08909201,3.659274,.5011746,-1.731876,-.8493806,.1194871,2.002781,-2.006547,.4872233,-.02854606,.2662137,.4611629,-.927368,.1380954,-.3302179,-3.553265,4.633345,.9696729,.08799775,8.291129,1.094451,-1.099377,-.3325392,.2501063,2.613712,-13.28142,-.5579527,.4992081,-3.504402,.3022924,-1.04842,-.1227773,.5845373,11.05869,.03813151,1.330409,.01978131,3.95943,.8396439,-1.063233,-.1560639,.2840033,.8751565,-3.41182,-.1436564,.584658,2.899292,.6799095,-1.376715,-.4541567,-1.445491,1.569898,-.1390627,.555827,.04109877,3.349451,.5516123,-1.953391,-1.035869,1.690563,-.196469,-.7787096,.5799605,.02945626,.04217906,.2451373,-1.012422,.07136451,-1.862534,-.7228653,.1947997,.2091805,.06399233,7.928994,1.290733,-.9706708,-.288095,1.107797,-2.731734,-8.445995,.4296774,.5117648,-3.824277,.1761207,-1.110611,-.1789409,.2108488,20.7143,-1.763174,.09554695,-.02943103,3.422079,.8815496,-1.048334,-.1614087,.2475184,.02146938,-2.983901,.2538224,.560137,2.461925,.6777394,-1.393719,-.5002724,-2.40894,2.680983,-.1362825,.7395067,-3300343e-12,3.260889,.8132057,-2.128663,-1.151182,2.923026,-1.931838,-.442617,.2309983,-.00548589,.3279529,-.2229467,-1.618022,-.376649,-3.163544,1.611608,-.3967476,.393368,.3006742,6.835177,1.613765,-.5669064,-.1481749,2.071817,-8.157422,-5.988088,.2387202,.1447191,-4.296385,.05011258,-1.241724,-.2519348,-.1908609,29.52235,-3.33366,-.01837651,.1022249,2.92932,.8867262,-1.02167,-.1667327,.1789771,-.002178108,-2.641572,-.05641484,.5303758,2.138196,.678035,-1.669332,-.7588708,-2.993557,3.17876,-.08066442,.6544672,-808988e-11,2.628924,.9001272,-1.755806,-.8735348,3.258881,-2.504785,-.3300791,.1180565,-.009315982,1.785154,-.3205824,-3.720277,-1.73335,-3.332272,1.515869,.1734218,.8011956,.199544,3.817666,1.638502,.4724641,.3209828,2.051443,-5.105574,-6.509139,-.4232041,.2598931,-2.151756,-.00349391,-1.5256,-.4897606,-.09891121,23.46818,-2.278152,.1681219,-.04469389,1.051,.9294666,-.9908649,-.2008182,.1605143,-.002463113,-2.477349,-.1218647,.4750121,1.460813,.6661364,-2.122119,-1.125475,-3.066599,3.145078,-.05411593,.5133628,-7823408e-12,2.268448,.9001416,-1.528158,-.9370249,2.567559,-1.591439,-.363446,.1763256,.001119624,1.811848,-.2637929,-6.524387,-2.673507,-2.940472,-.6025609,.7852067,1.073499,-.03540435,3.517416,1.490466,.8886026,-.09681828,1.430554,4.993717,-6.071355,-.6053986,.5092997,-1.27301,.07491329,-1.481997,-.5897282,.2659264,1.267239,-.5741291,.05983011,-.2217312,-.3016452,.926083,-1.010943,-.2075134,.05066749,14.70708,-3.780501,.07253223,.4045458,1.320164,.6559925,-1.129907,-.1884011,-8.04767,9.035776,-.05539419,.8823349,.03197135,4.839388,.5042822,-1.133821,-.1510781,3.362822,-2.453381,-.1463925,.4728708,.0595814,7.6363,.4805162,-1.176518,-.3549902,1.729044,-.2160966,-.5075865,1.675584,-.08906902,-5.386842,.5452218,-1.043563,-.07520975,.8750644,2.510518,.007584882,.936125,.07889083,6.066644,.5813108,-1.081304,-.2222253,2.517638,-4.45382,-8.663691,.8662558,-.04802657,-.8965449,.4886656,-1.083774,-.1375469,1.685818,5.63112,-3.100752,.4045941,.02346895,3.390321,.5008309,-1.143158,-.2058334,-9.660198,10.62394,-.04434119,.8607615,.03177325,4.416481,.5918162,-1.146773,-.1727385,4.626048,-4.684602,-.08307137,.1619616,.1484866,7.572868,.2681126,-1.151324,-.3099303,.4125596,2.340752,-.4214444,1.987375,-.191341,-3.845978,1.337311,-1.034258,-.007778759,.7050094,-.8036369,.313857,.2469452,.355997,7.485917,.04790329,-1.096568,-.2673169,2.575654,-.8057121,-8.884928,1.41617,-.2091315,-1.543494,1.065445,-1.083304,-.1528265,1.697727,2.503702,-2.885296,-.12985,.154887,2.479652,.5066496,-1.165736,-.2329945,-5.967964,6.705959,-.05931355,.7485638,.03913878,4.221591,.6183926,-1.212422,-.254591,2.418626,-2.266104,-.1102014,.01363887,.1055411,5.648062,.4557412,-1.070436,-.2163341,.7098718,.7843075,-.432393,2.109823,-.095897,-.1985193,1.060428,-1.104879,-.03013622,.02976276,1.069707,.141,-.488002,.4452288,6.41859,.3195986,-1.048969,-.2655317,2.689426,-3.941038,-9.506461,1.837119,-.1892124,-1.562146,.9043414,-1.106145,-.1601642,1.544544,7.388492,-2.9246,-.4328453,.1763161,2.523111,.5851902,-1.203666,-.2776587,-2.084286,2.45084,-.08746613,.5258507,.07983316,3.860055,.5486167,-1.340448,-.423059,.3462849,.4707607,-.2512626,.1530746,.02724218,3.035216,.5876133,-1.014554,-.116879,.9477794,-1.061218,-.419673,2.058832,-.05989624,3.058168,.9763861,-1.137388,-.0985403,-.2984893,3.64782,-.6585571,-1.47918,.6102932,3.265914,.3480333,-1.021816,-.2344957,2.463671,-7.240685,-8.862697,2.514058,-.2122768,-.03313968,.9028136,-1.126581,-.1874347,1.454154,10.34398,-3.237393,-.8654927,.2457248,1.845769,.6002482,-1.263727,-.3439354,-.1786388,.3980166,-.3349517,.3825166,.1029225,3.331096,.4998955,-1.53001,-.6879698,.2380415,1.608216,-1.682679,.354636,-.00391522,.4517655,.5128605,-.9685659,.09480403,.06076844,-3.217561,4.568074,1.069299,.02083638,7.301088,1.072165,-1.113925,-.3112382,.3954133,5.105907,-14.56866,-.4917378,.5289909,-2.678374,.3014709,-1.046864,-.1215754,1.778308,4.661489,.2565583,1.35368,-.1175767,3.415972,.8457746,-1.10448,-.1940913,1.343668,-.001759206,-5.009204,-.4186951,.312571,1.628183,.6720408,-1.286902,-.3781238,-.08977253,.3545393,-.4866515,.3843664,.08281675,3.122231,.5046991,-1.712597,-.8549112,.4809286,1.515398,-2.212211,.2539029,.02335997,-.06089466,.4268444,-.8807283,.1646097,-.4437898,-3.188247,5.984417,1.334779,-.04026975,7.546431,1.175751,-1.147253,-.3538199,.6101836,4.43778,-15.59813,-1.103222,.6242039,-3.091472,.217429,-1.03823,-.1213475,1.547505,5.893176,1.368738,1.663127,-.137713,3.185279,.8736453,-1.101026,-.1874907,1.272667,3.596524,-5.007243,-.6352483,.3048985,1.931613,.6788844,-1.342753,-.4384971,-1.213491,1.621399,-.1551441,.5614218,.02591739,2.958967,.5782132,-1.937684,-1.066019,1.913336,-.7347719,-.5916167,.158759,.1092568,-.6275002,.1599071,-.9302391,.1486187,-1.603835,.1783713,1.100461,1.174181,-.1602361,7.868331,1.468971,-1.053631,-.372705,1.114117,-.9603286,-10.62469,-1.16214,.7952797,-4.478765,-.04440862,-1.083629,-.1261405,1.229344,11.27825,.131901,1.624729,-.2825898,3.661082,1.036911,-1.09395,-.2067455,1.258035,7.548645,-4.598387,-.8944932,.3292634,1.311304,.6291871,-1.385867,-.5068139,-1.48649,1.969049,-.1698025,.6629167,-5289365e-12,2.760315,.8644368,-2.107367,-1.175639,2.313241,-1.001653,-.4843139,.1124485,3901494e-11,-.3502469,-.320478,-1.475244,-.2833055,-2.085824,1.192563,-.76452,.8380081,.220358,7.157885,1.753702,-.6644372,-.2549735,1.600273,-8.589034,-6.144718,-.7599731,.289837,-5.770923,-.09656242,-1.211687,-.1653494,.83934,27.92988,-3.395461,.9933752,-.03976877,3.776659,.9546526,-1.063757,-.2037563,1.117207,-.001252806,-3.33233,-.6971409,.3388719,1.311398,.6635171,-1.678889,-.7992295,-2.421687,2.871029,-.07662842,.6046208,-7598099e-12,2.002314,.9001307,-1.692144,-.880425,3.060895,-2.000009,-.3183563,.08385862,-.006326713,1.206639,-.3369967,-3.676795,-1.719207,-2.534697,1.005285,.1550407,1.07291,.1318094,3.717018,1.689191,.5424542,.3263528,1.551055,-3.841058,-6.598996,-1.201779,.3530669,-2.542945,-.06482523,-1.553849,-.457686,.9324676,19.50982,-2.344516,1.12102,-.1221537,.7285496,.9582816,-1.02065,-.2215797,1.009774,-.002056855,-2.740338,-.8122355,.3328967,.8982766,.6594676,-2.24736,-1.221267,-3.072346,3.385139,-.04387559,.5084887,-7418833e-12,1.750107,.9001401,-1.248499,-.8442718,3.062611,-2.020314,-.2815341,.05254745,.003345008,1.433225,-.2835911,-7.004119,-2.927978,-2.649852,.7971894,.5466893,1.442667,-.06063912,2.806194,1.547429,1.434882,.09114639,1.170089,.03512808,-5.861915,-1.411843,.5400486,-.7746522,.02386984,-1.559053,-.5502302,1.200396,13.47741,-2.344397,.8868907,-.3292661,-1.362105,.9217826,-1.044436,-.2360719,.7054471,-.002904518,-2.092829,-.5119668,.4174861,.9687435,.6588427],[-1.372629,-.4905585,-41.00789,41.22169,-.00738936,.4839359,.006474757,3.471755,.5092936,-1.523025,-.6497084,6.249857,-5.662543,-.01908402,.551281,-2181049e-11,2.507663,.4339598,-1.035567,-.0747874,.922103,-2.140047,-.02374146,.3795517,-.01769134,7.479831,.7729303,-1.271086,-.558819,.6908023,2.096832,-.2453967,1.410648,.04475036,-4.719115,.5741186,-.9712598,-.07033926,.9167274,-.9502097,.3004684,.4547054,-.05929017,5.266196,.7204135,-1.087457,-.1888896,.8156686,.3101712,-2.155419,1.422205,.09692261,3.122404,.499943,-1.42528,-.5413508,-34.54883,34.81142,-.008686975,.4914268,-2479243e-12,3.239879,.6094201,-1.688557,-.8070865,7.018459,-6.244574,-.02149341,.3993971,.01252502,1.630662,.109786,-.8664152,.07869125,-.5236535,-1.21896,-.02059093,.6684898,-.05584112,8.602299,1.410496,-1.319763,-.5985323,1.253918,1.914706,-.3216739,.9011213,.1324845,-5.252749,.06231252,-.9706008,-.05914059,.569315,-1.175362,.5221644,.7518213,-.08247655,5.875635,.9850863,-1.08533,-.1956105,.8019605,.5338101,-3.423464,1.110444,.1507923,2.864942,.4999481,-1.431967,-.5478935,-32.86288,33.05288,-.008380797,.477205,-3044274e-12,3.289973,.5976303,-1.801361,-.9315889,5.391756,-4.588592,-.02040076,.4144684,.01814534,1.051795,.1145651,-.7905357,.1451332,-.1605661,-1.592174,.0004561348,.3380323,-.07770275,8.775384,1.489512,-1.308575,-.5539232,.9184133,2.011479,-.3842472,1.432274,.1637153,-4.408856,.05272957,-.9829872,-.08183048,.4464556,-1.442716,1.029641,-.06991617,.008702356,5.706417,.9116452,-1.08713,-.2038013,.7260801,.9164376,-5.006183,1.511271,.1257134,2.715439,.6201652,-1.448662,-.5799075,-28.33268,28.58023,-.009134061,.4404783,-2709026e-12,3.029357,.5540071,-2.061772,-1.14519,7.918478,-7.212525,-.0202076,.2962715,.0468967,.8517209,.2334587,-.6413755,.1780425,-2.412919,1.064484,-.01949986,.6769741,-.175276,7.262714,1.325869,-1.304871,-.3975581,1.219002,.7285178,-.2710105,.7779727,.3247139,-.8818168,.1839517,-1.001104,-.1994801,.3676742,-1.409737,.2901555,.250694,.002468899,3.398923,.8584645,-1.111552,-.2487204,.7410842,1.703749,-5.007855,1.057763,.1354511,2.088715,.6600013,-1.547227,-.6679466,-18.61465,18.84045,-.0124221,.4157339,-2432805e-12,2.812423,.5446957,-2.04389,-1.149081,2.304118,-1.715757,-.02433628,.2816836,.07185458,1.06486,.2706789,-.904072,-.08274472,-.2555676,-.6326215,-.0277088,.6676024,-.2513532,5.903839,1.241452,-1.000013,-.1010774,.3699166,.8774526,-.3042007,.6951053,.4361813,.6793421,.2573892,-1.171332,-.3768188,.3701377,-1.470757,.5525942,.02991456,.01581823,2.365233,.8214514,-1.068667,-.232633,.6725059,2.243733,-4.61437,1.033677,.1376291,2.013334,.6865304,-1.592991,-.7246948,-25.98204,26.2196,-.008365176,.4207571,-2742772e-12,2.623735,.587319,-2.271349,-1.280884,6.308739,-5.75835,-.01977049,.3671835,.06698038,1.150597,.1759218,-.636862,-.007436052,-2.230026,1.640997,-.01548497,.3145331,-.2492644,5.083843,1.260215,-1.177925,-.09628114,.3051152,-.03749544,-.2713209,1.164226,.4559969,2.175429,.2874284,-1.0785,-.3801779,.4788906,-.4795969,.5977621,-.4488535,.03386874,1.538143,.8062054,-1.108028,-.2596892,.5162202,1.557081,-4.265039,1.182535,.1563762,2.095084,.6883383,-1.668427,-.7908511,-27.7969,27.99746,-.007186935,.3757766,-3326858e-12,2.563421,.5439687,-2.156175,-1.220004,3.585732,-3.235988,-.01086239,.1846143,.1046017,1.234427,.2842191,-1.117051,-.4101627,-.846373,.7671472,-.02226609,.8574943,-.3434124,4.475715,1.154824,-.744484,.2312078,-.5393724,.1574213,-.1763914,.2751692,.55642,2.217672,.3483932,-1.273036,-.5275562,.4902512,-.04498436,.4339366,.2386682,.02380879,1.413444,.7855923,-1.084192,-.2936753,.4719432,1.384436,-3.257789,.6119543,.1681884,1.650441,.6936631,-1.84849,-.951267,-30.05251,30.24315,-.005635304,.344778,-2782999e-12,2.309422,.5643559,-2.300008,-1.252335,-1.218876,1.49373,-.0061071,.0797486,.1023449,1.505934,.2360948,-1.483705,-.8547575,-.7797146,.6447971,-.02678052,1.091263,-.3344889,3.830416,1.189425,-.5348005,.3982733,-.4071573,.3265569,-.08658789,-.2370892,.5369097,1.478279,.3143303,-1.320401,-.6043247,.3019196,-.07732911,.4768381,.6745764,.03694098,1.158234,.8169056,-1.10104,-.3420019,.3775661,1.769338,-2.990515,.1649529,.1970125,1.453355,.6759757,-2.251946,-1.229349,-32.71808,32.83114,-.004252027,.3372289,-3001937e-12,2.154046,.5842674,-1.867834,-.9531252,-12.29365,12.69149,-.006844772,.1185107,.07539587,1.846381,.1899412,-3.398629,-2.180862,2.335213,-3.382823,-.008613985,.8431602,-.2393567,3.11246,1.218556,.5708381,.940603,-.6890113,2.746233,-.05772068,.1096005,.3491978,.7281453,.3212049,-1.705909,-.8517224,.113116,-2.141434,.4274043,.33976,.178649,.9026101,.78828,-1.012865,-.3495551,.3369038,3.724205,-3.089586,.1266964,.146179,1.170199,.6931052,-2.890318,-1.665573,-34.93756,35.00369,-.002984251,.2622419,-425936e-11,1.947681,.6905752,-1.956022,-1.0629,-19.19714,19.75164,-.008865396,.216554,.05475637,1.761134,.003164249,-5.612198,-3.101371,4.098034,-6.144001,.009944958,.2905472,-.170711,3.199107,1.33766,.8353756,.4855943,-1.243589,5.147385,-.07013963,.938041,.2335714,.1727744,.2802696,-1.524329,-.7388547,.3259025,-4.050634,.4058549,-.2591384,.1898299,.3556071,.7884126,-1.070371,-.4207858,.1739862,5.29341,-3.136757,.2323856,.1673706,1.007227,.6844287,-1.34172,-.4834889,-46.33447,46.82148,-.006137296,.4599216,.007047323,2.895798,.4999398,-1.529104,-.6498631,15.34103,-14.50675,-.01531439,.3280082,.01682926,1.901587,.5013227,-1.014776,-.1454495,-4.071085,2.954982,-.02630348,.5681531,-.03016505,6.773854,.5003504,-1.172413,-.402632,2.960428,.202071,-.2004947,.9375572,.05998168,-4.945934,.4502898,-.9898161,-.05772814,.4470024,-.5786656,.1158168,.346804,-.0504336,6.867947,.8012363,-1.085111,-.1882675,1.223748,.3565495,-3.688357,.5653723,.06727646,2.69013,.49994,-1.389119,-.529025,-40.55774,41.05972,-.007062577,.456006,-1736334e-12,2.775512,.6671455,-1.584641,-.7200619,12.48067,-11.56028,-.01659568,.3050029,.01099895,1.438927,-.02138015,-.9826068,-.08887254,-2.960031,1.808816,-.02478159,.6035733,-.04868441,7.347705,1.584739,-1.150423,-.4073793,2.412991,.487084,-.2337902,.8295114,.1129914,-5.150045,-.09016643,-1.016933,-.06311501,.5218937,-.571643,.1250993,.3601524,-.05497586,7.060139,1.018333,-1.073151,-.1845444,1.155394,.3004486,-3.431711,.4657031,.09401223,2.68862,.4999544,-1.391257,-.5365815,-42.55881,42.99132,-.005838466,.4229134,-2760038e-12,2.775531,.6234597,-1.780062,-.922888,13.76172,-12.60946,-.01507526,.3117435,.02205045,.6093731,.03463446,-.7388169,.127567,-3.999528,2.223993,-.01856853,.543931,-.08834054,8.037139,1.645951,-1.322387,-.5320143,2.659359,1.086712,-.2129712,.8704649,.1800315,-4.967241,-.138372,-.9378288,-.01599895,.3607555,-1.980561,.3791456,.1212268,-.02845992,6.825542,1.059139,-1.100832,-.2172313,1.211561,2.002721,-5.010011,.5717583,.06777702,2.160006,.5676392,-1.409373,-.5708751,-30.34974,30.79809,-.007280715,.3723304,-2436279e-12,2.577348,.5913377,-1.954312,-1.11651,5.399148,-4.299553,-.01724739,.3742824,.04187077,.1044883,.1232727,-.6772215,.2001396,-.3670523,-1.014628,-.003497152,.4099858,-.1584633,7.7504,1.514559,-1.2916,-.4977437,.9641914,1.56242,-.3227782,.9055427,.3046444,-3.385619,.009546291,-.9750857,-.0877056,.9054256,-1.429236,.8974777,-.1217961,-.05194608,4.909409,.9589153,-1.088007,-.1959301,.9745799,1.260761,-5.008864,.7271248,.1096661,2.717295,.6340731,-1.45605,-.6223072,-22.28088,22.69604,-.009340812,.4118308,-2418083e-12,2.442117,.5589638,-2.176449,-1.302416,2.222836,-1.22273,-.01728051,.1323513,.07027731,.04835745,.2093351,-.5789641,.2215407,.2142291,-1.201725,-.01185728,.8122982,-.238042,6.706841,1.404146,-1.307463,-.4515174,.6447827,1.223841,-.2902391,.4986588,.4073652,-1.706696,.1060885,-.9698678,-.1307094,.9389347,-1.522852,.7768797,-.1368595,-.03857426,3.676935,.8980966,-1.104349,-.2380323,1.047043,1.865421,-5.011664,.7014954,.09622701,1.89136,.6687354,-1.502249,-.6724523,-28.88092,29.3036,-.006685766,.3685464,-2469442e-12,2.310797,.5566754,-2.217125,-1.364924,4.048243,-3.111333,-.01317747,.1921948,.08627702,.001981769,.2213689,-.6215757,.1687995,-.5949131,-.1551293,.0003356129,.6897657,-.2855053,6.271042,1.363084,-1.216317,-.3489429,.7566226,.5409809,-.2830843,.6191825,.4755163,-.9131387,.1383909,-1.030437,-.2034064,.8335995,-1.050947,.8689093,-.367231,-.04056183,3.111269,.8856842,-1.078984,-.2070549,.9683145,1.497022,-5.007653,.7702541,.1285822,2.225188,.6587911,-1.559291,-.7374039,-35.96311,36.3447,-.004667132,.3277964,-2487945e-12,2.215652,.5764681,-2.356929,-1.444755,6.244526,-5.540162,-.00879451,.17921,.09578517,.3737676,.1922194,-.6589752,-.0292691,-1.831779,1.869962,-.002030095,.7552089,-.3168157,4.632196,1.294054,-1.161046,-.1472506,.6494138,-.8327174,-.2320724,.3391212,.5269637,.9376341,.2458573,-1.034427,-.3062504,.8975634,.3203531,.8565142,-.1250162,-.04094017,1.861304,.8223468,-1.109954,-.2740277,1.063811,.7077398,-4.695734,.5621696,.1248956,1.297723,.678972,-1.788293,-.9368751,-43.8298,44.24963,-.00365253,.3094331,-2810503e-12,1.904402,.5861599,-2.268206,-1.312676,2.863082,-2.373727,-.00514498,.1711072,.09316041,.9309598,.1791683,-1.376966,-.7418582,-1.349589,1.563419,-.003124219,.6967139,-.3061887,3.602731,1.255669,-.601754,.2815928,.5424052,-.688545,-.1620001,.2980046,.4995571,.7371203,.2812466,-1.278853,-.5245326,.787052,.3125067,.7748105,-.07788581,.003490956,1.283748,.813019,-1.05093,-.2786331,1.056344,1.053002,-4.047789,.4432174,.1169077,.9532621,.6806764,-2.084927,-1.203954,-48.81638,49.2016,-.002896045,.2882977,-3073517e-12,1.702211,.637418,-2.328567,-1.238023,-1.891019,2.45152,-.005847581,.2084702,.0784813,1.211048,.08095008,-2.634632,-1.78946,-.1370558,-.3326435,.002783737,.5239451,-.2548881,2.896327,1.324116,.06882616,.5997821,.1535398,1.375209,-.1267285,.4239743,.4013122,.1794675,.2395382,-1.430918,-.6439041,.832598,-1.705612,.7236426,-.05567593,.06408718,.6836524,.8388887,-1.037956,-.3215402,.9457349,3.178114,-4.152156,.2230992,.1156198,.7606223,.6656923,-2.967314,-1.728778,-37.30988,37.55578,-.002588835,.2927966,-3935038e-12,1.592161,.6868694,-2.123311,-1.175148,-13.14988,13.86882,-.007828537,.1852026,.05481038,1.294309,.02428177,-5.443597,-3.156344,2.110838,-3.421556,.0118189,.1196951,-.1742902,2.404353,1.272805,1.029898,.5912521,-.3983531,3.286069,-.09252065,1.331381,.2560642,.8001754,.3624178,-1.547574,-.7881604,1.020902,-2.897069,.521347,-.9242315,.1185594,-1.150721,.7317211,-.9621043,-.1991406,.6531287,3.925839,-3.596904,.6317332,.1531334,1.457846,.6966285]],M3=[[1.962684,1.159831,4.450588,5.079633,4.437388,4.324573,1.946487,1.287515,3.703696,8.782833,3.440437,5.160333,1.88217,1.335878,2.648641,13.58368,3.105473,5.907387,1.738159,1.624289,-.008786695,21.18253,2.770255,7.055672,1.571896,2.301786,-4.028545,29.66806,1.630876,8.711031,1.475048,2.679086,-6.311315,33.77896,2.140975,9.385283,1.326174,3.378759,-9.831444,39.42061,2.852702,10.82542,1.153344,3.967771,-12.65181,41.95016,7.468239,12.2135,.9746081,4.051626,-12.98454,37.54964,17.49232,14.20619,.8448016,3.181809,-8.757338,21.97962,35.24033,16.39549,2.029623,1.364434,4.201529,5.415099,9.825839,10.63328,2.023126,1.494728,3.420413,9.072178,9.205157,11.86639,1.956307,1.648665,2.039712,14.30239,9.039526,13.30453,1.825053,1.985022,-.8036307,22.02493,9.415361,15.17659,1.650367,2.593201,-4.469328,29.69817,9.410977,17.4485,1.555202,2.962925,-6.60817,33.29887,10.64559,18.50816,1.412478,3.439403,-9.196616,36.85077,13.45341,20.03128,1.25299,3.820805,-11.15338,37.21593,20.14916,21.8232,1.091952,3.663027,-10.3133,29.78985,32.96835,23.7545,.9501691,2.664579,-5.545167,12.81159,51.54768,25.74284],[1.59033,1.355401,1.151412,13.59116,5.857714,8.090833,1.55254,1.51004,.1276413,16.04643,5.912162,8.350009,1.470871,1.880464,-1.865398,20.30808,5.471461,9.109834,1.356563,2.373866,-4.653245,25.70922,5.686009,10.0948,1.244232,2.851519,-7.130942,29.93449,6.38212,11.14578,1.173693,3.120604,-8.491886,31.87393,7.290615,11.80066,1.091845,3.368888,-9.722083,32.68508,10.32424,12.36508,.9858985,3.500541,-10.26328,30.92956,16.10881,13.31222,.8864993,3.172888,-8.68755,23.62161,26.21851,14.74967,.7946973,2.189355,-4.207953,9.399091,40.62849,16.81753,1.711696,1.657311,.9328021,13.1788,15.06751,18.63556,1.666968,1.849993,-.2088601,15.86653,14.8688,19.40719,1.584846,2.170022,-2.019597,19.70826,14.90684,20.45055,1.469412,2.524017,-4.197267,23.65249,16.64588,21.34477,1.369714,2.843548,-6.059031,26.34993,18.81361,22.32186,1.310477,2.984444,-6.831686,26.8234,21.23267,22.59755,1.222552,3.176523,-7.731496,26.7176,24.84358,23.36863,1.115781,3.130635,-7.581744,23.36531,31.71048,24.13859,1.013181,2.699342,-5.602709,15.00158,42.17613,25.15957,.8976323,1.726948,-1.29612,1.183675,55.03215,26.43066],[.9926518,1.999494,-4.136109,18.5627,13.51028,13.90238,.9634366,2.119694,-4.614523,19.19701,13.76644,14.18731,.9446537,2.17161,-4.915556,19.1824,15.37135,14.0053,.9073074,2.330536,-5.577596,19.61615,16.88365,14.46955,.8739124,2.388682,-5.842995,19.23265,18.87735,14.85698,.8563688,2.391534,-5.769133,18.28709,20.97209,14.69587,.8270533,2.34279,-5.558071,16.84993,23.56498,15.05975,.7908339,2.190341,-4.852571,13.74862,28.06846,15.48444,.7403619,1.783998,-2.983854,7.622563,35.0761,16.15805,.6840111,1.154457,-.239383,-.7896893,42.82765,17.79469,1.1683,1.860993,-2.129074,12.51952,30.32499,29.38716,1.150338,1.918813,-2.413527,12.74862,30.87134,29.51432,1.114719,1.964689,-2.625423,12.47837,32.37949,29.43596,1.077948,2.006292,-2.846934,11.90195,34.59293,29.37492,1.035143,1.986681,-2.752584,10.60972,37.22185,29.18594,1.015992,1.992054,-2.812626,10.01416,38.473,29.24624,.9756887,1.939897,-2.533281,8.319176,40.83907,29.25586,.9264164,1.716454,-1.597044,4.739725,45.07683,28.78915,.8595191,1.346034,-.02801895,-.6582906,50.17523,28.52953,.7754116,.7709245,2.200201,-7.487661,54.36622,28.93432]],S3=3,Da=.1,ud=68e-6,Su=(n,t,e,i)=>(1-i)**5*n[t]+5*(1-i)**4*i*n[t+e]+10*(1-i)**3*i**2*n[t+2*e]+10*(1-i)**2*i**3*n[t+3*e]+5*(1-i)*i**4*n[t+4*e]+i**5*n[t+5*e];function y3(n,t,e,i){const s=Math.min(10,Math.max(1,t)),r=Math.min(1,Math.max(0,e)),o=(Math.min(Math.PI/2,Math.max(0,i))/(Math.PI/2))**(1/3),a=Math.floor(s),c=s-a,l=v3[n],h=M3[n],d=new Array(9).fill(0);let u=0;const f=[[0,a,(1-r)*(1-c)],[1,a,r*(1-c)]];a<10&&f.push([0,a+1,(1-r)*c],[1,a+1,r*c]);for(const[p,_,m]of f){const g=540*p+54*(_-1);for(let x=0;x<9;x++)d[x]+=m*Su(l,g+x,9,o);u+=m*Su(h,60*p+6*(_-1),1,o)}return{config:d,radiance:u}}function E3({config:n,radiance:t},e,i){const s=Math.cos(i),r=Math.exp(n[4]*i),o=s*s,a=(1+s*s)/(1+n[8]*n[8]-2*n[8]*s)**1.5,c=Math.sqrt(Math.max(0,Math.cos(e)));return(1+n[0]*Math.exp(n[1]/(Math.cos(e)+.01)))*(n[2]+n[3]*r+n[5]*o+n[6]*a+n[7]*c)*t}function b3(n,t){const e=Math.asin(Math.max(-1,Math.min(1,n[2])));return[0,1,2].map(i=>y3(i,S3,t[i],e))}function w3(n,t,e=48){const i=new b(t[0],t[1],Math.max(0,t[2])).normalize(),s=[0,0,0],r=Math.PI/2/e,o=2*Math.PI/(e*2),a=new b;for(let c=0;c<e;c++){const l=(c+.5)*r,h=Math.cos(l)*Math.sin(l)*r*o;for(let d=0;d<e*2;d++){const u=(d+.5)*o;a.set(Math.sin(l)*Math.cos(u),Math.sin(l)*Math.sin(u),Math.cos(l));const f=Math.acos(Math.max(-1,Math.min(1,a.dot(i))));for(let p=0;p<3;p++)s[p]+=E3(n[p],l,f)*h}}return s}const Bl=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],yu=n=>n&&n.lux>0&&n.dir[2]>-.02?{dir:new b(...n.dir).normalize(),radiance:Bl(Ci(n.cct),n.lux/ud)}:void 0;function T3(n,t=[Da,Da,Da]){const e=Ci(n.cct),i=Bl(e,n.diffuse_lux);let s=[],r=[0,0,0],o;if(n.sun){s=b3(n.sun.dir,t);const u=w3(s,n.sun.dir);r=[0,1,2].map(f=>u[f]>0?i[f]/u[f]:0),o=new b(n.sun.dir[0],n.sun.dir[1],Math.max(0,n.sun.dir[2])).normalize()}const a=Bl(i,1/Math.PI),c=n.sun?n.sun.lux*Math.max(0,n.sun.dir[2]):0,l=n.moon?n.moon.lux*Math.max(0,n.moon.dir[2]):0,h=[0,1,2].map(u=>i[u]+(n.sun?Ci(n.sun.cct)[u]*c:0)+(n.moon?Ci(n.moon.cct)[u]*l:0)),d=[0,1,2].map(u=>t[u]*h[u]/Math.PI);return{channels:s,scale:r,patternSun:o,uniform:a,sun:yu(n.sun),moon:yu(n.moon),ground:d}}const A3=`
varying vec3 vWorld;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}`,R3=`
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
  gl_FragColor = vec4(radiance, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function C3(n,t){var a,c,l,h;const e=n.channels.length?n.channels.flatMap(d=>d.config):new Array(27).fill(0),i=n.channels.length?n.channels.map((d,u)=>d.radiance*n.scale[u]):[0,0,0],s=d=>new b(...d??[0,0,0]),r=new on({vertexShader:A3,fragmentShader:R3,side:_n,depthWrite:!1,uniforms:{config:{value:e},scale:{value:s(i)},patternSun:{value:n.patternSun??new b(0,0,1)},hasPattern:{value:n.patternSun!==void 0},uniformSky:{value:s(n.uniform)},ground:{value:s(n.ground)},sunDir:{value:((a=n.sun)==null?void 0:a.dir)??new b(0,0,-1)},sunRadiance:{value:s((c=n.sun)==null?void 0:c.radiance)},moonDir:{value:((l=n.moon)==null?void 0:l.dir)??new b(0,0,-1)},moonRadiance:{value:s((h=n.moon)==null?void 0:h.radiance)},discCos:{value:1-ud/(2*Math.PI)}}}),o=new Ce(new En(t,64,32),r);return o.name="sky",o.renderOrder=-1,o.frustumCulled=!1,o.userData.part="sky",o}const P3=4,La=2048,Eu=512,fd=3,Cc=n=>new ne().setRGB(n[0],n[1],n[2],ws);function D3(n,t,e,i){const[s,r,o]=n,a=new Wf(Cc(Ci(i)),e),c=Math.hypot(s,r,o)+2;a.position.set(t[0]*c,t[1]*c,o/2+t[2]*c),a.target.position.set(0,0,o/2);const l=new $t().lookAt(a.position,a.target.position,He.DEFAULT_UP).setPosition(a.position).invert(),h=new en;for(const p of[-s/2,s/2])for(const _ of[-r/2,r/2])for(const m of[0,o])h.expandByPoint(new b(p,_,m).applyMatrix4(l));const d=.1,u=a.shadow.camera;u.left=h.min.x-d,u.right=h.max.x+d,u.bottom=h.min.y-d,u.top=h.max.y+d,u.near=Math.max(.05,-h.max.z-d),u.far=-h.min.z+d,u.updateProjectionMatrix(),a.shadow.mapSize.set(La,La),a.shadow.radius=fd;const f=Math.max(u.right-u.left,u.top-u.bottom)/La;return a.shadow.normalBias=f*1.5,a.shadow.bias=-2e-4,a}function L3({light:n,at:t,thingId:e},i){const s=Cc(Ci(n.cct)),r=Math.hypot(...i);let o;if(n.shape==="spot"&&n.dir&&n.cone_deg!==void 0&&n.cone_deg<=180){const a=new wc(s,Hc(n.lumens,n.cone_deg),0,n.cone_deg*Math.PI/360,0,2);a.target.position.set(t[0]+n.dir[0],t[1]+n.dir[1],t[2]+n.dir[2]),o=a}else{const a=n.shape==="spot"&&n.cone_deg!==void 0?Hc(n.lumens,n.cone_deg):zd(n.lumens);o=new om(s,a,0,2)}return o.position.set(...t),o.shadow.mapSize.set(Eu,Eu),o.shadow.camera.near=Math.max(.02,n.radius??.02),o.shadow.camera.far=r,o.shadow.bias=-5e-4,o.shadow.normalBias=.01,o.shadow.radius=fd,o.userData.thingId=e,o.name=`light of ${e}`,o}function I3(n,t){const e=Qu(n),i=[],s=[];if(!e){const c=new Rh(16777215,0,ju);c.position.set(0,0,1),c.name="fill (no light sent)",i.push(c)}for(const c of tf(t)){if(!c.light.on||c.light.lumens<=0)continue;const l=L3(c,n.size);i.push(l),l instanceof wc&&i.push(l.target),s.push({light:l,lux:Fd(c.light,c.at)||c.light.lumens*1e-6})}let r;const o=e==null?void 0:e.sky;if(o){const c=T3(o);r=C3(c,150),i.push(r);const l=(d,u)=>{if(!d||d.lux<=0||d.dir[2]<=0)return;const f=D3(n.size,d.dir,d.lux,d.cct);f.name=u,i.push(f,f.target),s.push({light:f,lux:d.lux*d.dir[2]})};l(o.sun,"sun"),l(o.moon,"moon");const h=new Rh(Cc(Ci(o.cct).map(d=>d*o.diffuse_lux)),0,1);h.position.set(0,0,1),h.name="sky light",i.push(h)}s.sort((c,l)=>l.lux-c.lux);const a=s.slice(0,P3).map(c=>c.light);for(const c of a)c.castShadow=!0;return{objects:i,sky:r,shadowed:a,light:e}}function N3(n,t,e){for(const i of n.children)i.userData.thingId!==t||!(i instanceof Ds)||(i.position.applyMatrix4(e),i instanceof wc&&i.target.position.applyMatrix4(e))}const kl=2;function bu(n,t,e,i,s=kl,r=null){const o=new Set;e.traverse(h=>{h instanceof Ce&&h.material instanceof er&&o.add(h.material)});const a=new pr(n),c=new b(0,0,Math.min(i[2]/2,1.2));let l=r;for(let h=0;h<s;h++){for(const u of o)u.envMap=l,u.envMapIntensity=1,u.needsUpdate=!0;n.shadowMap.needsUpdate=!0;const d=a.fromScene(t,0,.02,400,{position:c,size:256}).texture;l!==r&&(l==null||l.dispose()),l=d}a.dispose();for(const h of o)h.envMap=l,h.envMapIntensity=1,h.needsUpdate=!0;return n.shadowMap.needsUpdate=!0,l}const Hl=32,U3=Math.cos(ld*Math.PI/180);function dd(n){if(n.shape==="extrude")return u3(n);if(n.shape==="sweep")return d3(n);if(n.shape==="loft")return p3(n);if(n.shape==="box"&&n.round)return g3(n);const t=Xd(n);if(t)return B3(t,n.arc);if(!n.wall)return new _i(1,1,1);const e=n.wall[0]/n.size[0],i=n.wall[1]/n.size[1],s=n.wall[2]/n.size[2],r=[[-.5,.5,-.5,.5,-.5,-.5+s],[-.5,-.5+e,-.5,.5,-.5+s,.5],[.5-e,.5,-.5,.5,-.5+s,.5],[-.5+e,.5-e,-.5,-.5+i,-.5+s,.5],[-.5+e,.5-e,.5-i,.5,-.5+s,.5]].filter(([a,c,l,h,d,u])=>c>a&&h>l&&u>d).map(([a,c,l,h,d,u])=>new _i(c-a,h-l,u-d).translate((a+c)/2,(l+h)/2,(d+u)/2)),o=Xo(r);for(const a of r)a.dispose();return o}function Lo(n,t,e=(i=>(i=t.joint)==null?void 0:i.position)()??0){const{center:s,basis:r}=Zd(t,e);n.matrix.makeBasis(new b(...r[0]),new b(...r[1]),new b(...r[2])).scale(new b(...t.size)).setPosition(...s),n.userData.jointAt=e}const pd=250;function O3(n){return n!=null&&n("(prefers-reduced-motion: reduce)").matches?0:pd}function F3(n){const t=new Map;return n.root.traverse(e=>{e.userData.joint&&t.set(e.userData.joint.key,e.userData.jointAt)}),t}function z3(n,t,e,i=pd,s=requestAnimationFrame,r=cancelAnimationFrame){const o=[];if(n.root.traverse(h=>{var p;const d=h.userData.joint,u=d&&t.get(d.key);if(!d||u===void 0||i<=0||!(h instanceof Ce))return;const f=((p=d.part.joint)==null?void 0:p.position)??0;u!==f&&o.push({mesh:h,part:d.part,from:u,to:f})}),!o.length)return()=>{};let a,c=0;const l=h=>{a??(a=h);const d=Math.min(1,(h-a)/i),u=d*d*(3-2*d);for(const{mesh:f,part:p,from:_,to:m}of o)Lo(f,p,_+(m-_)*u),f.updateMatrixWorld(!0);e(),d<1&&(c=s(l))};for(const{mesh:h,part:d,from:u}of o)Lo(h,d,u),h.updateMatrixWorld(!0);return c=s(l),()=>r(c)}function B3(n,t){if(!t)return k3(n);const[e,i]=t,s=Math.max(2,Math.ceil(Hl*i/(2*Math.PI))),r=gd(md(n),s,e,i);r.deleteAttribute("uv");const o=[r,wu(n,e,-1),wu(n,e+i,1)],a=Xo(o);for(const c of o)c.dispose();return a}function md(n){const t=[];return n.forEach((e,i)=>{t.push(e);const s=n[i-1],r=n[i+1];if(!s||!r)return;const o=[e[0]-s[0],e[2]-s[2]],a=[r[0]-e[0],r[2]-e[2]],c=Math.hypot(o[0],o[1]),l=Math.hypot(a[0],a[1]);c>0&&l>0&&(o[0]*a[0]+o[1]*a[1])/(c*l)<U3&&t.push(e)}),t}function gd(n,t,e=0,i=2*Math.PI){const s=new ko(n.map(([o,,a])=>new ft(o/2,a)),t,e+Math.PI/2,i).rotateX(Math.PI/2),r=s.getAttribute("position");for(let o=0;o<r.count;o++){const[a,c]=n[o%n.length];a>0&&r.setY(o,r.getY(o)*c/a)}return s.computeVertexNormals(),s}function wu(n,t,e){const i=Math.cos(t),s=Math.sin(t),r=n.map(([f,p,_])=>({at:new b(f/2*i,p/2*s,_),flat:new ft(Math.hypot(f*i,p*s)/2,_)})).filter((f,p,_)=>f.flat.distanceTo(_[(p+1)%_.length].flat)>1e-9),o=new b(-s,i,0).multiplyScalar(e),a=[],c=[],l=new b,h=new b,d=new b;for(const f of pi.triangulateShape(r.map(p=>p.flat),[])){let[p,_,m]=f.map(g=>r[g].at);d.crossVectors(l.subVectors(_,p),h.subVectors(m,p)),d.dot(o)<0&&([_,m]=[m,_]),d.crossVectors(l.subVectors(_,p),h.subVectors(m,p)).normalize();for(const g of[p,_,m])a.push(g.x,g.y,g.z),c.push(d.x,d.y,d.z)}const u=new De;return u.setAttribute("position",new he(a,3)),u.setAttribute("normal",new he(c,3)),u.setIndex(a.map((f,p)=>p).slice(0,a.length/3)),u}function k3(n){const t=md(n),e=gd(t,Hl,-Math.PI/2),i=e.getAttribute("normal"),s=new b,r=new b;for(let o=0;o<t.length;o++){const a=Hl*t.length+o;s.fromBufferAttribute(i,o).add(r.fromBufferAttribute(i,a)).normalize(),i.setXYZ(o,s.x,s.y,s.z),i.setXYZ(a,s.x,s.y,s.z)}return e}const Gl={wood:{colour:9132587,family:"wood"},pine:{colour:9132587,family:"wood"},oak:{colour:10514495,family:"wood"},lcd:{colour:1447450,family:"glass"},glass:{colour:13624298,family:"glass"},paper:{colour:15722184,family:"cloth"},cotton:{colour:7306652,family:"cloth"},linen:{colour:14274488,family:"cloth"},wool:{colour:10194814,family:"cloth"},silk:{colour:15260872,family:"cloth"},nylon:{colour:5923952,family:"cloth"},polyester:{colour:5924984,family:"cloth"},kevlar:{colour:13153370,family:"cloth"},leather:{colour:5910556,family:"leather"},foam:{colour:7306652,family:"plastic"},plastic:{colour:10132126,family:"plastic"},rubber:{colour:2763308,family:"plastic"},vinyl:{colour:3816e3,family:"plastic"},plexiglas:{colour:14215408,family:"plastic"},metal:{colour:9411238,family:"metal"},steel:{colour:9411238,family:"metal"},durasteel:{colour:9081500,family:"metal"},Fe:{colour:7237234,family:"metal"},Al:{colour:12106946,family:"metal"},Ti:{colour:10133670,family:"metal"},Cu:{colour:12088115,family:"metal"},brass:{colour:13215304,family:"metal"},bronze:{colour:11039802,family:"metal"},Au:{colour:13938487,family:"metal"},Ag:{colour:13158604,family:"metal"},stone:{colour:9210501,family:"stone"},granite:{colour:7302250,family:"stone"},limestone:{colour:13616816,family:"stone"},concrete:{colour:10131603,family:"stone"},ceramic:{colour:15262940,family:"ceramic"},clay:{colour:10771002,family:"ceramic"},brick:{colour:10242610,family:"ceramic"},plaster:{colour:15131094,family:"ceramic"},bone:{colour:14932681,family:"flesh"},H2O:{colour:4882344,family:"liquid"},dirt:{colour:6046768,family:"earth"},sand:{colour:13810058,family:"earth"}},H3=12104358,Tu={metal:9411238,glass:13624298,wood:9132587,leather:5910556,cloth:7306652,stone:9210501,ceramic:15262940,plastic:10132126,flesh:13208442,plant:7049018,earth:6046768,liquid:4882344,ice:14478580,"energy field":6737151,fungal_ingredient:12101258,grain_meal:14207136},G3={roughness:.8,metalness:.05},Au={metal:{roughness:.25,metalness:1},glass:{roughness:.02,metalness:0,transmission:1,ior:1.5},ceramic:{roughness:.35,metalness:0,clearcoat:1,clearcoatRoughness:.08},wood:{roughness:.6,metalness:0,clearcoat:.5,clearcoatRoughness:.3},leather:{roughness:.55,metalness:0,sheen:.6},cloth:{roughness:.95,metalness:0,sheen:1},stone:{roughness:.88,metalness:0},earth:{roughness:1,metalness:0},plastic:{roughness:.32,metalness:0},flesh:{roughness:.6,metalness:0},plant:{roughness:.7,metalness:0},liquid:{roughness:.03,metalness:0,transmission:.9,ior:1.33},ice:{roughness:.12,metalness:0,transmission:.85,ior:1.31},"energy field":{roughness:.2,metalness:0,opacity:.45},fungal_ingredient:{roughness:.8,metalness:0},grain_meal:{roughness:.95,metalness:0}},V3={matte:{roughness:.9,metalness:0},satin:{roughness:.5,metalness:0},gloss:{roughness:.15,metalness:0,clearcoat:1,clearcoatRoughness:.05},metal:{roughness:.3,metalness:1},glass:{roughness:.02,metalness:0,transmission:1,ior:1.5}};function W3(n){return n!==void 0&&Object.hasOwn(Au,n)?Au[n]:G3}const Pc=n=>n!==void 0&&Object.hasOwn(Gl,n)?Gl[n]:void 0,X3=4906624,Y3=6004991,Vl=16486972,q3=3421247,Z3=14275786,K3=13157563,$3=3811866,J3=1052692,Ys=.08,Q3=.3,Ru=1.6,Di=50,Dc=70;function Io(n){var t;return((t=Pc(sf(n)))==null?void 0:t.colour)??H3}function No(n){var t;return(t=Pc(sf(n)))==null?void 0:t.family}function _d(n,t,e){var a;const i=Wd(n),s=nf(n.colour),r=(i==null?void 0:i.family)??t;return{colour:s?Zl(s):i?((a=Pc(i.species))==null?void 0:a.colour)??(Object.hasOwn(Tu,i.family)?Tu[i.family]:e):e,family:r}}const j3=n=>`#${n.toString(16).padStart(6,"0")}`;function tv(n,t){const e=n.userData.headBox;if(e&&e.chin===t)return e.box;const i=new en,s=n.getAttribute("position"),r=new b;for(let o=0;o<s.count;o++)r.fromBufferAttribute(s,o),r.z>=t&&i.expandByPoint(r);return i.isEmpty()&&s.count>0&&i.setFromBufferAttribute(s),n.userData.headBox={chin:t,box:i},i}const mr=n=>[0,1,2,3,4,5,6,7].map(t=>new b(t&1?n.max.x:n.min.x,t&2?n.max.y:n.min.y,t&4?n.max.z:n.min.z)),ev=.35;class nv{constructor(t){oi(this,"materials",new Map);this.figures=t}material(t,e={}){const i=e.surface??W3(e.family),s=e.opacity??i.opacity,r=e.glow,o=`${t}:${s??1}:${e.family??""}:${JSON.stringify(e.surface??null)}:${r?`${r.colour}:${r.luminance}:${r.emitter}`:""}:${e.doubleSided?2:1}`;let a=this.materials.get(o);if(!a){const c={color:t,roughness:i.roughness,metalness:i.metalness,transparent:s!==void 0,opacity:s??1,emissive:r?new ne().setRGB(...r.colour,ws):0,emissiveIntensity:r?r.luminance:1,depthWrite:s===void 0};a=i.clearcoat||i.sheen||i.transmission?new tm({...c,clearcoat:i.clearcoat??0,clearcoatRoughness:i.clearcoatRoughness??0,sheen:i.sheen??0,sheenRoughness:.8,sheenColor:new ne(t).lerp(new ne(16777215),.3),transmission:i.transmission??0,ior:i.ior??1.5,thickness:i.transmission?.01:0}):new er(c),r!=null&&r.emitter&&(a.userData.emitter=!0),(e.doubleSided||(i.opacity!==void 0||i.transmission)&&e.opacity===void 0)&&(a.side=kn,a.polygonOffset=!0,a.polygonOffsetFactor=-1,a.polygonOffsetUnits=-1),a.userData.castsShadow=s===void 0&&!i.transmission,this.materials.set(o,a)}return a}box(t,e,i){const s=(o,a)=>Math.max(.01,a-o),r=new Ce(new _i(s(t.x0,t.x1),s(t.y0,t.y1),s(t.z0,t.z1)),e);return r.position.set((t.x0+t.x1)/2,(t.y0+t.y1)/2,(t.z0+t.z1)/2),r.userData.part=i,r}sphere(t,e,i,s){const r=new Ce(new En(Math.max(.01,e),24,16),i);return r.position.set(t[0],t[1],t[2]),r.userData.part=s,r}figureMaterial(t=!1){const e=t?"figure-crystal":"figure";let i=this.materials.get(e);return i||(i=t?new er({color:16777215,vertexColors:!0,roughness:ev,metalness:0,flatShading:!0}):new er({color:16777215,vertexColors:!0,roughness:.8,metalness:.05}),this.materials.set(e,i)),i}person(t,e,i,s,r,o,a,c){const l=a!=null&&a.posture?{...typeof t=="object"&&t!==null&&!Array.isArray(t)?t:{},posture:a.posture}:t,h=a?{width:a.dimensions_m[0],depth:a.dimensions_m[1]}:c,d=Gc(l,{height:(a==null?void 0:a.figure_height_m)??(a==null?void 0:a.dimensions_m[2])??r-s,base:j3(o),footprint:h}),u=d.plan.kind==="humanoid"&&d.plan.covering==="crystal",f=c3(d,e,i,s,void 0,this.figureMaterial(u),this.figures);if(a){const v=Uo(a);f.quaternion.premultiply(v);const T=new b(0,0,-a.dimensions_m[2]/2).applyQuaternion(v);f.position.fromArray(a.centre_m).add(T)}const p=this.wear(f,d,l);f.updateMatrixWorld(!0);const _=d.top-d.headHeight*1.05,m=ad(f.geometry,_),g=v=>v.clone().applyMatrix4(f.matrixWorld),x=tv(f.geometry,_).clone(),S=[];for(const v of p){const T=new en().setFromBufferAttribute(v.geometry.getAttribute("position")).applyMatrix4(v.matrix);T.max.z<_||(x.union(T),S.push(...mr(T).filter(w=>w.z>=_)))}return{mesh:f,label:[...m,...S].map(g),head:mr(x).map(g),animal:d.plan.kind==="animal"}}wear(t,e,i){const s=Tx(e);if(!s)return[];const r=[];Gd(i).forEach((o,a)=>{const c=1+iv*a,l=new Map;for(const h of o.parts){const d=s[h.frame],u=Ax({...d,size:d.size.clone().multiply(new b(c,c,1))}),f=this.wornPart(t,h,u,o.colour,`worn ${o.name}`);l.set(h.frame,[...l.get(h.frame)??[],f]),r.push(f)}for(const[h,d]of l)cv(d,s[h],ov.has(h))});for(const o of uv(i)){const a=s[o.hand==="main"?"right_hand":"left_hand"],c=o.form_parts.map(l=>this.wornPart(t,l,new $t,Vd,`held ${o.name}`));hv(c,o,a,e.posture==="reclining"),r.push(...c)}return r}wornPart(t,e,i,s,r){const o=_d(e,void 0,Zl(s)),a=new Ce(dd(e),this.material(o.colour,{family:o.family}));return a.userData.part=r,a.matrixAutoUpdate=!1,Lo(a,e),a.matrix.premultiply(i),t.add(a),a}stand(t){const e=Gc({build:"average"},{height:sv}),i=new Vn;i.rotation.z=Math.PI,i.userData.part="stand";const s=this.material(rv);for(const r of a3(e)){const o=new Ce(r.geometry,s);o.userData.part="stand",i.add(o)}return this.wear(i,e,t),i}}const iv=.03,sv=1.75,rv=11901554,ov=new Set(Kd.filter(n=>/_(upper_arm|forearm|hand|thigh|shin|foot)$/.test(n))),av=.02,lv=Math.PI/4;function vs(n,t=1){const e=new b;let i=Number.POSITIVE_INFINITY;for(const s of n){const r=s.geometry.getAttribute("position");for(let o=0;o<r.count;o++)i=Math.min(i,t*e.fromBufferAttribute(r,o).applyMatrix4(s.matrix).z)}return t*i}function cv(n,t,e){if(vs(n)>=-1e-9)return;const i=n.map(a=>a.matrix.clone()),s=a=>{n.forEach((c,l)=>{c.matrix.multiplyMatrices(a,i[l])})};if(e){const a=new $t().makeTranslation(t.origin.x,t.origin.y,t.origin.z),c=new $t().makeTranslation(-t.origin.x,-t.origin.y,-t.origin.z);for(let l=2;l<=180;l+=2)for(const h of[1,-1])if(s(a.clone().multiply(new $t().makeRotationAxis(t.z,h*l*Math.PI/180)).multiply(c)),vs(n)>=-1e-9)return;s(new $t)}const r=vs(n,-1),o=vs(n);if(r<=0){s(new $t().makeScale(1,1,0).setPosition(0,0,.001));return}s(new $t().makeTranslation(0,0,r).multiply(new $t().makeScale(1,1,r/(r-o))).multiply(new $t().makeTranslation(0,0,-r)))}function hv(n,t,e,i){const s=n.map(_=>_.matrix.clone()),r=new b(...t.grip.center),o=new b(...t.grip.axis).normalize();let a=0,c=0;const l=new b;n.forEach((_,m)=>{const g=_.geometry.getAttribute("position");for(let x=0;x<g.count;x++){const S=l.fromBufferAttribute(g,x).applyMatrix4(s[m]).sub(r).dot(o);a=Math.max(a,S),c=Math.max(c,-S)}}),c>a&&o.negate();const[h]=[new b(1,0,0),new b(0,1,0),new b(0,0,1)].map((_,m)=>({side:_,size:t.size[m]})).filter(({side:_})=>Math.abs(_.dot(o))<.9).sort((_,m)=>_.size-m.size),d=h.side.clone().addScaledVector(o,-h.side.dot(o)).normalize(),u=e.origin.clone().addScaledVector(e.z,e.size.z/2),f=(_,m)=>{const g=new Ne().setFromUnitVectors(o,_),x=d.clone().applyQuaternion(g),S=m.clone().addScaledVector(_,-m.dot(_)).normalize(),v=Math.atan2(x.clone().cross(S).dot(_),x.dot(S));return new Ne().setFromAxisAngle(_,v).multiply(g)},p=(_,m)=>{const g=new $t().compose(_,m,new b(1,1,1)).multiply(new $t().makeTranslation(-r.x,-r.y,-r.z));n.forEach((x,S)=>{x.matrix.multiplyMatrices(g,s[S])})};if(i){const _=f(new b(0,1,0),new b(0,0,1)),m=u.clone().setX(u.x+Math.sign(u.x)*e.size.x);p(m,_),m.z-=vs(n)-.001,p(m,_);return}for(let _=lv;;_=Math.max(0,_-Math.PI/180))if(p(u,f(new b(0,Math.cos(_),-Math.sin(_)),new b(1,0,0))),_===0||vs(n)>=av)return}function uv(n){const t=typeof n=="object"&&n!==null?n.held:void 0;return Array.isArray(t)?t:[]}function Uo(n){const[t,e,i,s]=n.body_quaternion;return new Ne(e,i,s,t).normalize()}const Lc=n=>[(n.x0+n.x1)/2,(n.y0+n.y1)/2];function Oo(n){const t=Yd(n);if(!(!(t!=null&&t.on)||t.lumens<=0))return{colour:Ci(t.cct),luminance:qd(t),emitter:!0}}function Cu(n,t,e){var u,f;const{thing:i,bounds:s}=t,r=Io(i),o=No(i),a=Oo(i),c=n.material(r,{family:o,glow:a}),l=s.x1-s.x0,h=s.y1-s.y0,d=s.z1-s.z0;switch(Ba(i)){case"table":{const p=Math.min(.05,d*.15),_=Math.min(.06,Math.min(l,h)/5),m=Math.min(l*.08,.05),g=Math.min(h*.08,.05),x=[[s.x0+m,s.y0+g],[s.x1-m-_,s.y0+g],[s.x0+m,s.y1-g-_],[s.x1-m-_,s.y1-g-_]].map(([S,v])=>n.box({x0:S,x1:S+_,y0:v,y1:v+_,z0:s.z0,z1:s.z1-p},c,"leg"));return[n.box({...s,z0:s.z1-p},c,"top"),...x]}case"seat":{const p=n.box({...s,z1:s.z0+d*.45},c,"seat"),_=(u=i.front)==null?void 0:u.axis;if(!_||Math.hypot(_[0],_[1])<1e-6)return[p];const m=Math.hypot(_[0],_[1]),g=_[0]/m,x=_[1]/m,S=Math.min(l,h)*.22,v=(Math.abs(g)*l+Math.abs(x)*h)/2-S/2,T=Math.abs(x)*l+Math.abs(g)*h,w=n.box({x0:-T/2,x1:T/2,y0:-S/2,y1:S/2,z0:s.z0,z1:s.z1},c,"back");return w.rotation.z=Math.atan2(-g,x),w.position.x=(s.x0+s.x1)/2-g*v,w.position.y=(s.y0+s.y1)/2-x*v,[p,w]}case"shelf":{const p=[n.box(s,c,"body")],_=n.material(new ne(r).multiplyScalar(.55).getHex(),{family:o});for(let m=s.z0+.35;m<s.z1-.1;m+=.35)p.push(n.box({x0:s.x0-.008,x1:s.x1+.008,y0:s.y0-.008,y1:s.y1+.008,z0:m,z1:m+.02},_,"shelf"));return p}case"picture":{const p=l<=h,_=p?-.006:l*.12,m=p?h*.12:-.006,g=d*.12;return[n.box(s,n.material($3,{family:"wood"}),"frame"),n.box({x0:s.x0+_,x1:s.x1-_,y0:s.y0+m,y1:s.y1-m,z0:s.z0+g,z1:s.z1-g},c,"picture")]}case"screen":return[n.box(s,n.material(J3,{glow:a??(((f=i.state)==null?void 0:f.mode)==="running"?{colour:dv,luminance:e,emitter:!1}:void 0)}),"screen")];case"door":{const p=l>=h,[_,m]=Lc(s),g=Math.min(s.z0+.95,s.z1-.05),x=p?[s.x0+l*.85,m+(m>0?-1:1)*(h/2+.03),g]:[_+(_>0?-1:1)*(l/2+.03),s.y0+h*.85,g];return[n.box(s,c,"leaf"),n.sphere(x,.03,n.material(Gl.brass.colour,{family:"metal"}),"knob")]}case"flat":return[n.box({...s,z1:s.z0+Math.min(d,.05)},c,"block")];case"box":return xd(n,t)}}function xd(n,t){const e=n.material(Io(t.thing),{family:No(t.thing),glow:Oo(t.thing)});return t.footprints.map(i=>i.type==="circle"?n.sphere([i.cx,i.cy,(i.bounds.z0+i.bounds.z1)/2],i.r,e,"sphere"):n.box(i.bounds,e,"box"))}function fv(n,t,e,i){var S;const[s,r,o]=t.size,a=Ys,c=Math.min(2.05,o*.85),l=e==="north"||e==="south",[h,d]=l?[-s/2-a,s/2+a]:[-r/2,r/2],u=(v,T,w,M)=>e==="north"?{x0:v,x1:T,y0:r/2,y1:r/2+a,z0:w,z1:M}:e==="south"?{x0:v,x1:T,y0:-r/2-a,y1:-r/2,z0:w,z1:M}:e==="east"?{x0:s/2,x1:s/2+a,y0:v,y1:T,z0:w,z1:M}:{x0:-s/2-a,x1:-s/2,y0:v,y1:T,z0:w,z1:M},f=new Vn;f.name=`${e} wall`,f.userData.wall=e,f.userData.finish=(S=vo(t,"wall"))==null?void 0:S.name;const p=Wl(n,t,"wall",Z3),_=n.material(Vl,{opacity:.55}),m=n.material(Vl),g=t.exits.filter(v=>ef(v,t.size)===e).map(v=>{const T=l?v.at[0]:v.at[1];return{exit:v,a:Math.max(h,T-v.width/2),b:Math.min(d,T+v.width/2)}}).sort((v,T)=>v.a-T.a);let x=h;for(const{exit:v,a:T,b:w}of g){T>x&&f.add(n.box(u(x,T,0,o),p,"wall")),o>c&&f.add(n.box(u(T,w,c,o),p,"lintel"));const M=n.box(u(T,w,0,c),_,"doorway");M.userData.exit=v.name,f.add(M),i.push(M);const E=u(T,w,0,.012),D=.15;e==="north"&&(E.y0-=D),e==="south"&&(E.y1+=D),e==="east"&&(E.x0-=D),e==="west"&&(E.x1+=D);const R=n.box(E,m,"threshold");R.userData.exit=v.name,f.add(R),i.push(R),x=Math.max(x,w)}return d>x&&f.add(n.box(u(x,d,0,o),p,"wall")),f}function Wl(n,t,e,i){const s=vo(t,e);return n.material(s!=null&&s.colour?Zl(s.colour):i,s!=null&&s.response?{surface:V3[s.response]}:{})}const dv=(()=>{const n=new ne(659488),t=hd([n.r,n.g,n.b]);return[n.r/t,n.g/t,n.b/t]})();function pv({layout:n,placed:t,youId:e,figures:i}){var R,I,O,G,U;const s=new nv(i),[r,o]=n.size,a=new Vn,c=[],l=I3(n,t);for(const N of l.objects)a.add(N);const h=Bd(l.light),d=2**(kd(Hd(((R=l.light)==null?void 0:R.lux)??ju))-3),u=s.box({x0:-r/2,x1:r/2,y0:-o/2,y1:o/2,z0:-.02,z1:0},Wl(s,n,"floor",q3),"floor");u.userData.finish=(I=vo(n,"floor"))==null?void 0:I.name,a.add(u);const f=s.box({x0:-r/2-Ys,x1:r/2+Ys,y0:-o/2-Ys,y1:o/2+Ys,z0:n.size[2],z1:n.size[2]+.02},Wl(s,n,"ceiling",K3),"ceiling");f.userData.finish=(O=vo(n,"ceiling"))==null?void 0:O.name,a.add(f);const p=$d(r),_=[];for(let N=Math.ceil(-r/2/p)*p;N<r/2;N+=p)N>-r/2&&_.push(N,-o/2,.002,N,o/2,.002);for(let N=Math.ceil(-o/2/p)*p;N<o/2;N+=p)N>-o/2&&_.push(-r/2,N,.002,r/2,N,.002);const m=new De;m.setAttribute("position",new he(_,3));const g=new xr(m,new Bo({color:10066346,transparent:!0,opacity:.18}));g.userData.part="grid",a.add(g);const x={};for(const N of["north","south","east","west"])x[N]=fv(s,n,N,c),a.add(x[N]);for(const N of n.exits){if(ef(N,n.size))continue;const H=Math.max(N.width,.4)/2,[V,rt,P]=N.at,k=s.box({x0:V-H,x1:V+H,y0:rt-H,y1:rt+H,z0:P,z1:P+.02},s.material(Vl,{opacity:.6}),"hatch");k.userData.exit=N.name,a.add(k),c.push(k)}const S=new Map,v=new Map,T=new Map;for(const N of t){const H=new Vn;H.name=N.thing.id,H.userData.thingId=N.thing.id;const[V,rt]=Lc(N.bounds);if(rr(N.thing)){H.userData.form="person";const P=N.thing.id===e?Y3:X3,{mesh:k,label:W,head:ot,animal:xt}=s.person(N.thing.appearance,V,rt,N.bounds.z0,N.bounds.z1,P,_s(N.thing.pose)?N.thing.pose:void 0,{width:N.bounds.x1-N.bounds.x0,depth:N.bounds.y1-N.bounds.y0});H.add(k),H.userData.animal=xt,v.set(N.thing.id,W),T.set(N.thing.id,ot)}else{H.userData.form=Ba(N.thing);const P=N.thing.pose;if(N.thing.stand){H.userData.form="stand";const k=s.stand(N.thing.stand);H.add(k),_s(P)?(k.position.z=-P.dimensions_m[2]/2,H.quaternion.copy(Uo(P)),H.position.fromArray(P.centre_m)):k.position.set(V,rt,N.bounds.z0),H.updateMatrixWorld(!0);const W=new en().setFromObject(H);v.set(N.thing.id,[new b(V,rt,Math.max(N.bounds.z1,W.max.z))]),a.add(H),S.set(N.thing.id,H);continue}if(_s(P)&&(P.box||(G=N.thing.form_parts)!=null&&G.length)){const[k,W,ot]=P.dimensions_m,xt={...N,bounds:{x0:-k/2,x1:k/2,y0:-W/2,y1:W/2,z0:-ot/2,z1:ot/2}};if((U=N.thing.form_parts)!=null&&U.length){const Y=Io(N.thing);for(const it of N.thing.form_parts){const{role:ht,fitting:Ct}=it,gt=_d(it,No(N.thing),Y),Ut=Ct&&!nf(it.colour)?new ne(gt.colour).multiplyScalar(.78).getHex():gt.colour,Nt=dd(it),Ft=s.material(Ut,{family:gt.family,doubleSided:Nt.userData.open===!0,glow:Oo(N.thing)}),Yt=new Ce(Nt,Ft);Yt.userData.part=(Ct==null?void 0:Ct.name)??ht??"form",Yt.matrixAutoUpdate=!1,Lo(Yt,it);const Qt=ht??(Ct==null?void 0:Ct.lifetime);it.joint&&Qt&&(Yt.userData.joint={key:JSON.stringify([N.thing.id,Qt]),part:it}),Ct&&(Yt.userData.fitting=Ct.lifetime),ht&&N.thing.lifetime&&(Yt.userData.inspect=[N.thing.id,N.thing.lifetime,ht]),H.add(Yt)}}else if(Ba(N.thing)==="box")H.add(s.box(xt.bounds,s.material(Io(N.thing),{family:No(N.thing),glow:Oo(N.thing)}),"box"));else for(const Y of Cu(s,xt,d))H.add(Y);H.quaternion.copy(Uo(P)),H.position.fromArray(P.centre_m)}else if(_s(P))for(const k of xd(s,N))H.add(k);else for(const k of Cu(s,N,d))H.add(k);v.set(N.thing.id,[new b(V,rt,N.bounds.z1)])}a.add(H),S.set(N.thing.id,H)}i==null||i.sweep();const w=new Map,M=new Vn;M.name="tiny figure markers";const E=new yc(_v,1,40);for(const[N,H]of S){if(H.userData.form!=="person")continue;const V=new Ce(E,new _r({color:xv,transparent:!0,opacity:0,depthWrite:!1}));V.name=`marker ${N}`,V.visible=!1,M.add(V),w.set(N,V)}a.add(M),u.receiveShadow=!0;for(const N of[f,...Object.values(x)])N.traverse(H=>{H.receiveShadow=!0});const D=new Set(tf(t).filter(N=>N.light.on).map(N=>N.thingId));for(const[N,H]of S)H.traverse(V=>{V instanceof Ce&&(V.receiveShadow=!0,V.castShadow=!D.has(N)&&V.material.userData.castsShadow!==!1)});return a.updateMatrixWorld(!0),{root:a,walls:x,ceiling:f,exits:c,things:S,labelPoints:v,heads:T,markers:w,lights:l,exposure:h}}function vd(n,t){n.traverse(e=>{if(!(e instanceof Ce||e instanceof xr))return;const i=e.material;if(!(i instanceof _r||i instanceof Bo))return;const s=i.userData.overlayColour??i.color.clone();i.userData.overlayColour=s,i.color.copy(s).multiplyScalar(1/t)})}const Pu=16,mv=10,gv=11,_v=.86,xv=15263981;function vv(n){return Math.min(1,Math.max(0,(Pu-n)/(Pu-mv)))}function Mv(n,t,e,i,s){const r=new en,o=new b;for(const[a,c]of n.markers){const l=n.things.get(a);if(c.visible=!1,s!=="dollhouse"||!(l!=null&&l.visible)||(r.setFromObject(l),r.isEmpty()))continue;const h=Ic(mr(r),t,e,i);if(!h)continue;const d=vv(h.y1-h.y0);if(d===0)continue;r.getCenter(o);const u=2*t.position.distanceTo(o)*Math.tan(t.fov/2*Math.PI/180)/i,f=Math.hypot(r.max.x-r.min.x,r.max.y-r.min.y)/2;c.scale.setScalar(Math.max(gv*u,f*1.3)),c.position.set(o.x,o.y,r.min.z+.003),c.material.opacity=d,c.visible=!0}}function Sv(n,t,e){var s,r;if(t.length!==e.length)return!1;const i=[];for(let o=0;o<t.length;o++){const a=t[o],c=e[o];if(a.thing===c.thing)continue;const l=a.thing.pose,h=c.thing.pose;if(a.thing.id!==c.thing.id||!n.things.has(c.thing.id)||!_s(l)||!_s(h)||!h.box&&!rr(c.thing)||l.box!==h.box||l.figure_height_m!==h.figure_height_m||l.posture!==h.posture||l.dimensions_m.some((u,f)=>u!==h.dimensions_m[f])||a.thing.appearance!==c.thing.appearance||a.thing.stand!==c.thing.stand||a.thing.state!==c.thing.state||a.thing.form_parts!==c.thing.form_parts||a.thing.light!==c.thing.light||a.thing.material!==c.thing.material||a.thing.classes!==c.thing.classes||JSON.stringify((s=a.thing.front)==null?void 0:s.axis)!==JSON.stringify((r=c.thing.front)==null?void 0:r.axis))return!1;const d=u=>new $t().compose(new b(...u.centre_m),Uo(u),new b(1,1,1));i.push({old:a,next:c,delta:d(h).multiply(d(l).invert())})}for(const{next:o,delta:a}of i){const c=n.things.get(o.thing.id);if(!c)return!1;if(c.applyMatrix4(a),N3(n.root,o.thing.id,a),rr(o.thing)){for(const l of n.heads.get(o.thing.id)??[])l.applyMatrix4(a);for(const l of n.labelPoints.get(o.thing.id)??[])l.applyMatrix4(a)}else{const[l,h]=Lc(o.bounds);n.labelPoints.set(o.thing.id,[new b(l,h,o.bounds.z1)])}}return n.root.updateMatrixWorld(!0),!0}function Ic(n,t,e,i){const s=new b,r={x0:Number.POSITIVE_INFINITY,x1:Number.NEGATIVE_INFINITY,y0:Number.POSITIVE_INFINITY,y1:Number.NEGATIVE_INFINITY};for(const o of n){if(s.copy(o).project(t),s.z<-1||s.z>1)return;const a=(s.x+1)/2*e,c=(1-s.y)/2*i;r.x0=Math.min(r.x0,a),r.x1=Math.max(r.x1,a),r.y0=Math.min(r.y0,c),r.y1=Math.max(r.y1,c)}return r}function yv(n,t,e,i){const s=new b().copy(n[0]).project(t);if(s.z<-1||s.z>1)return;const r=s.x;let o=n.length===1?s.y:Number.NEGATIVE_INFINITY;for(let a=1;a<n.length;a++)s.copy(n[a]).project(t),s.z>=-1&&s.z<=1&&(o=Math.max(o,s.y));return{x:(r+1)/2*e,top:(1-o)/2*i}}function Ev(n,t,e,i){const[s,r,o]=t.size,a={north:e.y>r/2,south:e.y<-r/2,east:e.x>s/2,west:e.x<-s/2},c=Math.min(1,Q3/o);for(const l of["north","south","east","west"])n.walls[l].scale.z=i==="dollhouse"&&a[l]?c:1;n.ceiling.visible=i==="eyes"}function Cs(n,t=Di){const[e,i,s]=n.size,r=[0,0,Math.min(s,2)*.25],a=Math.hypot(e,i)/2/Math.sin(t/2*Math.PI/180)*1.05,c=new b(.45,-1,1.05).normalize().multiplyScalar(a);return{position:[r[0]+c.x,r[1]+c.y,r[2]+c.z],target:r}}const qs=.87,bv=10;function Du(n,t=Di){const e=Cs(n,t),i=Math.hypot(...e.position.map((s,r)=>s-e.target[r]));return Math.max(60,i*1.5)}function wv(n,t,e){const i=new b().subVectors(e,t);n.position.add(i),t.add(i)}function Md(n,t){return n?new b((n.x0+n.x1)/2,(n.y0+n.y1)/2,n.z0+(n.z1-n.z0)*.9):new b(...Cs(t).target)}function Sd(n,t,e,i=Di){const s=t.bounds,r=n.things.get(t.thing.id);if(!(r!=null&&r.userData.animal))return{point:Md(s,e),frame:0,box:mr(new en(new b(s.x0,s.y0,s.z0),new b(s.x1,s.y1,s.z1)))};const o=new en().setFromObject(r),a=o.getBoundingSphere(new Ps).radius,c=Math.max(a/Math.sin(i/2*Math.PI/180)*1.1,a+yd*2);return{point:o.getCenter(new b),frame:c,box:mr(o)}}const Tv=20,Xl=1.5;function Av(n,t=Di){const e=Cs(n,t),i=Math.hypot(...e.position.map((s,r)=>s-e.target[r]));return Math.min(.95,(Xl/i)**(1/Tv))}function Rv(n,t){return Math.min(1,Math.abs(n)/(t===1?3:t===2?1:100))}const Lu=12,Hn=.5,yd=.05,Cv=.15;function Pv(n,t,e=Di){if(n>=Hn)return 1;const i=Cs(t,e),s=Math.hypot(...i.position.map((r,o)=>r-i.target[o]));return s>Xl?Math.max(1,Math.log(n/s)/Math.log(Xl/s)):1}function Dv(n){return Math.min(Hn,(n==null?void 0:n.nearest)??Hn)}const Ed=n=>{for(;n&&n.userData.thingId===void 0;)n=n.parent;return n==null?void 0:n.userData.thingId};function Lv(n){return[...Array.from(n.things.values()).filter(t=>t.visible),...Object.values(n.walls),...n.exits.filter(t=>t.parent===n.root)]}function Iv(n){if(!n)return;if(n.userData.fitting)return{kind:"fitting",lifetime:n.userData.fitting};if(n.userData.inspect){const[e,i,s]=n.userData.inspect;return{kind:"inspect",id:e,lifetime:i,role:s}}if(n.userData.exit)return{kind:"exit",name:n.userData.exit};const t=Ed(n);return t===void 0?void 0:{kind:"thing",id:t}}const Iu=16777215,Nv=.55,Uv=.2;function Ov(n,t){const e=new b(n.x1-n.x0,n.y1-n.y0,n.z1-n.z0),i=Math.min(.04,Math.max(.01,Math.max(e.x,e.y,e.z)*.02));e.addScalar(i*2);const s=new Vn;s.name="selection";const r=new Vn;r.position.set((n.x0+n.x1)/2,(n.y0+n.y1)/2,(n.z0+n.z1)/2);const o=e.clone().multiplyScalar(Uv),a=[];for(const l of[-1,1])for(const h of[-1,1])for(const d of[-1,1]){const u=new b(l*e.x/2,h*e.y/2,d*e.z/2);a.push(u,u.clone().setX(u.x-l*o.x)),a.push(u,u.clone().setY(u.y-h*o.y)),a.push(u,u.clone().setZ(u.z-d*o.z))}const c=new xr(new De().setFromPoints(a),new Bo({color:Iu,depthTest:!1,transparent:!0}));if(c.renderOrder=1e3,r.add(c),s.add(r),t&&t.userData.form!=="person"){const l=new _r({color:Iu,transparent:!0,opacity:Nv,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4});t.updateWorldMatrix(!0,!0),t.traverse(h=>{if(!(h instanceof Ce)||!h.visible)return;const d=new Ce(h.geometry,l);d.name="selection glow",d.matrixAutoUpdate=!1,d.matrixWorldAutoUpdate=!1,d.matrixWorld.copy(h.matrixWorld),d.onBeforeRender=()=>d.matrixWorld.copy(h.matrixWorld),d.renderOrder=999,s.add(d)})}return r.updateMatrixWorld(!0),s}function bd(n){n.removeFromParent();const t=new Set;n.traverse(e=>{(e instanceof Ce||e instanceof xr)&&(e.name!=="selection glow"&&t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}const Nu=(n,t)=>Math.hypot(Math.max(t.x0-n.x,0,n.x-t.x1),Math.max(t.y0-n.y,0,n.y-t.y1));function Fv(n,t,e,i,s,r,o=[]){var m,g;const a=new Ro;a.setFromCamera(new ft(t.x/e.width*2-1,-(t.y/e.height)*2+1),n);const c=[...i.things.values()].filter(x=>x.visible),l=n.getWorldPosition(new b),h=n instanceof Sn?n.fov:Di,d=[];for(const x of s){if(((m=i.things.get(x.thing.id))==null?void 0:m.userData.form)!=="person"||!((g=i.things.get(x.thing.id))!=null&&g.visible))continue;const S=Sd(i,x,r,h),v=l.distanceTo(S.point),T=o.find(D=>D.id===x.thing.id),w=T?Nu(t,T):Number.POSITIVE_INFINITY;if(w<=Lu){d.push({person:x,focus:S,byLabel:!0,off:w,depth:v});continue}const M=Ic(S.box,n,e.width,e.height);if(!M)continue;const E=Nu(t,M);E<=Lu&&d.push({person:x,focus:S,byLabel:!1,off:E,depth:v})}d.sort((x,S)=>Number(S.byLabel)-Number(x.byLabel)||x.off-S.off||x.depth-S.depth);for(const{person:x,focus:S,depth:v}of d){const T=S.point,M=new Ro(l,T.clone().sub(l).normalize(),0,v).intersectObjects(c,!0)[0];if(M&&Ed(M.object)!==x.thing.id)continue;const E=S.frame>0?S.frame:Math.max(Hn,zv(T,l,x.bounds,Cv));return{point:T,nearest:E,pace:Pv(E,r,h)}}const u=a.intersectObjects([...c,...Object.values(i.walls)],!0)[0];if(u)return{point:u.point.clone(),nearest:Hn,pace:1};const f=a.ray.intersectPlane(new Kn(new b(0,0,1),0),new b),[p,_]=r.size;return f&&Math.abs(f.x)<=p/2&&Math.abs(f.y)<=_/2?{point:f,nearest:Hn,pace:1}:void 0}function zv(n,t,e,i){const s=new en(new b(e.x0-i,e.y0-i,e.z0),new b(e.x1+i,e.y1+i,e.z1+i)),r=t.clone().sub(n).normalize(),o=n.clone().addScaledVector(r,1e3),a=new gr(o,r.clone().negate()).intersectBox(s,new b);return a?n.distanceTo(a):0}class Bv{constructor(){oi(this,"fingers",new Map);oi(this,"start",null)}down(t,e,i){this.fingers.set(t,{x:e,y:i}),this.start=this.fingers.size===2?this.midpoint():null}move(t,e,i){if(!this.fingers.has(t))return;const s=this.spacing();this.fingers.set(t,{x:e,y:i});const r=this.spacing();if(!(this.fingers.size!==2||!this.start||s===0||r===0||s===r))return{scale:s/r,at:this.start}}up(t){this.fingers.delete(t),this.start=null}get pinching(){return this.start!==null}spacing(){const[t,e]=[...this.fingers.values()];return t&&e?Math.hypot(t.x-e.x,t.y-e.y):0}midpoint(){const[t,e]=[...this.fingers.values()];return{x:(t.x+e.x)/2,y:(t.y+e.y)/2}}}function kv(n,t,e,i,s=0,r=1){const o=i**r;if(o<1){const a=n.distanceTo(e),c=a>s?Math.max(o,s/a):1;n.sub(e).multiplyScalar(c).add(e),t.sub(e).multiplyScalar(o*o).add(e)}else n.sub(t).multiplyScalar(o).add(t)}function Hv(n,t){if(t==="+"||t==="=")return Yl(n,1);if(t==="-"||t==="_")return Yl(n,-1);if(t==="0")return Dc}function Yl(n,t){return Math.min(Dc,Math.max(bv,n*qs**t))}function Gv(n,t,e,i){const s=t?[t[0],t[1],t[2]>.8?t[2]:Ru]:i?[(i.x0+i.x1)/2,(i.y0+i.y1)/2,Math.max(i.z1-.1,.8)]:[0,0,Math.min(Ru,n.size[2]*.8)],r=e?Math.hypot(e[0],e[1],e[2]):0,[o,a,c]=e&&r>1e-6?e.map(l=>l/r):[0,1,0];return{position:s,target:[s[0]+o,s[1]+a,s[2]+c]}}function Uu(n){const t=new Set;n.root.traverse(e=>{if(e instanceof Ce||e instanceof xr){e.userData.keptGeometry||e.geometry.dispose();const i=e.material;for(const s of Array.isArray(i)?i:[i])t.add(s)}});for(const e of t)e.dispose()}function Vv(){const n=new rx({antialias:!0});return n.setPixelRatio(window.devicePixelRatio),n.setClearColor(0),n.outputColorSpace=Rn,n.toneMapping=zo,n.shadowMap.enabled=!0,n.shadowMap.type=Ks,n.shadowMap.autoUpdate=!1,{renderer:n,dispose:()=>n.dispose()}}const go={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Is{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Wv=new Ho(-1,1,1,-1,0,1);class Xv extends De{constructor(){super(),this.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new he([0,2,0,0,2,0],2))}}const Yv=new Xv;class Nc{constructor(t){this._mesh=new Ce(Yv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Wv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class wd extends Is{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof on?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=wi.clone(t.uniforms),this.material=new on({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Nc(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ou extends Is{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class qv extends Is{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Zv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new ft);this._width=i.width,this._height=i.height,e=new un(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:fn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new wd(go),this.copyPass.material.blending=mn,this.timer=new cm}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ou!==void 0&&(o instanceof Ou?i=!0:o instanceof qv&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ft);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const no={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ft},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new $t},cameraProjectionMatrixInverse:{value:new $t},cameraWorldMatrix:{value:new $t},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new b(-1,-1,-1)},sceneBoxMax:{value:new b(1,1,1)}},vertexShader:`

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
		}`},io={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Ia={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Kv(n=5){const t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=$v(t),i=e.length,s=new Uint8Array(i*4);for(let o=0;o<i;++o){const a=e[o],c=2*Math.PI*a/i,l=new b(Math.cos(c),Math.sin(c),0).normalize();s[o*4]=(l.x*.5+.5)*255,s[o*4+1]=(l.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}const r=new dc(s,t,t);return r.wrapS=qi,r.wrapT=qi,r.needsUpdate=!0,r}function $v(n){const t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=t*t,i=Array(e).fill(0);let s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),i[s*t+r]!==0){r-=2,s++;continue}else i[s*t+r]=o++;r++,s--}return i}const so={defines:{SAMPLES:16,SAMPLE_VECTORS:Td(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ft},cameraProjectionMatrixInverse:{value:new $t},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Td(n,t,e){const i=Jv(n,t,e);let s="vec3[SAMPLES](";for(let r=0;r<n;r++){const o=i[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<n-1?",":")"}`}return s}function Jv(n,t,e){const i=[];for(let s=0;s<n;s++){const r=2*Math.PI*t*s/n,o=Math.pow(s/(n-1),e);i.push(new b(Math.cos(r),Math.sin(r),o))}return i}class Qv{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let i,s,r;const o=.5*(Math.sqrt(3)-1),a=(t+e)*o,c=Math.floor(t+a),l=Math.floor(e+a),h=(3-Math.sqrt(3))/6,d=(c+l)*h,u=c-d,f=l-d,p=t-u,_=e-f;let m,g;p>_?(m=1,g=0):(m=0,g=1);const x=p-m+h,S=_-g+h,v=p-1+2*h,T=_-1+2*h,w=c&255,M=l&255,E=this.perm[w+this.perm[M]]%12,D=this.perm[w+m+this.perm[M+g]]%12,R=this.perm[w+1+this.perm[M+1]]%12;let I=.5-p*p-_*_;I<0?i=0:(I*=I,i=I*I*this._dot(this.grad3[E],p,_));let O=.5-x*x-S*S;O<0?s=0:(O*=O,s=O*O*this._dot(this.grad3[D],x,S));let G=.5-v*v-T*T;return G<0?r=0:(G*=G,r=G*G*this._dot(this.grad3[R],v,T)),70*(i+s+r)}noise3d(t,e,i){let s,r,o,a;const l=(t+e+i)*.3333333333333333,h=Math.floor(t+l),d=Math.floor(e+l),u=Math.floor(i+l),f=1/6,p=(h+d+u)*f,_=h-p,m=d-p,g=u-p,x=t-_,S=e-m,v=i-g;let T,w,M,E,D,R;x>=S?S>=v?(T=1,w=0,M=0,E=1,D=1,R=0):x>=v?(T=1,w=0,M=0,E=1,D=0,R=1):(T=0,w=0,M=1,E=1,D=0,R=1):S<v?(T=0,w=0,M=1,E=0,D=1,R=1):x<v?(T=0,w=1,M=0,E=0,D=1,R=1):(T=0,w=1,M=0,E=1,D=1,R=0);const I=x-T+f,O=S-w+f,G=v-M+f,U=x-E+2*f,N=S-D+2*f,H=v-R+2*f,V=x-1+3*f,rt=S-1+3*f,P=v-1+3*f,k=h&255,W=d&255,ot=u&255,xt=this.perm[k+this.perm[W+this.perm[ot]]]%12,Y=this.perm[k+T+this.perm[W+w+this.perm[ot+M]]]%12,it=this.perm[k+E+this.perm[W+D+this.perm[ot+R]]]%12,ht=this.perm[k+1+this.perm[W+1+this.perm[ot+1]]]%12;let Ct=.6-x*x-S*S-v*v;Ct<0?s=0:(Ct*=Ct,s=Ct*Ct*this._dot3(this.grad3[xt],x,S,v));let gt=.6-I*I-O*O-G*G;gt<0?r=0:(gt*=gt,r=gt*gt*this._dot3(this.grad3[Y],I,O,G));let Ut=.6-U*U-N*N-H*H;Ut<0?o=0:(Ut*=Ut,o=Ut*Ut*this._dot3(this.grad3[it],U,N,H));let Nt=.6-V*V-rt*rt-P*P;return Nt<0?a=0:(Nt*=Nt,a=Nt*Nt*this._dot3(this.grad3[ht],V,rt,P)),32*(s+r+o+a)}noise4d(t,e,i,s){const r=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20;let h,d,u,f,p;const _=(t+e+i+s)*c,m=Math.floor(t+_),g=Math.floor(e+_),x=Math.floor(i+_),S=Math.floor(s+_),v=(m+g+x+S)*l,T=m-v,w=g-v,M=x-v,E=S-v,D=t-T,R=e-w,I=i-M,O=s-E,G=D>R?32:0,U=D>I?16:0,N=R>I?8:0,H=D>O?4:0,V=R>O?2:0,rt=I>O?1:0,P=G+U+N+H+V+rt,k=o[P][0]>=3?1:0,W=o[P][1]>=3?1:0,ot=o[P][2]>=3?1:0,xt=o[P][3]>=3?1:0,Y=o[P][0]>=2?1:0,it=o[P][1]>=2?1:0,ht=o[P][2]>=2?1:0,Ct=o[P][3]>=2?1:0,gt=o[P][0]>=1?1:0,Ut=o[P][1]>=1?1:0,Nt=o[P][2]>=1?1:0,Ft=o[P][3]>=1?1:0,Yt=D-k+l,Qt=R-W+l,J=I-ot+l,dt=O-xt+l,pt=D-Y+2*l,bt=R-it+2*l,yt=I-ht+2*l,Jt=O-Ct+2*l,zt=D-gt+3*l,re=R-Ut+3*l,ae=I-Nt+3*l,xe=O-Ft+3*l,L=D-1+4*l,ut=R-1+4*l,St=I-1+4*l,qt=O-1+4*l,at=m&255,Kt=g&255,Tt=x&255,At=S&255,C=a[at+a[Kt+a[Tt+a[At]]]]%32,y=a[at+k+a[Kt+W+a[Tt+ot+a[At+xt]]]]%32,X=a[at+Y+a[Kt+it+a[Tt+ht+a[At+Ct]]]]%32,ct=a[at+gt+a[Kt+Ut+a[Tt+Nt+a[At+Ft]]]]%32,nt=a[at+1+a[Kt+1+a[Tt+1+a[At+1]]]]%32;let vt=.6-D*D-R*R-I*I-O*O;vt<0?h=0:(vt*=vt,h=vt*vt*this._dot4(r[C],D,R,I,O));let Mt=.6-Yt*Yt-Qt*Qt-J*J-dt*dt;Mt<0?d=0:(Mt*=Mt,d=Mt*Mt*this._dot4(r[y],Yt,Qt,J,dt));let K=.6-pt*pt-bt*bt-yt*yt-Jt*Jt;K<0?u=0:(K*=K,u=K*K*this._dot4(r[X],pt,bt,yt,Jt));let $=.6-zt*zt-re*re-ae*ae-xe*xe;$<0?f=0:($*=$,f=$*$*this._dot4(r[ct],zt,re,ae,xe));let mt=.6-L*L-ut*ut-St*St-qt*qt;return mt<0?p=0:(mt*=mt,p=mt*mt*this._dot4(r[nt],L,ut,St,qt)),27*(h+d+u+f+p)}_dot(t,e,i){return t[0]*e+t[1]*i}_dot3(t,e,i,s){return t[0]*e+t[1]*i+t[2]*s}_dot4(t,e,i,s,r){return t[0]*e+t[1]*i+t[2]*s+t[3]*r}}class Bn extends Is{constructor(t,e,i=512,s=512,r,o,a){super(),this.width=i,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Kv(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new un(this.width,this.height,{type:fn,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new on({defines:Object.assign({},no.defines),uniforms:wi.clone(no.uniforms),vertexShader:no.vertexShader,fragmentShader:no.fragmentShader,blending:mn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new em,this.normalMaterial.blending=mn,this.pdMaterial=new on({defines:Object.assign({},so.defines),uniforms:wi.clone(so.uniforms),vertexShader:so.vertexShader,fragmentShader:so.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new on({defines:Object.assign({},io.defines),uniforms:wi.clone(io.uniforms),vertexShader:io.vertexShader,fragmentShader:io.fragmentShader,blending:mn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new on({uniforms:wi.clone(go.uniforms),vertexShader:go.vertexShader,fragmentShader:go.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ha,blendDst:Vs,blendEquation:Jn,blendSrcAlpha:ka,blendDstAlpha:Vs,blendEquationAlpha:Jn}),this.blendMaterial=new on({uniforms:wi.clone(Ia.uniforms),vertexShader:Ia.vertexShader,fragmentShader:Ia.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:rf,blendSrc:Ha,blendDst:Vs,blendEquation:Jn,blendSrcAlpha:ka,blendDstAlpha:Vs,blendEquationAlpha:Jn}),this._fsQuad=new Nc(null),this._originalClearColor=new ne,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){const s=new $i;s.format=di,s.type=Zi,this.normalRenderTarget=new un(this.width,this.height,{minFilter:Ve,magFilter:Ve,type:fn,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}const i=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Td(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Bn.OUTPUT.Off:break;case Bn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=mn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Bn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=mn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Bn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=mn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Bn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case Bn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=mn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Bn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=mn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,i,s,r){t.getClearColor(this._originalClearColor);const o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,i,s,r){t.getClearColor(this._originalClearColor);const o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,e.push(i))})}_restoreVisibility(){const t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){const e=new Qv,i=t*t*4,s=new Uint8Array(i);for(let o=0;o<t;o++)for(let a=0;a<t;a++){const c=o,l=a;s[(o*t+a)*4]=(e.noise(c,l)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(c+t,l)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(c,l+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(c+t,l+t)*.5+.5)*255}const r=new dc(s,t,t,Ln,yn);return r.wrapS=qi,r.wrapT=qi,r.needsUpdate=!0,r}}Bn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const ro={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class jv extends Is{constructor(){super(),this.isOutputPass=!0,this.uniforms=wi.clone(ro.uniforms),this.material=new Gf({name:ro.name,uniforms:this.uniforms,vertexShader:ro.vertexShader,fragmentShader:ro.fragmentShader}),this._fsQuad=new Nc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Me.getTransfer(this._outputColorSpace)===Ae&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$l?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Jl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ql?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===jl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===zo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ec?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===tc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class tM extends Is{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ne}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const Fu=[.25,.25],eM=4,nM=.01,zu=.3,Bu=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ku=n=>n.elements.map(t=>t.toFixed(7)).join(", ");function iM(n,t){return t/n/eM*Math.sqrt(Math.log(1/nM)/(2*Math.PI*Math.PI))}const sM={name:"NightVisionShader",uniforms:{tDiffuse:{value:null},texel:{value:new ft(1,1)},sigma0:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 texel;
    uniform float sigma0;
    varying vec2 vUv;
    const vec3 LUM = vec3(0.212639, 0.7151687, 0.0721923);
    const vec3 SCOT = vec3(${_3.map(n=>n.toFixed(5)).join(", ")});
    const mat3 TO_XYZ = mat3(${ku(Bu)});
    const mat3 FROM_XYZ = mat3(${ku(Bu.clone().invert())});

    vec3 at(vec2 uv) { return min(texture2D(tDiffuse, uv).rgb, vec3(65504.0)); }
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
      float sigma = sigma0 * (1.0 - s) * max(0.0, (${zu.toFixed(3)} - g) / ${zu.toFixed(3)});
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
        vec2 shifted = mix(vec2(${Fu[0]}, ${Fu[1]}), xy, s);
        float y = ${x3.toFixed(4)} * (1.0 - s) * dot(c, SCOT) + s * xyz.y;
        float x = shifted.x * y / shifted.y;
        float z = (1.0 - shifted.x - shifted.y) * y / shifted.y;
        c = max(FROM_XYZ * vec3(x, y, z), vec3(0.0));
      }
      gl_FragColor = vec4(c, 1.0);
    }`},rM=.15,oM=.1,aM=.5;function lM(n){const t=Math.min(...n);return Math.min(aM,Math.max(oM,rM*t))}function cM(n){const t=lM(n);return{radius:t,thickness:t,distanceExponent:2,distanceFallOff:1,scale:1,samples:16,screenSpaceRadius:!1}}class hM extends Bn{constructor(t,e,i,s,r){super(t,e,...Hu(i,s,r)),this.pixelRatio=r}setSize(t,e){super.setSize(...Hu(t,e,this.pixelRatio))}render(t,e,i,s,r){const o=fM(this.scene);super.render(t,e,i,s,r);for(const a of o)a.visible=!0}}function Hu(n,t,e){return[Math.max(1,Math.round(n/e)),Math.max(1,Math.round(t/e))]}function uM(n){return(Array.isArray(n)?n:[n]).every(e=>e.depthWrite&&!e.transparent)}function fM(n){const t=[];n.traverseVisible(e=>{e instanceof Ce&&!uM(e.material)&&t.push(e)});for(const e of t)e.visible=!1;return t}function dM(n,t,e){const i=n.getDrawingBufferSize(new ft),s=new un(Math.max(1,i.x),Math.max(1,i.y),{type:fn,samples:4}),r=new Zv(n,s);r.addPass(new tM(t,e));const o=new hM(t,e,i.x,i.y,n.getPixelRatio());o.output=Bn.OUTPUT.Default,r.addPass(o);const a=new wd(sM);return a.enabled=!1,r.addPass(a),r.addPass(new jv),{composer:r,contactShadow:o,night:a,setRoom(c,l){o.updateGtaoMaterial(cM(c)),a.enabled=l},setSize(c,l){r.setSize(c,l)},render(){if(a.enabled){const c=n.domElement;a.uniforms.sigma0.value=iM(e.fov,c.height),a.uniforms.texel.value.set(1/c.width,1/c.height)}r.render()},dispose(){for(const c of r.passes)c.dispose();r.dispose()}}}const Na=new en,Ua=new Ps,Gu=new b,Vu=new WeakMap;function pM(n){const t=[];if(n.traverse(r=>{r.isSunLight===!0&&r.visible===!0&&r.castShadow===!0&&t.push(r)}),t.length===0)return null;Na.makeEmpty(),n.traverse(r=>{r.isMesh===!0&&r.castShadow===!0&&Na.expandByObject(r)}),Na.getBoundingSphere(Ua);const e=Ua.center,i=Math.max(Ua.radius,1),s=[];for(const r of t){let o=Vu.get(r);o===void 0&&(o=new Wf,o.castShadow=!0,Vu.set(r,o)),o.color.copy(r.color),o.intensity=r.intensity,o.shadow.mapSize.copy(r.shadow.mapSize);const a=o.shadow.camera;a.left=-i,a.right=i,a.top=i,a.bottom=-i,a.near=i*.5,a.far=i*3.5,a.updateProjectionMatrix(),Gu.setFromMatrixPosition(r.matrixWorld).normalize(),o.target.position.copy(e),o.position.copy(e).addScaledVector(Gu,i*2),n.add(o,o.target),o.target.updateMatrixWorld(),o.updateMatrixWorld(),r.visible=!1,s.push({sunLight:r,bakeLight:o})}return s}function mM(n,t){for(const{sunLight:e,bakeLight:i}of t)n.remove(i,i.target),e.visible=!0}let Vi=null,Zs=null,nr=null,ir=null,Wu=0,sr=null,gs=null,ql=null,Xu=0,Yu=0,qu=0,Wi=null,Zu=0;const Ku=new b,$u=new b,Oa=new en;let ki=null;const oo=1;class gM extends Ds{constructor(t=1,e=1,i=1,s,r,o){super(16777215,1),this.isLightProbeGrid=!0,this.type="LightProbeGridWebGL",this.width=t,this.height=e,this.depth=i,this.resolution=new b(s!==void 0?s:Math.max(1,Math.round(t)),r!==void 0?r:Math.max(1,Math.round(e)),o!==void 0?o:Math.max(1,Math.round(i))),this.boundingBox=new en,this.priority=0,this.texture=null,this._renderTarget=null,this._bounceTarget=null,this._bouncePass=-1,this.updateBoundingBox()}getProbePosition(t,e,i,s){const r=this.position,o=this.resolution,a=this.width,c=this.height,l=this.depth;return s.set(r.x-a/2+(t+.5)*a/o.x,r.y-c/2+(e+.5)*c/o.y,r.z-l/2+(i+.5)*l/o.z),s}updateBoundingBox(){$u.set(this.width,this.height,this.depth),this.boundingBox.setFromCenterAndSize(this.position,$u)}bake(t,e,i={}){const s=this.resolution,r=s.x*s.y*s.z,{bounces:o=0,start:a=0,count:c=r-a,pass:l=0}=i,h=a+c;if(!Number.isInteger(a)||!Number.isInteger(c)||a<0||c<0||h>r)throw new RangeError("THREE.LightProbeGridWebGL: Invalid probe range.");if(!Number.isInteger(l)||l<0||!Number.isInteger(o)||o<0)throw new RangeError("THREE.LightProbeGridWebGL: Pass and bounce counts must be non-negative integers.");if(o>0&&c!==r)throw new RangeError("THREE.LightProbeGridWebGL: For ranged baking, use pass instead of bounces.");if(c===0)return;if(l>0&&a>0&&this._bouncePass!==l)throw new Error("THREE.LightProbeGridWebGL: Start each indirect pass at probe 0.");this._ensureTextures(),this.updateBoundingBox(),vM(i),MM(r),xM();const d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.autoClear,_=t.xr.enabled,m=t.shadowMap.autoUpdate,g=e.matrixWorldAutoUpdate,x=this.visible,S=this.texture,v=this._renderTarget,T=v.viewport.clone();let w=null;try{this.visible=!0,g===!0&&(e.updateMatrixWorld(!0),e.matrixWorldAutoUpdate=!1),w=pM(e),t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0;for(let M=l;M<=l+o;M++)this._updateBakeTexture(t,M,a),this._captureProbes(t,e,a,h),this._repackProbes(t,a,h)}finally{v.viewport.copy(T),t.setRenderTarget(d,u,f),t.autoClear=p,t.xr.enabled=_,t.shadowMap.autoUpdate=m,w!==null&&mM(e,w),e.matrixWorldAutoUpdate=g,this.visible=x,this.texture=S}}_updateBakeTexture(t,e,i){if(e===0){this.texture=ki,i===0&&(this._bouncePass=-1);return}if(i===0){const s=this._renderTarget;this._bounceTarget===null&&(this._bounceTarget=s.clone()),t.initRenderTarget(s),t.initRenderTarget(this._bounceTarget),Oa.min.set(0,0,0),Oa.max.set(s.width,s.height,s.depth),t.copyTextureToTexture(s.texture,this._bounceTarget.texture,Oa),this._bouncePass=e}this.texture=this._bounceTarget.texture}_captureProbes(t,e,i,s){const{x:r,y:o,z:a}=this.resolution,c=r*a;nr.material=ir,ir.uniforms.envMap.value=gs.texture;for(let l=i;l<s;l++){const h=l%r,d=Math.floor(l/c),u=Math.floor(l/r)%a;this.getProbePosition(h,d,u,Ku),ql.position.copy(Ku),t.autoClear=!0,ql.update(t,e);const f=h+d*r+u*r*o;t.autoClear=!1,Wi.viewport.set(0,f,9,1),t.setRenderTarget(Wi),t.render(Vi,Zs)}}_repackProbes(t,e,i){const{x:s,y:r,z:o}=this.resolution,a=s*o,c=Math.floor(e/a),l=Math.floor(i/a),h=o+2*oo,d=this._renderTarget;for(const u of sr)u.uniforms.batchTexture.value=Wi.texture,u.uniforms.resolution.value.copy(this.resolution);for(let u=0;u<o;u++){const f=c*s+Tl.clamp(e%a-u*s,0,s),p=l*s+Tl.clamp(i%a-u*s,0,s);for(let _=f;_<p;){const m=_%s,g=Math.floor(_/s),x=Math.min(s-m,p-_);let S=1;x===s&&(S=Math.min(r-g,Math.floor((p-_)/s))),d.viewport.set(m,g,x,S);for(let v=0;v<7;v++){nr.material=sr[v],nr.material.uniforms.sliceZ.value=u;const T=v*h;t.setRenderTarget(d,T+oo+u),t.render(Vi,Zs),u===0&&(t.setRenderTarget(d,T),t.render(Vi,Zs)),u===o-1&&(t.setRenderTarget(d,T+oo+o),t.render(Vi,Zs))}_+=x*S}}}_ensureTextures(){if(this._renderTarget!==null)return;const t=this.resolution,e=t.x,i=t.y,r=7*(t.z+2*oo),o=new np(e,i,r,{format:Ln,type:Dn,minFilter:tn,magFilter:tn,generateMipmaps:!1,depthBuffer:!1});this._renderTarget=o,this.texture=o.texture}dispose(){this._bounceTarget!==null&&(this._bounceTarget.dispose(),this._bounceTarget=null,this._bouncePass=-1),this._renderTarget!==null&&(this._renderTarget.dispose(),this._renderTarget=null,this.texture=null),super.dispose()}}function Ad(){Vi===null&&(Zs=new Ho(-1,1,1,-1,0,1),nr=new Ce(new Mr(2,2)),Vi=new Tf,Vi.add(nr))}function _M(n){Ad(),n!==Wu&&(ir!==null&&ir.dispose(),ir=new on({precision:"highp",defines:{CUBEMAP_SIZE:n},uniforms:{envMap:{value:null}},vertexShader:`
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
			`}),Wu=n)}function xM(){if(sr!==null)return;Ad();const n=`
		void main() {
			gl_Position = vec4( position.xy, 0.0, 1.0 );
		}
	`;sr=[];for(let t=0;t<7;t++)sr[t]=new on({precision:"highp",defines:{TEXTURE_INDEX:t},uniforms:{batchTexture:{value:null},resolution:{value:new b},sliceZ:{value:0}},vertexShader:n,fragmentShader:`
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
			`})}function vM(n){ki===null&&(ki=new uc(new Uint16Array(4),1,1,1),ki.type=fn,ki.minFilter=tn,ki.magFilter=tn,ki.needsUpdate=!0);const{cubemapSize:t=8,near:e=.1,far:i=100}=n;(gs===null||t!==Xu||e!==Yu||i!==qu)&&(gs!==null&&gs.dispose(),gs=new Go(t,{type:fn}),ql=new Ao(e,i,gs),Xu=t,Yu=e,qu=i),_M(t)}function MM(n){(Wi===null||Zu!==n)&&(Wi!==null&&Wi.dispose(),Wi=new un(9,n,{type:Dn,minFilter:Ve,magFilter:Ve,depthBuffer:!1}),Zu=n)}const _o="iblIrradiance += getIBLIrradiance( geometryNormal );";if(!de.lights_fragment_maps.includes(_o))throw new Error("three's lights_fragment_maps no longer adds the environment's diffuse light as roomBounce.ts expects");de.lights_fragment_maps=de.lights_fragment_maps.replace(_o,`#if NUM_LIGHT_PROBE_GRIDS > 0
			if ( probeGrid < 0 ) ${_o}
			#else
			${_o}
			#endif`);const SM=.5,yM=800,EM=8,bM=.05,wM=.02,TM=6;function AM(n,t=SM,e=yM){const i=n[0]*n[1]*n[2],s=Math.max(t,Math.cbrt(i/e)),r=n.map(o=>Math.max(1,Math.round(o/s)));for(;r[0]*r[1]*r[2]>e;){const o=r.indexOf(Math.max(...r));r[o]-=1}return r}function RM(n,t,e,i=bM){for(let s=0;s<4;s++){const r=t.find(a=>a.containsPoint(n));if(!r)break;const o=[];for(const a of["x","y","z"])for(const c of[r.min[a]-i,r.max[a]+i])c<e.min[a]||c>e.max[a]||o.push({to:n.clone().setComponent("xyz".indexOf(a),c),distance:Math.abs(c-n[a])});if(!o.length)break;o.sort((a,c)=>a.distance-c.distance),n.copy((o.find(a=>!t.some(c=>c.containsPoint(a.to)))??o[0]).to)}return n}class CM extends gM{constructor(e,i=AM(e)){super(e[0],e[1],e[2],...i);oi(this,"obstacles",[]);this.position.set(0,0,e[2]/2),this.updateBoundingBox(),this.name="bounce light"}getProbePosition(e,i,s,r){return RM(super.getProbePosition(e,i,s,r),this.obstacles,this.boundingBox)}}function PM(n){const t=[];for(const e of n.things.values())e.userData.form!=="person"&&e.traverse(i=>{var s;i instanceof Ce&&i.castShadow&&((s=i.material.userData)!=null&&s.castsShadow)&&t.push(new en().setFromObject(i))});return t}function Ju(n,t=[]){var d;const e=Object.values(n.walls),i=e.map(u=>({z:u.scale.z,visible:u.visible})),s=n.ceiling.visible;for(const u of e)u.scale.z=1,u.visible=!0;n.ceiling.visible=!0;const r=[...n.exits,...n.markers.values(),...t];n.root.traverse(u=>{u.userData.part==="grid"&&r.push(u)});for(const u of n.things.values())u.userData.form==="person"&&r.push(u);const o=r.map(u=>u.visible);for(const u of r)u.visible=!1;const a=new Set;n.root.traverse(u=>{var f;u instanceof Ce&&((f=u.material.userData)!=null&&f.emitter)&&a.add(u.material)});const c=[...a].map(u=>[u,u.emissiveIntensity]);for(const[u]of c)u.emissiveIntensity=0;const l=(d=n.lights.sky)==null?void 0:d.material,h=l?[l.uniforms.sunRadiance.value.clone(),l.uniforms.moonRadiance.value.clone()]:[];return l&&(l.uniforms.sunRadiance.value.set(0,0,0),l.uniforms.moonRadiance.value.set(0,0,0)),n.root.updateMatrixWorld(!0),()=>{e.forEach((u,f)=>{u.scale.z=i[f].z,u.visible=i[f].visible}),n.ceiling.visible=s,r.forEach((u,f)=>{u.visible=o[f]});for(const[u,f]of c)u.emissiveIntensity=f;l&&(l.uniforms.sunRadiance.value.copy(h[0]),l.uniforms.moonRadiance.value.copy(h[1])),n.root.updateMatrixWorld(!0)}}const DM=n=>{let t=0;const e=()=>{n()&&(t=requestAnimationFrame(e))};return t=requestAnimationFrame(e),()=>cancelAnimationFrame(t)};function LM(n,t,e,i,s=()=>[],r=DM){const o=x=>{const S=Ju(e,s()),v=x?bu(n,t,e.root,i.size,1,x):bu(n,t,e.root,i.size);return S(),n.shadowMap.needsUpdate=!0,v},a=new CM(i.size);a.visible=!1,e.root.add(a);let c=o(null);const l=a.resolution.x*a.resolution.y*a.resolution.z,h=Math.max(400,Math.hypot(...i.size)*2),d={probes:l,counts:[a.resolution.x,a.resolution.y,a.resolution.z],passes:kl,elapsedMs:0,busyMs:0,longestMs:0,frames:0};let u=0,f=0,p=0,_=()=>{},m=!1;a.obstacles=PM(e);const g=new Promise((x,S)=>{const v=performance.now();_=r(()=>{if(m)return!1;const T=performance.now(),w=Math.min(l-f,p>0?Math.max(1,Math.floor(TM/p)):1),M=Ju(e,s());try{a.bake(n,t,{start:f,count:w,pass:u,cubemapSize:EM,near:wM,far:h})}catch(R){return S(R),!1}finally{M(),n.shadowMap.needsUpdate=!0}f+=w,f===l&&(u+=1,f=0);const E=u===kl;if(E){a.visible=!0;const R=c;c=o(R),R.dispose()}const D=performance.now()-T;return p=D/w,d.busyMs+=D,d.longestMs=Math.max(d.longestMs,D),d.frames+=1,E&&(d.elapsedMs=performance.now()-v,x(d)),!E})});return{get environment(){return c},grid:a,baked:g,dispose:()=>{m=!0,_(),a.removeFromParent(),a.dispose(),c.dispose()}}}const IM=3,NM=4;function UM(n,t){const e=`${n.className}
${n.textContent}`;let i=t.get(e);if(!i){const s=getComputedStyle(n),r=Number.parseFloat(s.fontSize),o=document.createElement("canvas").getContext("2d");if(!o||!(r>0))return{width:0,height:0};o.font=`${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;const a=Number.parseFloat(s.lineHeight);i={width:o.measureText(n.textContent??"").width,height:a>0?a:r*1.2},t.set(e,i)}return i}function OM(n,t,e){var s;n.renderer.toneMappingExposure=t.exposure,n.post.setRoom(e.size,n0(Qu(e))),(s=n.light)==null||s.dispose();const i=LM(n.renderer,n.scene,t,e,()=>n.selection?[n.selection]:[]);n.light=i,i.baked.then(()=>{n.light===i&&n.render()})}function Fa(n,t){var s;n.selection&&bd(n.selection),n.selection=null;for(const[r,o]of n.labelObjects)o.element.classList.toggle("rl3d-label-selected",r===t);const e=t===null?void 0:n.placed.find(r=>r.thing.id===t),i=e&&((s=n.room)==null?void 0:s.things.get(e.thing.id));!e||!(i!=null&&i.visible)||(n.selection=Ov(e.bounds,i),n.room&&vd(n.selection,n.room.exposure),n.scene.add(n.selection))}function FM(){const n=document.createElement("canvas");return!!(n.getContext("webgl2")??n.getContext("webgl"))}function za(n,t){n.camera.position.set(...t.position),n.controls.target.set(...t.target),n.camera.lookAt(n.controls.target)}const HM=({layout:n,placed:t,youId:e,label:i,mode:s,selectedId:r,onSelect:o,onExit:a,onFitting:c,onInspect:l})=>{var rt;const h=Un(null),d=Un(null),u=Un(s),f=Un(a);f.current=a;const p=Un(r);p.current=r;const[_]=Jd(FM),m=Vc(P=>P.listenerPosition),g=Vc(P=>P.listenerOrientation.forward),x=Un([]);Qd(()=>{const P=h.current;if(!P||!_)return;const{renderer:k,dispose:W}=Vv();k.domElement.setAttribute("aria-hidden","true"),P.appendChild(k.domElement);const ot=new Sx;ot.domElement.className="room-layout-3d-labels",ot.domElement.setAttribute("aria-hidden","true"),P.appendChild(ot.domElement);const xt=new Sn(Di,4/3,yd,200);xt.up.set(0,0,1);const Y=new ax(xt,k.domElement);Y.maxPolarAngle=Math.PI/2-.05,Y.minDistance=Hn,Y.touches.TWO=null;const it=new Tf,ht={renderer:k,labels:ot,camera:xt,controls:Y,scene:it,room:null,stopJoints:()=>{},layout:null,placed:[],figures:new l3,light:null,post:dM(k,it,xt),labelObjects:new Map,labelSizes:new Map,personLabels:[],selection:null,render:()=>{ht.room&&(Ev(ht.room,S.current,xt.position,u.current),Mv(ht.room,xt,P.clientWidth,P.clientHeight,u.current)),ht.post.render(),v(ht),ot.render(it,xt)}};d.current=ht,Y.addEventListener("change",ht.render);const Ct=()=>{const Nt=P.clientWidth,Ft=P.clientHeight;Nt===0||Ft===0||(k.setSize(Nt,Ft,!1),ht.post.setSize(Nt,Ft),k.domElement.style.width="100%",k.domElement.style.height="100%",ot.setSize(Nt,Ft),xt.aspect=Nt/Ft,xt.updateProjectionMatrix(),ht.render())},gt=typeof ResizeObserver>"u"?null:new ResizeObserver(Ct);gt==null||gt.observe(P),Ct();const Ut=Nt=>O.current(Nt);return P.addEventListener("wheel",Ut,{capture:!0,passive:!1}),()=>{var Nt;P.removeEventListener("wheel",Ut,{capture:!0}),gt==null||gt.disconnect(),Y.removeEventListener("change",ht.render),Y.dispose(),ht.stopJoints(),ht.selection&&bd(ht.selection),ht.room&&Uu(ht.room),ht.figures.dispose(),(Nt=ht.light)==null||Nt.dispose(),ht.post.dispose(),W(),k.domElement.remove(),ot.domElement.remove(),d.current=null}},[_]);const S=Un(n);S.current=n;function v(P){var Ut,Nt,Ft,Yt,Qt;const k=P.labels.domElement.clientWidth||P.renderer.domElement.clientWidth,W=P.labels.domElement.clientHeight||P.renderer.domElement.clientHeight,ot=[],xt=new Map,Y=new b;for(const{id:J,text:dt}of jd(x.current,p.current)){const pt=(Ut=P.room)==null?void 0:Ut.labelPoints.get(J),bt=P.labelObjects.get(J);if(!pt||!bt||(bt.visible=!1,!((Nt=bt.parent)!=null&&Nt.visible)))continue;const yt=yv(pt,P.camera,k,W);if(!yt)continue;bt.getWorldPosition(Y).project(P.camera),xt.set(J,[(Y.x+1)/2*k,(1-Y.y)/2*W]);const Jt=UM(bt.element,P.labelSizes);if(Jt.width===0)continue;const zt=J===p.current?NM*2:0,re={width:Jt.width+zt,height:Jt.height+zt};ot.push({id:J,text:dt,x:yt.x,top:yt.top,...re})}const it=[];for(const[J,dt]of((Ft=P.room)==null?void 0:Ft.heads)??[]){if(!((Qt=(Yt=P.room)==null?void 0:Yt.things.get(J))!=null&&Qt.visible))continue;const pt=Ic(dt,P.camera,k,W);pt&&it.push({id:J,...pt})}const ht=4,Ct=t0(ot,IM,{x0:ht,x1:k-ht,y0:ht,y1:W-ht},it),gt=new Set(x.current.filter(J=>J.person).map(J=>J.id));P.personLabels=[];for(const J of Ct){const dt=P.labelObjects.get(J.id),pt=xt.get(J.id);if(!dt||!pt)continue;dt.visible=!0,dt.element.style.translate=`${J.x-pt[0]}px ${J.y-pt[1]}px`;const bt=ot.find(yt=>yt.id===J.id);bt&&gt.has(J.id)&&P.personLabels.push({id:J.id,x0:J.x-bt.width/2,x1:J.x+bt.width/2,y0:J.y-bt.height/2,y1:J.y+bt.height/2})}}wr(()=>{var Ct,gt,Ut;const P=d.current;if(!P)return;if(s==="dollhouse"&&(P.controls.maxDistance=Du(n)),P.room&&((Ct=P.layout)==null?void 0:Ct.size)===n.size&&P.layout.exits===n.exits&&P.layout.finishes===n.finishes&&P.layout.light===n.light&&Sv(P.room,P.placed,t)){P.layout=n,P.placed=t;for(const[Ft,Yt]of P.labelObjects){const Qt=(gt=P.room.labelPoints.get(Ft))==null?void 0:gt[0];Qt&&Yt.parent&&Yt.position.copy(Yt.parent.worldToLocal(Qt.clone()))}const Nt=P.room.things.get(e);Nt&&(Nt.visible=s!=="eyes"),Fa(P,p.current),P.renderer.shadowMap.needsUpdate=!0,P.render();return}const k=P.room;k&&P.scene.remove(k.root);for(const Nt of P.labelObjects.values())Nt.removeFromParent();P.labelObjects.clear(),P.stopJoints();const W=k?F3(k):new Map,ot=pv({layout:n,placed:t,youId:e,figures:P.figures});P.room=ot,P.layout=n,P.placed=t,P.scene.add(ot.root),OM(P,ot,n);const xt=ot.things.get(e);xt&&(xt.visible=s!=="eyes");const Y=e0(t,e),it=[...Y.filter(Nt=>rr(Nt.thing)).map(Nt=>({id:Nt.thing.id,text:qo(Wc(Nt.thing,e)),person:!0})),...Y.filter(Nt=>!rr(Nt.thing)).map(({thing:Nt})=>{var J;const Ft=((J=Nt.form_parts)==null?void 0:J.flatMap(({fitting:dt})=>dt!=null&&dt.opened?dt.contents:[]))??[],Yt=qo(Wc(Nt,e)),Qt=Ft.length?`${Yt} · ${qo(Ft[0].name)}${Ft.length>1?` (+${Ft.length-1})`:""}`:Yt;return{id:Nt.id,text:Qt,person:!1}})];x.current=it;for(const{id:Nt,text:Ft,person:Yt}of it){const Qt=ot.labelPoints.get(Nt),J=ot.things.get(Nt);if(!Qt||!J)continue;const dt=document.createElement("div");dt.className=Nt===e?"rl3d-label rl3d-label-you":Yt?"rl3d-label rl3d-label-person":"rl3d-label",dt.textContent=Ft,dt.style.display="none",P.labels.domElement.appendChild(dt);const pt=(Ut=ot.markers.get(Nt))==null?void 0:Ut.material,bt=pt?getComputedStyle(dt).color:"";pt&&bt&&pt.color.setStyle(bt);const yt=new Mx(dt);J.updateWorldMatrix(!0,!1),yt.position.copy(J.worldToLocal(Qt[0].clone())),yt.visible=!1,J.add(yt),P.labelObjects.set(Nt,yt)}vd(ot.root,ot.exposure),Fa(P,p.current);const ht=()=>{P.renderer.shadowMap.needsUpdate=!0,P.render()};P.stopJoints=z3(ot,W,ht,O3(typeof window.matchMedia=="function"?Nt=>window.matchMedia(Nt):void 0)),ht(),k&&Uu(k)},[n,t,e,s]),wr(()=>{const P=d.current;P&&(Fa(P,r),P.render())},[r]);const T=(rt=t.find(P=>P.thing.id===e))==null?void 0:rt.bounds;wr(()=>{const P=d.current;u.current=s,P&&(P.controls.enabled=s==="dollhouse",P.camera.fov=s==="eyes"?Dc:Di,P.camera.updateProjectionMatrix(),R.current=null,s==="dollhouse"&&(P.controls.maxDistance=Du(n),za(P,Cs(n)),P.controls.update(),P.render()))},[s,n.num]),wr(()=>{const P=d.current;if(!P||s!=="eyes")return;const k=m?Xc(m):null,W=g?Xc(g):null;za(P,Gv(n,k,W,T)),P.render()},[s,n,m,g,T==null?void 0:T.x0,T==null?void 0:T.y0,T==null?void 0:T.z1]);const w=Un(null),M=P=>{N(P),w.current=P.isPrimary&&P.button===0?{id:P.pointerId,x:P.clientX,y:P.clientY}:null},E=P=>{var ht;N(P);const k=w.current;w.current=null;const W=d.current;if(!(W!=null&&W.room)||!k||k.id!==P.pointerId||Math.hypot(P.clientX-k.x,P.clientY-k.y)>4)return;const ot=W.renderer.domElement.getBoundingClientRect();if(ot.width===0||ot.height===0)return;const xt=new ft((P.clientX-ot.left)/ot.width*2-1,-((P.clientY-ot.top)/ot.height)*2+1),Y=new Ro;Y.setFromCamera(xt,W.camera);const it=Iv((ht=Y.intersectObjects(Lv(W.room),!0)[0])==null?void 0:ht.object);(it==null?void 0:it.kind)==="fitting"?c(it.lifetime):(it==null?void 0:it.kind)==="inspect"?l(it.id,it.lifetime,it.role):(it==null?void 0:it.kind)==="exit"?f.current(it.name):(it==null?void 0:it.kind)==="thing"&&o(it.id)},D=P=>{const k=d.current,W=k?Hv(k.camera.fov,P):void 0;return!k||W===void 0?!1:(k.camera.fov=W,k.camera.updateProjectionMatrix(),k.render(),!0)},R=Un(null),I=P=>{const k=d.current;if(!k)return;P.preventDefault(),P.stopPropagation();const W=P.deltaMode,ot=P.deltaY;if(ot===0)return;const xt=Rv(ot,W)*(ot<0?1:-1);if(s==="eyes"){k.camera.fov=Yl(k.camera.fov,xt),k.camera.updateProjectionMatrix(),k.render();return}G(k,P.clientX,P.clientY,Av(n)**xt)},O=Un(I);O.current=I;const G=(P,k,W,ot)=>{var it;const xt=R.current;if(!xt||Math.hypot(k-xt.x,W-xt.y)>4){const ht=P.renderer.domElement.getBoundingClientRect(),Ct=P.room?Fv(P.camera,{x:k-ht.left,y:W-ht.top},ht,P.room,t,n,P.personLabels):void 0;R.current={x:k,y:W,pick:Ct}}const Y=(it=R.current)==null?void 0:it.pick;kv(P.camera.position,P.controls.target,(Y==null?void 0:Y.point)??P.controls.target.clone(),ot,(Y==null?void 0:Y.nearest)??Hn,Y==null?void 0:Y.pace),P.controls.minDistance=Dv(Y),P.controls.update(),P.render()},U=Un(new Bv),N=P=>{const k=d.current;if(!(!k||P.pointerType!=="touch"||s!=="dollhouse"))if(P.type==="pointerdown")U.current.down(P.pointerId,P.clientX,P.clientY);else if(P.type==="pointerup"||P.type==="pointercancel")U.current.up(P.pointerId);else{const W=U.current.move(P.pointerId,P.clientX,P.clientY);W&&G(k,W.at.x,W.at.y,W.scale)}},H=(P,k)=>{R.current=null;const W=t.find(xt=>xt.thing.id===e),ot=W&&P.room?Sd(P.room,W,n):void 0;wv(P.camera,P.controls.target,ot?ot.point:Md(T,n)),P.controls.minDistance=ot&&ot.frame>0?Math.min(Hn,ot.frame):Hn,P.controls.dollyIn(k)},V=P=>{const k=d.current;if(!k||P.altKey||P.ctrlKey||P.metaKey)return;if(s==="eyes"){D(P.key)&&P.preventDefault();return}const W=Math.PI/18,xt={ArrowLeft:()=>k.controls.rotateLeft(-W),ArrowRight:()=>k.controls.rotateLeft(W),ArrowUp:()=>k.controls.rotateUp(W/2),ArrowDown:()=>k.controls.rotateUp(-W/2),"+":()=>H(k,qs),"=":()=>H(k,qs),"-":()=>H(k,1/qs),_:()=>H(k,1/qs),0:()=>{R.current=null,k.controls.minDistance=Hn,za(k,Cs(n)),k.controls.update()}}[P.key];xt&&(P.preventDefault(),xt(),k.render())};return _?Yc("div",{ref:h,className:"room-layout-3d",role:"img","aria-label":i,tabIndex:0,"data-mode":s,onPointerDown:M,onPointerUp:E,onPointerMove:N,onPointerCancel:P=>{w.current=null,N(P)},onKeyDown:V}):Yc("p",{role:"status",children:"This browser cannot draw 3D (it offers no WebGL). The Plan view and the lists below show the room."})};export{HM as default};
