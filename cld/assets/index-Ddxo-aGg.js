(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=new URLSearchParams(location.search),t=!!window.__NATIVE_IOS,n=t||e.has(`touch`)||typeof matchMedia<`u`&&matchMedia(`(pointer: coarse)`).matches&&navigator.maxTouchPoints>0,r={mobile:n,shadowMap:n?1024:2048,dprCap:n?1.5:1.25};function i(e=`light`){let t=window.webkit;try{t?.messageHandlers?.haptic?.postMessage(e)}catch{}}n&&document.documentElement.classList.add(`touch`),t&&document.documentElement.classList.add(`native`);var a={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},o={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},s=`attached`,c=1e3,l=1001,u=1002,d=1003,f=1004,p=1005,m=1006,h=1007,g=1008,_=1009,v=1010,y=1011,b=1012,x=1013,S=1014,C=1015,w=1016,T=1017,E=1018,D=1020,O=35902,k=35899,A=1021,j=1022,ee=1023,M=1026,te=1027,ne=1028,re=1029,ie=1030,ae=1031,oe=1033,se=33776,ce=33777,le=33778,ue=33779,N=35840,de=35841,fe=35842,pe=35843,me=36196,he=37492,ge=37496,_e=37488,ve=37489,ye=37490,be=37491,xe=37808,Se=37809,Ce=37810,we=37811,Te=37812,Ee=37813,De=37814,Oe=37815,ke=37816,Ae=37817,je=37818,Me=37819,Ne=37820,Pe=37821,Fe=36492,P=36494,Ie=36495,Le=36283,Re=36284,F=36285,ze=36286,Be=2300,Ve=2301,He=2302,Ue=2303,We=2400,Ge=2401,Ke=2402,qe=3200,Je=`srgb`,Ye=`srgb-linear`,Xe=`linear`,Ze=`srgb`,Qe=7680,$e=35044,et=35048,tt=2e3;function nt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function rt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function it(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function at(){let e=it(`canvas`);return e.style.display=`block`,e}var ot={};function st(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ct(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function I(...e){e=ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function lt(...e){e=ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ut(...e){let t=e.join(` `);t in ot||(ot[t]=!0,I(...e))}function dt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ft={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},pt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},mt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ht=1234567,gt=Math.PI/180,_t=180/Math.PI;function vt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(mt[e&255]+mt[e>>8&255]+mt[e>>16&255]+mt[e>>24&255]+`-`+mt[t&255]+mt[t>>8&255]+`-`+mt[t>>16&15|64]+mt[t>>24&255]+`-`+mt[n&63|128]+mt[n>>8&255]+`-`+mt[n>>16&255]+mt[n>>24&255]+mt[r&255]+mt[r>>8&255]+mt[r>>16&255]+mt[r>>24&255]).toLowerCase()}function yt(e,t,n){return Math.max(t,Math.min(n,e))}function bt(e,t){return(e%t+t)%t}function xt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function St(e,t,n){return e===t?0:(n-e)/(t-e)}function Ct(e,t,n){return(1-n)*e+n*t}function wt(e,t,n,r){return Ct(e,t,1-Math.exp(-n*r))}function Tt(e,t=1){return t-Math.abs(bt(e,t*2)-t)}function Et(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Dt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Ot(e,t){return e+Math.floor(Math.random()*(t-e+1))}function kt(e,t){return e+Math.random()*(t-e)}function At(e){return e*(.5-Math.random())}function jt(e){e!==void 0&&(ht=e);let t=ht+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Mt(e){return e*gt}function Nt(e){return e*_t}function Pt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Ft(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function It(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Lt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:I(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Rt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zt(e,t){if(t.constructor===Float32Array)return e;let n=Rt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Bt(e,t){if(t.constructor===Float32Array)return e;let n=Rt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Vt={DEG2RAD:gt,RAD2DEG:_t,generateUUID:vt,clamp:yt,euclideanModulo:bt,mapLinear:xt,inverseLerp:St,lerp:Ct,damp:wt,pingpong:Tt,smoothstep:Et,smootherstep:Dt,randInt:Ot,randFloat:kt,randFloatSpread:At,seededRandom:jt,degToRad:Mt,radToDeg:Nt,isPowerOfTwo:Pt,ceilPowerOfTwo:Ft,floorPowerOfTwo:It,setQuaternionFromProperEuler:Lt,normalize:Bt,denormalize:zt},L=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},R=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:I(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ut.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ut.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ht.copy(this).projectOnVector(e),this.sub(Ht)}reflect(e){return this.sub(Ht.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ht=new z,Ut=new R,Wt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ut(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Gt.makeScale(e,t)),this}rotate(e){return ut(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Gt.makeRotation(-e)),this}translate(e,t){return ut(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Gt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gt=new Wt,Kt=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qt=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jt(){let e={enabled:!0,workingColorSpace:Ye,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Xt(e.r),e.g=Xt(e.g),e.b=Xt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Zt(e.r),e.g=Zt(e.g),e.b=Zt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Xe:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ye]:{primaries:t,whitePoint:r,transfer:Xe,toXYZ:Kt,fromXYZ:qt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:r,transfer:Ze,toXYZ:Kt,fromXYZ:qt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),e}var Yt=Jt();function Xt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Zt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Qt,$t=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qt===void 0&&(Qt=it(`canvas`)),Qt.width=e.width,Qt.height=e.height;let t=Qt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Qt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=it(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Xt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Xt(t[e]/255)*255):t[e]=Xt(t[e]);return{data:t,width:e.width,height:e.height}}return I(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},en=0,tn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:en++}),this.uuid=vt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(nn(r[t].image)):e.push(nn(r[t]))}else e=nn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function nn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?$t.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(I(`Texture: Unable to serialize Texture.`),{})}var rn=0,an=new z,on=class e extends pt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=l,i=l,a=m,o=g,s=ee,c=_,u=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rn++}),this.uuid=vt(),this.name=``,this.source=new tn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=u,this.format=s,this.internalFormat=null,this.type=c,this.offset=new L(0,0),this.repeat=new L(1,1),this.center=new L(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(an).x}get height(){return this.source.getSize(an).y}get depth(){return this.source.getSize(an).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){I(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case c:e.x-=Math.floor(e.x);break;case l:e.x=e.x<0?0:1;break;case u:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case c:e.y-=Math.floor(e.y);break;case l:e.y=e.y<0?0:1;break;case u:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null,on.DEFAULT_MAPPING=300,on.DEFAULT_ANISOTROPY=1;var sn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cn=class extends pt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:m,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sn(0,0,e,t),this.scissorTest=!1,this.viewport=new sn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new on({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:m,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new tn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ln=class extends cn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},un=class extends on{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=d,this.minFilter=d,this.wrapR=l,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},dn=class extends on{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=d,this.minFilter=d,this.wrapR=l,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},fn=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/pn.setFromMatrixColumn(e,0).length(),i=1/pn.setFromMatrixColumn(e,1).length(),a=1/pn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hn,e,gn)}lookAt(e,t,n){let r=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),_n.crossVectors(n,yn),_n.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),_n.crossVectors(n,yn)),_n.normalize(),vn.crossVectors(yn,_n),r[0]=_n.x,r[4]=vn.x,r[8]=yn.x,r[1]=_n.y,r[5]=vn.y,r[9]=yn.y,r[2]=_n.z,r[6]=vn.z,r[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=pn.set(r[0],r[1],r[2]).length(),o=pn.set(r[4],r[5],r[6]).length(),s=pn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),mn.copy(this);let c=1/a,l=1/o,u=1/s;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=l,mn.elements[5]*=l,mn.elements[6]*=l,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,t.setFromRotationMatrix(mn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=tt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=tt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pn=new z,mn=new fn,hn=new z(0,0,0),gn=new z(1,1,1),_n=new z,vn=new z,yn=new z,bn=new fn,xn=new R,Sn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-yt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(yt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:I(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xn.setFromEuler(this),this.setFromQuaternion(xn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER=`XYZ`;var Cn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},wn=0,Tn=new z,En=new R,Dn=new fn,On=new z,kn=new z,An=new z,jn=new R,Mn=new z(1,0,0),Nn=new z(0,1,0),Pn=new z(0,0,1),Fn={type:`added`},In={type:`removed`},Ln={type:`childadded`,child:null},Rn={type:`childremoved`,child:null},zn=class e extends pt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wn++}),this.uuid=vt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new Sn,r=new R,i=new z(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fn},normalMatrix:{value:new Wt}}),this.matrix=new fn,this.matrixWorld=new fn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return En.setFromAxisAngle(e,t),this.quaternion.multiply(En),this}rotateOnWorldAxis(e,t){return En.setFromAxisAngle(e,t),this.quaternion.premultiply(En),this}rotateX(e){return this.rotateOnAxis(Mn,e)}rotateY(e){return this.rotateOnAxis(Nn,e)}rotateZ(e){return this.rotateOnAxis(Pn,e)}translateOnAxis(e,t){return Tn.copy(e).applyQuaternion(this.quaternion),this.position.add(Tn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mn,e)}translateY(e){return this.translateOnAxis(Nn,e)}translateZ(e){return this.translateOnAxis(Pn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?On.copy(e):On.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),kn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(kn,On,this.up):Dn.lookAt(On,kn,this.up),this.quaternion.setFromRotationMatrix(Dn),r&&(Dn.extractRotation(r.matrixWorld),En.setFromRotationMatrix(Dn),this.quaternion.premultiply(En.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(lt(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fn),Ln.child=e,this.dispatchEvent(Ln),Ln.child=null):lt(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(In),Rn.child=e,this.dispatchEvent(Rn),Rn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fn),Ln.child=e,this.dispatchEvent(Ln),Ln.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kn,e,An),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kn,jn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};zn.DEFAULT_UP=new z(0,1,0),zn.DEFAULT_MATRIX_AUTO_UPDATE=!0,zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=class extends zn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Vn={type:`move`},Hn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Un={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Wn={h:0,s:0,l:0},Gn={h:0,s:0,l:0};function Kn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var B=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Je){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Yt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Yt.workingColorSpace){if(e=bt(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Kn(i,r,e+1/3),this.g=Kn(i,r,e),this.b=Kn(i,r,e-1/3)}return Yt.colorSpaceToWorking(this,r),this}setStyle(e,t=Je){function n(t){t!==void 0&&parseFloat(t)<1&&I(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:I(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);I(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Je){let n=Un[e.toLowerCase()];return n===void 0?I(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xt(e.r),this.g=Xt(e.g),this.b=Xt(e.b),this}copyLinearToSRGB(e){return this.r=Zt(e.r),this.g=Zt(e.g),this.b=Zt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Je){return Yt.workingToColorSpace(qn.copy(this),e),Math.round(yt(qn.r*255,0,255))*65536+Math.round(yt(qn.g*255,0,255))*256+Math.round(yt(qn.b*255,0,255))}getHexString(e=Je){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Yt.workingColorSpace){Yt.workingToColorSpace(qn.copy(this),t);let n=qn.r,r=qn.g,i=qn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Yt.workingColorSpace){return Yt.workingToColorSpace(qn.copy(this),t),e.r=qn.r,e.g=qn.g,e.b=qn.b,e}getStyle(e=Je){Yt.workingToColorSpace(qn.copy(this),e);let t=qn.r,n=qn.g,r=qn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(Gn);let n=Ct(Wn.h,Gn.h,t),r=Ct(Wn.s,Gn.s,t),i=Ct(Wn.l,Gn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qn=new B;B.NAMES=Un;var Jn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new B(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Yn=class extends zn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xn=new z,Zn=new z,Qn=new z,$n=new z,er=new z,tr=new z,nr=new z,rr=new z,ir=new z,ar=new z,or=new sn,sr=new sn,cr=new sn,lr=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Xn.subVectors(e,t),r.cross(Xn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Xn.subVectors(r,t),Zn.subVectors(n,t),Qn.subVectors(e,t);let a=Xn.dot(Xn),o=Xn.dot(Zn),s=Xn.dot(Qn),c=Zn.dot(Zn),l=Zn.dot(Qn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,$n)!==null&&$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,$n)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,$n.x),s.addScaledVector(a,$n.y),s.addScaledVector(o,$n.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return or.setScalar(0),sr.setScalar(0),cr.setScalar(0),or.fromBufferAttribute(e,t),sr.fromBufferAttribute(e,n),cr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(or,i.x),a.addScaledVector(sr,i.y),a.addScaledVector(cr,i.z),a}static isFrontFacing(e,t,n,r){return Xn.subVectors(n,t),Zn.subVectors(e,t),Xn.cross(Zn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Xn.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;er.subVectors(r,n),tr.subVectors(i,n),rr.subVectors(e,n);let s=er.dot(rr),c=tr.dot(rr);if(s<=0&&c<=0)return t.copy(n);ir.subVectors(e,r);let l=er.dot(ir),u=tr.dot(ir);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(er,a);ar.subVectors(e,i);let f=er.dot(ar),p=tr.dot(ar);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(tr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return nr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(nr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(er,a).addScaledVector(tr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ur=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,fr):fr.fromBufferAttribute(r,t),fr.applyMatrix4(e.matrixWorld),this.expandByPoint(fr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),pr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),pr.copy(e.boundingBox)),pr.applyMatrix4(e.matrixWorld),this.union(pr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fr),fr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(br),xr.subVectors(this.max,br),mr.subVectors(e.a,br),hr.subVectors(e.b,br),gr.subVectors(e.c,br),_r.subVectors(hr,mr),vr.subVectors(gr,hr),yr.subVectors(mr,gr);let t=[0,-_r.z,_r.y,0,-vr.z,vr.y,0,-yr.z,yr.y,_r.z,0,-_r.x,vr.z,0,-vr.x,yr.z,0,-yr.x,-_r.y,_r.x,0,-vr.y,vr.x,0,-yr.y,yr.x,0];return!wr(t,mr,hr,gr,xr)||(t=[1,0,0,0,1,0,0,0,1],!wr(t,mr,hr,gr,xr))?!1:(Sr.crossVectors(_r,vr),t=[Sr.x,Sr.y,Sr.z],wr(t,mr,hr,gr,xr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(dr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),dr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),dr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),dr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),dr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),dr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),dr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),dr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(dr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},dr=[new z,new z,new z,new z,new z,new z,new z,new z],fr=new z,pr=new ur,mr=new z,hr=new z,gr=new z,_r=new z,vr=new z,yr=new z,br=new z,xr=new z,Sr=new z,Cr=new z;function wr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Cr.fromArray(e,a);let o=i.x*Math.abs(Cr.x)+i.y*Math.abs(Cr.y)+i.z*Math.abs(Cr.z),s=t.dot(Cr),c=n.dot(Cr),l=r.dot(Cr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Tr=new z,Er=new L,Dr=0,Or=class extends pt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=$e,this.updateRanges=[],this.gpuType=C,this.version=0,this._normalizationScale=e===void 0?void 0:Rt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.applyMatrix3(e),this.setXY(t,Er.x,Er.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tr.fromBufferAttribute(this,t),Tr.applyMatrix3(e),this.setXYZ(t,Tr.x,Tr.y,Tr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tr.fromBufferAttribute(this,t),Tr.applyMatrix4(e),this.setXYZ(t,Tr.x,Tr.y,Tr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tr.fromBufferAttribute(this,t),Tr.applyNormalMatrix(e),this.setXYZ(t,Tr.x,Tr.y,Tr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tr.fromBufferAttribute(this,t),Tr.transformDirection(e),this.setXYZ(t,Tr.x,Tr.y,Tr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?zt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Bt(e,this.array):Math.round(e*t)}},kr=class extends Or{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ar=class extends Or{constructor(e,t,n){super(new Uint32Array(e),t,n)}},jr=class extends Or{constructor(e,t,n){super(new Float32Array(e),t,n)}},Mr=new ur,Nr=new z,Pr=new z,Fr=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Mr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nr.subVectors(e,this.center);let t=Nr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Nr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nr.copy(e.center).add(Pr)),this.expandByPoint(Nr.copy(e.center).sub(Pr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ir=0,Lr=new fn,Rr=new zn,zr=new z,Br=new ur,Vr=new ur,Hr=new z,Ur=class e extends pt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ir++}),this.uuid=vt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(nt(e)?Ar:kr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Wt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Lr.makeRotationFromQuaternion(e),this.applyMatrix4(Lr),this}rotateX(e){return Lr.makeRotationX(e),this.applyMatrix4(Lr),this}rotateY(e){return Lr.makeRotationY(e),this.applyMatrix4(Lr),this}rotateZ(e){return Lr.makeRotationZ(e),this.applyMatrix4(Lr),this}translate(e,t,n){return Lr.makeTranslation(e,t,n),this.applyMatrix4(Lr),this}scale(e,t,n){return Lr.makeScale(e,t,n),this.applyMatrix4(Lr),this}lookAt(e){return Rr.lookAt(e),Rr.updateMatrix(),this.applyMatrix4(Rr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new jr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&I(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ur);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)lt(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Br.setFromBufferAttribute(n),this.morphTargetsRelative?(Hr.addVectors(this.boundingBox.min,Br.min),this.boundingBox.expandByPoint(Hr),Hr.addVectors(this.boundingBox.max,Br.max),this.boundingBox.expandByPoint(Hr)):(this.boundingBox.expandByPoint(Br.min),this.boundingBox.expandByPoint(Br.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)lt(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(Br.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Vr.setFromBufferAttribute(n),this.morphTargetsRelative?(Hr.addVectors(Br.min,Vr.min),Br.expandByPoint(Hr),Hr.addVectors(Br.max,Vr.max),Br.expandByPoint(Hr)):(Br.expandByPoint(Vr.min),Br.expandByPoint(Vr.max))}Br.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Hr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Hr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Hr.fromBufferAttribute(a,t),o&&(zr.fromBufferAttribute(e,t),Hr.add(zr)),r=Math.max(r,n.distanceToSquared(Hr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&lt(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Or(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new L,p=new L,m=new L,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Or(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Hr.fromBufferAttribute(e,t),Hr.normalize(),e.setXYZ(t,Hr.x,Hr.y,Hr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Or(a,r,i)}if(this.index===null)return I(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Wr=new z,Gr=new z,Kr=new Wt,qr=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Wr.subVectors(n,t).cross(Gr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Wr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Kr.getNormalMatrix(e),r=this.coplanarPoint(Wr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Jr=0,Yr=class extends pt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jr++}),this.uuid=vt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new B(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qe,this.stencilZFail=Qe,this.stencilZPass=Qe,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){I(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new B().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new qr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new L().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new L().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Xr=new z,Zr=new z,Qr=new z,$r=new z,ei=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xr.copy(this.origin).addScaledVector(this.direction,t),Xr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Zr.copy(e).add(t).multiplyScalar(.5),Qr.copy(t).sub(e).normalize(),$r.copy(this.origin).sub(Zr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Qr),o=$r.dot(this.direction),s=-$r.dot(Qr),c=$r.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Zr).addScaledVector(Qr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Xr.subVectors(e.center,this.origin);let n=Xr.dot(this.direction),r=Xr.dot(Xr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Xr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,le=ee-ne*M,ue=ce*se-le*oe,N=ie*le-ae*ce,de=oe*ae-se*ie;if(r){if(ue<0||N<0||de<0)return null}else if((ue<0||N<0||de<0)&&(ue>0||N>0||de>0))return null;let fe=ue+N+de;if(fe===0)return null;let pe=re*(ue*D+N*A+de*M);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ti=class extends Yr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new B(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ni=new fn,ri=new ei,ii=new Fr,ai=new z,oi=new z,si=new z,ci=new z,li=new z,ui=new z,di=new z,fi=new z,pi=class extends zn{constructor(e=new Ur,t=new ti){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ui.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(li.fromBufferAttribute(s,e),a?ui.addScaledVector(li,r):ui.addScaledVector(li.sub(t),r))}t.add(ui)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ii.copy(n.boundingSphere),ii.applyMatrix4(i),ri.copy(e.ray).recast(e.near),ii.containsPoint(ri.origin)===!1&&(ri.intersectSphere(ii,ai)===null||ri.origin.distanceToSquared(ai)>(e.far-e.near)**2)||(ni.copy(i).invert(),ri.copy(e.ray).applyMatrix4(ni),(n.boundingBox===null||ri.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ri)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=hi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=hi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=hi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=hi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function mi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;fi.copy(s),fi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(fi);return l<n.near||l>n.far?null:{distance:l,point:fi.clone(),object:e}}function hi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,oi),e.getVertexPosition(c,si),e.getVertexPosition(l,ci);let u=mi(e,t,n,r,oi,si,ci,di);if(u){let e=new z;lr.getBarycoord(di,oi,si,ci,e),i&&(u.uv=lr.getInterpolatedAttribute(i,s,c,l,e,new L)),a&&(u.uv1=lr.getInterpolatedAttribute(a,s,c,l,e,new L)),o&&(u.normal=lr.getInterpolatedAttribute(o,s,c,l,e,new z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new z,materialIndex:0};lr.getNormal(oi,si,ci,t.normal),u.face=t,u.barycoord=e}return u}var gi=new sn,_i=new sn,vi=new sn,yi=new sn,bi=new fn,xi=new z,Si=new Fr,Ci=new fn,wi=new ei,Ti=class extends pi{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=s,this.bindMatrix=new fn,this.bindMatrixInverse=new fn,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ur),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,xi),this.boundingBox.expandByPoint(xi)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fr),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,xi),this.boundingSphere.expandByPoint(xi)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Si.copy(this.boundingSphere),Si.applyMatrix4(r),e.ray.intersectsSphere(Si)!==!1&&(Ci.copy(r).invert(),wi.copy(e.ray).applyMatrix4(Ci),(this.boundingBox===null||wi.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,wi)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new sn,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():I(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;_i.fromBufferAttribute(r.attributes.skinIndex,e),vi.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(gi.copy(t),t.set(0,0,0,0)):(gi.set(t.x,t.y,t.z,1),t.set(0,0,0)),gi.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=vi.getComponent(e);if(r!==0){let i=_i.getComponent(e);bi.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(yi.copy(gi).applyMatrix4(bi),r)}}return t.isVector4&&(t.w=gi.w),t.applyMatrix4(this.bindMatrixInverse)}},Ei=class extends zn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Di=class extends on{constructor(e=null,t=1,n=1,r,i,a,o,s,c=d,l=d,u,f){super(null,a,o,s,c,l,r,i,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Oi=new fn,ki=new fn,Ai=class e{constructor(e=[],t=[]){this.uuid=vt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){I(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new fn)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new fn;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:ki;Oi.multiplyMatrices(i,t[r]),Oi.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Di(t,e,e,ee,C);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(I(`Skeleton: No bone found with UUID:`,r),i=new Ei),this.bones.push(i),this.boneInverses.push(new fn().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},ji=class extends Or{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Mi=new fn,Ni=new fn,Pi=[],Fi=new ur,Ii=new fn,Li=new pi,Ri=new Fr,zi=class extends pi{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ii)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ur),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mi),Fi.copy(e.boundingBox).applyMatrix4(Mi),this.boundingBox.union(Fi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mi),Ri.copy(e.boundingSphere).applyMatrix4(Mi),this.boundingSphere.union(Ri)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Li.geometry=this.geometry,Li.material=this.material,Li.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ri.copy(this.boundingSphere),Ri.applyMatrix4(n),e.ray.intersectsSphere(Ri)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Mi),Ni.multiplyMatrices(n,Mi),Li.matrixWorld=Ni,Li.raycast(e,Pi);for(let e=0,n=Pi.length;e<n;e++){let n=Pi[e];n.instanceId=i,n.object=this,t.push(n)}Pi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Di(new Float32Array(r*this.count),r,this.count,ne,C));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bi=new Fr,Vi=new L(.5,.5),Hi=new z,Ui=class{constructor(e=new qr,t=new qr,n=new qr,r=new qr,i=new qr,a=new qr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=tt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(e){return Bi.center.set(0,0,0),Bi.radius=.7071067811865476+Vi.distanceTo(e.center),Bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Hi.x=r.normal.x>0?e.max.x:e.min.x,Hi.y=r.normal.y>0?e.max.y:e.min.y,Hi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Hi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wi=new fn,Gi=class e{constructor(){this.coordinateSystem=tt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Wi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ui),n[e].setFromProjectionMatrix(Wi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ui),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Ki=class extends Yr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new B(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},qi=new z,Ji=new z,Yi=new fn,Xi=new ei,Zi=new Fr,Qi=new z,$i=new z,ea=class extends zn{constructor(e=new Ur,t=new Ki){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)qi.fromBufferAttribute(t,e-1),Ji.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=qi.distanceTo(Ji);e.setAttribute(`lineDistance`,new jr(n,1))}else I(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zi.copy(n.boundingSphere),Zi.applyMatrix4(r),Zi.radius+=i,e.ray.intersectsSphere(Zi)===!1)return;Yi.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(Yi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ta(this,e,Xi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ta(this,e,Xi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ta(this,e,Xi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ta(this,e,Xi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ta(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(qi.fromBufferAttribute(s,i),Ji.fromBufferAttribute(s,a),n.distanceSqToSegment(qi,Ji,Qi,$i)>r)return;Qi.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Qi);if(!(c<t.near||c>t.far))return{distance:c,point:$i.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var na=class extends on{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ra=class extends on{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ia=class extends on{constructor(e,t,n=S,r,i,a,o=d,s=d,c,l=M,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},aa=class extends ia{constructor(e,t=S,n=301,r,i,a=d,o=d,s,c=M){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},oa=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},sa=class e extends Ur{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new jr(c,3)),this.setAttribute(`normal`,new jr(l,3)),this.setAttribute(`uv`,new jr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ca=class e extends Ur{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new z,g=new z;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new jr(o,3)),this.setAttribute(`normal`,new jr(s,3)),this.setAttribute(`uv`,new jr(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},la=class e extends Ur{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new z,l=new L;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new jr(a,3)),this.setAttribute(`normal`,new jr(o,3)),this.setAttribute(`uv`,new jr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ua=class e extends Ur{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new jr(u,3)),this.setAttribute(`normal`,new jr(d,3)),this.setAttribute(`uv`,new jr(f,2));function _(){let a=new z,_=new z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new L,m=new z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},da=class e extends Ur{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new jr(i,3)),this.setAttribute(`normal`,new jr(i.slice(),3)),this.setAttribute(`uv`,new jr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new z,r=new z,i=new z;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new z;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new z;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new z,t=new z,n=new z,r=new z,o=new L,s=new L,c=new L;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},fa=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){I(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new L:new z);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],i=[],a=[],o=new z,s=new fn;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new z)}i[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(yt(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(yt(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function pa(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ma=new z,ha=new z,ga=new pa,_a=new pa,va=new pa,ya=class extends fa{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(ha.subVectors(r[0],r[1]).add(r[0]),c=ha);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ma.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ma),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ga.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),_a.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),va.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ga.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),_a.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),va.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ga.calc(s),_a.calc(s),va.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},ba=class e extends da{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},xa=class e extends Ur{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new jr(p,3)),this.setAttribute(`normal`,new jr(m,3)),this.setAttribute(`uv`,new jr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Sa=class e extends Ur{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new z,p=new L;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new jr(s,3)),this.setAttribute(`normal`,new jr(c,3)),this.setAttribute(`uv`,new jr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ca=class e extends Ur{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new z,d=new z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new jr(p,3)),this.setAttribute(`normal`,new jr(m,3)),this.setAttribute(`uv`,new jr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},wa=class e extends Ur{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new z,f=new z,p=new z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new jr(c,3)),this.setAttribute(`normal`,new jr(l,3)),this.setAttribute(`uv`,new jr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ta(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Da(i))i.isRenderTargetTexture?(I(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Da(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ea(e){let t={};for(let n=0;n<e.length;n++){let r=Ta(e[n]);for(let e in r)t[e]=r[e]}return t}function Da(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Oa(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ka(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var Aa={clone:Ta,merge:Ea},ja=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ma=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Na=class extends Yr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ja,this.fragmentShader=Ma,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ta(e.uniforms),this.uniformsGroups=Oa(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new B().setHex(r.value);break;case`v2`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new sn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Wt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new fn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Pa=class extends Na{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Fa=class extends Yr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=qe,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ia=class extends Yr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function La(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ra(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var za=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ba=class extends za{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:We,endingEnd:We}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ge:i=e,o=2*t-n;break;case Ke:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ge:a=e,s=2*n-t;break;case Ke:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Va=class extends za{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ha=class extends za{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ua=class extends za{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ka(n,t,g,y,r);i[p]=Wa(x,o,_,b,m)}return i}};function Wa(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ga(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ka(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Wa(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ga(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var qa=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=La(t,this.TimeBufferType),this.values=La(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:La(e.times,Array),values:La(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ra(e.settings)&&(n.settings={inTangents:La(e.settings.inTangents,Array),outTangents:La(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ua(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Be:t=this.InterpolantFactoryMethodDiscrete;break;case Ve:t=this.InterpolantFactoryMethodLinear;break;case He:t=this.InterpolantFactoryMethodSmooth;break;case Ue:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return I(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Be;case this.InterpolantFactoryMethodLinear:return Ve;case this.InterpolantFactoryMethodSmooth:return He;case this.InterpolantFactoryMethodBezier:return Ue}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ra(this.settings)&&(Ja(this.settings.inTangents,e),Ja(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ra(this.settings)&&(Ya(this.settings.inTangents,e),Ya(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(lt(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){lt(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){lt(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&rt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){lt(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===He,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ra(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ja(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ya(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}qa.prototype.ValueTypeName=``,qa.prototype.TimeBufferType=Float32Array,qa.prototype.ValueBufferType=Float32Array,qa.prototype.DefaultInterpolation=Ve;var Xa=class extends qa{constructor(e,t,n){super(e,t,n)}};Xa.prototype.ValueTypeName=`bool`,Xa.prototype.ValueBufferType=Array,Xa.prototype.DefaultInterpolation=Be,Xa.prototype.InterpolantFactoryMethodLinear=void 0,Xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends qa{constructor(e,t,n,r){super(e,t,n,r)}};Za.prototype.ValueTypeName=`color`;var Qa=class extends qa{constructor(e,t,n,r){super(e,t,n,r)}};Qa.prototype.ValueTypeName=`number`;var $a=class extends za{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)R.slerpFlat(i,0,a,c-o,a,c,s);return i}},eo=class extends qa{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new $a(this.times,this.values,this.getValueSize(),e)}};eo.prototype.ValueTypeName=`quaternion`,eo.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends qa{constructor(e,t,n){super(e,t,n)}};to.prototype.ValueTypeName=`string`,to.prototype.ValueBufferType=Array,to.prototype.DefaultInterpolation=Be,to.prototype.InterpolantFactoryMethodLinear=void 0,to.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends qa{constructor(e,t,n,r){super(e,t,n,r)}};no.prototype.ValueTypeName=`vector`;var ro=class extends zn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new B(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},io=new fn,ao=new z,oo=new z,so=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new L(512,512),this.mapType=_,this.map=null,this.mapPass=null,this.matrix=new fn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new L(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ao.setFromMatrixPosition(e.matrixWorld),t.position.copy(ao),oo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(oo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){io.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(io,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(io)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},co=new z,lo=new R,uo=new z,fo=class extends zn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new fn,this.projectionMatrix=new fn,this.projectionMatrixInverse=new fn,this.coordinateSystem=tt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(co,lo,uo),uo.x===1&&uo.y===1&&uo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,lo,uo.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(co,lo,uo),uo.x===1&&uo.y===1&&uo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,lo,uo.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},po=new z,mo=new L,ho=new L,go=class extends fo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_t*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _t*2*Math.atan(Math.tan(gt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){po.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(po.x,po.y).multiplyScalar(-e/po.z),po.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(po.x,po.y).multiplyScalar(-e/po.z)}getViewSize(e,t){return this.getViewBounds(e,mo,ho),t.subVectors(ho,mo)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_o=class extends fo{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vo=class extends so{constructor(){super(new _o(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yo=class extends ro{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new vo}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},bo=class extends Ur{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},xo=-90,So=1,Co=class extends zn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new go(xo,So,e,t);r.layers=this.layers,this.add(r);let i=new go(xo,So,e,t);i.layers=this.layers,this.add(i);let a=new go(xo,So,e,t);a.layers=this.layers,this.add(a);let o=new go(xo,So,e,t);o.layers=this.layers,this.add(o);let s=new go(xo,So,e,t);s.layers=this.layers,this.add(s);let c=new go(xo,So,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},wo=class extends go{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},To=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Eo.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Eo(){this._document.hidden===!1&&this.reset()}var Do=`\\[\\]\\.:\\/`,Oo=RegExp(`[\\[\\]\\.:\\/]`,`g`),ko=`[^\\[\\]\\.:\\/]`,Ao=`[^`+Do.replace(`\\.`,``)+`]`,jo=`((?:WC+[\\/:])*)`.replace(`WC`,ko),Mo=`(WCOD+)?`.replace(`WCOD`,Ao),No=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ko),Po=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ko),Fo=RegExp(`^`+jo+Mo+No+Po+`$`),Io=[`material`,`materials`,`bones`,`map`],Lo=class{constructor(e,t,n){let r=n||Ro.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ro=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Oo,``)}static parseTrackName(e){let t=Fo.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Io.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){I(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){lt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){lt(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){lt(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){lt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){lt(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){lt(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){lt(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){lt(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){lt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){lt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ro.Composite=Lo,Ro.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ro.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ro.prototype.GetterByBindingType=[Ro.prototype._getValue_direct,Ro.prototype._getValue_array,Ro.prototype._getValue_arrayElement,Ro.prototype._getValue_toArray],Ro.prototype.SetterByBindingTypeAndVersioning=[[Ro.prototype._setValue_direct,Ro.prototype._setValue_direct_setNeedsUpdate,Ro.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ro.prototype._setValue_array,Ro.prototype._setValue_array_setNeedsUpdate,Ro.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ro.prototype._setValue_arrayElement,Ro.prototype._setValue_arrayElement_setNeedsUpdate,Ro.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ro.prototype._setValue_fromArray,Ro.prototype._setValue_fromArray_setNeedsUpdate,Ro.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zo=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=yt(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(yt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Bo=class extends pt{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Vo(e,t,n,r){let i=Ho(r);switch(n){case A:return e*t;case ne:case re:return e*t/i.components*i.byteLength;case ie:case ae:return e*t*2/i.components*i.byteLength;case j:return e*t*3/i.components*i.byteLength;case ee:case oe:return e*t*4/i.components*i.byteLength;case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:case pe:return Math.max(e,16)*Math.max(t,8)/4;case N:case fe:return Math.max(e,8)*Math.max(t,8)/2;case me:case he:case _e:case ve:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ge:case ye:case be:case xe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Se:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ce:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case De:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Oe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ke:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ae:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case je:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Me:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ne:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Pe:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Fe:case P:case Ie:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Le:case Re:return Math.ceil(e/4)*Math.ceil(t/4)*8;case F:case ze:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ho(e){switch(e){case _:case v:return{byteLength:1,components:1};case b:case y:case w:return{byteLength:2,components:1};case T:case E:return{byteLength:2,components:4};case S:case x:case C:return{byteLength:4,components:1};case O:case k:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?I(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Uo(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Wo(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Go={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},V={common:{diffuse:{value:new B(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new L(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new B(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new B(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new B(0xffffff)},opacity:{value:1},center:{value:new L(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Ko={basic:{uniforms:Ea([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.fog]),vertexShader:Go.meshbasic_vert,fragmentShader:Go.meshbasic_frag},lambert:{uniforms:Ea([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new B(0)},envMapIntensity:{value:1}}]),vertexShader:Go.meshlambert_vert,fragmentShader:Go.meshlambert_frag},phong:{uniforms:Ea([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new B(0)},specular:{value:new B(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Go.meshphong_vert,fragmentShader:Go.meshphong_frag},standard:{uniforms:Ea([V.common,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.roughnessmap,V.metalnessmap,V.fog,V.lights,{emissive:{value:new B(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Go.meshphysical_vert,fragmentShader:Go.meshphysical_frag},toon:{uniforms:Ea([V.common,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.gradientmap,V.fog,V.lights,{emissive:{value:new B(0)}}]),vertexShader:Go.meshtoon_vert,fragmentShader:Go.meshtoon_frag},matcap:{uniforms:Ea([V.common,V.bumpmap,V.normalmap,V.displacementmap,V.fog,{matcap:{value:null}}]),vertexShader:Go.meshmatcap_vert,fragmentShader:Go.meshmatcap_frag},points:{uniforms:Ea([V.points,V.fog]),vertexShader:Go.points_vert,fragmentShader:Go.points_frag},dashed:{uniforms:Ea([V.common,V.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Go.linedashed_vert,fragmentShader:Go.linedashed_frag},depth:{uniforms:Ea([V.common,V.displacementmap]),vertexShader:Go.depth_vert,fragmentShader:Go.depth_frag},normal:{uniforms:Ea([V.common,V.bumpmap,V.normalmap,V.displacementmap,{opacity:{value:1}}]),vertexShader:Go.meshnormal_vert,fragmentShader:Go.meshnormal_frag},sprite:{uniforms:Ea([V.sprite,V.fog]),vertexShader:Go.sprite_vert,fragmentShader:Go.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Go.background_vert,fragmentShader:Go.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Go.backgroundCube_vert,fragmentShader:Go.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Go.cube_vert,fragmentShader:Go.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Go.equirect_vert,fragmentShader:Go.equirect_frag},distance:{uniforms:Ea([V.common,V.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Go.distance_vert,fragmentShader:Go.distance_frag},shadow:{uniforms:Ea([V.lights,V.fog,{color:{value:new B(0)},opacity:{value:1}}]),vertexShader:Go.shadow_vert,fragmentShader:Go.shadow_frag}};Ko.physical={uniforms:Ea([Ko.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new L(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new B(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new L},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new B(0)},specularColor:{value:new B(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new L},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Go.meshphysical_vert,fragmentShader:Go.meshphysical_frag};var qo={r:0,b:0,g:0},Jo=new fn,Yo=new Wt;Yo.set(-1,0,0,0,1,0,0,0,1);function Xo(e,t,n,r,i,a){let o=new B(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new pi(new sa(1,1,1),new Na({name:`BackgroundCubeMaterial`,uniforms:Ta(Ko.backgroundCube.uniforms),vertexShader:Ko.backgroundCube.vertexShader,fragmentShader:Ko.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Jo.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Yo),l.material.toneMapped=Yt.getTransfer(i.colorSpace)!==Ze,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new pi(new xa(2,2),new Na({name:`BackgroundMaterial`,uniforms:Ta(Ko.background.uniforms),vertexShader:Ko.background.vertexShader,fragmentShader:Ko.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(i.colorSpace)!==Ze,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(qo,ka(e)),n.buffers.color.setClear(qo.r,qo.g,qo.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Zo(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Qo(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function $o(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(I(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function es(e){let t=this,n=null,r=0,i=!1,a=!1,o=new qr,s=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ts=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new na(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new sa(5,5,5),i=new Na({name:`CubemapFromEquirect`,uniforms:Ta(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new pi(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=m),new Co(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ns=256,rs=3,is=20,as=256,os=16,ss=3,cs=new z,ls=new B,us=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Co(1,10,null),this._boxMesh=new pi(new sa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=cs}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ls));let h=new Co(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_s(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gs(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ns,It(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ns:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ds(e,!1,!1),n=Math.log2(e)-rs;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ds(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=_s()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gs()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ps(),this._integrationMaterial=ms());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/os);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ss)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(as*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hs());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function ds(e,t,n){return new ts(e,{minFilter:g,generateMipmaps:t,type:w,colorSpace:Ye,depthBuffer:n})}function fs(e,t,n){return new Na({name:e,uniforms:t,vertexShader:Go.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ps(){return fs(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${as}u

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
	`)}function ms(){return fs(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:os}},`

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
	`)}function hs(){return fs(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${is}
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
	`)}function gs(){return fs(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function _s(){return fs(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vs(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ts(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new us(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new us(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function ys(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ut(`WebGLRenderer: `+e+` extension not supported.`),t}}}function bs(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Ar:kr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function xs(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Ss(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:lt(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Cs(e,t,n){let r=new WeakMap,i=new sn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new un(h,p,m,u);g.type=C,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new L(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function ws(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Ts={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Es(e,t,n,r,i,a){let o=new ln(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Ur;u.setAttribute(`position`,new jr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new jr([0,2,0,0,2,0],2));let d=new Pa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new pi(u,d),p=new _o(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ln(t,n,{type:w,depthBuffer:!1,stencilBuffer:!1}),c=new ln(t,n,{type:w,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ia(t,n),a===!0&&(l.format=te,l.type=D)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Yt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Ts[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Ds=new on,Os=new ia(1,1),ks=new aa(1),As=new un,js=new dn,Ms=new na,Ns=[],Ps=[],Fs=new Float32Array(16),Is=new Float32Array(9),Ls=new Float32Array(4);function Rs(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ns[i];if(a===void 0&&(a=new Float32Array(i),Ns[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function zs(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Bs(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Vs(e,t){let n=Ps[t];n===void 0&&(n=new Int32Array(t),Ps[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Hs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Us(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(zs(n,t))return;e.uniform2fv(this.addr,t),Bs(n,t)}}function Ws(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(zs(n,t))return;e.uniform3fv(this.addr,t),Bs(n,t)}}function Gs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(zs(n,t))return;e.uniform4fv(this.addr,t),Bs(n,t)}}function Ks(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(zs(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Bs(n,t)}else{if(zs(n,r))return;Ls.set(r),e.uniformMatrix2fv(this.addr,!1,Ls),Bs(n,r)}}function qs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(zs(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Bs(n,t)}else{if(zs(n,r))return;Is.set(r),e.uniformMatrix3fv(this.addr,!1,Is),Bs(n,r)}}function Js(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(zs(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Bs(n,t)}else{if(zs(n,r))return;Fs.set(r),e.uniformMatrix4fv(this.addr,!1,Fs),Bs(n,r)}}function Ys(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Xs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(zs(n,t))return;e.uniform2iv(this.addr,t),Bs(n,t)}}function Zs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(zs(n,t))return;e.uniform3iv(this.addr,t),Bs(n,t)}}function Qs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(zs(n,t))return;e.uniform4iv(this.addr,t),Bs(n,t)}}function $s(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ec(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(zs(n,t))return;e.uniform2uiv(this.addr,t),Bs(n,t)}}function tc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(zs(n,t))return;e.uniform3uiv(this.addr,t),Bs(n,t)}}function nc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(zs(n,t))return;e.uniform4uiv(this.addr,t),Bs(n,t)}}function rc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ic(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?rc(Os):Ds,n.setTexture2D(t||a,i)}function ac(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||js,i)}function oc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?rc(ks):Ms,n.setTextureCube(t||a,i)}function sc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||As,i)}function cc(e){switch(e){case 5126:return Hs;case 35664:return Us;case 35665:return Ws;case 35666:return Gs;case 35674:return Ks;case 35675:return qs;case 35676:return Js;case 5124:case 35670:return Ys;case 35667:case 35671:return Xs;case 35668:case 35672:return Zs;case 35669:case 35673:return Qs;case 5125:return $s;case 36294:return ec;case 36295:return tc;case 36296:return nc;case 35678:case 36198:case 36298:case 36306:case 35682:return ic;case 35679:case 36299:case 36307:return ac;case 35680:case 36300:case 36308:case 36293:return oc;case 36289:case 36303:case 36311:case 36292:return sc}}function lc(e,t){e.uniform1fv(this.addr,t)}function uc(e,t){let n=Rs(t,this.size,2);e.uniform2fv(this.addr,n)}function dc(e,t){let n=Rs(t,this.size,3);e.uniform3fv(this.addr,n)}function fc(e,t){let n=Rs(t,this.size,4);e.uniform4fv(this.addr,n)}function pc(e,t){let n=Rs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function mc(e,t){let n=Rs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function hc(e,t){let n=Rs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function gc(e,t){e.uniform1iv(this.addr,t)}function _c(e,t){e.uniform2iv(this.addr,t)}function vc(e,t){e.uniform3iv(this.addr,t)}function yc(e,t){e.uniform4iv(this.addr,t)}function bc(e,t){e.uniform1uiv(this.addr,t)}function xc(e,t){e.uniform2uiv(this.addr,t)}function Sc(e,t){e.uniform3uiv(this.addr,t)}function Cc(e,t){e.uniform4uiv(this.addr,t)}function wc(e,t,n){let r=this.cache,i=t.length,a=Vs(n,i);zs(r,a)||(e.uniform1iv(this.addr,a),Bs(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?rc(Os):Ds;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Tc(e,t,n){let r=this.cache,i=t.length,a=Vs(n,i);zs(r,a)||(e.uniform1iv(this.addr,a),Bs(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||js,a[e])}function Ec(e,t,n){let r=this.cache,i=t.length,a=Vs(n,i);zs(r,a)||(e.uniform1iv(this.addr,a),Bs(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?rc(ks):Ms;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Dc(e,t,n){let r=this.cache,i=t.length,a=Vs(n,i);zs(r,a)||(e.uniform1iv(this.addr,a),Bs(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||As,a[e])}function Oc(e){switch(e){case 5126:return lc;case 35664:return uc;case 35665:return dc;case 35666:return fc;case 35674:return pc;case 35675:return mc;case 35676:return hc;case 5124:case 35670:return gc;case 35667:case 35671:return _c;case 35668:case 35672:return vc;case 35669:case 35673:return yc;case 5125:return bc;case 36294:return xc;case 36295:return Sc;case 36296:return Cc;case 35678:case 36198:case 36298:case 36306:case 35682:return wc;case 35679:case 36299:case 36307:return Tc;case 35680:case 36300:case 36308:case 36293:return Ec;case 36289:case 36303:case 36311:case 36292:return Dc}}var kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cc(t.type)}},Ac=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Oc(t.type)}},jc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Mc=/(\w+)(\])?(\[|\.)?/g;function Nc(e,t){e.seq.push(t),e.map[t.id]=t}function Pc(e,t,n){let r=e.name,i=r.length;for(Mc.lastIndex=0;;){let a=Mc.exec(r),o=Mc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Nc(n,l===void 0?new kc(s,e,t):new Ac(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new jc(s),Nc(n,e)),n=e}}}var Fc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Pc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Ic(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Lc=37297,Rc=0;function zc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Bc=new Wt;function Vc(e){Yt._getMatrix(Bc,Yt.workingColorSpace,e);let t=`mat3( ${Bc.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(e)){case Xe:return[t,`LinearTransferOETF`];case Ze:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Hc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+zc(e.getShaderSource(t),r)}return i}function Uc(e,t){let n=Vc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Wc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Gc(e,t){let n=Wc[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Kc=new z;function qc(){return Yt.getLuminanceCoefficients(Kc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Kc.x.toFixed(4)}, ${Kc.y.toFixed(4)}, ${Kc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Jc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Zc).join(`
`)}function Yc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Xc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Zc(e){return e!==``}function Qc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $c(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var el=/^[ \t]*#include +<([\w\d./]+)>/gm;function tl(e){return e.replace(el,nl)}function nl(e,t){let n=Go[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return tl(n)}var rl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function il(e){return e.replace(rl,al)}function al(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ol(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var sl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function cl(e){return sl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var ll={302:`ENVMAP_MODE_REFRACTION`};function ul(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:ll[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var dl={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function fl(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:dl[e.combine]||`ENVMAP_BLENDING_NONE`}function pl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=cl(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ul(n),d=fl(n),f=Jc(n),p=Yc(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Zc).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Zc).join(`
`),g.length>0&&(g+=`
`)):(h=[ol(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Zc).join(`
`),g=[ol(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Go.tonemapping_pars_fragment,n.toneMapping===0?``:Gc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Go.colorspace_pars_fragment,Uc(`linearToOutputTexel`,n.outputColorSpace),qc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Zc).join(`
`)),o=tl(o),o=Qc(o,n),o=$c(o,n),s=tl(s),s=Qc(s,n),s=$c(s,n),o=il(o),s=il(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Ic(i,i.VERTEX_SHADER,v),x=Ic(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Hc(i,b,`vertex`),n=Hc(i,x,`fragment`);lt(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Fc(i,m),w=Xc(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Lc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Rc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ml=0,hl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gl(e),t.set(e,n)),n}},gl=class{constructor(e){this.id=ml++,this.code=e,this.usedTimes=0}};function _l(e){return e===1030||e===37490||e===36285}function vl(e,t,n,r,i,a){let o=new Cn,s=new hl,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Ko[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!b,ie=re&&b.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,N=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,De=ve&&!!i.sheenColorMap,Oe=ve&&!!i.sheenRoughnessMap,ke=!!i.specularMap,Ae=!!i.specularColorMap,je=!!i.specularIntensityMap,Me=ye&&!!i.transmissionMap,Ne=ye&&!!i.thicknessMap,Pe=!!i.gradientMap,Fe=!!i.alphaMap,P=i.alphaTest>0,Ie=!!i.alphaHash,Le=!!i.extensions,Re=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Re=e.toneMapping);let F=ie?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,ze={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&b.mapping,envMapPMREM:ie,envMapMaxLod:ie?F.length-1:null,envMapSize:ie?F[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&_l(i.normalMap.format),metalnessMap:N,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:De,sheenRoughnessMap:Oe,specularMap:ke,specularColorMap:Ae,specularIntensityMap:je,transmission:ye,transmissionMap:Me,thicknessMap:Ne,gradientMap:Pe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Fe,alphaTest:P,alphaHash:Ie,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:N&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:De&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&p(i.sheenRoughnessMap.channel),specularMapUv:ke&&p(i.specularMap.channel),specularColorMapUv:Ae&&p(i.specularColorMap.channel),specularIntensityMapUv:je&&p(i.specularIntensityMap.channel),transmissionMapUv:Me&&p(i.transmissionMap.channel),thicknessMapUv:Ne&&p(i.thicknessMap.channel),alphaMapUv:Fe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ce||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||Fe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Re,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&Yt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Le&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Le&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Ko[t];n=Aa.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new pl(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function yl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function bl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function xl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Sl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||bl),r.length>1&&r.sort(t||xl),i.length>1&&i.sort(t||xl)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Cl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Sl,e.set(t,[i])):n>=r.length?(i=new Sl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function wl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new B};break;case`SpotLight`:n={position:new z,direction:new z,color:new B,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new B,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new B,groundColor:new B};break;case`RectAreaLight`:n={color:new B,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}function Tl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var El=0;function Dl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ol(e){let t=new wl,n=Tl(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new z);let i=new z,a=new fn,o=new fn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Dl);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=V.LTC_FLOAT_1,r.rectAreaLTC2=V.LTC_FLOAT_2):(r.rectAreaLTC1=V.LTC_HALF_1,r.rectAreaLTC2=V.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=El++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function kl(e){let t=new Ol(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Al(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new kl(e),t.set(n,[a])):r>=i.length?(a=new kl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var jl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ml=`uniform sampler2D shadow_pass;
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
}`,Nl=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Pl=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Fl=new fn,Il=new z,Ll=new z;function Rl(e,t,n){let r=new Ui,i=new L,a=new L,o=new sn,s=new Fa,c=new Ia,l={},u=n.maxTextureSize,f={0:1,1:0,2:2},p=new Na({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new L},radius:{value:4}},vertexShader:jl,fragmentShader:Ml}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let g=new Ur;g.setAttribute(`position`,new Or(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new pi(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let h=y!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],f=l.shadow;if(f===void 0){I(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let g=f.getFrameExtents();i.multiply(g),a.copy(f.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/g.x),i.x=a.x*g.x,f.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/g.y),i.y=a.y*g.y,f.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=_,f.map===null||h===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(l.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new ln(i.x,i.y,{format:ie,type:w,minFilter:m,magFilter:m,generateMipmaps:!1}),f.map.texture.name=l.name+`.shadowMap`,f.map.depthTexture=new ia(i.x,i.y,C),f.map.depthTexture.name=l.name+`.shadowMapDepth`,f.map.depthTexture.format=M,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=d,f.map.depthTexture.magFilter=d}else l.isPointLight?(f.map=new ts(i.x),f.map.depthTexture=new aa(i.x,S)):(f.map=new ln(i.x,i.y),f.map.depthTexture=new ia(i.x,i.y,S)),f.map.depthTexture.name=l.name+`.shadowMap`,f.map.depthTexture.format=M,this.type===1?(f.map.depthTexture.compareFunction=_?518:515,f.map.depthTexture.minFilter=m,f.map.depthTexture.magFilter=m):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=d,f.map.depthTexture.magFilter=d);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let v=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();l.isPointLight!==!0&&f.updateMatrices(l,s);let y=f.camera.layers.mask&0xfffffffe?f.camera.layers:s.layers;for(let t=0;t<v;t++){let i=f.getCamera(t);if(l.isPointLight){let e=f.camera,n=f.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Il.setFromMatrixPosition(l.matrixWorld),e.position.copy(Il),Ll.copy(e.position),Ll.add(Nl[t]),e.up.copy(Pl[t]),e.lookAt(Ll),e.updateMatrixWorld(),n.makeTranslation(-Il.x,-Il.y,-Il.z),Fl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(Fl,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=f.getFrustum(t),T(n,s,i,l,y,this.type)}f.isPointLightShadow!==!0&&this.type===3&&b(f,s),f.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,f)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new ln(i.x,i.y,{format:ie,type:w}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function zl(e,t){function n(){let t=!1,n=new sn,r=null,i=new sn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?N(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ft[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?N(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new B(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),M=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),M=te>=1);let re=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new sn().fromArray(ae),ce=new sn().fromArray(oe);function le(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ue={};ue[e.TEXTURE_2D]=le(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=le(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=le(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=le(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),N(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),N(e.CULL_FACE),_e(0);function N(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(de(e.BLEND),g=!1);else if(g===!1&&(N(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:lt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:lt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:lt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:lt(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):N(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?N(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?de(e.CULL_FACE):(N(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==k&&(M&&e.lineWidth(t),k=t)}function Se(t,n,r){t?(N(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function Ce(t){t?N(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+ee-1),re!==t&&(e.activeTexture(t),re=t)}function Te(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+ee-1:re);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||ue[t]),i.type=t,i.texture=n)}function Ee(){let t=ie[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(e){lt(`WebGLState:`,e)}}function Oe(){try{e.compressedTexImage3D(...arguments)}catch(e){lt(`WebGLState:`,e)}}function ke(){try{e.texSubImage2D(...arguments)}catch(e){lt(`WebGLState:`,e)}}function Ae(){try{e.texSubImage3D(...arguments)}catch(e){lt(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage2D(...arguments)}catch(e){lt(`WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage3D(...arguments)}catch(e){lt(`WebGLState:`,e)}}function Ne(){try{e.texStorage2D(...arguments)}catch(e){lt(`WebGLState:`,e)}}function Pe(){try{e.texStorage3D(...arguments)}catch(e){lt(`WebGLState:`,e)}}function Fe(){try{e.texImage2D(...arguments)}catch(e){lt(`WebGLState:`,e)}}function P(){try{e.texImage3D(...arguments)}catch(e){lt(`WebGLState:`,e)}}function Ie(t){return d[t]===void 0?e.getParameter(t):d[t]}function Le(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Re(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))}function F(t){ce.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ce.copy(t))}function ze(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Be(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},re=null,ie={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new B(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,se.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:N,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:Te,unbindTexture:Ee,compressedTexImage2D:De,compressedTexImage3D:Oe,texImage2D:Fe,texImage3D:P,pixelStorei:Le,getParameter:Ie,updateUBOMapping:ze,uniformBlockBinding:Be,texStorage2D:Ne,texStorage3D:Pe,texSubImage2D:ke,texSubImage3D:Ae,compressedTexSubImage2D:je,compressedTexSubImage3D:Me,scissor:Re,viewport:F,reset:Ve}}function Bl(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new L,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):it(`canvas`)}function D(e,t,n){let r=1,i=Me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Xe:Yt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function re(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ie(e){oe(e.target)}function ae(e){se(e.target)}function oe(e){e.removeEventListener(`dispose`,ie),re(e),ce(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function se(e){e.removeEventListener(`dispose`,ae),re(e),ue(e)}function ce(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&le(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function le(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function ue(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&oe(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let N=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(t,i){let a=r.get(t);if(t.isVideoTexture&&Ae(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function pe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?Se(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let me={[c]:e.REPEAT,[l]:e.CLAMP_TO_EDGE,[u]:e.MIRRORED_REPEAT},he={[d]:e.NEAREST,[f]:e.NEAREST_MIPMAP_NEAREST,[p]:e.NEAREST_MIPMAP_LINEAR,[m]:e.LINEAR,[h]:e.LINEAR_MIPMAP_NEAREST,[g]:e.LINEAR_MIPMAP_LINEAR},ge={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function _e(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&I(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,me[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,me[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,me[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,he[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,he[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ge[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ve(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ie),ne(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=de(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&le(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ye(n.start,r.width,4),c=ye(t.start,r.width,4);n.start<=i+1&&a===c&&ye(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function xe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ve(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Yt.getPrimaries(Yt.workingColorSpace),r=o.colorSpace===``?null:Yt.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=je(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);_e(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=M(o,t);if(o.isDepthTexture)p=ee(o.format===te,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&be(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023){if(r!==null){if(g){if(v){if(o.layerUpdates.size>0){let t=Vo(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v){if(o.layerUpdates.size>0){let i=Vo(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Me(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=Me(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Se(t,o,s){if(o.image.length!==6)return;let c=ve(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Yt.getPrimaries(Yt.workingColorSpace),r=o.colorSpace===``?null:Yt.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=je(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=M(o,h);_e(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=ee(o.format===te,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Me(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ke(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Oe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ke(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);ke(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Te(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?pe(i.depthTexture,0):fe(i.depthTexture,0);let u=c.__webglTexture,d=Oe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ke(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ke(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Te(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Te(i.__webglFramebuffer[0],t,0):Te(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),we(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),we(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let De=[];function Oe(e){return Math.min(i.maxSamples,e.samples)}function ke(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ae(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function je(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Yt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):lt(`WebGLTextures: Unsupported texture color space:`,n)),t}function Me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=N;return e>=i.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=fe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?xe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?xe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=pe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&Ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ee(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ae),ne(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ke(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Oe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),we(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),_e(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),_e(c,a),Ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),_e(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ee(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ke(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),_===!0&&(De.length=0,De.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&De.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,De))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ke,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?se(t):oe(t))}C.clear(),b.clear()}}function Vl(e,t){function n(n,r=``){let i,a=Yt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Hl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ul=`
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

}`,Wl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new oa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Na({vertexShader:Hl,fragmentShader:Ul,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pi(new xa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gl=class extends pt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Wl,g={},v=t.getContextAttributes(),y=null,b=null,x=[],C=[],w=new L,T=null,E=null,O=new go;O.viewport=new sn;let k=new go;k.viewport=new sn;let A=[O,k],j=new wo,ne=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new Hn,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new Hn,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new Hn,x[e]=t),t.getHandSpace()};function ie(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<x.length;e++){let t=C[e];t!==null&&(C[e]=null,x[e].disconnect(t))}ne=null,re=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,N.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,oe),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?te:M,a=v.stencil?D:S);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new ln(d.textureWidth,d.textureHeight,{format:ee,type:_,depthTexture:new ia(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new ln(f.framebufferWidth,f.framebufferHeight,{format:ee,type:_,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),N.setContext(r),N.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=k.near=O.near=t,j.far=k.far=O.far=n,(ne!==j.near||re!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),ne=j.near,re=j.far),j.layers.mask=e.layers.mask|6,O.layers.mask=j.layers.mask&-5,k.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(O.projectionMatrix),j.projectionMatrixInverse.copy(O.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,j,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=_t*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let le=null;function ue(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new go,o.layers.enable(n),o.viewport=new sn,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new oa,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=C[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let N=new Uo;N.setAnimationLoop(ue),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},Kl=new fn,ql=new Wt;ql.set(-1,0,0,0,1,0,0,0,1);function Jl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ka(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Kl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ql),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Yl(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Xl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zl=null;function Ql(){return Zl===null&&(Zl=new Di(Xl,16,16,ie,w),Zl.name=`DFG_LUT`,Zl.minFilter=m,Zl.magFilter=m,Zl.wrapS=l,Zl.wrapT=l,Zl.generateMipmaps=!1,Zl.needsUpdate=!0),Zl}var $l=class{constructor(e={}){let{canvas:t=at(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=_}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([oe,ae,re]),v=new Set([_,S,b,D,T,E]),y=new Uint32Array(4),x=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},O=null,k=null,A=[],j=[],ee=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,te=!1,ne=null,ie=null,se=null,ce=null;this._outputColorSpace=Je;let le=0,ue=0,N=null,de=-1,fe=null,pe=new sn,me=new sn,he=null,ge=new B(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new sn(0,0,ve,ye),we=new sn(0,0,ve,ye),Te=!1,Ee=new Ui,De=new Gi,Oe=!1,ke=!1,Ae=new fn,je=new z,Me=new sn,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Fe(){return N===null?be:1}let P=n;function Ie(e,n){return t.getContext(e,n)}let Le,Re,F,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Ye,Xe,Ze,Qe,$e,et,nt,rt,it,ot,ct;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,pt,!1),t.addEventListener(`webglcontextrestored`,mt,!1),t.addEventListener(`webglcontextcreationerror`,ht,!1),P===null){let t=`webgl2`;if(P=Ie(t,e),P===null)throw Ie(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ut()}catch(e){throw t.removeEventListener(`webglcontextlost`,pt,!1),t.removeEventListener(`webglcontextrestored`,mt,!1),t.removeEventListener(`webglcontextcreationerror`,ht,!1),lt(`WebGLRenderer: `+e.message),e}function ut(){Le=new ys(P),Le.init(),it=new Vl(P,Le),Re=new $o(P,Le,e,it),F=new zl(P,Le),Re.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),ie=P.createFramebuffer(),se=P.createFramebuffer(),ce=P.createFramebuffer(),ze=new Ss(P),Be=new yl,Ve=new Bl(P,Le,F,Be,Re,it,ze),He=new vs(M),Ue=new Wo(P),ot=new Zo(P,Ue),We=new bs(P,Ue,ze,ot),Ge=new ws(P,We,Ue,ot,ze),et=new Cs(P,Re,Ve),Ze=new es(Be),Ke=new vl(M,He,Le,Re,ot,Ze),qe=new Jl(M,Be),Ye=new Cl,Xe=new Al(Le),$e=new Xo(M,He,F,Ge,p,s),Qe=new Rl(M,Ge,Re),ct=new Yl(P,ze,Re,F),nt=new Qo(P,Le,ze),rt=new xs(P,Le,ze),ze.programs=Ke.programs,M.capabilities=Re,M.extensions=Le,M.properties=Be,M.renderLists=Ye,M.shadowMap=Qe,M.state=F,M.info=ze}m!==1009&&(ee=new Es(m,t.width,t.height,o,r,i));let ft=new Gl(M,P);this.xr=ft,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){ft.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)lt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ee.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.viewport(pe.copy(Ce).multiplyScalar(Fe()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),F.scissor(me.copy(we).multiplyScalar(Fe()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){F.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=v.has(e),n=$e.getClearColor(),r=$e.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,P.clearBufferuiv(P.COLOR,0,y)):(x[0]=i,x[1]=a,x[2]=o,x[3]=r,P.clearBufferiv(P.COLOR,0,x))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ne=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pt,!1),t.removeEventListener(`webglcontextrestored`,mt,!1),t.removeEventListener(`webglcontextcreationerror`,ht,!1),$e.dispose(),Ye.dispose(),Xe.dispose(),Ve.dispose(),Be.dispose(),He.dispose(),Ge.dispose(),We.dispose(),ot.dispose(),ct.dispose(),Ke.dispose(),ft.dispose(),ft.removeEventListener(`sessionstart`,St),ft.removeEventListener(`sessionend`,Ct),wt.stop()};function pt(e){e.preventDefault(),st(`WebGLRenderer: Context Lost.`),te=!0}function mt(){st(`WebGLRenderer: Context Restored.`),te=!1;let e=ze.autoReset,t=Qe.enabled,n=Qe.autoUpdate,r=Qe.needsUpdate,i=Qe.type;ut(),ze.autoReset=e,Qe.enabled=t,Qe.autoUpdate=n,Qe.needsUpdate=r,Qe.type=i}function ht(e){lt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gt(e){let t=e.target;t.removeEventListener(`dispose`,gt),_t(t)}function _t(e){vt(e),Be.remove(e)}function vt(e){let t=Be.get(e).programs;t!==void 0&&(t.forEach(function(e){Ke.releaseProgram(e)}),e.isShaderMaterial&&Ke.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ne);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ft(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=We.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ot.setup(i,r,s,n,c);let h,g=nt;if(c!==null&&(h=Ue.get(c),g=rt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*Fe()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*Fe()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Le.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ue.get(c).bytesPerElement:1,o=Be.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function yt(e,t,n,r){ne!==null&&e.isNodeMaterial&&ne.setObject(r,e),Oe===!0&&Ze.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,jt(e,t,r),e.side=0,e.needsUpdate=!0,jt(e,t,r),e.side=2):jt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ne!==null&&ne.renderStart(e,t,n),k=Xe.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),ne!==null&&ne.updateLights(k.state.lightsArray),ke=this.localClippingEnabled,Oe=Ze.init(this.clippingPlanes,ke),Oe===!0&&Ze.setGlobalState(this.clippingPlanes,t),ne!==null&&Qe.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];yt(o,n,t,e),r.add(o)}else yt(i,n,t,e),r.add(i)}}),k=j.pop(),ne!==null&&ne.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Be.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Le.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let bt=null;function xt(e){bt&&bt(e)}function St(){wt.stop()}function Ct(){wt.start()}let wt=new Uo;wt.setAnimationLoop(xt),typeof self<`u`&&wt.setContext(self),this.setAnimationLoop=function(e){bt=e,ft.setAnimationLoop(e),e===null?wt.stop():wt.start()},ft.addEventListener(`sessionstart`,St),ft.addEventListener(`sessionend`,Ct),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){lt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;ne!==null&&ne.renderStart(e,t);let n=ft.enabled===!0&&ft.isPresenting===!0,r=ee!==null&&(N===null||n)&&ee.begin(M,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ee===null||ee.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(t),t=ft.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,N),k=Xe.get(e,j.length),k.init(t),k.state.textureUnits=Ve.getTextureUnits(),j.push(k),Ae.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?De.setFromArrayCamera(t):Ee.setFromProjectionMatrix(Ae,tt,t.reversedDepth),ke=this.localClippingEnabled,Oe=Ze.init(this.clippingPlanes,ke),O=Ye.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&Tt(e,t,-1/0,M.sortObjects)}Tt(e,t,0,M.sortObjects),O.finish(),ne!==null&&ne.updateLights(k.state.lightsArray),M.sortObjects===!0&&O.sort(xe,Se),Pe=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Pe&&$e.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Oe===!0&&Ze.beginShadows();let i=k.state.shadowsArray;if(Qe.render(i,e,t),Oe===!0&&Ze.endShadows(),(r&&ee.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Dt(n,r,e,i[t]);Pe&&$e.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Et(O,e,n,n.viewport)}}else r.length>0&&Dt(n,r,e,t),Pe&&$e.render(e),Et(O,e,t)}N!==null&&ue===0&&(Ve.updateMultisampleRenderTarget(N),Ve.updateRenderTargetMipmap(N)),r&&ee.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),ot.resetDefaultState(),de=-1,fe=null,j.pop(),j.length>0?(k=j[j.length-1],Ve.setTextureUnits(k.state.textureUnits),Oe===!0&&Ze.setGlobalState(M.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,ne!==null&&ne.renderEnd()};function Tt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ae);let i=Ge.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Me.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ge.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Me.copy(e.boundingSphere.center)),Me.applyMatrix4(e.matrixWorld).applyMatrix4(Ae)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Me.z,s,t)}}else a.visible&&O.push(e,i,a,n,Me.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Tt(i[e],t,n,r)}function Et(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Oe===!0&&Ze.setGlobalState(M.clippingPlanes,n),r&&F.viewport(pe.copy(r)),i.length>0&&Ot(i,t,n),a.length>0&&Ot(a,t,n),o.length>0&&Ot(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Dt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Le.has(`EXT_color_buffer_half_float`)||Le.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new ln(1,1,{generateMipmaps:!0,type:e?w:_,minFilter:g,samples:Math.max(4,Re.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(ge),_e=M.getClearAlpha(),_e<1&&M.setClearColor(0xffffff,.5),M.clear(),Pe&&$e.render(n);let u=M.toneMapping;M.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Oe===!0&&Ze.setGlobalState(M.clippingPlanes,r),Ot(e,n,r),Ve.updateMultisampleRenderTarget(a),Ve.updateRenderTargetMipmap(a),Le.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,kt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ve.updateMultisampleRenderTarget(a),Ve.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,l),M.setClearColor(ge,_e),d!==void 0&&(r.viewport=d),M.toneMapping=u}function Ot(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&kt(o,t,n,s,l,c)}}function kt(e,t,n,r,i,a){ne!==null&&i.isNodeMaterial&&ne.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function At(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function jt(e,t,n){t.isScene!==!0&&(t=Ne);let r=Be.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Ke.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Ke.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=He.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Pt(e,s),d}else s.uniforms=Ke.getUniforms(e),ne!==null&&e.isNodeMaterial&&ne.build(e,n,s),e.onBeforeCompile(s,M),d=Ke.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ze.uniform),Pt(e,s),r.needsLights=Lt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=At(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Mt(e,t,n,r,i){let a=Be.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=jt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Nt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Fc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Pt(e,t){let n=Be.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ft(e,t,n,r,i){t.isScene!==!0&&(t=Ne),Ve.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Yt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=He.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Be.get(r),y=k.state.lights;if(Oe===!0&&(ke===!0||e!==fe)){let t=e===fe&&r.id===de;Ze.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ze.numPlanes||v.numIntersection!==Ze.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===At(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Mt(r,t,i,s,h):jt(r,t,i),ne&&r.isNodeMaterial&&ne.onUpdateProgram(r,S,v));let w=!1,T=!1,E=!1,D=S.getUniforms(),O=v.uniforms;if(F.useProgram(S.program)&&(w=!0,T=!0,E=!0),r.id!==de&&(de=r.id,T=!0),w||fe!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(P,`projectionMatrix`,e.projectionMatrix),D.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(P,je.setFromMatrixPosition(e.matrixWorld)),Re.logarithmicDepthBuffer&&D.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,T=!0,E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&D.setValue(P,`sunShadowMap`,y.state.sunShadowMap,Ve),y.state.directionalShadowMap.length>0&&D.setValue(P,`directionalShadowMap`,y.state.directionalShadowMap,Ve),y.state.spotShadowMap.length>0&&D.setValue(P,`spotShadowMap`,y.state.spotShadowMap,Ve),y.state.pointShadowMap.length>0&&D.setValue(P,`pointShadowMap`,y.state.pointShadowMap,Ve)),i.isSkinnedMesh){D.setOptional(P,i,`bindMatrix`),D.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(P,`boneTexture`,e.boneTexture,Ve))}i.isBatchedMesh&&(D.setOptional(P,i,`batchingTexture`),D.setValue(P,`batchingTexture`,i._matricesTexture,Ve),D.setOptional(P,i,`batchingIdTexture`),D.setValue(P,`batchingIdTexture`,i._indirectTexture,Ve),D.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(P,`batchingColorTexture`,i._colorsTexture,Ve));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&et.update(i,n,S),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Ql()),T){if(D.setValue(P,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&It(O,E),a&&r.fog===!0&&qe.refreshFogUniforms(O,a),qe.refreshMaterialUniforms(O,r,be,ye,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=C,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Fc.upload(P,Nt(v),O,Ve)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Fc.upload(P,Nt(v),O,Ve),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(P,`center`,i.center),D.setValue(P,`modelViewMatrix`,i.modelViewMatrix),D.setValue(P,`normalMatrix`,i.normalMatrix),D.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ct.update(n,S),ct.bind(n,S)}}return S}function It(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Lt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=Be.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Be.get(e.texture).__webglTexture=t,Be.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Be.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=Be.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,F.viewport(pe),F.scissor(me),F.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)Ve.setupRenderTarget(e);else if(o.__hasExternalTextures)Ve.rebindTextures(e,Be.get(e.texture).__webglTexture,Be.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Be.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ve.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Be.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ve.useMultisampledRTT(e)===!1?Be.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).floor(),me.copy(we).multiplyScalar(be).floor(),he=Te;if(n!==0&&(r=ie),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(pe),F.scissor(me),F.setScissorTest(he),i){let r=Be.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Be.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Be.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}de=-1};function Rt(e){let t=Be.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Re.textureFormatReadable(e.format),t.__typeReadable=Re.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){lt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Be.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=Rt(o);if(u.__formatReadable===!1){lt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){lt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,it.convert(c),it.convert(l),a)}finally{let e=N===null?null:Be.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Be.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=Rt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,it.convert(l),it.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=N===null?null:Be.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await dt(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ve.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=it.convert(t.format),_=it.convert(t.type),v;t.isData3DTexture?(Ve.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ve.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(Ve.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Be.get(e),r=Be.get(t),h=Be.get(n.__renderTarget),g=Be.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Be.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Be.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Be.has(e)){let n=Be.get(e),r=Be.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,se),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){Be.get(e).__webglFramebuffer===void 0&&Ve.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ve.setTextureCube(e,0):e.isData3DTexture?Ve.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ve.setTexture2DArray(e,0):Ve.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){le=0,ue=0,N=null,F.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return tt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Yt._getUnpackColorSpace()}},eu={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},tu=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},nu=new _o(-1,1,1,-1,0,1),ru=new class extends Ur{constructor(){super(),this.setAttribute(`position`,new jr([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new jr([0,2,0,0,2,0],2))}},iu=class{constructor(e){this._mesh=new pi(ru,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,nu)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},au=class extends tu{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Na?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Aa.clone(e.uniforms),this.material=new Na({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new iu(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},ou=class extends tu{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},su=class extends tu{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},cu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new L);this._width=n.width,this._height=n.height,t=new ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:w}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new au(eu),this.copyPass.material.blending=0,this.timer=new To}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}ou!==void 0&&(r instanceof ou?n=!0:r instanceof su&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new L);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},lu=class extends tu{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new B}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},uu={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new B(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},du=class e extends tu{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new L(256,256):new L(e.x,e.y),this.clearColor=new B(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ln(i,a,{type:w,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new ln(i,a,{type:w,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new ln(i,a,{type:w,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=uu;this.highPassUniforms=Aa.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Na({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new L(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Aa.clone(eu.uniforms),this.blendMaterial=new Na({uniforms:this.copyUniforms,vertexShader:eu.vertexShader,fragmentShader:eu.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new B,this._oldClearAlpha=1,this._basic=new ti,this._fsQuad=new iu(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new L(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new Na({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new L(.5,.5)},direction:{value:new L(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Na({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};du.BlurDirectionX=new L(1,0),du.BlurDirectionY=new L(0,1);var fu={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},pu=class extends tu{constructor(){super(),this.isOutputPass=!0,this.uniforms=Aa.clone(fu.uniforms),this.material=new Pa({name:fu.name,uniforms:this.uniforms,vertexShader:fu.vertexShader,fragmentShader:fu.fragmentShader}),this._fsQuad=new iu(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Yt.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},mu={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVignette:{value:.35},uSat:{value:1.12},uContrast:{value:1.04},uExposure:{value:1},uTint:{value:new B(1,1,1)},uLift:{value:new B(0,0,0)},uCA:{value:0},uRadial:{value:0},uCenter:{value:new L(.5,.5)},uWitch:{value:0},uFlash:{value:0},uFlashColor:{value:new B(1,1,1)},uInvert:{value:0},uAspect:{value:1.6},uFade:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime, uVignette, uSat, uContrast, uExposure, uCA, uRadial, uWitch, uFlash, uInvert, uAspect, uFade;
    uniform vec3 uTint, uLift, uFlashColor;
    uniform vec2 uCenter;
    varying vec2 vUv;

    vec3 sampleCA(vec2 uv, float ca) {
      vec2 d = (uv - 0.5) * ca;
      return vec3(texture2D(tDiffuse, uv + d).r, texture2D(tDiffuse, uv).g, texture2D(tDiffuse, uv - d).b);
    }
    float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }

    void main() {
      vec2 uv = vUv;
      vec3 col;
      if (uRadial > 0.001) {
        vec2 dir = uv - uCenter;
        col = vec3(0.0);
        float tot = 0.0;
        for (int i = 0; i < 10; i++) {
          float t = float(i) / 9.0;
          float w = 1.0 - t * 0.6;
          col += sampleCA(uv - dir * t * uRadial * 0.12, uCA) * w;
          tot += w;
        }
        col /= tot;
      } else {
        col = sampleCA(uv, uCA);
      }

      col *= uExposure;
      // witch time: cool desaturated world with violet edges
      if (uWitch > 0.001) {
        float l = luma(col);
        vec3 w = mix(vec3(l), col, 0.35) * vec3(0.78, 0.85, 1.15);
        vec2 q = (uv - 0.5) * vec2(uAspect, 1.0);
        float r = length(q);
        float ring = smoothstep(0.55, 1.0, r + 0.03 * sin(uTime * 3.0 + atan(q.y, q.x) * 6.0));
        w += vec3(0.35, 0.18, 0.6) * ring * 0.8;
        col = mix(col, w, uWitch);
      }
      col *= uTint;
      col += uLift;
      // soft shoulder to keep bright VFX from clipping harshly
      col = col / (1.0 + max(col - 0.85, 0.0) * 0.55);
      float l = luma(col);
      col = mix(vec3(l), col, uSat);
      col = (col - 0.5) * uContrast + 0.5;
      col = max(col, 0.0);

      vec2 q = (uv - 0.5) * vec2(uAspect, 1.0);
      float vig = 1.0 - uVignette * smoothstep(0.35, 1.05, length(q));
      col *= vig;

      col = mix(col, uFlashColor, uFlash);
      col = mix(col, vec3(1.0) - col, uInvert);
      col = mix(col, vec3(0.0), uFade);
      gl_FragColor = vec4(col, 1.0);
    }
  `},hu=class{renderer;composer;renderPass;bloom;final;u;constructor(e,t,n){this.renderer=e;let r=e.getDrawingBufferSize(new L),i=new ln(r.x,r.y,{type:w,samples:4});this.composer=new cu(e,i),this.renderPass=new lu(t,n),this.composer.addPass(this.renderPass),this.bloom=new du(new L(r.x,r.y),.6,.45,1),this.composer.addPass(this.bloom),this.final=new au(mu),this.composer.addPass(this.final),this.composer.addPass(new pu),this.u=this.final.uniforms}setScene(e,t){this.renderPass.scene=e,this.renderPass.camera=t}setSize(e,t){this.composer.setSize(e,t),this.u.uAspect.value=e/t}render(e){this.u.uTime.value+=e,this.composer.render(e)}},gu={uLightDir:{value:new z(.4,.8,.35).normalize()},uLightColor:{value:new B(1,.97,.94)},uSky:{value:new B(.45,.5,.7)},uGround:{value:new B(.25,.22,.28)},uAmbientAmt:{value:.22},uShade:{value:new B(.62,.6,.8)},uSkinShade:{value:new B(.93,.72,.74)},uRimColor:{value:new B(.75,.85,1)},uRimStrength:{value:.55},uShadowAmt:{value:.85},uScreenH:{value:1080},uTime:{value:0}},_u=`
#include <common>
#include <skinning_pars_vertex>
#include <fog_pars_vertex>
#include <shadowmap_pars_vertex>
#include <color_pars_vertex>
attribute vec4 params;
attribute vec4 params2;
varying vec3 vNormalW;
varying vec3 vPosW;
varying vec2 vUv;
varying vec4 vParams;
varying vec4 vParams2;
varying vec3 vNormalV;
uniform float uWind;
uniform float uTime;
void main() {
  vUv = uv;
  vParams = params;
  vParams2 = params2;
  #include <color_vertex>
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <defaultnormal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  #ifdef USE_WIND
    // simple foliage sway: displacement scales with local height (params2.y)
    vec4 wpos0 = modelMatrix * vec4(transformed, 1.0);
    #ifdef USE_INSTANCING
      wpos0 = modelMatrix * instanceMatrix * vec4(transformed, 1.0);
    #endif
    float sw = params2.y * uWind;
    transformed.x += sin(uTime * 1.7 + wpos0.x * 0.35 + wpos0.z * 0.21) * sw;
    transformed.z += cos(uTime * 1.3 + wpos0.z * 0.31) * sw * 0.6;
  #endif
  #include <project_vertex>
  #include <worldpos_vertex>
  #include <shadowmap_vertex>
  #include <fog_vertex>
  vec4 wp = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    wp = instanceMatrix * wp;
  #endif
  vPosW = (modelMatrix * wp).xyz;
  vNormalW = normalize((vec4(transformedNormal, 0.0) * viewMatrix).xyz);
  vNormalV = normalize(transformedNormal);
}
`,vu=`
#include <common>
#include <packing>
#include <color_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>

uniform vec3 uColor;
uniform sampler2D uMap;
uniform float uUseMap;
uniform vec2 uMapRepeat;
uniform vec2 uMapOffset;
uniform vec3 uEmissive;
uniform float uEmissiveBoost;
uniform float uOpacity;
uniform float uFlash;
uniform vec3 uFlashColor;
uniform float uThreshold;
uniform float uSoft;
uniform float uDissolve;
uniform vec3 uDissolveColor;
uniform float uUnlit;
uniform float uFrozen;
uniform float uDither;

uniform vec3 uLightDir;
uniform vec3 uLightColor;
uniform vec3 uSky;
uniform vec3 uGround;
uniform float uAmbientAmt;
uniform vec3 uShade;
uniform vec3 uSkinShade;
uniform vec3 uRimColor;
uniform float uRimStrength;
uniform float uShadowAmt;
uniform float uTime;

varying vec3 vNormalW;
varying vec3 vPosW;
varying vec2 vUv;
varying vec4 vParams;
varying vec4 vParams2;
varying vec3 vNormalV;

float hash3(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

void main() {
  vec3 base = uColor;
  #ifdef USE_COLOR
    base *= vColor.rgb;
  #endif
  float alpha = uOpacity;
  if (uUseMap > 0.5) {
    vec4 tx = texture2D(uMap, vUv * uMapRepeat + uMapOffset);
    #ifdef MAP_OVERLAY
      float fm = clamp(vParams2.z, 0.0, 1.0);
      base = mix(base, tx.rgb, tx.a * fm * fm);
    #else
      base *= tx.rgb;
      alpha *= tx.a;
    #endif
  }
  #ifdef USE_ALPHATEST
    if (alpha < 0.5) discard;
  #endif

  if (uDither > 0.0) {
    vec2 q = floor(gl_FragCoord.xy * 0.5);
    float d = fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453);
    if (d < uDither) discard;
  }
  if (uDissolve > 0.0) {
    float n = hash3(floor(vPosW * 22.0));
    float edge = n - uDissolve;
    if (edge < 0.0) discard;
    if (edge < 0.08) { gl_FragColor = vec4(uDissolveColor * 3.0, 1.0); return; }
  }

  vec3 N = normalize(vNormalW);
  #ifdef DOUBLE_SIDED
    N = gl_FrontFacing ? N : -N;
  #endif
  vec3 V = normalize(cameraPosition - vPosW);
  float ndl = dot(N, uLightDir);
  float sh = 1.0;
  #ifdef USE_SHADOWMAP
    sh = getShadowMask();
  #endif
  float lit = smoothstep(uThreshold - uSoft, uThreshold + uSoft, ndl);
  lit = min(lit, mix(1.0, sh, uShadowAmt));

  vec3 shadeTint = mix(uShade, uSkinShade, vParams.z);
  vec3 col = base * mix(shadeTint, vec3(1.0), lit) * uLightColor * (1.0 - uAmbientAmt * 0.6);
  col += base * mix(uGround, uSky, N.y * 0.5 + 0.5) * uAmbientAmt;

  // hair angel-ring highlight
  if (vParams.y > 0.01) {
    float jag = sin(vPosW.x * 140.0 + vPosW.z * 90.0) * 0.035 + sin(vPosW.x * 37.0) * 0.03;
    float ny = vNormalV.y + jag;
    float band = smoothstep(0.42, 0.47, ny) * (1.0 - smoothstep(0.62, 0.67, ny));
    band *= smoothstep(0.1, 0.35, dot(N, V));
    col += (base * 0.9 + vec3(0.12, 0.12, 0.16)) * band * vParams.y * (0.5 + 0.5 * lit);
  }

  // metal / glint spec
  if (vParams2.x > 0.01) {
    vec3 H = normalize(uLightDir + V);
    float sp = smoothstep(0.93, 0.95, dot(N, H));
    col += vec3(1.0) * sp * vParams2.x;
  }

  // crisp rim light
  float fres = 1.0 - max(dot(N, V), 0.0);
  float rim = smoothstep(0.62, 0.7, fres) * uRimStrength * vParams.w;
  col += uRimColor * rim * (0.35 + 0.65 * lit) * (0.6 + 0.4 * base);

  // keep non-emissive surfaces below the bloom threshold
  col = min(col, vec3(0.96));
  // emissive vertex regions glow with their own colour
  col = mix(col, base * uEmissiveBoost, vParams.x);
  col = mix(col, base, uUnlit);
  col += uEmissive;

  if (uFrozen > 0.0) {
    float f = smoothstep(0.3, 0.9, fres);
    col = mix(col, vec3(0.55, 0.8, 1.0) * (0.8 + f * 1.6), uFrozen * 0.65);
  }
  col = mix(col, uFlashColor, uFlash);

  gl_FragColor = vec4(col, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`;function yu(e={}){let t={};e.side===2&&(t.DOUBLE_SIDED=``),e.alphaTest&&(t.USE_ALPHATEST=``),e.mapOverlay&&(t.MAP_OVERLAY=``),e.wind&&(t.USE_WIND=``);let n=Aa.merge([V.lights,V.fog]);return Object.assign(n,gu,{uColor:{value:new B(e.color??0xffffff)},uMap:{value:e.map??null},uUseMap:{value:+!!e.map},uMapRepeat:{value:new L(1,1)},uMapOffset:{value:new L(0,0)},uEmissive:{value:new B(e.emissive??0)},uEmissiveBoost:{value:e.emissiveBoost??1.6},uOpacity:{value:e.opacity??1},uFlash:{value:0},uFlashColor:{value:new B(1,1,1)},uThreshold:{value:e.threshold??.08},uSoft:{value:e.soft??.03},uDissolve:{value:0},uDissolveColor:{value:new B(.6,.85,1)},uUnlit:{value:e.unlit??0},uFrozen:{value:0},uDither:{value:0},uWind:{value:e.wind??0}}),new Na({uniforms:n,vertexShader:_u,fragmentShader:vu,lights:!0,fog:!0,vertexColors:e.vertexColors??!1,transparent:e.transparent??!1,side:e.side??0,defines:t,depthWrite:e.depthWrite??!0})}var bu=`
#include <common>
#include <skinning_pars_vertex>
#include <fog_pars_vertex>
#include <color_pars_vertex>
attribute vec3 smoothNormal;
attribute vec4 params2;
uniform float uWidth;
uniform float uScreenH;
#ifdef USE_WIND
uniform float uWind;
uniform float uTime;
#endif
void main() {
  #include <color_vertex>
  vec3 objectNormal = smoothNormal;
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <defaultnormal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  #ifdef USE_WIND
    vec4 wpos0 = modelMatrix * vec4(transformed, 1.0);
    #ifdef USE_INSTANCING
      wpos0 = modelMatrix * instanceMatrix * vec4(transformed, 1.0);
    #endif
    float sw = params2.y * uWind;
    transformed.x += sin(uTime * 1.7 + wpos0.x * 0.35 + wpos0.z * 0.21) * sw;
    transformed.z += cos(uTime * 1.3 + wpos0.z * 0.31) * sw * 0.6;
  #endif
  #include <project_vertex>
  vec3 nv = normalize(transformedNormal);
  float dist = max(-mvPosition.z, 0.1);
  float px = uWidth * params2.w * clamp(5.5 / dist, 0.45, 1.25);
  float off = px * 2.0 * dist / (projectionMatrix[1][1] * uScreenH);
  mvPosition.xyz += vec3(nv.xy, nv.z * 0.3) * off;
  mvPosition.z -= off * 0.6;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}
`,xu=`
#include <common>
#include <color_pars_fragment>
#include <fog_pars_fragment>
uniform vec3 uOutline;
uniform float uTintAmt;
uniform float uOpacity;
uniform float uDissolve;
uniform float uDither;
void main() {
  if (uDissolve > 0.0 || uDither > 0.3) discard;
  vec3 c = uOutline;
  #ifdef USE_COLOR
    c = mix(uOutline, vColor.rgb * uOutline * 2.2, uTintAmt);
  #endif
  gl_FragColor = vec4(c, uOpacity);
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`;function Su(e=2.2,t=1906214,n=!1,r=.6,i=0){let a=Aa.merge([V.fog]);Object.assign(a,{uWidth:{value:e},uOutline:{value:new B(t)},uTintAmt:{value:r},uOpacity:{value:1},uDissolve:{value:0},uDither:{value:0},uScreenH:gu.uScreenH,uTime:gu.uTime,uWind:{value:i}});let o={};return i&&(o.USE_WIND=``),new Na({uniforms:a,vertexShader:bu,fragmentShader:xu,side:1,fog:!0,vertexColors:n,defines:o})}function Cu(e){let t=e.getAttribute(`position`),n=e.getAttribute(`normal`);n||=(e.computeVertexNormals(),e.getAttribute(`normal`));let r=new Map,i=e=>`${Math.round(t.getX(e)*1e4)},${Math.round(t.getY(e)*1e4)},${Math.round(t.getZ(e)*1e4)}`,a=new z;for(let e=0;e<t.count;e++){let t=i(e);a.fromBufferAttribute(n,e);let o=r.get(t);o?o.add(a):r.set(t,a.clone())}let o=new Float32Array(t.count*3);for(let e=0;e<t.count;e++){let t=r.get(i(e)),n=t.length()||1;o[e*3]=t.x/n,o[e*3+1]=t.y/n,o[e*3+2]=t.z/n}e.setAttribute(`smoothNormal`,new Or(o,3))}function wu(e){let t=e.getAttribute(`position`).count;if(!e.getAttribute(`params`)){let n=new Float32Array(t*4);for(let e=0;e<t;e++)n[e*4+3]=1;e.setAttribute(`params`,new Or(n,4))}if(!e.getAttribute(`params2`)){let n=new Float32Array(t*4);for(let e=0;e<t;e++)n[e*4+3]=1;e.setAttribute(`params2`,new Or(n,4))}e.getAttribute(`uv`)||e.setAttribute(`uv`,new Or(new Float32Array(t*2),2)),e.getAttribute(`normal`)||e.computeVertexNormals()}function Tu(e,t,n=2.2,r=1906214){wu(e);let i=new pi(e,t);return n&&Eu(i,n,r),i}function Eu(e,t=2.2,n=1906214,r=.6){let i=e.geometry;wu(i),i.getAttribute(`smoothNormal`)||Cu(i);let a=e.material.uniforms?.uWind?.value??0,o=Su(t,n,!!i.getAttribute(`color`),r,a),s;if(e.isSkinnedMesh){let t=e,n=new Ti(i,o);n.bind(t.skeleton,t.bindMatrix),n.bindMode=t.bindMode,s=n}else if(e.isInstancedMesh){let t=e,n=new zi(i,o,t.count);n.instanceMatrix=t.instanceMatrix,s=n}else s=new pi(i,o);return s.name=`outline`,s.castShadow=!1,s.receiveShadow=!1,s.frustumCulled=e.frustumCulled,s.userData.isOutline=!0,e.add(s),e.userData.outline=s,s}function Du(e){let t=[],n=[];return e.traverse(e=>{let r=e.material;r&&r.uniforms&&(e.userData.isOutline?n.push(r):r.uniforms.uFlash&&t.push(r))}),{toon:t,outline:n}}var Ou=new class{real=0;hitstop=0;hitstopScale=.03;slowmo=0;slowmoScale=1;witch=0;witchMax=3.2;witchScale=.12;paused=!1;world=1;player=1;witchFx=0;addHitstop(e){this.hitstop=Math.max(this.hitstop,e)}addSlowmo(e,t){this.slowmo=Math.max(this.slowmo,e),this.slowmoScale=Math.min(this.slowmoScale,t)}startWitch(e=this.witchMax){this.witch=e}stopWitch(){this.witch=0}update(e){if(this.real+=e,this.paused){this.world=0,this.player=0;return}let t=1;this.hitstop>0&&(this.hitstop-=e,t=this.hitstopScale),this.slowmo>0&&(this.slowmo-=e,t*=this.slowmoScale,this.slowmo<=0&&(this.slowmoScale=1));let n=1;this.witch>0&&(this.witch-=e*t,n=this.witchScale);let r=+(this.witch>0);this.witchFx+=(r-this.witchFx)*Math.min(1,e*(r?10:4)),this.player=t,this.world=t*n}reset(){this.hitstop=0,this.slowmo=0,this.slowmoScale=1,this.witch=0,this.witchFx=0,this.paused=!1,this.world=this.player=1}},ku=class{canvas;renderer;post;screen=null;width=1;height=1;pixelRatio=1;fps=60;last=performance.now();frameTimes=[];blank=new Yn;blankCam=new go;onFrame=null;constructor(e){this.canvas=e,this.renderer=new $l({canvas:e,antialias:!1,powerPreference:`high-performance`}),this.renderer.outputColorSpace=Je,this.renderer.toneMapping=0,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.pixelRatio=Math.min(window.devicePixelRatio||1,r.dprCap),this.renderer.setPixelRatio(this.pixelRatio),this.post=new hu(this.renderer,this.blank,this.blankCam),window.addEventListener(`resize`,()=>this.resize()),this.resize()}setQuality(e){this.pixelRatio=e===`high`?Math.min(window.devicePixelRatio||1,1.5):1,this.renderer.setPixelRatio(this.pixelRatio),this.resize()}resize(){let e=window.innerWidth,t=window.innerHeight;this.width=e,this.height=t,this.renderer.setSize(e,t,!1),this.canvas.style.width=e+`px`,this.canvas.style.height=t+`px`,this.post.setSize(e,t),gu.uScreenH.value=t*this.pixelRatio,this.screen&&(this.screen.camera.aspect=e/t,this.screen.camera.updateProjectionMatrix(),this.screen.onResize?.(e,t))}setScreen(e){this.screen?.dispose?.(),this.screen=e,this.post.setScene(e.scene,e.camera),e.camera.aspect=this.width/this.height,e.camera.updateProjectionMatrix(),e.onResize?.(this.width,this.height)}frame(e,t=!0){this.frameTimes.push(e),this.frameTimes.length>60&&this.frameTimes.shift(),this.fps=this.frameTimes.length/this.frameTimes.reduce((e,t)=>e+t,0),Ou.update(e),gu.uTime.value+=e*Ou.world,this.onFrame?.(e);let n=this.screen;n&&(n.update(e*Ou.world,e),t&&(this.post.render(e),n.afterRender?.(e)))}step(e=1,t=1/60,n=1){for(let r=0;r<e;r++)this.frame(t,r===e-1||r%n===0)}start(){let e=()=>{requestAnimationFrame(e);let t=performance.now(),n=(t-this.last)/1e3;this.last=t,n>.1&&(n=.1),this.manual||(this.frame(n),this.adapt(n))};requestAnimationFrame(e)}slowT=0;adapt(e){document.hidden||this.pixelRatio<=1||(e>1/48&&e<.09?this.slowT+=e:this.slowT=Math.max(0,this.slowT-e*.5),this.slowT>2.5&&(this.pixelRatio=1,this.renderer.setPixelRatio(1),this.resize(),this.slowT=0))}manual=!1},Au={KeyJ:`attack`,ShiftLeft:`dodge`,ShiftRight:`dodge`,Space:`dodge`,KeyK:`dodge`,KeyE:`skill`,KeyU:`skill`,KeyQ:`ult`,KeyI:`ult`,Tab:`swap`,KeyF:`swap`,KeyL:`swap`,Escape:`pause`,KeyP:`pause`,Enter:`confirm`,Backspace:`back`},ju=class{canvas;down=new Set;pressedKeys=new Set;actDown=new Map;actPressed=new Set;actReleased=new Set;held=new Map;mouseDX=0;mouseDY=0;locked=!1;enabled=!0;touchLook(e,t){this.mouseDX+=e*1.7,this.mouseDY+=t*1.2}virtual={x:0,y:0,active:!1};padPrev=[];lastDevice=`kb`;constructor(e){this.canvas=e,window.addEventListener(`keydown`,e=>{if((e.code===`Tab`||e.code===`Space`)&&e.preventDefault(),e.repeat)return;this.down.add(e.code),this.pressedKeys.add(e.code);let t=Au[e.code];t&&this.press(t),this.lastDevice=`kb`}),window.addEventListener(`keyup`,e=>{this.down.delete(e.code);let t=Au[e.code];t&&this.release(t)}),window.addEventListener(`blur`,()=>{this.down.clear();for(let e of[...this.actDown.keys()])this.release(e)}),e.addEventListener(`mousedown`,e=>{e.button===0&&this.press(`attack`),e.button===2&&this.press(`dodge`)}),window.addEventListener(`mouseup`,e=>{e.button===0&&this.release(`attack`),e.button===2&&this.release(`dodge`)}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`mousemove`,e=>{this.locked&&(this.mouseDX+=e.movementX,this.mouseDY+=e.movementY)}),document.addEventListener(`pointerlockchange`,()=>{this.locked=document.pointerLockElement===e})}requestLock(){if(!this.locked&&this.canvas.requestPointerLock)try{let e=this.canvas.requestPointerLock();e&&typeof e.catch==`function`&&e.catch(()=>{})}catch{}}exitLock(){this.locked&&document.exitPointerLock()}press(e){this.actDown.get(e)||(this.actDown.set(e,!0),this.actPressed.add(e),this.held.set(e,0))}release(e){this.actDown.get(e)&&(this.actDown.set(e,!1),this.actReleased.add(e))}isDown(e){return this.enabled&&!!this.actDown.get(e)}pressed(e){return this.enabled&&this.actPressed.has(e)}released(e){return this.enabled&&this.actReleased.has(e)}heldTime(e){return this.held.get(e)??0}keyPressed(e){return this.pressedKeys.has(e)}axis(){if(this.virtual.active)return{x:this.virtual.x,y:this.virtual.y};if(!this.enabled)return{x:0,y:0};let e=0,t=0;(this.down.has(`KeyW`)||this.down.has(`ArrowUp`))&&(t+=1),(this.down.has(`KeyS`)||this.down.has(`ArrowDown`))&&--t,this.down.has(`KeyA`)&&--e,this.down.has(`KeyD`)&&(e+=1);let n=this.padAxis();Math.abs(n.x)+Math.abs(n.y)>.2&&(e=n.x,t=n.y);let r=Math.hypot(e,t);return r>1&&(e/=r,t/=r),{x:e,y:t}}lookAxis(){let e=0,t=0;this.down.has(`ArrowLeft`)&&--e,this.down.has(`ArrowRight`)&&(e+=1);let n=navigator.getGamepads?navigator.getGamepads():[],r=n&&n[0];return r&&r.axes.length>=4&&(Math.abs(r.axes[2])>.15&&(e+=r.axes[2]),Math.abs(r.axes[3])>.15&&(t+=r.axes[3])),{x:e,y:t}}padAxis(){let e=navigator.getGamepads?navigator.getGamepads():[],t=e&&e[0];return t?{x:Math.abs(t.axes[0])>.15?t.axes[0]:0,y:Math.abs(t.axes[1])>.15?-t.axes[1]:0}:{x:0,y:0}}pollPad(){let e=navigator.getGamepads?navigator.getGamepads():[],t=e&&e[0];t&&[[2,`attack`],[0,`dodge`],[3,`skill`],[1,`ult`],[5,`swap`],[4,`swap`],[9,`pause`],[7,`dodge`]].forEach(([e,n])=>{let r=!!t.buttons[e]?.pressed;r&&!this.padPrev[e]&&(this.press(n),this.lastDevice=`pad`),!r&&this.padPrev[e]&&this.release(n),this.padPrev[e]=r})}endFrame(e){this.actPressed.clear(),this.actReleased.clear(),this.pressedKeys.clear(),this.mouseDX=0,this.mouseDY=0;for(let[t,n]of this.actDown)n&&this.held.set(t,(this.held.get(t)??0)+e)}},Mu={type:`change`},Nu={type:`start`},Pu={type:`end`},Fu=new ei,Iu=new qr,Lu=Math.cos(70*Vt.DEG2RAD),Ru=new z,zu=2*Math.PI,Bu={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Vu=1e-6,Hu=class extends Bo{constructor(e,t=null){super(e,t),this.state=Bu.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:a.ROTATE,MIDDLE:a.DOLLY,RIGHT:a.PAN},this.touches={ONE:o.ROTATE,TWO:o.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new R,this._lastTargetPosition=new z,this._quat=new R().setFromUnitVectors(e.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new zo,this._sphericalDelta=new zo,this._scale=1,this._panOffset=new z,this._rotateStart=new L,this._rotateEnd=new L,this._rotateDelta=new L,this._panStart=new L,this._panEnd=new L,this._panDelta=new L,this._dollyStart=new L,this._dollyEnd=new L,this._dollyDelta=new L,this._dollyDirection=new z,this._mouse=new L,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Wu.bind(this),this._onPointerDown=Uu.bind(this),this._onPointerUp=Gu.bind(this),this._onContextMenu=Qu.bind(this),this._onMouseWheel=Ju.bind(this),this._onKeyDown=Yu.bind(this),this._onTouchStart=Xu.bind(this),this._onTouchMove=Zu.bind(this),this._onMouseDown=Ku.bind(this),this._onMouseMove=qu.bind(this),this._interceptControlDown=$u.bind(this),this._interceptControlUp=ed.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=Bu.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Mu),this.update(),this.state=Bu.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Ru.copy(t).sub(this.target),Ru.applyQuaternion(this._quat),this._spherical.setFromVector3(Ru),this.autoRotate&&this.state===Bu.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=zu:n>Math.PI&&(n-=zu),r<-Math.PI?r+=zu:r>Math.PI&&(r-=zu),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(Ru.setFromSpherical(this._spherical),Ru.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ru),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=Ru.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new z(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new z(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=Ru.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(Fu.origin.copy(this.object.position),Fu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Fu.direction))<Lu?this.object.lookAt(this.target):(Iu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Fu.intersectPlane(Iu,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>Vu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Vu||this._lastTargetPosition.distanceToSquared(this.target)>Vu?(this.dispatchEvent(Mu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?zu/60/60*this.autoRotateSpeed:zu/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ru.setFromMatrixColumn(t,0),Ru.multiplyScalar(-e),this._panOffset.add(Ru)}_panUp(e,t){this.screenSpacePanning===!0?Ru.setFromMatrixColumn(t,1):(Ru.setFromMatrixColumn(t,0),Ru.crossVectors(this.object.up,Ru)),Ru.multiplyScalar(e),this._panOffset.add(Ru)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Ru.copy(r).sub(this.target);let i=Ru.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(zu*this._rotateDelta.x/t.clientHeight),this._rotateUp(zu*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(zu*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-zu*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(zu*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-zu*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(zu*this._rotateDelta.x/t.clientHeight),this._rotateUp(zu*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new L,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Uu(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function Wu(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function Gu(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(Pu),this.state=Bu.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function Ku(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case a.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Bu.DOLLY;break;case a.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Bu.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Bu.ROTATE}break;case a.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Bu.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Bu.PAN}break;default:this.state=Bu.NONE}this.state!==Bu.NONE&&this.dispatchEvent(Nu)}function qu(e){switch(this.state){case Bu.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Bu.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Bu.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function Ju(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===Bu.NONE&&(e.preventDefault(),this.dispatchEvent(Nu),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Pu))}function Yu(e){this.enabled!==!1&&this._handleKeyDown(e)}function Xu(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case o.ROTATE:if(this.enableRotate===!1){this.state=Bu.NONE;break}this._handleTouchStartRotate(e),this.state=Bu.TOUCH_ROTATE;break;case o.PAN:if(this.enablePan===!1){this.state=Bu.NONE;break}this._handleTouchStartPan(e),this.state=Bu.TOUCH_PAN;break;default:this.state=Bu.NONE}break;case 2:switch(this.touches.TWO){case o.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Bu.TOUCH_DOLLY_PAN;break;case o.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Bu.TOUCH_DOLLY_ROTATE;break;default:this.state=Bu.NONE}break;default:this.state=Bu.NONE}this.state!==Bu.NONE&&this.dispatchEvent(Nu)}function Zu(e){switch(this._trackPointer(e),this.state){case Bu.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Bu.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Bu.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Bu.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Bu.NONE}}function Qu(e){this.enabled!==!1&&e.preventDefault()}function $u(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function ed(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var td=class{light;target=new zn;constructor(e,t=2048,n=14){this.light=new yo(0xffffff,1),this.light.castShadow=!0,this.light.shadow.mapSize.set(t,t);let r=this.light.shadow.camera;r.left=-n,r.right=n,r.top=n,r.bottom=-n,r.near=.5,r.far=80,this.light.shadow.bias=-6e-4,this.light.shadow.normalBias=.02,this.light.target=this.target,e.add(this.light,this.target)}apply(e,t){gu.uLightDir.value.copy(e.lightDir).normalize(),gu.uLightColor.value.set(e.lightColor),gu.uSky.value.set(e.sky),gu.uGround.value.set(e.ground),gu.uAmbientAmt.value=e.ambient,gu.uShade.value.set(e.shade),gu.uSkinShade.value.set(e.skinShade),gu.uRimColor.value.set(e.rim),gu.uRimStrength.value=e.rimStrength,gu.uShadowAmt.value=e.shadowAmt??.85,t.fog=new Jn(e.fog,e.fogNear,e.fogFar)}follow(e){let t=gu.uLightDir.value;this.target.position.copy(e),this.light.position.copy(e).addScaledVector(t,30)}},nd=Math.PI*2,rd=(e,t=0,n=1)=>e<t?t:e>n?n:e,id=(e,t,n)=>e+(t-e)*n,ad=(e,t,n)=>rd((n-e)/(t-e)),od=e=>e*e*(3-2*e),sd=(e,t,n)=>od(ad(e,t,n)),cd=(e,t,n,r)=>id(e,t,1-Math.exp(-n*r));function ld(e,t,n,r){return e+ud(t-e)*(1-Math.exp(-n*r))}function ud(e){return e=(e+Math.PI)%nd,e<0&&(e+=nd),e-Math.PI}var dd={linear:e=>e,inQuad:e=>e*e,outQuad:e=>1-(1-e)*(1-e),inOutQuad:e=>e<.5?2*e*e:1-(-2*e+2)**2/2,inCubic:e=>e*e*e,outCubic:e=>1-(1-e)**3,inOutCubic:e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,outExpo:e=>e>=1?1:1-2**(-10*e),inExpo:e=>e<=0?0:2**(10*e-10),outBack:e=>1+2.70158*(e-1)**3+1.70158*(e-1)**2,outElastic:e=>e===0?0:e===1?1:2**(-10*e)*Math.sin((e*10-.75)*(nd/3))+1},H=(e=0,t=1)=>e+Math.random()*(t-e);new z;function fd(e,t){let n=e.x-t.x,r=e.z-t.z;return Math.sqrt(n*n+r*r)}function pd(e,t){return Math.atan2(t.x-e.x,t.z-e.z)}var md=new Sn;function hd(e,t=new R){return md.set(e[0]*Math.PI/180,e[1]*Math.PI/180,e[2]*Math.PI/180,`YZX`),t.setFromEuler(md)}function gd(e){let t=new Set,n=e.keys.map(t=>({...t,p:{...e.base??{},...t.p}}));for(let e of n)for(let n of Object.keys(e.p))n!==`hips_pos`&&n!==`face`&&t.add(n);let r=[...t],i=0,a=n.map(e=>{let t=new Map;for(let n of r){let r=e.p[n];t.set(n,r?hd(r):new R)}let n=e.p.hips_pos??[0,0,0];return typeof e.p.face==`number`&&(i=e.p.face),{t:e.t,e:dd[e.e??`inOutQuad`],q:t,hips:new z(...n),face:i}});return{name:e.name,dur:e.dur,loop:!!e.loop,keys:a,events:e.events??[],bones:r}}function _d(e,t,n,r){let i=e.keys,a=t;if(a=e.loop?(a%e.dur+e.dur)%e.dur:Math.min(Math.max(a,0),e.dur),i.length===1||a<=i[0].t)return vd(i[0],n,r),i[0].face;for(let e=0;e<i.length-1;e++){let t=i[e],o=i[e+1];if(a>=t.t&&a<=o.t){let e=o.t-t.t,i=e>0?o.e((a-t.t)/e):1;for(let[e,r]of t.q){let t=o.q.get(e),a=n.get(e);a||n.set(e,a=new R),a.copy(r).slerp(t,i)}return r.copy(t.hips).lerp(o.hips,i),i<.5?t.face:o.face}}let o=i[i.length-1];if(e.loop){let t=i[0],s=e.dur-o.t,c=s>0?t.e((a-o.t)/s):1;for(let[e,r]of o.q){let i=n.get(e);i||n.set(e,i=new R),i.copy(r).slerp(t.q.get(e),c)}return r.copy(o.hips).lerp(t.hips,c),o.face}return vd(o,n,r),o.face}function vd(e,t,n){for(let[n,r]of e.q){let e=t.get(n);e||t.set(n,e=new R),e.copy(r)}n.copy(e.hips)}var yd=512;function bd(e){let t=document.createElement(`canvas`);t.width=yd*6,t.height=yd;let n=t.getContext(`2d`);n.clearRect(0,0,t.width,t.height);for(let t=0;t<6;t++)n.save(),n.translate(t*yd,0),n.beginPath(),n.rect(0,0,yd,yd),n.clip(),xd(n,e,t),n.restore();let r=new ra(t);return r.colorSpace=Je,r.anisotropy=4,r.wrapS=r.wrapT=l,r.generateMipmaps=!0,r.minFilter=g,r.needsUpdate=!0,{tex:r,canvas:t}}function xd(e,t,n){let r=e=>e/t.W*.5*yd+yd/2,i=e=>yd/2-e/t.W*.5*yd,a=e=>e/t.W*.5*yd;if(t.blush>0)for(let n of[-1,1]){let o=r(n*(t.eyeX+.004)),s=i(t.eyeY-t.eyeH*.62),c=e.createRadialGradient(o,s,2,o,s,a(.017));c.addColorStop(0,`rgba(255,120,140,${.32*t.blush})`),c.addColorStop(1,`rgba(255,120,140,0)`),e.fillStyle=c,e.beginPath(),e.ellipse(o,s,a(.019),a(.009),0,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(230,90,110,${.45*t.blush})`,e.lineWidth=1.6;for(let t=-1;t<=1;t++)e.beginPath(),e.moveTo(o+t*a(.005)-3,s+4),e.lineTo(o+t*a(.005)+3,s-4),e.stroke()}for(let o of[-1,1])Sd(e,t,n,o,r,i,a);Cd(e,t,n,r,i,a),e.strokeStyle=`rgba(160,90,90,0.55)`,e.lineWidth=2.2,e.lineCap=`round`,e.beginPath(),e.moveTo(r(.002),i(t.mouthY+.024)),e.lineTo(r(-.0015),i(t.mouthY+.019)),e.stroke(),wd(e,t,n,r,i,a)}function Sd(e,t,n,r,i,a,o){let s=i(r*t.eyeX),c=a(t.eyeY),l=o(t.eyeW),u=o(t.eyeH),d=r,f=o(t.tsurime);if(n===2||n===4||n===5){e.strokeStyle=t.lash,e.lineCap=`round`,e.lineWidth=o(.0028),e.beginPath(),n===4?(e.moveTo(s-l*.5,c+u*.08),e.quadraticCurveTo(s,c-u*.38,s+l*.5,c+u*.08)):n===5?(e.moveTo(s-d*l*.45,c-u*.22),e.lineTo(s+d*l*.35,c),e.lineTo(s-d*l*.45,c+u*.2)):(e.moveTo(s-d*l*.5,c+u*.02),e.quadraticCurveTo(s,c+u*.22,s+d*l*.55,c-f*.4)),e.stroke(),n===2&&(e.lineWidth=o(.0012),e.beginPath(),e.moveTo(s+d*l*.5,c-f*.3),e.lineTo(s+d*l*.66,c-f*.4-u*.08),e.stroke());return}let p=n===1?.42:0,m=c-u*.5+u*p,h=c+u*.46,g={x:s-d*l*.5,y:c+u*.06},_={x:s+d*l*.52,y:c-f+u*.02};e.save(),e.beginPath(),e.moveTo(g.x,g.y),e.bezierCurveTo(s-d*l*.35,m-u*.02,s+d*l*.25,m-u*.06,_.x,_.y),e.bezierCurveTo(s+d*l*.45,h-u*.05,s-d*l*.2,h+u*.02,g.x,g.y),e.closePath(),e.fillStyle=`#fbfbff`,e.fill(),e.clip();let v=s+d*l*.02,y=c+u*.06,b=l*.36,x=u*.47,S=e.createLinearGradient(v,y-x,v,y+x);S.addColorStop(0,t.irisTop),S.addColorStop(.45,t.irisMid),S.addColorStop(1,t.irisBot),e.fillStyle=S,e.beginPath(),e.ellipse(v,y,b,x,0,0,Math.PI*2),e.fill(),e.strokeStyle=t.irisTop,e.lineWidth=o(.0011),e.stroke(),e.strokeStyle=`rgba(255,255,255,0.18)`,e.lineWidth=1.4;for(let t=0;t<12;t++){let n=t/12*Math.PI*2;e.beginPath(),e.moveTo(v+Math.cos(n)*b*.4,y+Math.sin(n)*x*.4),e.lineTo(v+Math.cos(n)*b*.85,y+Math.sin(n)*x*.85),e.stroke()}e.fillStyle=t.pupil,t.starPupil?(Td(e,v,y+x*.05,b*.42,b*.17,4),e.fill()):(e.beginPath(),e.ellipse(v,y+x*.04,b*.38,x*.42,0,0,Math.PI*2),e.fill()),S=e.createRadialGradient(v,y+x*.75,1,v,y+x*.75,b*.9),S.addColorStop(0,`rgba(255,255,255,0.55)`),S.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=S,e.beginPath(),e.ellipse(v,y+x*.62,b*.75,x*.32,0,0,Math.PI*2),e.fill(),S=e.createLinearGradient(0,m-2,0,m+u*.32),S.addColorStop(0,`rgba(40,30,90,0.55)`),S.addColorStop(1,`rgba(40,30,90,0)`),e.fillStyle=S,e.fillRect(s-l,m-4,l*2,u*.4),e.fillStyle=`#ffffff`,e.beginPath(),e.ellipse(v-d*b*.38,y-x*.38,b*.3,x*.24,-.4*d,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(v+d*b*.42,y+x*.38,b*.13,x*.1,0,0,Math.PI*2),e.fill(),e.restore(),e.fillStyle=t.lash,e.beginPath(),e.moveTo(g.x-d*l*.02,g.y+u*.02),e.bezierCurveTo(s-d*l*.35,m-u*.05,s+d*l*.25,m-u*.09,_.x+d*l*.12,_.y-u*.16),e.lineTo(_.x+d*l*.03,_.y+u*.02),e.bezierCurveTo(s+d*l*.25,m+u*.03,s-d*l*.3,m+u*.05,g.x,g.y+u*.06),e.closePath(),e.fill(),e.strokeStyle=t.lash,e.lineCap=`round`,e.lineWidth=o(.0014);for(let t=0;t<2;t++)e.beginPath(),e.moveTo(_.x-d*l*(.05+t*.12),_.y-u*(.08+t*.03)),e.quadraticCurveTo(_.x+d*l*.08,_.y-u*(.2+t*.06),_.x+d*l*(.2-t*.04),_.y-u*(.18+t*.1)),e.stroke();e.strokeStyle=t.shadow,e.globalAlpha=.5,e.lineWidth=o(.0016),e.beginPath(),e.moveTo(s+d*l*.05,m-u*.1),e.quadraticCurveTo(s+d*l*.38,m-u*.14,_.x+d*l*.1,_.y-u*.22),e.stroke(),e.globalAlpha=1,e.strokeStyle=t.lash,e.globalAlpha=.65,e.lineWidth=o(8e-4),e.beginPath(),e.moveTo(s+d*l*.05,h+u*.01),e.quadraticCurveTo(s+d*l*.35,h-u*.02,_.x-d*l*.02,_.y+u*.12),e.stroke(),e.globalAlpha=1,e.strokeStyle=`rgba(120,60,70,0.35)`,e.lineWidth=o(6e-4),e.beginPath(),e.moveTo(s-d*l*.2,m-u*.16),e.quadraticCurveTo(s+d*l*.2,m-u*.22,_.x-d*l*.05,_.y-u*.24),e.stroke()}function Cd(e,t,n,r,i,a){e.strokeStyle=t.brow,e.lineCap=`round`;let o=t.browTilt;n===3&&(o+=.01),n===5&&(o-=.012),n===4&&(o-=.004);for(let n of[-1,1]){let s=r(n*(t.eyeX-t.eyeW*.45)),c=r(n*(t.eyeX+t.eyeW*.55)),l=i(t.browY-o),u=i(t.browY+t.tsurime*.2),d=(s+c)/2,f=Math.min(l,u)-a(.004);e.lineWidth=a(.0022),e.beginPath(),e.moveTo(s,l),e.quadraticCurveTo(d,f,c,u),e.stroke()}}function wd(e,t,n,r,i,a){let o=r(0),s=i(t.mouthY);if(e.lineCap=`round`,n===3||n===5){e.fillStyle=`#7a2a3a`,e.beginPath();let t=a(n===3?.0085:.007),r=a(n===3?.008:.005);e.moveTo(o-t,s-r*.3),e.quadraticCurveTo(o,s-r*.6,o+t,s-r*.3),e.quadraticCurveTo(o+t*.6,s+r*1.1,o,s+r*1.1),e.quadraticCurveTo(o-t*.6,s+r*1.1,o-t,s-r*.3),e.fill(),e.fillStyle=`#e88a9a`,e.beginPath(),e.ellipse(o,s+r*.65,t*.45,r*.3,0,0,Math.PI*2),e.fill(),e.fillStyle=`#fff`,e.fillRect(o-t*.7,s-r*.38,t*1.4,r*.22);return}e.strokeStyle=t.lip,e.lineWidth=a(.0011),e.beginPath();let c=a(.0065);n===4?(e.moveTo(o-c,s-a(.001)),e.quadraticCurveTo(o,s+a(.0045),o+c,s-a(.001))):(e.moveTo(o-c,s),e.quadraticCurveTo(o,s+a(.0018),o+c*.9,s-a(6e-4))),e.stroke()}function Td(e,t,n,r,i,a){e.beginPath();for(let o=0;o<a*2;o++){let s=o/(a*2)*Math.PI*2-Math.PI/2,c=o%2==0?r:i,l=t+Math.cos(s)*c,u=n+Math.sin(s)*c;o===0?e.moveTo(l,u):e.lineTo(l,u)}e.closePath()}function Ed(e,t){e.uniforms.uMapRepeat.value.set(1/6,1),e.uniforms.uMapOffset.value.set(t/6,0)}var Dd=new R,Od=new R,kd=new Sn,Ad=class{rig;faceMat;clips=new Map;clip=null;time=0;speed=1;fade=0;fadeDur=0;fromQ=new Map;fromHips=new z;curQ=new Map;curHips=new z;sampleQ=new Map;sampleHips=new z;bindPos=new Map;add=new Map;faceCell=0;faceOverride=-1;blink=0;blinkTimer=2;firedUpTo=-1;onEvent=null;finished=!1;constructor(e,t){this.rig=e,this.faceMat=t;for(let t of e.bones)this.bindPos.set(t.name,t.position.clone())}register(e){for(let t of e)this.clips.set(t.name,gd(t))}has(e){return this.clips.has(e)}play(e,t={}){let n=this.clips.get(e);if(!n)console.warn(`missing clip`,e);else{this.fromQ.clear();for(let[e,t]of this.curQ)this.fromQ.set(e,t.clone());this.fromHips.copy(this.curHips),this.fadeDur=t.fade??.12,this.fade=+(this.fadeDur>0),this.clip=n,this.time=t.at??0,this.speed=t.speed??1,this.firedUpTo=this.time-1e-6,this.finished=!1}}get progress(){return this.clip?Math.min(1,this.time/this.clip.dur):1}update(e){let t=this.clip;if(!t)return;let n=this.time;if(this.time+=e*this.speed,this.onEvent)for(let e of t.events)if(t.loop){let r=n%t.dur,i=this.time%t.dur;(r<=i&&e.t>r&&e.t<=i||r>i&&(e.t>r||e.t<=i))&&this.onEvent(e.name,e.data)}else e.t>this.firedUpTo&&e.t<=this.time&&this.onEvent(e.name,e.data);this.firedUpTo=this.time,!t.loop&&this.time>=t.dur&&(this.finished=!0);let r=_d(t,this.time,this.sampleQ,this.sampleHips);if(this.fade>0){this.fade=Math.max(0,this.fade-e/Math.max(this.fadeDur,1e-4));let n=1-this.fade,r=n*n*(3-2*n),i=new Set([...this.sampleQ.keys(),...this.fromQ.keys()]);for(let e of i){let n=this.fromQ.get(e)??Dd,i=t.bones.includes(e)?this.sampleQ.get(e):Dd,a=this.curQ.get(e);a||this.curQ.set(e,a=new R),a.copy(n).slerp(i,r)}this.curHips.copy(this.fromHips).lerp(this.sampleHips,r)}else{for(let e of this.curQ.keys())t.bones.includes(e)||this.curQ.get(e).identity();for(let e of t.bones){let t=this.curQ.get(e);t||this.curQ.set(e,t=new R),t.copy(this.sampleQ.get(e))}this.curHips.copy(this.sampleHips)}this.faceCell=r,this.blinkTimer-=e,this.blinkTimer<=0&&(this.blink=.14,this.blinkTimer=2+Math.random()*3),this.blink>0&&(this.blink-=e)}apply(){let e=this.rig;for(let[t,n]of this.curQ){let r=e.byName[t];r&&r.quaternion.copy(n)}for(let[t,n]of this.add){let r=e.byName[t];r&&(Od.setFromEuler(kd.set(n.x,n.y,n.z,`YZX`)),r.quaternion.multiply(Od))}let t=e.byName.hips;if(t&&t.position.copy(this.bindPos.get(`hips`)).add(this.curHips),this.faceMat){let e=this.faceOverride>=0?this.faceOverride:this.faceCell;this.blink>0&&(e===0||e===3)&&(e=this.blink>.07?1:2),Ed(this.faceMat,e)}}addRot(e,t,n,r){let i=this.add.get(e);i||this.add.set(e,i=new Sn),i.x+=t,i.y+=n,i.z+=r}clearAdd(){for(let e of this.add.values())e.set(0,0,0)}},jd=class{engine;build;scene=new Yn;camera=new go(30,1,.05,200);controls;light;model=null;spin=!1;onTick=null;extra=[];constructor(e,t){this.engine=e,this.build=t,this.scene.background=new B(9081784),this.light=new td(this.scene,2048,4),this.light.apply({lightDir:new z(.5,.9,.7),lightColor:0xffffff,sky:9085136,ground:5261408,ambient:.25,shade:0xa9a3cf,skinShade:15907e3,rim:0xd0e4ff,rimStrength:.5,fog:9081784,fogNear:30,fogFar:80},this.scene),this.light.follow(new z(0,0,0));let n=Tu(new la(2.5,48).rotateX(-Math.PI/2),yu({color:0xd8d4e8}),!1);n.receiveShadow=!0,this.scene.add(n);let r=t();r.rig?(this.model=r,this.scene.add(this.model.root),this.model.root.updateMatrixWorld(!0),this.model.springs.reset()):this.scene.add(r),this.camera.position.set(0,1.2,4.2),this.controls=new Hu(this.camera,e.canvas),this.controls.target.set(0,.95,0),this.controls.update(),window.__view=this}shot(e,t=0,n=5){let r=e===`face`?new z(0,1.47,0):e===`upper`?new z(0,1.25,0):new z(0,.85,0),i=e===`face`?.75:e===`upper`?1.8:4,a=t*Math.PI/180,o=n*Math.PI/180;this.controls.target.copy(r),this.camera.position.set(r.x+Math.sin(a)*Math.cos(o)*i,r.y+Math.sin(o)*i,r.z+Math.cos(a)*Math.cos(o)*i),this.controls.update()}update(e){for(let t of this.extra)t.model.root.updateMatrixWorld(!0),t.model.springs.update(e);this.model&&(this.spin&&(this.model.root.rotation.y+=e*.6),this.onTick?.(e),this.model.root.updateMatrixWorld(!0),this.model.springs.update(e)),this.controls.update()}};function Md(e,t){if(!e.model)return;let n=new Ad(e.model.rig,e.model.faceMat);n.register(t);let r=`pose`,i=-1,a={anim:n,pose(t){r=`pose`;let n=gd({name:`tmp`,dur:1,keys:[{t:0,p:t}]}),i=new Map,a=new z;_d(n,0,i,a),e.model.rig.resetPose();for(let[t,n]of i)e.model.rig.b(t)?.quaternion.copy(n);e.model.rig.b(`hips`).position.copy(e.model.rig.p(`hips`)).add(a)},play(e,t=1){r=`clip`,i=-1,n.play(e,{fade:0,speed:t})},freeze(e){r=`clip`,i=e},list(){return[...n.clips.keys()]},lineup(n,r,i=0,a=1.1){for(let t of e.extra)e.scene.remove(t.model.root);e.extra=[],e.model.root.visible=!1;let o=r.length;r.forEach((r,s)=>{let c=e.build(),l=new Ad(c.rig,c.faceMat);l.register(t),l.play(n,{fade:0}),l.time=r,l.update(0),l.apply(),c.root.position.x=(s-(o-1)/2)*a,c.root.rotation.y=i*Math.PI/180,e.scene.add(c.root),c.root.updateMatrixWorld(!0),c.springs.reset();for(let e=0;e<40;e++)l.apply(),c.root.updateMatrixWorld(!0),c.springs.update(1/60);e.extra.push({model:c,anim:l})});let s=o*a;e.controls.target.set(0,.85,0),e.camera.position.set(0,1,Math.max(4,s*1.9)),e.controls.update()},single(){for(let t of e.extra)e.scene.remove(t.model.root);e.extra=[],e.model.root.visible=!0}};return e.onTick=t=>{for(let t of e.extra)t.anim.apply();r===`clip`&&(i>=0?(n.time=i,n.update(0)):n.update(t),n.apply())},window.__anim=a,a}var Nd=()=>({color:new B(1,1,1),params:[0,0,0,1],params2:[0,0,0,1]}),Pd=new z,Fd=new z,Id=new z,Ld=new z(0,1,0),Rd=new z(0,0,1);function zd(e){return e instanceof B?e:new B(e)}var Bd=class{pos=[];nrm=[];hasN=[];uv=[];col=[];prm=[];prm2=[];si=[];sw=[];idx=[];style=Nd();skin=[[0,1]];xform=null;xformN=new Wt;flipWinding=!1;get count(){return this.pos.length/3}color(e){return this.style.color=zd(e).clone(),this}params(e){let t=this.style.params;for(let n=0;n<4;n++)e[n]!==void 0&&(t[n]=e[n]);return this}params2(e){let t=this.style.params2;for(let n=0;n<4;n++)e[n]!==void 0&&(t[n]=e[n]);return this}resetStyle(){return this.style=Nd(),this}setSkin(e){return this.skin=e,this}setXform(e){return this.xform=e,e?(this.xformN.getNormalMatrix(e),this.flipWinding=e.determinant()<0):this.flipWinding=!1,this}vertex(e,t,n=0,r=0,i,a,o){let s=e.x,c=e.y,l=e.z;this.xform&&(Pd.copy(e).applyMatrix4(this.xform),s=Pd.x,c=Pd.y,l=Pd.z),this.pos.push(s,c,l),t?(Fd.copy(t),this.xform&&Fd.applyMatrix3(this.xformN).normalize(),this.nrm.push(Fd.x,Fd.y,Fd.z),this.hasN.push(!0)):(this.nrm.push(0,1,0),this.hasN.push(!1)),this.uv.push(n,r);let u=a??this.style.color;this.col.push(u.r,u.g,u.b);let d=this.style.params;o?this.prm.push(o[0]??d[0],o[1]??d[1],o[2]??d[2],o[3]??d[3]):this.prm.push(d[0],d[1],d[2],d[3]);let f=this.style.params2;this.prm2.push(f[0],f[1],f[2],f[3]);let p=[...i??this.skin].sort((e,t)=>t[1]-e[1]).slice(0,4),m=0;for(let e of p)m+=e[1];for(let e=0;e<4;e++)e<p.length?(this.si.push(p[e][0]),this.sw.push(m>0?p[e][1]/m:+(e===0))):(this.si.push(0),this.sw.push(0));return this.count-1}tri(e,t,n){this.flipWinding?this.idx.push(e,n,t):this.idx.push(e,t,n)}quad(e,t,n,r){this.tri(e,t,n),this.tri(e,n,r)}triOriented(e,t,n,r){let i=this.pos;Pd.set(i[e*3],i[e*3+1],i[e*3+2]),Fd.set(i[t*3]-Pd.x,i[t*3+1]-Pd.y,i[t*3+2]-Pd.z),Id.set(i[n*3]-Pd.x,i[n*3+1]-Pd.y,i[n*3+2]-Pd.z),Fd.cross(Id),Fd.dot(r)>=0?this.idx.push(e,t,n):this.idx.push(e,n,t)}append(e){let t=this.count;this.pos.push(...e.pos),this.nrm.push(...e.nrm),this.hasN.push(...e.hasN),this.uv.push(...e.uv),this.col.push(...e.col),this.prm.push(...e.prm),this.prm2.push(...e.prm2),this.si.push(...e.si),this.sw.push(...e.sw);for(let n of e.idx)this.idx.push(n+t)}build(e=!0){let t=new Ur;t.setAttribute(`position`,new jr(this.pos,3)),t.setAttribute(`uv`,new jr(this.uv,2)),t.setAttribute(`color`,new jr(this.col,3)),t.setAttribute(`params`,new jr(this.prm,4)),t.setAttribute(`params2`,new jr(this.prm2,4)),e&&(t.setAttribute(`skinIndex`,new kr(this.si,4)),t.setAttribute(`skinWeight`,new jr(this.sw,4))),t.setIndex(this.idx),t.computeVertexNormals();let n=t.getAttribute(`normal`);for(let e=0;e<this.hasN.length;e++)this.hasN[e]&&n.setXYZ(e,this.nrm[e*3],this.nrm[e*3+1],this.nrm[e*3+2]);return t.computeBoundingSphere(),t}loft(e,t={}){let n=t.segs??16,r=t.arc,i=!r,a=i?n:n+1,o=[],s=Vd(e),c=t.uvScale??[1,1],l=t.thickness??0,u=l>0?[0,1]:[0],d=[];for(let i of u){let o=[];for(let u=0;u<e.length;u++){let d=e[u],{T:f,F:p,S:m}=s[u],h=[];for(let o=0;o<a;o++){let a=r?r[0]+(r[1]-r[0])*(o/n):o/n*Math.PI*2,s=d.shape?d.shape(a):1,f=i===1?l:0,g=Math.max(d.rz*s-f,5e-4),_=Math.max(d.rx*s-f,5e-4),v=new z().copy(d.c).addScaledVector(p,Math.cos(a)*g).addScaledVector(m,Math.sin(a)*_),y=null;t.sphereNormal&&(y=v.clone().sub(t.sphereNormal).normalize());let b=typeof d.skin==`function`?d.skin(a,v):d.skin,x;d.color!==void 0&&(x=typeof d.color==`function`?d.color(a):zd(d.color)),i===1&&t.innerColor&&(x=t.innerColor),h.push(this.vertex(v,y,o/n*c[0],u/Math.max(e.length-1,1)*c[1],b,x,d.params))}o.push(h)}d.push(o)}for(let t=0;t<d.length;t++){let r=d[t],a=t===1;for(let t=0;t<e.length-1;t++)for(let e=0;e<n;e++){let o=i?(e+1)%n:e+1,s=r[t][e],c=r[t][o],l=r[t+1][o],u=r[t+1][e];a?this.quad(s,u,l,c):this.quad(s,c,l,u)}}o.push(...d[0]);let f=e.length-1,p=(r,a,o)=>{let c=e[r],{T:l}=s[r],u=c.c.clone().addScaledVector(l,a?-o:o),f=typeof c.skin==`function`?c.skin(0,u):c.skin,p;c.color!==void 0&&(p=typeof c.color==`function`?c.color(0):zd(c.color));let m=t.sphereNormal?u.clone().sub(t.sphereNormal).normalize():null,h=this.vertex(u,m,.5,+!a,f,p,c.params),g=d[0][r];for(let e=0;e<n;e++){let t=i?(e+1)%n:e+1;!i&&t>=g.length||(a?this.tri(h,g[t],g[e]):this.tri(h,g[e],g[t]))}};if(t.capStart&&i&&p(0,!0,typeof t.capStart==`number`?t.capStart:0),t.capEnd&&i&&p(f,!1,typeof t.capEnd==`number`?t.capEnd:0),l>0){let r=d[0],a=d[1],o=(e,t)=>{let o=s[e].T.clone().multiplyScalar(t);for(let t=0;t<n;t++){let s=i?(t+1)%n:t+1,c=r[e][t],l=r[e][s],u=a[e][s],d=a[e][t];this.triOriented(c,l,u,o),this.triOriented(c,u,d,o)}};if(t.capStart||o(0,-1),t.capEnd||o(f,1),!i)for(let t=0;t<e.length-1;t++)for(let e of[0,n]){let n=r[t][e],i=r[t+1][e],o=a[t+1][e],c=a[t][e],l=s[t].S.clone().multiplyScalar(e===0?-1:1);this.triOriented(n,i,o,l),this.triOriented(n,o,c,l)}}return o}ellipsoid(e,t,n={}){let r=n.segs??16,i=n.rings??12,a=n.quat??new R,o=[],s=n.vRange?n.vRange[0]:0,c=n.vRange?n.vRange[1]:1;for(let l=0;l<=i;l++){let u=s+(c-s)*(l/i),d=u*Math.PI,f=[];for(let i=0;i<r;i++){let o=i/r*Math.PI*2,s=new z(Math.sin(d)*Math.sin(o),-Math.cos(d),Math.sin(d)*Math.cos(o)),c=new z(s.x*t[0],s.y*t[1],s.z*t[2]);n.deform?.(c,s);let l=n.smoothNormal===!1?null:new z(s.x/t[0],s.y/t[1],s.z/t[2]).normalize();n.deform&&n.smoothNormal,c.applyQuaternion(a).add(e),l&&l.applyQuaternion(a);let p=typeof n.skin==`function`?n.skin(c):n.skin,m=n.color?.(s),h=n.deform&&n.smoothNormal!==!0?null:l;f.push(this.vertex(c,h,i/r,u,p,m))}o.push(f)}for(let e=0;e<i;e++)for(let t=0;t<r;t++){let n=(t+1)%r,i=o[e][t],a=o[e][n],s=o[e+1][n],c=o[e+1][t];this.quad(i,a,s,c)}return o}box(e,t,n,r){let i=t[0]/2,a=t[1]/2,o=t[2]/2,s=n??new R,c=[[new z(1,0,0),new z(0,1,0),new z(0,0,-1)],[new z(-1,0,0),new z(0,1,0),new z(0,0,1)],[new z(0,1,0),new z(0,0,-1),new z(1,0,0)],[new z(0,-1,0),new z(0,0,1),new z(1,0,0)],[new z(0,0,1),new z(0,1,0),new z(1,0,0)],[new z(0,0,-1),new z(0,1,0),new z(-1,0,0)]],l=new z(i,a,o);for(let[t,n,i]of c){let a=Math.abs(t.x)*l.x+Math.abs(t.y)*l.y+Math.abs(t.z)*l.z,o=Math.abs(n.x)*l.x+Math.abs(n.y)*l.y+Math.abs(n.z)*l.z,c=Math.abs(i.x)*l.x+Math.abs(i.y)*l.y+Math.abs(i.z)*l.z,u=[];for(let[l,d]of[[-1,-1],[-1,1],[1,1],[1,-1]]){let f=t.clone().multiplyScalar(a).addScaledVector(n,l*o).addScaledVector(i,d*c);f.applyQuaternion(s).add(e);let p=t.clone().applyQuaternion(s);u.push(this.vertex(f,p,(d+1)/2,(l+1)/2,r))}let d=t.clone().applyQuaternion(s);this.triOriented(u[0],u[1],u[2],d),this.triOriented(u[0],u[2],u[3],d)}}superellipsoid(e,t,n=4,r={}){let i=2/n,a=(e,t)=>Math.sign(e)*Math.abs(e)**+t;return this.ellipsoid(e,t,{segs:r.segs??16,rings:r.rings??12,quat:r.quat,skin:r.skin,smoothNormal:!1,deform:(e,n)=>{e.set(a(n.x,i)*t[0],a(n.y,i)*t[1],a(n.z,i)*t[2])}})}tube(e,t,n={}){let r=e.map((e,r)=>{let i=typeof t==`number`?t:t[r];return{c:e,rx:i,rz:i,front:n.front,skin:typeof n.skin==`function`?n.skin(r):n.skin,color:n.colors?.[r]}});return this.loft(r,{segs:n.segs??10,capStart:n.capStart??!0,capEnd:n.capEnd??!0,...n})}strand(e,t,n,r,i={}){let a=e.length,o=[];for(let s=0;s<a;s++){let c=s/(a-1),l=e[Math.min(s+1,a-1)].clone().sub(e[Math.max(s-1,0)]).normalize(),u=i.flat?i.flat.clone():e[s].clone().sub(r).normalize();u.addScaledVector(l,-u.dot(l)).normalize();let d=new z().crossVectors(l,u).normalize();o.push({c:e[s],rx:typeof n==`number`?n*(1-c*.6):n[s],rz:t[s],front:d,t:l,skin:i.skin?i.skin(s,c):void 0,color:i.colors?.[s],shape:e=>1-.18*Math.abs(Math.sin(e))**2})}return this.loft(o,{segs:i.segs??8,capStart:!0,capEnd:!0})}};function Vd(e){let t=[];for(let n=0;n<e.length;n++){let r;if(e[n].t)r=e[n].t.clone().normalize();else{let t=e[Math.max(n-1,0)].c;r=e[Math.min(n+1,e.length-1)].c.clone().sub(t),r.lengthSq()<1e-10&&r.copy(Ld),r.normalize()}let i=(e[n].front??Rd).clone();i.addScaledVector(r,-i.dot(r)),i.lengthSq()<1e-6&&(i=Ld.clone().addScaledVector(r,-Ld.dot(r)),i.lengthSq()<1e-6&&i.set(1,0,0)),i.normalize();let a=new z().crossVectors(r,i).normalize();t.push({T:r,F:i,S:a})}return t}function Hd(e,t){return new ya(e,!1,`centripetal`).getPoints(t-1)}function Ud(e,t,n,r){let i=[];for(let a=0;a<r;a++){let o=a/(r-1),s=new z().addScaledVector(e,(1-o)*(1-o)).addScaledVector(t,2*(1-o)*o).addScaledVector(n,o*o);i.push(s)}return i}function Wd(e,t,n){let r=t*(e.length-1),i=Math.min(Math.floor(r),e.length-2);if(e.length===1)return[[e[0],1]];let a=r-i,o=[[e[i],1-a],[e[i+1],a]];return n!==void 0&&t<.08&&o.push([n,(.08-t)/.08]),o}var U=e=>new B(e),W=(e,t,n)=>new z(e,t,n),Gd=class{bones=[];byName={};index={};bindWorld={};skeleton;root;constructor(e){for(let t of e){let e=new Ei;e.name=t.name;let n=new z(...t.pos);if(this.bindWorld[t.name]=n,t.parent){let r=this.bindWorld[t.parent];if(!r)throw Error(`bone parent missing `+t.parent);e.position.copy(n).sub(r),this.byName[t.parent].add(e)}else e.position.copy(n);this.index[t.name]=this.bones.length,this.bones.push(e),this.byName[t.name]=e}this.root=this.bones[0],this.root.updateMatrixWorld(!0),this.skeleton=new Ai(this.bones)}i(e){let t=this.index[e];if(t===void 0)throw Error(`no bone `+e);return t}b(e){return this.byName[e]}p(e){return this.bindWorld[e].clone()}has(e){return e in this.index}skinned(e,t,n=2.2,r=1906214){wu(e);let i=new Ti(e,t);return i.bind(this.skeleton,new fn),i.frustumCulled=!1,i.castShadow=!0,n&&Eu(i,n,r),i}resetPose(){for(let e of this.bones)e.quaternion.identity(),e.scale.set(1,1,1)}},Kd=new z,qd=new z,Jd=new z,Yd=new z,Xd=new R,Zd=new R,Qd=new R,$d=new z,ef=new z,tf=new z,nf=new z,rf=class{chains=[];colliders=[];acc=0;step=1/60;time=0;external=new z;enabled=!0;constructor(e,t,n=[]){for(let n of t){let t=[];for(let r=0;r<n.bones.length;r++){let i=e.b(n.bones[r]),a;a=r<n.bones.length-1?e.p(n.bones[r+1]).sub(e.p(n.bones[r])):(r>0?e.p(n.bones[r]).sub(e.p(n.bones[r-1])).normalize():new z(0,-1,0)).multiplyScalar(n.tail??.08),t.push({bone:i,restTail:a,len:a.length(),cur:new z,prev:new z})}this.chains.push({joints:t,stiffness:n.stiffness??6,drag:n.drag??.12,gravity:n.gravity??3,radius:n.radius??.02,wind:n.wind??0,phase:Math.random()*10})}for(let t of n)this.colliders.push({bone:e.b(t.bone),offset:new z(...t.offset),tail:t.tail?new z(...t.tail):void 0,radius:t.radius,wa:new z,wb:new z})}reset(){for(let e of this.chains)for(let t of e.joints)t.bone.quaternion.identity(),t.bone.updateMatrixWorld(!0),qd.copy(t.restTail).applyMatrix4(t.bone.matrixWorld),t.cur.copy(qd),t.prev.copy(qd)}update(e){if(!this.enabled)return;this.acc+=e,this.acc>this.step*4&&(this.acc=this.step*4);let t=0;for(;this.acc>=this.step;)this.acc-=this.step,this.time+=this.step,t++,this.simulate(this.step,!0);t===0&&this.simulate(0,!1)}simulate(e,t){for(let e of this.colliders)e.bone.updateWorldMatrix(!0,!1),e.wa.copy(e.offset).applyMatrix4(e.bone.matrixWorld),e.tail&&e.wb.copy(e.tail).applyMatrix4(e.bone.matrixWorld);for(let n of this.chains)for(let r=0;r<n.joints.length;r++){let i=n.joints[r],a=i.bone;if(a.quaternion.identity(),a.updateMatrixWorld(!0),Kd.setFromMatrixPosition(a.matrixWorld),qd.copy(i.restTail).applyMatrix4(a.matrixWorld),t){if(Jd.copy(i.cur).sub(i.prev).multiplyScalar(1-n.drag),Jd.add(i.cur),Yd.copy(qd).sub(i.cur).multiplyScalar(Math.min(1,n.stiffness*e)),Jd.add(Yd),Jd.y-=n.gravity*e*e,n.wind){let t=Math.sin(this.time*1.7+n.phase+r)*n.wind*e*e;Jd.x+=t,Jd.z+=t*.6}Jd.addScaledVector(this.external,e*e),i.prev.copy(i.cur)}else Jd.copy(i.cur);for(let e of this.colliders){let t;if(e.tail){tf.copy(e.wb).sub(e.wa);let n=tf.lengthSq(),r=n>0?nf.copy(Jd).sub(e.wa).dot(tf)/n:0;r=Math.max(0,Math.min(1,r)),t=nf.copy(e.wa).addScaledVector(tf,r)}else t=nf.copy(e.wa);let r=e.radius+n.radius;Yd.copy(Jd).sub(t);let i=Yd.length();i<r&&i>1e-6&&Jd.copy(t).addScaledVector(Yd,r/i)}Yd.copy(Jd).sub(Kd);let o=Yd.length();o>1e-6&&Jd.copy(Kd).addScaledVector(Yd,i.len/o),i.cur.copy(Jd),$d.copy(qd).sub(Kd).normalize(),ef.copy(i.cur).sub(Kd).normalize(),Xd.setFromUnitVectors($d,ef),a.getWorldQuaternion(Zd),Xd.multiply(Zd),a.parent.getWorldQuaternion(Qd),a.quaternion.copy(Qd.invert().multiply(Xd)),a.updateMatrixWorld(!0)}}},af=new z(.423,-.906,0).normalize(),of=new z(-.423,-.906,0).normalize(),sf=.245,cf=.215,lf=new z(0,1.475,.006);function uf(){let e=e=>[.135*e,1.285,-.005],t=(e,t,n)=>[e[0]+t.x*n,e[1]+t.y*n,e[2]+t.z*n],n=e(1),r=e(-1),i=t(n,af,sf),a=t(r,of,sf),o=t(i,af,cf),s=t(a,of,cf);return[{name:`root`,parent:null,pos:[0,0,0]},{name:`hips`,parent:`root`,pos:[0,.93,0]},{name:`spine`,parent:`hips`,pos:[0,1.03,0]},{name:`chest`,parent:`spine`,pos:[0,1.15,0]},{name:`neck`,parent:`chest`,pos:[0,1.325,0]},{name:`head`,parent:`neck`,pos:[0,1.395,.004]},{name:`clavL`,parent:`chest`,pos:[.02,1.295,0]},{name:`upperArmL`,parent:`clavL`,pos:n},{name:`foreArmL`,parent:`upperArmL`,pos:i},{name:`handL`,parent:`foreArmL`,pos:o},{name:`clavR`,parent:`chest`,pos:[-.02,1.295,0]},{name:`upperArmR`,parent:`clavR`,pos:r},{name:`foreArmR`,parent:`upperArmR`,pos:a},{name:`handR`,parent:`foreArmR`,pos:s},{name:`thighL`,parent:`hips`,pos:[.082,.905,0]},{name:`shinL`,parent:`thighL`,pos:[.09,.495,.008]},{name:`footL`,parent:`shinL`,pos:[.094,.088,-.012]},{name:`toeL`,parent:`footL`,pos:[.096,.02,.085]},{name:`thighR`,parent:`hips`,pos:[-.082,.905,0]},{name:`shinR`,parent:`thighR`,pos:[-.09,.495,.008]},{name:`footR`,parent:`shinR`,pos:[-.094,.088,-.012]},{name:`toeR`,parent:`footR`,pos:[-.096,.02,.085]}]}var df=(e,...t)=>t.filter(e=>e[1]>.001).map(([t,n])=>[e.i(t),n]);function ff(e,t,n){let r=[[.84,.115,.085,0],[.88,.138,.098,-.004],[.93,.146,.1,-.006],[.99,.134,.09,-.002],[1.05,.113,.078,0],[1.1,.116,.08,.004],[1.155,.126,.086,.008],[1.2,.134,.092,.012],[1.245,.14,.088,.008],[1.28,.142,.078,0],[1.302,.118,.066,-.004],[1.318,.072,.052,-.004],[1.33,.04,.036,-.002]].map(([e,r,i,a])=>({c:W(0,e,a),rx:r,rz:i,shape:t=>{let r=Math.exp(-(((e-1.195)/.045)**2)),i=Math.exp(-(((Math.abs(pf(t))-.55)/.42)**2)),a=Math.cos(t)<0?1-.06*(-Math.cos(t))**2:1;return(1+n.bust*r*i)*a},skin:(e,n)=>{let r=n.y,i=1-sd(.93,1.03,r),a=sd(1.06,1.18,r),o=Math.max(0,1-i-a),s=sd(1.305,1.33,r),c=[[`hips`,i],[`spine`,o],[`chest`,a*(1-s)],[`neck`,s]],l=sd(.07,.13,Math.abs(n.x))*sd(1.22,1.29,r);if(l>0){let e=n.x>0?`clavL`:`clavR`;c=c.map(([e,t])=>[e,t*(1-l*.6)]),c.push([e,l*.6])}let u=(1-sd(.84,.92,r))*.5;return u>0&&(c=c.map(([e,t])=>[e,t*(1-u)]),c.push([n.x>0?`thighL`:`thighR`,u])),df(t,...c)},color:t=>n.torso(e,pf(t)),params:[0,0,0,1]}));e.loft(r,{segs:28,capStart:.02})}function pf(e){let t=e%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t}function mf(e,t,n){let r=[{c:W(0,1.29,-.004),rx:.04,rz:.036},{c:W(0,1.33,-.002),rx:.034,rz:.032},{c:W(0,1.37,0),rx:.031,rz:.031},{c:W(0,1.42,0),rx:.03,rz:.03}].map(e=>({...e,color:n.skin,params:[0,0,1,1],skin:(e,n)=>{let r=sd(1.38,1.41,n.y),i=1-sd(1.3,1.34,n.y);return df(t,[`chest`,i],[`neck`,Math.max(0,1-r-i)],[`head`,r])}}));e.loft(r,{segs:14})}function hf(e,t,n,r){let i=r>0?`L`:`R`,a=r>0?af:of,o=t.p(`upperArm`+i),s=t.p(`foreArm`+i);t.p(`hand`+i);let c=[[-.12,.044],[0,.045],[.2,.041],[.5,.036],[.8,.032],[1,.03]],l=[[.12,.031],[.3,.031],[.6,.027],[.88,.022],[1,.0205]],u=[];for(let[e,r]of c){let s=o.clone().addScaledVector(a,e*sf);u.push({c:s,rx:r,rz:r*.95,color:n.upperArm(Math.max(0,e)),params:[0,0,1,1],skin:()=>{let n=1-sd(-.12,.12,e),r=sd(.8,1.05,e);return df(t,[`clav`+i,n*.7],[`chest`,n*.3],[`upperArm`+i,Math.max(0,1-n-r*.5)],[`foreArm`+i,r*.5])}})}for(let[e,r]of l){let o=s.clone().addScaledVector(a,e*cf);u.push({c:o,rx:r,rz:r*.92,color:n.foreArm(e),params:[0,0,1,1],skin:()=>{let n=1-sd(0,.2,e),r=sd(.85,1,e);return df(t,[`upperArm`+i,n*.5],[`foreArm`+i,Math.max(0,1-n*.5-r*.4)],[`hand`+i,r*.4])}})}e.loft(u,{segs:12,capStart:.01,capEnd:.005})}function gf(e,t,n,r,i){let a=r>0?`L`:`R`,o=r>0?af:of,s=t.p(`hand`+a),c=[[t.i(`hand`+a),1]];e.color(n.skin).params({2:1});let l=new z(-o.y,o.x,0).multiplyScalar(r),u=new R().setFromUnitVectors(new z(0,-1,0),o);if(i){let t=s.clone().addScaledVector(o,.042);e.ellipsoid(t,[.026,.042,.03],{quat:u,skin:c,segs:12,rings:8}),e.ellipsoid(t.clone().addScaledVector(o,.012).addScaledVector(l,-.012),[.024,.03,.034],{quat:u,skin:c,segs:10,rings:6});let n=s.clone().addScaledVector(o,.02).add(W(0,0,.022)).addScaledVector(l,-.012),r=n.clone().addScaledVector(o,.03).add(W(0,0,.012)).addScaledVector(l,-.016);e.tube([n,r],[.011,.009],{skin:c,segs:8})}else{let t=s.clone().addScaledVector(o,.04);e.ellipsoid(t,[.017,.04,.03],{quat:u,skin:c,segs:12,rings:8});let n=s.clone().addScaledVector(o,.088).addScaledVector(l,-.006);e.ellipsoid(n,[.013,.034,.027],{quat:u,skin:c,segs:10,rings:8});let r=s.clone().addScaledVector(o,.02).add(W(0,0,.02)),i=r.clone().addScaledVector(o,.04).add(W(0,0,.016)).addScaledVector(l,-.01);e.tube([r,i],[.01,.008],{skin:c,segs:8})}e.resetStyle()}function _f(e,t,n,r){let i=r>0?`L`:`R`,a=t.p(`thigh`+i),o=t.p(`shin`+i),s=t.p(`foot`+i),c=o.clone().sub(a),l=c.length();c.normalize();let u=s.clone().sub(o),d=u.length();u.normalize();let f=[[-.06,.08,0],[.08,.078,0],[.35,.068,0],[.7,.054,0],[.9,.046,.002],[1,.044,.004]],p=[[.06,.043,0],[.22,.044,-.006],[.38,.045,-.01],[.62,.035,-.006],[.85,.028,-.002],[1,.026,0]],m=[];for(let[e,o,s]of f){let u=a.clone().addScaledVector(c,e*l);u.z+=s,u.x+=r*.004*(1-e),m.push({c:u,rx:o,rz:o,color:n.leg(u.y),params:[0,0,1,1],skin:()=>{let n=1-sd(-.06,.16,e),r=sd(.85,1.05,e);return df(t,[`hips`,n*.6],[`thigh`+i,Math.max(0,1-n*.6-r*.5)],[`shin`+i,r*.5])}})}for(let[e,r,a]of p){let s=o.clone().addScaledVector(u,e*d);s.z+=a,m.push({c:s,rx:r,rz:r*(e>.15&&e<.6?1.08:1),color:n.leg(s.y),params:[0,0,1,1],skin:()=>{let n=1-sd(0,.16,e),r=sd(.85,1,e);return df(t,[`thigh`+i,n*.5],[`shin`+i,Math.max(0,1-n*.5-r*.5)],[`foot`+i,r*.5])}})}e.loft(m,{segs:14});let h=t.p(`toe`+i),g=[[t.i(`foot`+i),1]],_=[[t.i(`toe`+i),1]],v=[{c:W(s.x,.1,s.z),rx:.03,rz:.032,skin:g},{c:W(s.x,.065,s.z-.006),rx:.034,rz:.042,skin:g},{c:W(s.x,.035,s.z+.005),rx:.036,rz:.05,skin:g}];for(let e of v)e.color=n.boot;e.color(n.boot),e.loft(v,{segs:14,capStart:!0});let y=[{c:W(s.x,.035,s.z-.04),rx:.03,rz:.03,front:W(0,1,0),skin:g},{c:W(s.x,.038,s.z+0),rx:.036,rz:.036,front:W(0,1,0),skin:g},{c:W(h.x,.034,h.z-.03),rx:.036,rz:.028,front:W(0,1,0),skin:[[t.i(`foot`+i),.5],[t.i(`toe`+i),.5]]},{c:W(h.x,.028,h.z+.02),rx:.03,rz:.022,front:W(0,1,0),skin:_},{c:W(h.x,.024,h.z+.045),rx:.016,rz:.014,front:W(0,1,0),skin:_}];for(let e of y)e.color=n.boot,e.shape=e=>Math.cos(e)<0?1-.45*(-Math.cos(e))**3:1;e.loft(y,{segs:14,capStart:!0,capEnd:!0}),e.color(n.bootTrim),e.superellipsoid(W(s.x,.011,(s.z+h.z)/2-.005),[.036,.011,.1],4,{skin:[[t.i(`foot`+i),.6],[t.i(`toe`+i),.4]]}),e.resetStyle()}function vf(e,t,n){let r=lf,i=[[-.119,.004,.004,.056],[-.114,.018,.016,.05],[-.1,.036,.034,.038],[-.08,.054,.054,.024],[-.056,.068,.072,.014],[-.03,.08,.086,.007],[-0,.087,.094,.002],[.035,.088,.097,-.003],[.066,.079,.09,-.007],[.09,.06,.072,-.009],[.105,.034,.044,-.01],[.111,.008,.012,-.01]],a=[[t.i(`head`),1]],o=i.map(([e,t,i,o])=>({c:W(r.x,r.y+e,r.z+o),rx:t,rz:i,skin:a,color:n.skin,params:[0,0,1,.6],shape:t=>{let n=e<.04&&e>-.09?1-.05*Math.max(Math.cos(t),0)**4:1,r=e<0&&e>-.07?1+.03*Math.exp(-(((Math.abs(pf(t))-.9)/.4)**2)):1,i=Math.abs(e+.046)<.012?1+.05*Math.exp(-((pf(t)/.1)**2))*(1-Math.abs(e+.046)/.012):1;return n*r*i}})),s=e.count;e.loft(o,{segs:32,capStart:!0,capEnd:!0,sphereNormal:r.clone().add(W(0,-.01,-.01))});for(let t=s;t<e.count;t++){let i=e.pos[t*3]-r.x,a=e.pos[t*3+1]-r.y,o=e.pos[t*3+2]-r.z;e.uv[t*2]=.5+i/(2*n.W),e.uv[t*2+1]=.5+a/(2*n.W);let s=o/(Math.sqrt(i*i+a*.6*(a*.6)+o*o)||1);e.prm2[t*4+2]=sd(.25,.55,s)}}var yf={skin:U(0xffe4d6),hair:U(2501706),hairTip:U(3886210),white:U(0xf5f4fb),navy:U(2502494),red:U(0xd02a3e),gold:U(0xe8c37a),skirt:U(2633816),ice:U(0x9fdcff),stock:U(1841702),boot:U(2827574)},bf=lf,xf=(e,t,n)=>W(bf.x+e,bf.y+t,bf.z+n);function Sf(){let e=uf(),t=(e,t,n)=>[bf.x+e,bf.y+t,bf.z+n];[t(0,.088,-.088),t(0,.08,-.152),t(0,0,-.198),t(0,-.12,-.212),t(0,-.25,-.198),t(0,-.38,-.17)].forEach((t,n)=>e.push({name:`pony`+n,parent:n===0?`head`:`pony`+(n-1),pos:t}));for(let n of[1,-1]){let r=n>0?`L`:`R`;e.push({name:`lock`+r+`0`,parent:`head`,pos:t(n*.088,-.02,.04)}),e.push({name:`lock`+r+`1`,parent:`lock`+r+`0`,pos:t(n*.088,-.12,.042)})}for(let t=0;t<8;t++){let n=t/8*Math.PI*2,r=Math.sin(n),i=Math.cos(n);e.push({name:`skirt${t}a`,parent:`hips`,pos:[r*.13,.985,i*.092-.004]}),e.push({name:`skirt${t}b`,parent:`skirt${t}a`,pos:[r*.175,.835,i*.145-.004]})}for(let t of[1,-1]){let n=t>0?`L`:`R`,r=t>0?af:of,i=new z(...e.find(e=>e.name===`foreArm`+n).pos),a=i.clone().addScaledVector(r,.05),o=i.clone().addScaledVector(r,cf*.95);e.push({name:`sleeve`+n+`0`,parent:`foreArm`+n,pos:[a.x,a.y,a.z]}),e.push({name:`sleeve`+n+`1`,parent:`sleeve`+n+`0`,pos:[o.x,o.y,o.z]})}for(let t of[1,-1]){let n=t>0?`L`:`R`;e.push({name:`obi`+n+`0`,parent:`spine`,pos:[t*.02,1.02,-.118]}),e.push({name:`obi`+n+`1`,parent:`obi`+n+`0`,pos:[t*.05,.88,-.13]})}return e}function Cf(){let e=yf,t=new Gd(Sf()),n=new Bd,r={skin:e.skin,bust:.07,torso:(t,n)=>{if(t<1)return e.skirt;let r=Math.abs(n),i=(t-1.175)*3.2;return t>1.175&&r<i||t>1.31?e.skin:e.white},upperArm:t=>t<.1?e.white:e.skin,foreArm:()=>e.skin,leg:t=>t<.655?e.stock:t<.685?e.red:e.skin,boot:e.boot,bootTrim:U(1512477)};ff(n,t,r),mf(n,t,r),hf(n,t,r,1),hf(n,t,r,-1),gf(n,t,r,1,!1),gf(n,t,r,-1,!0),_f(n,t,r,1),_f(n,t,r,-1),wf(n,t),Tf(n,t),Ef(n,t),Df(n,t),Of(n,t),Af(n,t),kf(n,t);let i=yu({vertexColors:!0}),a=t.skinned(n.build(),i,2.4);a.name=`body`;let o=new Bd;vf(o,t,{skin:e.skin,W:.1});let s=yu({map:bd({W:.1,eyeX:.037,eyeY:-.014,eyeW:.034,eyeH:.036,irisTop:`#16224f`,irisMid:`#2f6fc6`,irisBot:`#9be6ff`,pupil:`#0b1030`,lash:`#1a1424`,brow:`#2a2d48`,browY:.02,browTilt:.004,mouthY:-.073,lip:`#a0505a`,blush:.55,shadow:`#d0405a`,tsurime:.005}).tex,mapOverlay:!0,threshold:-.25,soft:.05});Ed(s,0);let c=t.skinned(o.build(),s,1.6);c.name=`face`;let l=new Bn;l.name=`Rin`,l.add(t.root),l.add(a),l.add(c);let u=jf(),d=new zn;d.name=`grip`;let f=t.p(`handR`),p=f.clone().addScaledVector(of,.045).sub(f);d.position.copy(p),t.b(`handR`).add(d),t.byName.grip=d,d.add(u.group);let m=Mf();return m.position.set(.155,.985-.93,.03),t.b(`hips`).add(m),{root:l,rig:t,springs:new rf(t,[{bones:[`pony0`,`pony1`,`pony2`,`pony3`,`pony4`,`pony5`],stiffness:9,drag:.1,gravity:4.5,radius:.035,tail:.12},{bones:[`lockL0`,`lockL1`],stiffness:16,drag:.15,gravity:3,radius:.012,tail:.1},{bones:[`lockR0`,`lockR1`],stiffness:16,drag:.15,gravity:3,radius:.012,tail:.1},...Array.from({length:8},(e,t)=>({bones:[`skirt${t}a`,`skirt${t}b`],stiffness:26,drag:.2,gravity:2,radius:.025,tail:.15})),{bones:[`sleeveL0`,`sleeveL1`],stiffness:14,drag:.14,gravity:4,radius:.03,tail:.06},{bones:[`sleeveR0`,`sleeveR1`],stiffness:14,drag:.14,gravity:4,radius:.03,tail:.06},{bones:[`obiL0`,`obiL1`],stiffness:8,drag:.12,gravity:4,radius:.02,tail:.1},{bones:[`obiR0`,`obiR1`],stiffness:8,drag:.12,gravity:4,radius:.02,tail:.1}],[{bone:`head`,offset:[0,.08,0],radius:.1},{bone:`chest`,offset:[0,.06,-.01],radius:.1},{bone:`spine`,offset:[0,0,-.01],radius:.1},{bone:`hips`,offset:[0,0,0],radius:.11},{bone:`thighL`,offset:[0,-.02,0],tail:[.008,-.38,.008],radius:.075},{bone:`thighR`,offset:[0,-.02,0],tail:[-.008,-.38,.008],radius:.075}]),body:a,face:c,faceMat:s,weapon:u.group,weaponBase:u.base,weaponTip:u.tip,mats:Du(l),height:1.62}}function wf(e,t){let n=yf,r=[[t.i(`chest`),1]];for(let t of[1,-1]){let i=[];for(let e=0;e<=8;e++){let n=id(1.325,1.17,e/8),r=Math.max((n-1.175)*3.2,.02)*t,a=id(.07,.135,sd(1.32,1.22,n)),o=id(.055,.095,sd(1.32,1.2,n)),s=W(Math.sin(r)*a*1.03,n,Math.cos(r)*o*1.06+.01);n>1.3&&(s.z-=(n-1.3)*.8),i.push(s)}e.color(n.navy),e.tube(i,i.map((e,t)=>.009-t*2e-4),{skin:r,segs:6,front:W(0,0,1)}),e.color(n.red),e.tube(i.map(e=>e.clone().add(W(t*.004,0,.006))),.0035,{skin:r,segs:5})}e.resetStyle()}function Tf(e,t){let n=yf,r=(e,n)=>{let r=sd(.98,1.06,n.y);return[[t.i(`hips`),1-r],[t.i(`spine`),r]]},i=[{c:W(0,.975,-.005),rx:.15,rz:.104},{c:W(0,1,-.003),rx:.145,rz:.1},{c:W(0,1.04,0),rx:.127,rz:.089},{c:W(0,1.075,.002),rx:.124,rz:.088},{c:W(0,1.095,.003),rx:.126,rz:.089}].map(e=>({...e,skin:r,color:n.red}));e.loft(i,{segs:28,thickness:.006}),e.color(n.gold).params2({0:.4});let a=[];for(let e=0;e<=28;e++){let n=e/28*Math.PI*2;a.push({c:W(Math.sin(n)*.135,1.035,Math.cos(n)*.097),rx:.005,rz:.005,skin:[[t.i(`spine`),.5],[t.i(`hips`),.5]]})}e.loft(a,{segs:6}),e.resetStyle();let o=[[t.i(`spine`),1]];e.color(n.red);for(let t of[1,-1]){let n=new R().setFromEuler(new Sn(.2,0,t*.35));e.ellipsoid(W(t*.062,1.06,-.128),[.065,.04,.022],{quat:n,skin:o,segs:14,rings:8})}e.ellipsoid(W(0,1.05,-.132),[.026,.03,.022],{skin:o,segs:10,rings:8});for(let n of[1,-1]){let r=n>0?`L`:`R`,i=t.p(`obi`+r+`0`),a=t.p(`obi`+r+`1`),o=Hd([W(n*.008,1.045,-.13),i.clone().add(W(0,0,-.008)),a,a.clone().add(W(n*.02,-.1,-.012))],7),s=[t.i(`obi`+r+`0`),t.i(`obi`+r+`1`)];e.strand(o,o.map((e,t)=>t===o.length-1?.012:.028+t*.002),.006,W(0,.9,.2),{skin:(e,t)=>Wd(s,t),flat:W(0,0,-1)})}e.resetStyle()}function Ef(e,t){let n=yf,r=[];for(let[e,i,a,o]of[[1,.142,.098,0],[.95,.158,.114,.15],[.88,.182,.142,.4],[.8,.206,.168,.68],[.745,.22,.184,.86],[.738,.221,.185,.89],[.716,.225,.189,.97],[.71,.226,.19,1]])r.push({c:W(0,e,-.006),rx:i,rz:a,shape:e=>{let t=e*18/(Math.PI*2);return 1+.06*(Math.abs(t-Math.floor(t)-.5)*2-.5)*(.3+o)},color:o>.87?o>.96?n.white:n.ice:n.skirt,skin:(e,n)=>{let r=(Math.atan2(n.x,n.z)/(Math.PI*2)*8+8)%8,i=Math.floor(r)%8,a=(i+1)%8,s=r-Math.floor(r),c=1-s,l=1-sd(0,.35,o),u=sd(.2,1,o),d=[[t.i(`hips`),l]],f=1-l;return d.push([t.i(`skirt${i}a`),f*c*(1-u)]),d.push([t.i(`skirt${i}b`),f*c*u]),d.push([t.i(`skirt${a}a`),f*s*(1-u)]),d.push([t.i(`skirt${a}b`),f*s*u]),d.filter(e=>e[1]>.001)}});e.loft(r,{segs:72,thickness:.006,innerColor:U(1711932)})}function Df(e,t){let n=yf;for(let r of[1,-1]){let i=r>0?`L`:`R`,a=r>0?af:of,o=t.p(`upperArm`+i),s=t.p(`foreArm`+i),c=[];for(let[e,r]of[[.42,.046],[.5,.047],[.62,.052],[.85,.062]])c.push({c:o.clone().addScaledVector(a,e*sf),rx:r,rz:r,color:e<.52?n.red:n.white,skin:[[t.i(`upperArm`+i),e<.8?1:.7],[t.i(`foreArm`+i),e<.8?0:.3]]});let l=[[.05,.066],[.35,.074],[.7,.083],[.92,.088],[1,.09],[1.08,.091]],u=[t.i(`foreArm`+i),t.i(`sleeve`+i+`0`),t.i(`sleeve`+i+`1`)];for(let[e,t]of l){let r=s.clone().addScaledVector(a,e*cf);r.y-=(t-.066)*.6,c.push({c:r,rx:t*.82,rz:t,color:e>1.04?n.navy:e>.96?n.ice:n.white,skin:Wd(u,Math.min(1,Math.max(0,e/1.1)))})}e.loft(c,{segs:18,thickness:.005,innerColor:n.ice})}}function Of(e,t){let n=yf;for(let r of[1,-1]){let i=r>0?`L`:`R`,a=t.p(`foot`+i);e.color(n.red);let o=[];for(let e=0;e<=16;e++){let n=e/16*Math.PI*2;o.push({c:W(a.x+Math.sin(n)*.033,.105+Math.cos(n)*.004,a.z+Math.cos(n)*.035),rx:.004,rz:.004,skin:[[t.i(`foot`+i),.7],[t.i(`shin`+i),.3]]})}e.loft(o,{segs:5}),e.resetStyle()}}function kf(e,t){let n=yf;e.color(n.navy);let r=[];for(let e=0;e<=18;e++){let n=e/18*Math.PI*2;r.push({c:W(Math.sin(n)*.0345,1.352,Math.cos(n)*.0335),rx:.0055,rz:.0055,skin:[[t.i(`neck`),1]]})}e.loft(r,{segs:5}),e.color(n.gold).params({0:.25}).params2({0:.8}),e.ellipsoid(W(0,1.338,.039),[.008,.01,.004],{skin:[[t.i(`neck`),1]],segs:8,rings:6}),e.resetStyle()}function Af(e,t){let n=yf,r=[[t.i(`head`),1]],i=e=>n.hair.clone().lerp(n.hairTip,sd(.3,1,e));e.params({1:1,3:.8}),e.color(n.hair);let a=bf.clone().add(W(0,.012,-.008));e.ellipsoid(a,[.1,.116,.108],{segs:28,rings:18,skin:r,deform:(e,t)=>{let n=t.z,r=id(-.62,.4,sd(-.25,.5,n)),i=id(.82,1,sd(r-.1,r+.02,t.y)),a=1+.05*sd(.2,-.6,n)*sd(-.5,.4,t.y);e.multiplyScalar(i*a)},smoothNormal:!0});let o=(t,n,a,o,s=7,c=bf,l)=>{let u=Hd(t,s),d=u.map((e,t)=>{let r=t/(s-1);return n*(r<.25?id(.75,1,r/.25):(1-(r-.25)/.75)**.85)});e.strand(u,d,a,c,{skin:o??(()=>r),colors:u.map((e,t)=>i(t/(s-1))),flat:l})};for(let[e,t,n,r]of[[-.07,-.085,-.03,.026],[-.05,-.058,0,.03],[-.03,-.035,-.012,.028],[-.012,-.006,.012,.026],[.008,.012,-.022,.025],[.026,.034,.006,.028],[.046,.056,-.008,.03],[.066,.083,-.035,.026]]){let i=Math.sqrt(Math.max(1e-4,.0105-e*e))-.005;o([xf(e*.6,.1,i*.4),xf(e*.9,.075,.09),xf((e+t)/2,.035,.108),xf(t,n,.1-Math.abs(t)*.25)],r,.008)}for(let e of[1,-1]){let n=e>0?`L`:`R`,r=[t.i(`head`),t.i(`lock`+n+`0`),t.i(`lock`+n+`1`)];o([xf(e*.07,.07,.05),xf(e*.093,0,.055),xf(e*.094,-.1,.048),xf(e*.088,-.21,.036)],.034,.01,(e,t)=>Wd(r,Math.min(1,t*1.05)),9),o([xf(e*.078,.06,.02),xf(e*.1,-.02,.02),xf(e*.098,-.12,.015)],.03,.01,(e,t)=>Wd(r.slice(0,2),t),7)}for(let e=0;e<7;e++){let t=id(-.08,.08,e/6);o([xf(t*.8,.06,-.085),xf(t*1.05,-.03,-.112),xf(+t,-.11,-.092)],.036,.012,void 0,6)}for(let e of[1,-1])o([xf(e*.08,.03,-.04),xf(e*.106,-.05,-.04),xf(e*.095,-.12,-.05)],.034,.012,void 0,6);let s=[0,1,2,3,4,5].map(e=>t.i(`pony`+e)),c=[0,1,2,3,4,5].map(e=>t.p(`pony`+e));c.push(c[5].clone().add(W(0,-.12,.02)));let l=Hd(c,24),u=e=>{let t=e*(l.length-1),n=Math.min(Math.floor(t),l.length-2);return l[n].clone().lerp(l[n+1],t-n)},d=e=>u(Math.min(1,e+.02)).sub(u(Math.max(0,e-.02))).normalize();for(let t=0;t<9;t++){let n=t/9*Math.PI*2+.3,r=id(.78,1,t*37%10/10),a=[];for(let e=0;e<14;e++){let t=e/13*r,i=u(t),o=d(t),s=W(1,0,0),c=new z().crossVectors(o,s).normalize(),l=(t<.06?.2:+Math.sin(Math.min(1,(t-.02)/.9)*Math.PI)+.25)*.05;i.addScaledVector(s,Math.cos(n)*l*1.1).addScaledVector(c,Math.sin(n)*l*.8),a.push(i)}let o=a.map((e,t)=>{let n=t/13;return n<.08?.022:.04*(1-n)**.7+.006*(1-n)}),c=u(.4);e.strand(a,o,a.map((e,t)=>.016*(1-t/14)+.004),c,{skin:e=>Wd(s,Math.min(1,e/13*r)),colors:a.map((e,t)=>i(t/13)),flat:W(Math.cos(n),Math.sin(n)*.6,-.4).normalize()})}e.params({1:0,3:1});let f=u(.05),p=d(.05);e.color(n.red);let m=new R().setFromUnitVectors(W(0,1,0),p);e.ellipsoid(f,[.03,.014,.03],{quat:m,skin:[[s[0],.6],[s[1],.4]],segs:14,rings:6});for(let t of[1,-1]){let r=new R().setFromEuler(new Sn(.5,t*.4,t*.9));e.ellipsoid(f.clone().add(W(t*.042,.012,-.004)),[.036,.018,.009],{quat:r,skin:[[s[0],1]],segs:10,rings:6});let i=[f.clone().add(W(t*.01,-.01,-.01)),f.clone().add(W(t*.03,-.08,-.03)),f.clone().add(W(t*.035,-.17,-.04))];e.tube(Hd(i,6),[.004,.004,.004,.004,.004,.004],{skin:[[s[1],.5],[s[2],.5]],segs:5}),e.color(n.gold),e.ellipsoid(i[2].clone().add(W(0,-.012,0)),[.008,.016,.008],{skin:[[s[2],1]],segs:8,rings:6}),e.color(n.red)}e.color(U(0xbfe6ff)).params({0:.5}).params2({0:.8});let h=xf(.085,.06,.035),g=[];for(let e=0;e<=8;e++){let t=id(-1.9,1.9,e/8);g.push(h.clone().add(W(.004,Math.sin(t)*.022,Math.cos(t)*.022)))}e.tube(g,g.map((e,t)=>.0018+.0042*Math.sin(t/8*Math.PI)),{skin:r,segs:6}),e.resetStyle()}function jf(){let e=new Bd,t=yf,n=[[0,1]],r=[];for(let e=0;e<=12;e++){let i=id(-.2,.045,e/12);r.push({c:W(0,0,i),rx:.0125,rz:.0165,front:W(0,1,0),color:e%2==0?t.navy:U(0xe9e6f2),skin:n})}e.loft(r,{segs:8,capStart:!0,capEnd:!0}),e.color(t.gold).params2({0:.8}),e.ellipsoid(W(0,0,-.205),[.015,.019,.016],{skin:n,segs:10,rings:6}),e.color(U(2765136));let i=[.045,.058].map(e=>({c:W(0,0,e),rx:.05,rz:.05,front:W(0,1,0),shape:e=>1+.13*Math.cos(e*6),skin:n}));e.loft(i,{segs:36,capStart:!0,capEnd:!0}),e.color(t.gold);let a=[];for(let e=0;e<=36;e++){let t=e/36*Math.PI*2,r=.05*(1+.13*Math.cos(t*6));a.push({c:W(Math.sin(t)*r,Math.cos(t)*r,.0515),rx:.003,rz:.003,skin:n})}e.loft(a,{segs:5}),e.superellipsoid(W(0,.002,.072),[.007,.019,.014],4,{skin:n}),e.resetStyle();let o=.76,s=.075,c=[];for(let e=0;e<=22;e++){let t=e/22,r=s+t*o,i=.045*t**1.7,a=id(.0165,.013,t),l=id(.0036,.0024,t);if(t>.9){let e=(t-.9)/.1;a*=Math.sqrt(Math.max(0,1-e*e)),l*=1-e*.7}c.push({c:W(0,i-a*.15*(t>.9),r),rx:Math.max(l,4e-4),rz:Math.max(a,6e-4),front:W(0,1,0),skin:n,color:e=>U(Math.cos(e)<-.2?0xbdf0ff:0xd5dfec),shape:e=>Math.cos(e)<0?1-.05*Math.abs(Math.sin(e))**3:1})}let l=e.count;e.params2({0:.9,3:.6}),e.loft(c,{segs:8,capStart:!0,capEnd:!0});for(let t=l;t<e.count;t++){let n=e.pos[t*3+1],r=(e.pos[t*3+2]-s)/o;n<.045*Math.max(r,0)**1.7-.004&&(e.prm[t*4]=.75)}e.resetStyle();let u=new pi(e.build(!1),yu({vertexColors:!0,emissiveBoost:2.2}));u.castShadow=!0,Eu(u,1.6,1317420);let d=new Bn;d.name=`katana`,d.add(u);let f=new zn;f.position.set(0,0,.135);let p=new zn;return p.position.set(0,.045,.835),d.add(f,p),{group:d,base:f,tip:p,mesh:u}}function Mf(){let e=new Bd,t=yf,n=[[0,1]],r=[];for(let e=0;e<=16;e++){let i=e/16,a=.045*i**1.7;r.push({c:W(0,a,i*.8),rx:.011,rz:i>.96?.018*(1-(i-.96)*10)+.004:.02,front:W(0,1,0),skin:n,color:i<.04||i>.95?t.gold:i>.08&&i<.13?t.red:U(1777459)})}e.params2({0:.6}),e.loft(r,{segs:10,capStart:!0,capEnd:!0});let i=new pi(e.build(!1),yu({vertexColors:!0}));i.castShadow=!0,Eu(i,1.6,1053472);let a=new Bn;a.name=`saya`;let o=W(.12,-.45,-1).normalize();a.quaternion.setFromUnitVectors(W(0,0,1),o);let s=new Bn;return s.add(i),a.add(s),a}var Nf=(...e)=>Object.assign({},...e),Pf={hips_pos:[0,-.035,0],hips:[0,14,0],spine:[6,-4,0],chest:[4,-12,0],neck:[-2,0,0],head:[-4,2,0],thighL:[-22,-10,8],shinL:[24,0,0],footL:[-4,0,0],thighR:[16,-10,-10],shinR:[20,0,0],footR:[-12,0,0],clavL:[0,0,0],upperArmL:[-22,0,10],foreArmL:[-38,0,0],handL:[0,0,-10],clavR:[0,0,-4],upperArmR:[14,10,-14],foreArmR:[-14,0,0],handR:[128,-20,0],grip:[0,0,0]},Ff=(e,t,n)=>[e,t,n],If=[90,0,-25],Lf={handR:If,grip:[0,0,180]},Rf={handR:If,grip:[0,0,0]},zf=Lf,Bf=Rf,Vf=Rf,Hf=Lf,Uf={thighL:[-42,-6,8],shinL:[46,0,0],footL:[-6,0,0],thighR:[32,-8,-10],shinR:[20,0,0],footR:[-18,0,0]},Wf=[{name:`idle`,dur:2.6,loop:!0,base:Pf,keys:[{t:0,p:{}},{t:1.3,p:{spine:[8,-4,0],chest:[6,-12,0],upperArmL:[-24,0,12],head:[-6,4,0],hips_pos:Ff(0,-.042,0)}}]},{name:`run`,dur:.62,loop:!0,base:{spine:[16,0,0],chest:[4,0,0],neck:[-6,0,0],head:[-8,0,0],upperArmR:[42,4,-22],foreArmR:[-22,0,0],handR:[104,-12,0],clavR:[0,0,-4],foreArmL:[-55,0,0],handL:[0,0,-10]},keys:[{t:0,p:{hips_pos:Ff(0,-.03,0),hips:[0,-8,0],chest:[4,12,0],thighL:[-48,0,4],shinL:[22,0,0],footL:[-10,0,0],thighR:[30,0,-4],shinR:[58,0,0],footR:[24,0,0],upperArmL:[32,0,14]}},{t:.155,p:{hips_pos:Ff(0,.025,0),hips:[0,0,0],chest:[4,0,0],thighL:[-8,0,4],shinL:[16,0,0],footL:[0,0,0],thighR:[-30,0,-4],shinR:[96,0,0],footR:[10,0,0],upperArmL:[-8,0,14]}},{t:.31,p:{hips_pos:Ff(0,-.03,0),hips:[0,8,0],chest:[4,-12,0],thighR:[-48,0,-4],shinR:[22,0,0],footR:[-10,0,0],thighL:[30,0,4],shinL:[58,0,0],footL:[24,0,0],upperArmL:[-46,0,14]}},{t:.465,p:{hips_pos:Ff(0,.025,0),hips:[0,0,0],chest:[4,0,0],thighR:[-8,0,-4],shinR:[16,0,0],footR:[0,0,0],thighL:[-30,0,4],shinL:[96,0,0],footL:[10,0,0],upperArmL:[-8,0,14]}}]},{name:`dash`,dur:.4,base:Nf(Pf,{spine:[30,0,0],chest:[8,0,0],head:[-22,0,0],neck:[-10,0,0],upperArmL:[55,0,30],foreArmL:[-20,0,0],upperArmR:[58,0,-30],foreArmR:[-10,0,0],handR:[96,0,0],hips:[0,0,0]}),keys:[{t:0,p:{hips_pos:Ff(0,-.06,0),thighL:[-62,0,4],shinL:[62,0,0],thighR:[38,0,-4],shinR:[40,0,0],footR:[20,0,0]},e:`outExpo`},{t:.08,p:{hips_pos:Ff(0,-.14,0),thighL:[-70,0,4],shinL:[80,0,0],thighR:[44,0,-4],shinR:[30,0,0],footR:[24,0,0]},e:`outExpo`},{t:.4,p:{hips_pos:Ff(0,-.08,0),thighL:[-40,0,4],shinL:[50,0,0],thighR:[30,0,-4],shinR:[40,0,0],footR:[10,0,0]}}]},{name:`dodge_back`,dur:.42,base:Nf(Pf,{upperArmR:[30,0,-40],handR:[110,-20,0],upperArmL:[-10,0,40]}),keys:[{t:0,p:{}},{t:.08,p:{hips_pos:Ff(0,.05,0),spine:[-10,0,0],thighL:[-50,0,8],shinL:[70,0,0],thighR:[-20,0,-8],shinR:[80,0,0]},e:`outQuad`},{t:.26,p:{hips_pos:Ff(0,-.12,0),spine:[18,0,0],thighL:[-50,0,10],shinL:[60,0,0],thighR:[20,0,-10],shinR:[60,0,0]},e:`inQuad`},{t:.42,p:{}}]},{name:`atk1`,dur:.44,base:Nf(Pf),keys:[{t:0,p:{}},{t:.07,p:{face:3,hips:[0,-10,0],chest:[0,-34,0],spine:[8,-10,0],upperArmR:[-6,-40,-70],foreArmR:[-20,0,0],...zf,upperArmL:[-48,0,30],foreArmL:[-30,0,0],hips_pos:Ff(0,-.06,0)},e:`outQuad`},{t:.11,p:{face:3,hips:[0,8,0],chest:[0,2,0],spine:[9,4,0],upperArmR:[-8,40,-72],foreArmR:[-14,0,0],...zf,upperArmL:[-10,0,24],foreArmL:[-45,0,0],...Uf,hips_pos:Ff(0,-.08,0)},e:`linear`},{t:.16,p:{face:3,hips:[0,22,0],chest:[0,34,0],spine:[10,14,0],upperArmR:[-8,122,-66],foreArmR:[-10,0,0],...zf,upperArmL:[24,0,22],foreArmL:[-62,0,0],...Uf,hips_pos:Ff(0,-.085,0)},e:`outQuad`},{t:.3,p:{face:0,hips:[0,22,0],chest:[0,28,0],spine:[10,12,0],upperArmR:[-4,110,-60],foreArmR:[-14,0,0],...zf,upperArmL:[20,0,22],foreArmL:[-60,0,0],...Uf,hips_pos:Ff(0,-.08,0)}},{t:.44,p:{face:0}}],events:[{t:.09,name:`hit`}]},{name:`atk2`,dur:.46,base:Nf(Pf),keys:[{t:0,p:{}},{t:.07,p:{face:3,hips:[0,24,0],chest:[0,36,0],spine:[12,16,0],upperArmR:[-30,112,-36],foreArmR:[-24,0,0],...Bf,upperArmL:[20,0,22],foreArmL:[-60,0,0],...Uf,hips_pos:Ff(0,-.09,0)},e:`outQuad`},{t:.11,p:{face:3,hips:[0,8,0],chest:[0,4,0],spine:[6,0,0],upperArmR:[-74,40,-46],foreArmR:[-10,0,0],...Bf,upperArmL:[-20,0,30],foreArmL:[-40,0,0],...Uf,hips_pos:Ff(0,-.06,0)},e:`linear`},{t:.17,p:{face:3,hips:[0,-6,0],chest:[-6,-30,0],spine:[-4,-12,0],upperArmR:[-128,-24,-62],foreArmR:[-6,0,0],...Bf,upperArmL:[-40,0,40],foreArmL:[-20,0,0],...Uf,hips_pos:Ff(0,-.03,0)},e:`outQuad`},{t:.32,p:{face:0,hips:[0,-4,0],chest:[-4,-26,0],spine:[-2,-10,0],upperArmR:[-118,-20,-58],foreArmR:[-14,0,0],...Bf,upperArmL:[-36,0,36],foreArmL:[-26,0,0],...Uf,hips_pos:Ff(0,-.04,0)}},{t:.46,p:{face:0}}],events:[{t:.1,name:`hit`}]},{name:`atk3`,dur:.54,base:Nf(Pf),keys:[{t:0,p:{}},{t:.12,p:{face:3,hips:[0,4,0],chest:[-8,0,0],spine:[-10,0,0],head:[8,0,0],upperArmR:[-168,18,-12],foreArmR:[-34,0,0],...Vf,upperArmL:[-150,-18,12],foreArmL:[-40,0,0],thighL:[-30,0,6],shinL:[20,0,0],thighR:[10,0,-8],shinR:[10,0,0],hips_pos:Ff(0,0,0)},e:`outQuad`},{t:.2,p:{face:3,hips:[0,2,0],chest:[12,0,0],spine:[26,0,0],head:[-14,0,0],upperArmR:[-46,14,-8],foreArmR:[-6,0,0],...Vf,upperArmL:[-52,-22,4],foreArmL:[-20,0,0],thighL:[-58,0,6],shinL:[56,0,0],thighR:[34,0,-6],shinR:[18,0,0],footR:[-14,0,0],hips_pos:Ff(0,-.12,0)},e:`inCubic`},{t:.36,p:{face:0,chest:[10,0,0],spine:[22,0,0],head:[-12,0,0],upperArmR:[-40,14,-10],foreArmR:[-10,0,0],...Vf,upperArmL:[-40,-20,6],foreArmL:[-26,0,0],thighL:[-56,0,6],shinL:[56,0,0],thighR:[34,0,-6],shinR:[18,0,0],hips_pos:Ff(0,-.11,0)}},{t:.54,p:{face:0}}],events:[{t:.17,name:`hit`}]},{name:`atk4`,dur:.58,base:Nf(Pf,{hips_pos:Ff(0,-.1,0),spine:[14,0,-6],chest:[4,-10,0],upperArmR:[-8,-14,-76],foreArmR:[-8,0,0],...zf,upperArmL:[-30,0,60],foreArmL:[-20,0,0],thighL:[-30,-10,20],shinL:[40,0,0],thighR:[10,-10,-24],shinR:[36,0,0]}),keys:[{t:0,p:{hips_pos:Ff(0,-.04,0)}},{t:.08,p:{face:3},e:`outQuad`},{t:.4,p:{face:3}},{t:.58,p:{face:0,hips_pos:Ff(0,-.05,0)}}],events:[{t:.12,name:`hit`},{t:.22,name:`hit`},{t:.32,name:`hit`}]},{name:`atk5`,dur:.7,base:Nf(Pf),keys:[{t:0,p:{}},{t:.12,p:{face:3,hips_pos:Ff(0,-.17,0),hips:[0,6,0],spine:[28,0,0],chest:[8,-14,0],head:[-20,0,0],upperArmR:[32,-10,-14],foreArmR:[-10,0,0],...Hf,upperArmL:[-40,0,30],foreArmL:[-40,0,0],thighL:[-62,0,10],shinL:[80,0,0],thighR:[30,0,-10],shinR:[60,0,0],footR:[-20,0,0]},e:`outQuad`},{t:.18,p:{face:3,hips_pos:Ff(0,-.02,0),hips:[0,2,0],spine:[4,0,0],chest:[0,-4,0],head:[-6,0,0],upperArmR:[-70,-6,-18],foreArmR:[-4,0,0],...Hf,upperArmL:[10,0,30],foreArmL:[-30,0,0],thighL:[-30,0,6],shinL:[30,0,0],thighR:[10,0,-6],shinR:[40,0,0]},e:`linear`},{t:.25,p:{face:3,hips_pos:Ff(0,.1,0),spine:[-14,0,0],chest:[-8,0,0],head:[10,0,0],upperArmR:[-168,-4,-20],foreArmR:[-4,0,0],...Hf,upperArmL:[40,0,40],foreArmL:[-20,0,0],thighL:[-40,0,6],shinL:[70,0,0],thighR:[10,0,-6],shinR:[90,0,0],footL:[20,0,0],footR:[30,0,0]},e:`outQuad`},{t:.5,p:{face:0,hips_pos:Ff(0,.06,0),spine:[-8,0,0],chest:[-6,0,0],head:[6,0,0],upperArmR:[-160,-4,-20],foreArmR:[-10,0,0],...Hf,upperArmL:[36,0,36],foreArmL:[-24,0,0],thighL:[-30,0,6],shinL:[50,0,0],thighR:[0,0,-6],shinR:[60,0,0]}},{t:.7,p:{face:0}}],events:[{t:.19,name:`hit`}]},{name:`iai_charge`,dur:1.2,loop:!0,base:{hips_pos:Ff(0,-.2,0),hips:[0,46,0],spine:[22,-8,0],chest:[6,-14,0],neck:[0,-10,0],head:[-16,-20,0],thighL:[-56,-30,16],shinL:[82,0,0],footL:[-20,0,0],thighR:[40,-10,-24],shinR:[62,0,0],footR:[-30,0,0],upperArmR:[-46,72,-6],foreArmR:[-56,0,0],handR:[0,-10,0],upperArmL:[-14,0,6],foreArmL:[-64,0,0],handL:[0,0,0],face:1},keys:[{t:0,p:{}},{t:.6,p:{spine:[23,-8,0],hips_pos:Ff(0,-.205,0)}}]},{name:`iai_slash`,dur:.62,base:Nf(Pf),keys:[{t:0,p:{hips_pos:Ff(0,-.2,0),hips:[0,46,0],spine:[22,-8,0],chest:[6,-14,0],upperArmR:[-46,72,-6],foreArmR:[-56,0,0],...Bf,face:3,thighL:[-56,-30,16],shinL:[82,0,0],thighR:[40,-10,-24],shinR:[62,0,0]}},{t:.06,p:{face:3,hips_pos:Ff(0,-.17,0),hips:[0,0,0],spine:[16,-10,0],chest:[0,-36,0],head:[-10,20,0],upperArmR:[-12,-64,-76],foreArmR:[-4,0,0],...Bf,upperArmL:[10,0,50],foreArmL:[-20,0,0],thighL:[-64,0,10],shinL:[74,0,0],footL:[-10,0,0],thighR:[52,0,-14],shinR:[18,0,0],footR:[-26,0,0]},e:`outExpo`},{t:.4,p:{face:1,hips_pos:Ff(0,-.16,0),hips:[0,0,0],spine:[16,-10,0],chest:[0,-34,0],head:[-10,18,0],upperArmR:[-12,-62,-74],foreArmR:[-6,0,0],...Bf,upperArmL:[10,0,48],foreArmL:[-22,0,0],thighL:[-64,0,10],shinL:[74,0,0],thighR:[52,0,-14],shinR:[18,0,0],footR:[-26,0,0]}},{t:.62,p:{face:0}}],events:[{t:.03,name:`hit`}]},{name:`sheathe`,dur:.9,base:Nf(Pf),keys:[{t:0,p:{}},{t:.22,p:{face:2,hips:[0,30,0],spine:[4,-10,0],chest:[0,-18,0],head:[-2,-12,0],upperArmR:[-40,66,-4],foreArmR:[-60,0,0],handR:[0,-10,0],upperArmL:[-14,0,6],foreArmL:[-60,0,0],thighL:[-14,-20,8],shinL:[14,0,0],thighR:[10,-20,-8],shinR:[10,0,0],hips_pos:Ff(0,-.02,0)},e:`outCubic`},{t:.72,p:{face:2,hips:[0,30,0],spine:[4,-10,0],chest:[0,-18,0],head:[-2,-12,0],upperArmR:[-40,66,-4],foreArmR:[-60,0,0],handR:[0,-10,0],upperArmL:[-14,0,6],foreArmL:[-60,0,0],thighL:[-14,-20,8],shinL:[14,0,0],thighR:[10,-20,-8],shinR:[10,0,0],hips_pos:Ff(0,-.02,0)}},{t:.9,p:{face:0}}],events:[{t:.2,name:`sheathe`},{t:.6,name:`click`},{t:.86,name:`draw`}]},{name:`blink_a`,dur:.2,base:Nf(Pf,Uf),keys:[{t:0,p:{face:3,hips:[0,-10,0],chest:[0,-34,0],upperArmR:[-6,-40,-70],...zf,upperArmL:[-48,0,30],hips_pos:Ff(0,-.1,0)}},{t:.07,p:{face:3,hips:[0,20,0],chest:[0,34,0],upperArmR:[-8,122,-66],...zf,upperArmL:[24,0,22],hips_pos:Ff(0,-.1,0)},e:`outQuad`},{t:.2,p:{face:3,hips:[0,20,0],chest:[0,30,0],upperArmR:[-8,118,-66],...zf,upperArmL:[24,0,22],hips_pos:Ff(0,-.1,0)}}]},{name:`blink_b`,dur:.2,base:Nf(Pf,Uf),keys:[{t:0,p:{face:3,hips:[0,24,0],chest:[0,36,0],upperArmR:[-30,112,-36],...Bf,hips_pos:Ff(0,-.1,0)}},{t:.07,p:{face:3,hips:[0,-6,0],chest:[-6,-30,0],upperArmR:[-128,-24,-62],...Bf,upperArmL:[-40,0,40],hips_pos:Ff(0,-.06,0)},e:`outQuad`},{t:.2,p:{face:3,hips:[0,-6,0],chest:[-6,-28,0],upperArmR:[-124,-22,-62],...Bf,upperArmL:[-40,0,40],hips_pos:Ff(0,-.06,0)}}]},{name:`ult_rise`,dur:.7,base:Nf(Pf),keys:[{t:0,p:{hips_pos:Ff(0,-.18,0),spine:[24,0,0],thighL:[-50,0,8],shinL:[80,0,0],thighR:[20,0,-8],shinR:[70,0,0]}},{t:.25,p:{face:3,hips_pos:Ff(0,0,0),hips:[0,0,0],spine:[-12,0,0],chest:[-6,0,0],head:[16,0,0],upperArmR:[-176,0,-8],foreArmR:[-6,0,0],...Vf,upperArmL:[-176,0,10],foreArmL:[-10,0,0],thighL:[-60,0,8],shinL:[110,0,0],thighR:[-20,0,-8],shinR:[120,0,0],footL:[30,0,0],footR:[30,0,0]},e:`outCubic`},{t:.7,p:{face:3,hips_pos:Ff(0,0,0),hips:[0,0,0],spine:[-12,0,0],chest:[-6,0,0],head:[16,0,0],upperArmR:[-176,0,-8],foreArmR:[-6,0,0],...Vf,upperArmL:[-176,0,10],foreArmL:[-10,0,0],thighL:[-60,0,8],shinL:[110,0,0],thighR:[-20,0,-8],shinR:[120,0,0],footL:[30,0,0],footR:[30,0,0]}}]},{name:`ult_final`,dur:1,base:Nf(Pf),keys:[{t:0,p:{face:3,hips_pos:Ff(0,0,0),hips:[0,0,0],spine:[-16,0,0],chest:[-8,0,0],head:[16,0,0],upperArmR:[-176,0,-8],foreArmR:[-30,0,0],...Vf,upperArmL:[-176,0,10],foreArmL:[-34,0,0],thighL:[-60,0,8],shinL:[110,0,0],thighR:[-20,0,-8],shinR:[120,0,0]}},{t:.16,p:{face:3,hips_pos:Ff(0,-.2,0),hips:[0,0,0],spine:[34,0,0],chest:[12,0,0],head:[-24,0,0],upperArmR:[-30,10,-10],foreArmR:[-4,0,0],...Vf,upperArmL:[-36,-20,10],foreArmL:[-10,0,0],thighL:[-76,0,10],shinL:[96,0,0],footL:[-10,0,0],thighR:[44,0,-10],shinR:[40,0,0],footR:[-20,0,0]},e:`inCubic`},{t:.75,p:{face:1,hips_pos:Ff(0,-.2,0),spine:[32,0,0],chest:[12,0,0],head:[-24,0,0],upperArmR:[-28,10,-10],foreArmR:[-6,0,0],...Vf,upperArmL:[-34,-20,10],foreArmL:[-12,0,0],thighL:[-76,0,10],shinL:[96,0,0],thighR:[44,0,-10],shinR:[40,0,0],footR:[-20,0,0]}},{t:1,p:{face:0}}],events:[{t:.14,name:`hit`}]},{name:`hit`,dur:.4,base:Nf(Pf),keys:[{t:0,p:{}},{t:.06,p:{face:5,spine:[-14,0,8],chest:[-8,-10,0],head:[-16,10,0],upperArmL:[10,0,40],foreArmL:[-20,0,0],hips_pos:Ff(0,-.05,-.04)},e:`outQuad`},{t:.4,p:{face:0}}]},{name:`down`,dur:.8,base:Nf(Pf),keys:[{t:0,p:{}},{t:.5,p:{face:2,hips_pos:Ff(0,-.42,.05),hips:[0,10,0],spine:[30,0,0],chest:[10,0,0],head:[30,0,0],thighL:[-90,0,6],shinL:[100,0,0],footL:[10,0,0],thighR:[-10,0,-6],shinR:[120,0,0],footR:[40,0,0],upperArmR:[-20,0,-20],foreArmR:[-20,0,0],handR:[150,0,0],upperArmL:[-30,0,10],foreArmL:[-50,0,0]},e:`outQuad`},{t:.8,p:{face:2,hips_pos:Ff(0,-.42,.05),hips:[0,10,0],spine:[30,0,0],chest:[10,0,0],head:[30,0,0],thighL:[-90,0,6],shinL:[100,0,0],footL:[10,0,0],thighR:[-10,0,-6],shinR:[120,0,0],footR:[40,0,0],upperArmR:[-20,0,-20],foreArmR:[-20,0,0],handR:[150,0,0],upperArmL:[-30,0,10],foreArmL:[-50,0,0]}}]},{name:`win`,dur:2.2,base:Nf(Pf),keys:[{t:0,p:{}},{t:.35,p:{face:0,hips:[0,6,0],chest:[0,-6,0],spine:[-2,0,0],upperArmR:[-120,-40,-60],foreArmR:[-10,0,0],...Bf,head:[-6,16,0]},e:`outCubic`},{t:.75,p:{face:0,hips:[0,6,0],chest:[0,-6,0],spine:[-2,0,0],upperArmR:[-20,-30,-70],foreArmR:[-10,0,0],...Bf,head:[-6,16,0]},e:`inOutQuad`},{t:1.15,p:{face:4,hips:[0,30,0],spine:[2,-10,0],chest:[0,-18,0],head:[-6,-24,6],upperArmR:[-40,66,-4],foreArmR:[-60,0,0],handR:[0,-10,0],upperArmL:[-14,0,6],foreArmL:[-60,0,0],thighL:[-6,-20,6],shinL:[8,0,0],thighR:[6,-20,-6],shinR:[6,0,0],hips_pos:Ff(0,-.01,0)},e:`outCubic`},{t:2.2,p:{face:4,hips:[0,30,0],spine:[2,-10,0],chest:[0,-18,0],head:[-6,-24,6],upperArmR:[-40,66,-4],foreArmR:[-60,0,0],handR:[0,-10,0],upperArmL:[-14,0,6],foreArmL:[-60,0,0],thighL:[-6,-20,6],shinL:[8,0,0],thighR:[6,-20,-6],shinR:[6,0,0],hips_pos:Ff(0,-.01,0)}}],events:[{t:1,name:`sheathe`},{t:1.12,name:`click`}]}],Gf={skin:U(0xffe8dc),hair:U(0xf0cf8e),hairTip:U(0xfff0cf),indigo:U(3878782),violet:U(6967236),white:U(0xf7f5ff),gold:U(0xf2c96a),inner:U(0xd9d2ff),stock:U(0xf3f1ff),boot:U(2893144)},Kf=lf,qf=(e,t,n)=>W(Kf.x+e,Kf.y+t,Kf.z+n);function Jf(){let e=uf(),t=(e,t,n)=>[Kf.x+e,Kf.y+t,Kf.z+n];for(let[n,r]of[[`L`,.075],[`C`,0],[`R`,-.075]])[t(r*.8,0,-.1),t(r*1.2,-.16,-.13),t(r*1.35,-.34,-.15),t(r*1.4,-.52,-.14)].forEach((t,r)=>e.push({name:`hb${n}${r}`,parent:r===0?`head`:`hb${n}${r-1}`,pos:t}));for(let n of[1,-1]){let r=n>0?`L`:`R`;e.push({name:`lock`+r+`0`,parent:`head`,pos:t(n*.09,-.04,.035)}),e.push({name:`lock`+r+`1`,parent:`lock`+r+`0`,pos:t(n*.094,-.16,.035)})}for(let t=0;t<8;t++){let n=t/8*Math.PI*2,r=Math.sin(n),i=Math.cos(n);e.push({name:`skirt${t}a`,parent:`hips`,pos:[r*.13,.985,i*.092-.004]}),e.push({name:`skirt${t}b`,parent:`skirt${t}a`,pos:[r*.19,.76,i*.16-.004]})}for(let[t,n]of[[`oL`,1.75],[`oB`,Math.PI],[`oR`,-1.75]]){let r=Math.sin(n),i=Math.cos(n);e.push({name:`${t}0`,parent:`hips`,pos:[r*.15,.97,i*.11]}),e.push({name:`${t}1`,parent:`${t}0`,pos:[r*.21,.66,i*.18]}),e.push({name:`${t}2`,parent:`${t}1`,pos:[r*.24,.42,i*.21]})}for(let t of[1,-1]){let n=t>0?`L`:`R`,r=t>0?af:of,i=new z(...e.find(e=>e.name===`foreArm`+n).pos),a=i.clone().addScaledVector(r,.02),o=i.clone().addScaledVector(r,cf*.9),s=o.clone().add(new z(0,-.2,-.02));e.push({name:`sleeve`+n+`0`,parent:`foreArm`+n,pos:[a.x,a.y,a.z]}),e.push({name:`sleeve`+n+`1`,parent:`sleeve`+n+`0`,pos:[o.x,o.y,o.z]}),e.push({name:`sleeve`+n+`2`,parent:`sleeve`+n+`1`,pos:[s.x,s.y,s.z]})}return e}function Yf(){let e=Gf,t=new Gd(Jf()),n=new Bd,r={skin:e.skin,bust:.06,torso:(t,n)=>{if(t<1)return e.white;let r=Math.abs(n),i=(t-1.2)*2.6;return t>1.2&&r<i?t>1.25?e.skin:e.inner:t>1.31?e.skin:e.indigo},upperArm:()=>e.indigo,foreArm:()=>e.skin,leg:t=>t<.62?e.stock:t<.65?e.violet:e.skin,boot:e.boot,bootTrim:U(1709624)};ff(n,t,r),mf(n,t,r),hf(n,t,r,1),hf(n,t,r,-1),gf(n,t,r,1,!1),gf(n,t,r,-1,!1),_f(n,t,r,1),_f(n,t,r,-1),Xf(n,t),Zf(n,t),Qf(n,t),$f(n,t),ep(n,t),tp(n,t);let i=yu({vertexColors:!0,emissiveBoost:2.4}),a=t.skinned(n.build(),i,2.4,1971766);a.name=`body`;let o=new Bd;vf(o,t,{skin:e.skin,W:.1});let s=yu({map:bd({W:.1,eyeX:.037,eyeY:-.014,eyeW:.035,eyeH:.038,irisTop:`#2a1658`,irisMid:`#7b54d8`,irisBot:`#ffd98a`,pupil:`#1c0e3d`,lash:`#3a2440`,brow:`#b08a52`,browY:.021,browTilt:-.003,mouthY:-.073,lip:`#b0606a`,blush:.7,shadow:`#8a5ce6`,tsurime:-.001,starPupil:!0}).tex,mapOverlay:!0,threshold:-.25,soft:.05});Ed(s,0);let c=t.skinned(o.build(),s,1.6,2759226);c.name=`face`;let l=new Bn;l.name=`Ruri`,l.add(t.root,a,c);let u=np();u.position.set(0,.16,-.2),t.b(`chest`).add(u);let d=[];for(let e=0;e<3;e++){let t=rp();t.position.set(Math.cos(e/3*Math.PI*2)*.55,1.45,Math.sin(e/3*Math.PI*2)*.55-.1),l.add(t),d.push(t)}return{root:l,rig:t,springs:new rf(t,[...[`L`,`C`,`R`].map(e=>({bones:[0,1,2,3].map(t=>`hb${e}${t}`),stiffness:10,drag:.12,gravity:4,radius:.04,tail:.14})),{bones:[`lockL0`,`lockL1`],stiffness:18,drag:.15,gravity:3,radius:.012,tail:.12},{bones:[`lockR0`,`lockR1`],stiffness:18,drag:.15,gravity:3,radius:.012,tail:.12},...Array.from({length:8},(e,t)=>({bones:[`skirt${t}a`,`skirt${t}b`],stiffness:26,drag:.2,gravity:2,radius:.025,tail:.12})),...[`oL`,`oB`,`oR`].map(e=>({bones:[`${e}0`,`${e}1`,`${e}2`],stiffness:12,drag:.14,gravity:3.5,radius:.03,tail:.1})),{bones:[`sleeveL0`,`sleeveL1`,`sleeveL2`],stiffness:4,drag:.14,gravity:14,radius:.04,tail:.12},{bones:[`sleeveR0`,`sleeveR1`,`sleeveR2`],stiffness:4,drag:.14,gravity:14,radius:.04,tail:.12}],[{bone:`head`,offset:[0,.08,0],radius:.1},{bone:`chest`,offset:[0,.06,-.01],radius:.11},{bone:`spine`,offset:[0,0,-.01],radius:.11},{bone:`hips`,offset:[0,0,0],radius:.13},{bone:`thighL`,offset:[0,-.02,0],tail:[.008,-.38,.008],radius:.08},{bone:`thighR`,offset:[0,-.02,0],tail:[-.008,-.38,.008],radius:.08},{bone:`shinL`,offset:[0,0,0],tail:[.004,-.38,-.01],radius:.06},{bone:`shinR`,offset:[0,0,0],tail:[-.004,-.38,-.01],radius:.06}]),body:a,face:c,faceMat:s,props:[u,...d],mats:Du(l),height:1.62}}function Xf(e,t){let n=Gf,r=[[t.i(`chest`),1]];for(let t of[1,-1]){let i=[];for(let e=0;e<=8;e++){let n=id(1.325,1.2,e/8),r=Math.max((n-1.2)*2.6,.02)*t,a=id(.07,.135,sd(1.32,1.22,n)),o=id(.055,.095,sd(1.32,1.2,n)),s=W(Math.sin(r)*a*1.04,n,Math.cos(r)*o*1.07+.012);n>1.3&&(s.z-=(n-1.3)*.8),i.push(s)}e.color(n.white),e.tube(i,i.map(()=>.011),{skin:r,segs:6}),e.color(n.gold).params2({0:.6}),e.tube(i.map(e=>e.clone().add(W(t*.008,0,.007))),.003,{skin:r,segs:5}),e.resetStyle()}e.color(n.gold).params({0:.6}).params2({0:.8});let i=[];for(let e=0;e<=10;e++)i.push({c:W(0,1.2,.108+e*6e-4),rx:.022,rz:.022,front:W(0,1,0),t:W(0,0,1),shape:e=>(Math.cos(e*4)*.5+.5)*.7+.3,skin:r});e.loft(i.slice(0,2),{segs:32,capStart:!0,capEnd:!0}),e.resetStyle()}function Zf(e,t){let n=Gf,r=(e,n)=>{let r=sd(.98,1.06,n.y);return[[t.i(`hips`),1-r],[t.i(`spine`),r]]},i=[{c:W(0,.985,-.004),rx:.148,rz:.102},{c:W(0,1.04,0),rx:.127,rz:.089},{c:W(0,1.085,.002),rx:.124,rz:.088}].map((e,t)=>({...e,skin:r,color:t===1?n.gold:n.violet}));e.loft(i,{segs:28,thickness:.006}),t.i(`hips`),e.color(n.gold).params2({0:.6});for(let n of[1,-1]){let r=[W(n*.02,1.02,.1),W(n*.03,.92,.12),W(n*.028,.82,.13)];e.tube(Hd(r,5),.0035,{skin:[[t.i(`hips`),.6],[t.i(`skirt0a`),.4]],segs:5})}e.params({0:.9}),e.ellipsoid(W(0,.8,.135),[.02,.026,.008],{skin:[[t.i(`skirt0a`),.6],[t.i(`skirt0b`),.4]],segs:8,rings:6}),e.resetStyle()}function Qf(e,t){let n=Gf,r=e=>(n,r)=>{let i=(Math.atan2(r.x,r.z)/(Math.PI*2)*8+8)%8,a=Math.floor(i)%8,o=(a+1)%8,s=i-Math.floor(i),c=1-s,l=1-sd(0,.3,e),u=sd(.2,1,e),d=1-l;return[[t.i(`hips`),l],[t.i(`skirt${a}a`),d*c*(1-u)],[t.i(`skirt${a}b`),d*c*u],[t.i(`skirt${o}a`),d*s*(1-u)],[t.i(`skirt${o}b`),d*s*u]].filter(e=>e[1]>.001)};e.loft([[1,.142,.098,0],[.9,.176,.136,.25],[.75,.212,.175,.6],[.6,.232,.198,.9],[.59,.233,.199,.93],[.565,.236,.202,1]].map(([e,t,i,a])=>({c:W(0,e,-.006),rx:t,rz:i,shape:e=>{let t=e*16/(Math.PI*2);return 1+.05*(Math.abs(t-Math.floor(t)-.5)*2-.5)*(.4+a)},color:a>.88?n.gold:n.white,skin:r(a)})),{segs:64,thickness:.006,innerColor:U(0xcfc8ee)});let i=(e,n,r)=>{let i=Math.atan2(r.x,r.z),a=[[`oL`,1.75],[`oB`,Math.PI],[`oR`,-1.75]].map(([e,t])=>{let n=Math.abs(i-t);return n>Math.PI&&(n=Math.PI*2-n),[e,Math.max(0,1-n/1.5)]}),o=a.reduce((e,t)=>e+t[1],0)||1,s=1-sd(0,.2,n),c=n*2,l=Math.min(1,Math.floor(c)),u=c-l,d=[[t.i(`hips`),s]];for(let[e,n]of a){let r=n/o*(1-s);d.push([t.i(`${e}${l}`),r*(1-u)]),d.push([t.i(`${e}${l+1}`),r*u])}return d.filter(e=>e[1]>.001)};e.loft([[.99,.15,.106,0],[.85,.2,.158,.25],[.65,.245,.205,.55],[.45,.27,.235,.85],[.425,.271,.237,.89],[.4,.272,.238,.94],[.38,.274,.24,1]].map(([e,t,r,a])=>({c:W(0,e,-.012),rx:t,rz:r,color:a>.92?n.gold:n.indigo,skin:(e,t)=>i(e,a,t)})),{segs:36,thickness:.006,arc:[.75,Math.PI*2-.75],innerColor:U(5917096)})}function $f(e,t){let n=Gf;for(let r of[1,-1]){let i=r>0?`L`:`R`,a=r>0?af:of,o=t.p(`upperArm`+i),s=t.p(`foreArm`+i),c=[];for(let[e,r]of[[0,.05],[.4,.055],[.8,.068]])c.push({c:o.clone().addScaledVector(a,e*sf),rx:r,rz:r,color:n.indigo,skin:[[t.i(`upperArm`+i),1]]});let l=[t.i(`foreArm`+i),t.i(`sleeve`+i+`0`),t.i(`sleeve`+i+`1`),t.i(`sleeve`+i+`2`)];for(let[e,t,r]of[[.05,.075,0],[.35,.088,.04],[.7,.1,.1],[.95,.108,.17],[1.08,.11,.22],[1.13,.11,.235]]){let i=s.clone().addScaledVector(a,e*cf);i.y-=r,c.push({c:i,rx:t*.55,rz:t,color:e>1.05?n.gold:n.indigo,skin:Wd(l,Math.min(1,Math.max(0,e/1.16)))})}e.loft(c,{segs:18,thickness:.005,innerColor:n.inner});let u=s.clone().addScaledVector(a,cf*1.12).add(W(0,-.32,0));e.color(n.gold).params({0:.4}),e.ellipsoid(u,[.014,.03,.014],{skin:[[t.i(`sleeve`+i+`2`),1]],segs:8,rings:6}),e.resetStyle()}}function ep(e,t){let n=Gf,r=[[t.i(`head`),1]],i=e=>n.hair.clone().lerp(n.hairTip,sd(.35,1,e));e.params({1:1,3:.8}),e.color(n.hair),e.ellipsoid(Kf.clone().add(W(0,.012,-.008)),[.1,.117,.108],{segs:28,rings:18,skin:r,deform:(e,t)=>{let n=t.z,r=id(-.62,.4,sd(-.25,.5,n)),i=id(.82,1,sd(r-.1,r+.02,t.y)),a=1+.04*sd(.2,-.6,n)*sd(-.5,.4,t.y);e.multiplyScalar(i*a)},smoothNormal:!0});let a=(t,n,a,o,s=7,c=!1)=>{let l=Hd(t,s),u=l.map((e,t)=>{let r=t/(s-1);return c?n*(r<.85?1:1-(r-.85)/.15*.85):n*(r<.25?id(.8,1,r/.25):(1-(r-.25)/.75)**.8)});e.strand(l,u,a,Kf,{skin:o??(()=>r),colors:l.map((e,t)=>i(t/(s-1)))})};for(let e=0;e<9;e++){let t=id(-.068,.068,e/8),n=.008+Math.sin(e*1.7)*.006;a([qf(t*.6,.1,.02),qf(t*.95,.07,.092),qf(t*1.02,.035,.106),qf(t*1.05,n,.101-Math.abs(t)*.2)],.022,.008,void 0,6,!0)}for(let e of[1,-1]){let n=e>0?`L`:`R`,r=[t.i(`head`),t.i(`lock`+n+`0`),t.i(`lock`+n+`1`)];a([qf(e*.072,.07,.05),qf(e*.095,-.01,.052),qf(e*.096,-.12,.045),qf(e*.094,-.2,.04)],.038,.01,(e,t)=>Wd(r,t),9,!0)}let o={L:[0,1,2,3].map(e=>t.i(`hbL${e}`)),C:[0,1,2,3].map(e=>t.i(`hbC${e}`)),R:[0,1,2,3].map(e=>t.i(`hbR${e}`))};for(let e=0;e<13;e++){let n=id(-1.75,1.75,e/12),r=Math.sin(n),i=-Math.cos(n),s=qf(r*.085,.06,i*.09),c=.6+Math.cos(n)*.08,l=[s,qf(r*.108,-.04,i*.115),qf(r*.12,-.2,i*.14),qf(r*.125,-.38,i*.155),qf(r*.12,-c,i*.15)],u=r>.35?`L`:r<-.35?`R`:`C`,d=[t.i(`head`),...o[u]];a(l,.046,.013,(e,t)=>Wd(d,Math.min(1,t)),12)}e.params({1:0,3:1})}function tp(e,t){let n=Gf,r=[[t.i(`head`),1]],i=qf(.098,.07,0);e.color(n.gold).params({0:.35}).params2({0:.9});for(let t of[.5,-.5]){let n=[],a=new R().setFromEuler(new Sn(t,.3,.9));for(let e=0;e<=20;e++){let t=e/20*Math.PI*2;n.push({c:i.clone().add(new z(Math.cos(t)*.035,Math.sin(t)*.035,0).applyQuaternion(a)),rx:.0028,rz:.0028,skin:r})}e.loft(n,{segs:5})}e.color(U(0xfff2c0)).params({0:1}),e.ellipsoid(i,[.012,.012,.012],{skin:r,segs:8,rings:6}),e.resetStyle(),e.color(n.violet);for(let t of[1,-1]){let n=new R().setFromEuler(new Sn(0,.4,t*.8));e.ellipsoid(qf(-.09+t*.02,.075,-.03),[.026,.012,.007],{quat:n,skin:r,segs:8,rings:5})}e.resetStyle()}function np(){let e=new Bd,t=[[0,1]];e.color(Gf.gold).params({0:.55}).params2({0:.8});let n=[];for(let e=0;e<=40;e++){let r=e/40*Math.PI*2;n.push({c:W(Math.cos(r)*.26,Math.sin(r)*.26,0),rx:.006,rz:.006,skin:t})}e.loft(n,{segs:6});let r=[];for(let e=0;e<=40;e++){let n=e/40*Math.PI*2;r.push({c:W(Math.cos(n)*.2,Math.sin(n)*.2,0),rx:.0025,rz:.0025,skin:t})}e.loft(r,{segs:5});for(let n=0;n<8;n++){let r=n/8*Math.PI*2,i=n%2==0?.09:.05,a=W(Math.cos(r)*.26,Math.sin(r)*.26,0),o=W(Math.cos(r)*(.26+i),Math.sin(r)*(.26+i),0);e.tube([a,o],[.009,5e-4],{skin:t,segs:4})}e.color(U(0xfff6d8)).params({0:1});for(let n=0;n<4;n++){let r=n/4*Math.PI*2+Math.PI/4;e.ellipsoid(W(Math.cos(r)*.2,Math.sin(r)*.2,0),[.014,.014,.006],{skin:t,segs:8,rings:5})}let i=new pi(e.build(!1),yu({vertexColors:!0,emissiveBoost:1.6}));Eu(i,1.2,3811856);let a=new Bn;return a.name=`halo`,a.add(i),a}function rp(){let e=new Bd,t=[[0,1]];e.color(U(0xfff4d6)).params({0:1}),e.ellipsoid(W(0,0,0),[.045,.045,.045],{skin:t,segs:12,rings:8}),e.color(U(0xb89cff)).params({0:.85});let n=[];for(let e=0;e<=24;e++){let r=e/24*Math.PI*2;n.push({c:W(Math.cos(r)*.11,0,Math.sin(r)*.11),rx:.006,rz:.006,skin:t})}e.loft(n,{segs:5});for(let[n,r,i]of[[0,1,0],[0,-1,0],[1,0,0],[-1,0,0]])e.tube([W(n*.06,r*.06,i*.06),W(n*.12,r*.12,i*.12)],[.012,5e-4],{skin:t,segs:4});let r=new pi(e.build(!1),yu({vertexColors:!0,emissiveBoost:1.5})),i=new Bn;return i.name=`core`,i.add(r),i}var ip=(...e)=>Object.assign({},...e),ap=(e,t,n)=>[e,t,n],op={hips_pos:ap(0,-.012,0),hips:[0,-8,2],spine:[2,4,-1],chest:[0,6,0],neck:[0,0,0],head:[-4,-4,-5],thighL:[-6,0,3],shinL:[8,0,0],footL:[0,0,0],thighR:[8,0,-5],shinR:[14,0,0],footR:[-6,0,0],upperArmL:[-8,0,20],foreArmL:[-28,0,0],handL:[0,0,-12],upperArmR:[-38,-12,-12],foreArmR:[-62,0,0],handR:[0,-20,18]},sp={upperArmR:[-86,14,-8],foreArmR:[-6,0,0],handR:[-20,0,0],chest:[0,-10,0],spine:[0,-6,0]},cp={upperArmL:[-86,-14,8],foreArmL:[-6,0,0],handL:[-20,0,0],chest:[0,12,0],spine:[0,6,0]},lp=[{name:`idle`,dur:3,loop:!0,base:op,keys:[{t:0,p:{}},{t:1.5,p:{hips_pos:ap(0,-.02,0),spine:[3,4,-2],upperArmR:[-40,-12,-13],head:[-5,-2,-7],upperArmL:[-9,0,22]}}]},{name:`run`,dur:.66,loop:!0,base:{spine:[12,0,0],chest:[2,0,0],head:[-8,0,0],neck:[-4,0,0],foreArmL:[-20,0,0],foreArmR:[-20,0,0],handL:[0,0,-20],handR:[0,0,20]},keys:[{t:0,p:{hips_pos:ap(0,-.03,0),hips:[0,-6,0],chest:[2,8,0],thighL:[-42,0,4],shinL:[20,0,0],footL:[-10,0,0],thighR:[26,0,-4],shinR:[52,0,0],footR:[22,0,0],upperArmL:[34,0,34],upperArmR:[30,0,-34]}},{t:.165,p:{hips_pos:ap(0,.02,0),hips:[0,0,0],chest:[2,0,0],thighL:[-8,0,4],shinL:[14,0,0],thighR:[-26,0,-4],shinR:[90,0,0],footR:[10,0,0],upperArmL:[28,0,30],upperArmR:[28,0,-30]}},{t:.33,p:{hips_pos:ap(0,-.03,0),hips:[0,6,0],chest:[2,-8,0],thighR:[-42,0,-4],shinR:[20,0,0],footR:[-10,0,0],thighL:[26,0,4],shinL:[52,0,0],footL:[22,0,0],upperArmL:[30,0,34],upperArmR:[34,0,-34]}},{t:.495,p:{hips_pos:ap(0,.02,0),hips:[0,0,0],chest:[2,0,0],thighR:[-8,0,-4],shinR:[14,0,0],thighL:[-26,0,4],shinL:[90,0,0],footL:[10,0,0],upperArmL:[28,0,30],upperArmR:[28,0,-30]}}]},{name:`cast_a`,dur:.36,base:op,keys:[{t:0,p:{}},{t:.06,p:{...sp,face:3},e:`outQuad`},{t:.2,p:{...sp,face:0}},{t:.36,p:{}}],events:[{t:.05,name:`fire`}]},{name:`cast_b`,dur:.36,base:op,keys:[{t:0,p:{}},{t:.06,p:{...cp,upperArmR:[-20,0,-20],foreArmR:[-40,0,0],face:3},e:`outQuad`},{t:.2,p:{...cp,upperArmR:[-20,0,-20],foreArmR:[-40,0,0],face:0}},{t:.36,p:{}}],events:[{t:.05,name:`fire`}]},{name:`cast_c`,dur:.46,base:op,keys:[{t:0,p:{}},{t:.08,p:{face:3,upperArmL:[-64,-10,52],foreArmL:[-4,0,0],handL:[-20,0,0],upperArmR:[-64,10,-52],foreArmR:[-4,0,0],handR:[-20,0,0],spine:[-4,0,0],chest:[-4,0,0],head:[6,0,0]},e:`outQuad`},{t:.28,p:{face:0,upperArmL:[-60,-10,50],foreArmL:[-8,0,0],upperArmR:[-60,10,-50],foreArmR:[-8,0,0],spine:[-2,0,0]}},{t:.46,p:{}}],events:[{t:.07,name:`fire`}]},{name:`ring`,dur:.7,base:ip(op,{upperArmL:[-14,0,72],foreArmL:[-6,0,0],upperArmR:[-14,0,-72],foreArmR:[-6,0,0],handL:[0,0,0],handR:[0,0,0]}),keys:[{t:0,p:{hips_pos:ap(0,-.06,0),spine:[10,0,0],face:1}},{t:.15,p:{hips_pos:ap(0,.02,0),spine:[-6,0,0],head:[10,0,0],face:3},e:`outQuad`},{t:.5,p:{hips_pos:ap(0,0,0),spine:[-4,0,0],face:0}},{t:.7,p:ip(op)}],events:[{t:.14,name:`fire`}]},{name:`charge`,dur:1.2,loop:!0,base:{hips_pos:ap(0,-.07,0),hips:[0,10,0],spine:[8,-6,0],chest:[0,-6,0],head:[-6,2,0],thighL:[-28,-6,6],shinL:[30,0,0],thighR:[22,-6,-8],shinR:[16,0,0],footR:[-14,0,0],upperArmL:[-74,-36,4],foreArmL:[-28,0,0],handL:[-10,20,0],upperArmR:[-74,36,-4],foreArmR:[-28,0,0],handR:[-10,-20,0],face:1},keys:[{t:0,p:{}},{t:.6,p:{spine:[9,-6,0],hips_pos:ap(0,-.075,0)}}]},{name:`beam_fire`,dur:.8,base:{hips_pos:ap(0,-.08,0),hips:[0,10,0],thighL:[-30,-6,6],shinL:[32,0,0],thighR:[24,-6,-8],shinR:[18,0,0],footR:[-14,0,0],upperArmL:[-90,-18,4],foreArmL:[-4,0,0],handL:[-30,10,0],upperArmR:[-90,18,-4],foreArmR:[-4,0,0],handR:[-30,-10,0]},keys:[{t:0,p:{spine:[6,-6,0],chest:[0,-6,0],head:[-6,2,0],face:3}},{t:.06,p:{spine:[-8,-6,0],chest:[-6,-6,0],head:[-2,2,0],face:3,hips_pos:ap(0,-.08,-.05)},e:`outQuad`},{t:.6,p:{spine:[-4,-6,0],chest:[-4,-6,0],head:[-4,2,0],face:3,hips_pos:ap(0,-.08,-.04)}},{t:.8,p:ip(op,{face:0})}]},{name:`throw`,dur:.62,base:op,keys:[{t:0,p:{}},{t:.14,p:{face:1,upperArmR:[-150,-10,-30],foreArmR:[-40,0,0],handR:[20,0,0],chest:[-6,-24,0],spine:[-6,-10,0],upperArmL:[-60,0,30],foreArmL:[-20,0,0],thighL:[-20,0,4],shinL:[20,0,0]},e:`outQuad`},{t:.24,p:{face:3,upperArmR:[-70,20,-10],foreArmR:[-6,0,0],handR:[-20,0,0],chest:[6,16,0],spine:[8,8,0],upperArmL:[10,0,30],foreArmL:[-30,0,0],thighL:[-32,0,4],shinL:[34,0,0],thighR:[20,0,-6]},e:`inQuad`},{t:.45,p:{face:0,upperArmR:[-66,20,-10],foreArmR:[-10,0,0],chest:[4,12,0],spine:[6,6,0],upperArmL:[8,0,30],thighL:[-28,0,4],shinL:[30,0,0]}},{t:.62,p:{}}],events:[{t:.22,name:`fire`}]},{name:`blink`,dur:.36,base:ip(op),keys:[{t:0,p:{hips_pos:ap(0,-.12,0),spine:[22,0,0],upperArmL:[40,0,40],upperArmR:[40,0,-40],foreArmL:[-10,0,0],foreArmR:[-10,0,0],thighL:[-40,0,6],shinL:[60,0,0],thighR:[20,0,-6],shinR:[60,0,0]}},{t:.12,p:{hips_pos:ap(0,-.05,0),spine:[8,0,0],upperArmL:[10,0,30],upperArmR:[10,0,-30],thighL:[-20,0,4],shinL:[30,0,0],thighR:[10,0,-4],shinR:[30,0,0]},e:`outQuad`},{t:.36,p:{}}]},{name:`ult_raise`,dur:1,base:ip(op),keys:[{t:0,p:{}},{t:.35,p:{face:1,hips_pos:ap(0,0,0),spine:[-10,0,0],chest:[-8,0,0],head:[22,0,0],neck:[6,0,0],upperArmL:[-172,0,24],foreArmL:[-8,0,0],handL:[10,0,0],upperArmR:[-172,0,-24],foreArmR:[-8,0,0],handR:[10,0,0],thighL:[-6,0,2],thighR:[6,0,-2],shinL:[10,0,0],shinR:[30,0,0],footL:[30,0,0],footR:[30,0,0]},e:`outCubic`},{t:1,p:{face:1,hips_pos:ap(0,0,0),spine:[-10,0,0],chest:[-8,0,0],head:[22,0,0],neck:[6,0,0],upperArmL:[-172,0,24],foreArmL:[-8,0,0],handL:[10,0,0],upperArmR:[-172,0,-24],foreArmR:[-8,0,0],handR:[10,0,0],thighL:[-6,0,2],thighR:[6,0,-2],shinL:[10,0,0],shinR:[30,0,0],footL:[30,0,0],footR:[30,0,0]}}]},{name:`ult_cast`,dur:1.2,base:ip(op),keys:[{t:0,p:{face:1,spine:[-10,0,0],head:[22,0,0],upperArmL:[-172,0,24],upperArmR:[-172,0,-24]}},{t:.18,p:{face:3,hips_pos:ap(0,-.06,0),spine:[14,0,0],chest:[6,0,0],head:[-10,0,0],upperArmL:[-90,-30,30],foreArmL:[-4,0,0],handL:[-30,0,0],upperArmR:[-90,30,-30],foreArmR:[-4,0,0],handR:[-30,0,0],thighL:[-28,0,6],shinL:[30,0,0],thighR:[24,0,-6],shinR:[16,0,0]},e:`inCubic`},{t:.9,p:{face:3,hips_pos:ap(0,-.06,0),spine:[12,0,0],chest:[6,0,0],head:[-10,0,0],upperArmL:[-88,-30,30],foreArmL:[-6,0,0],upperArmR:[-88,30,-30],foreArmR:[-6,0,0],thighL:[-28,0,6],shinL:[30,0,0],thighR:[24,0,-6],shinR:[16,0,0]}},{t:1.2,p:{face:0}}]},{name:`hit`,dur:.4,base:ip(op),keys:[{t:0,p:{}},{t:.06,p:{face:5,spine:[-14,0,-8],chest:[-8,10,0],head:[-14,-10,0],upperArmL:[10,0,50],upperArmR:[10,0,-50],hips_pos:ap(0,-.05,-.04)},e:`outQuad`},{t:.4,p:{face:0}}]},{name:`down`,dur:.8,base:ip(op),keys:[{t:0,p:{}},{t:.5,p:{face:2,hips_pos:ap(0,-.48,0),hips:[0,-10,0],spine:[22,0,0],chest:[8,0,0],head:[26,0,10],thighL:[-84,20,6],shinL:[150,0,0],thighR:[-84,-20,-6],shinR:[150,0,0],footL:[40,0,0],footR:[40,0,0],upperArmL:[-10,0,10],foreArmL:[-40,0,0],upperArmR:[-10,0,-10],foreArmR:[-40,0,0]},e:`outQuad`},{t:.8,p:{face:2,hips_pos:ap(0,-.48,0),hips:[0,-10,0],spine:[22,0,0],chest:[8,0,0],head:[26,0,10],thighL:[-84,20,6],shinL:[150,0,0],thighR:[-84,-20,-6],shinR:[150,0,0],footL:[40,0,0],footR:[40,0,0],upperArmL:[-10,0,10],foreArmL:[-40,0,0],upperArmR:[-10,0,-10],foreArmR:[-40,0,0]}}]},{name:`win`,dur:2.4,base:ip(op),keys:[{t:0,p:{}},{t:.5,p:{face:1,hips:[0,0,0],spine:[-4,0,0],upperArmL:[-150,0,40],foreArmL:[-20,0,0],upperArmR:[-150,0,-40],foreArmR:[-20,0,0],head:[12,0,0]},e:`outCubic`},{t:1.2,p:{face:4,hips:[0,-14,4],spine:[2,8,-3],chest:[0,8,0],head:[-4,-10,-10],upperArmR:[-58,26,-16],foreArmR:[-120,0,0],handR:[0,0,30],upperArmL:[-4,0,16],foreArmL:[-20,0,0],thighL:[-4,0,2],thighR:[6,0,-6],shinR:[20,0,0],footR:[10,0,0]},e:`outCubic`},{t:2.4,p:{face:4,hips:[0,-14,4],spine:[2,8,-3],chest:[0,8,0],head:[-4,-10,-10],upperArmR:[-58,26,-16],foreArmR:[-120,0,0],handR:[0,0,30],upperArmL:[-4,0,16],foreArmL:[-20,0,0],thighL:[-4,0,2],thighR:[6,0,-6],shinR:[20,0,0],footR:[10,0,0]}}]}];function up(e,t=e){let n=document.createElement(`canvas`);return n.width=e,n.height=t,{c:n,g:n.getContext(`2d`)}}function dp(e,t=!0,n=!1){let r=new ra(e);return t&&(r.colorSpace=Je),n&&(r.wrapS=r.wrapT=c),r.anisotropy=4,r.needsUpdate=!0,r}var G={dot:0,spark:1,ring:2,petal:3,snow:4,star:5,smoke:6,shard:7,flare:8,leaf:9,ember:10,rune:11,cross:12,feather:13,glint:14,bubble:15},fp=null;function pp(){if(fp)return fp;let{c:e,g:t}=up(512),n=(e,n)=>{t.save(),t.translate(e%4*128,Math.floor(e/4)*128),t.beginPath(),t.rect(0,0,128,128),t.clip(),n(t,128),t.restore()},r=(e,t,n)=>{let r=e.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);for(let[e,t]of n)r.addColorStop(e,t);e.fillStyle=r,e.fillRect(0,0,t,t)};return n(G.dot,(e,t)=>r(e,t,[[0,`rgba(255,255,255,1)`],[.25,`rgba(255,255,255,0.8)`],[1,`rgba(255,255,255,0)`]])),n(G.spark,(e,t)=>{let n=e.createLinearGradient(0,t/2,t,t/2);n.addColorStop(0,`rgba(255,255,255,0)`),n.addColorStop(.5,`rgba(255,255,255,1)`),n.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=n,e.beginPath(),e.ellipse(t/2,t/2,t/2,t*.09,0,0,Math.PI*2),e.fill()}),n(G.ring,(e,t)=>{e.strokeStyle=`rgba(255,255,255,1)`,e.lineWidth=t*.06,e.shadowColor=`white`,e.shadowBlur=t*.08,e.beginPath(),e.arc(t/2,t/2,t*.4,0,Math.PI*2),e.stroke()}),n(G.petal,(e,t)=>{e.translate(t/2,t/2);let n=e.createLinearGradient(0,-t*.4,0,t*.4);n.addColorStop(0,`#fff4f8`),n.addColorStop(1,`#ffb7cf`),e.fillStyle=n,e.beginPath(),e.moveTo(0,t*.42),e.bezierCurveTo(t*.36,t*.2,t*.3,-t*.35,t*.06,-t*.42),e.lineTo(0,-t*.32),e.lineTo(-t*.06,-t*.42),e.bezierCurveTo(-t*.3,-t*.35,-t*.36,t*.2,0,t*.42),e.fill()}),n(G.snow,(e,t)=>{r(e,t,[[0,`rgba(255,255,255,1)`],[.35,`rgba(255,255,255,0.9)`],[.5,`rgba(255,255,255,0.0)`]])}),n(G.star,(e,t)=>{e.translate(t/2,t/2),r(e,0,[]);let n=e.createRadialGradient(0,0,0,0,0,t/2);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.2,`rgba(255,255,255,0.7)`),n.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=n,e.beginPath();for(let n=0;n<8;n++){let r=n/8*Math.PI*2,i=n%2==0?t*.5:t*.1;e.lineTo(Math.cos(r)*i,Math.sin(r)*i)}e.closePath(),e.fill()}),n(G.smoke,(e,t)=>{for(let n=0;n<12;n++){let n=t/2+(Math.random()-.5)*t*.4,r=t/2+(Math.random()-.5)*t*.4,i=t*(.18+Math.random()*.15),a=e.createRadialGradient(n,r,0,n,r,i);a.addColorStop(0,`rgba(255,255,255,0.35)`),a.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=a,e.fillRect(0,0,t,t)}}),n(G.shard,(e,t)=>{e.translate(t/2,t/2);let n=e.createLinearGradient(-t*.2,0,t*.2,0);n.addColorStop(0,`rgba(200,240,255,0.9)`),n.addColorStop(.5,`rgba(255,255,255,1)`),n.addColorStop(1,`rgba(150,210,255,0.8)`),e.fillStyle=n,e.beginPath(),e.moveTo(0,-t*.48),e.lineTo(t*.16,0),e.lineTo(0,t*.48),e.lineTo(-t*.16,0),e.closePath(),e.fill()}),n(G.flare,(e,t)=>{r(e,t,[[0,`rgba(255,255,255,1)`],[.08,`rgba(255,255,255,0.9)`],[.3,`rgba(255,255,255,0.25)`],[1,`rgba(255,255,255,0)`]]),e.globalCompositeOperation=`lighter`;for(let n of[0,Math.PI/2]){e.save(),e.translate(t/2,t/2),e.rotate(n);let r=e.createLinearGradient(-t/2,0,t/2,0);r.addColorStop(0,`rgba(255,255,255,0)`),r.addColorStop(.5,`rgba(255,255,255,0.9)`),r.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=r,e.fillRect(-t/2,-t*.015,t,t*.03),e.restore()}}),n(G.leaf,(e,t)=>{e.translate(t/2,t/2),e.rotate(.6),e.fillStyle=`#a8d88a`,e.beginPath(),e.ellipse(0,0,t*.12,t*.42,0,0,Math.PI*2),e.fill()}),n(G.ember,(e,t)=>r(e,t,[[0,`rgba(255,255,255,1)`],[.12,`rgba(255,240,200,1)`],[.4,`rgba(255,160,60,0.4)`],[1,`rgba(255,100,0,0)`]])),n(G.rune,(e,t)=>{e.strokeStyle=`rgba(255,255,255,0.95)`,e.lineWidth=t*.035,e.translate(t/2,t/2),e.beginPath(),e.arc(0,0,t*.42,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(0,0,t*.33,0,Math.PI*2),e.stroke();for(let n=0;n<6;n++){let r=n/6*Math.PI*2;e.beginPath(),e.moveTo(Math.cos(r)*t*.33,Math.sin(r)*t*.33),e.lineTo(Math.cos(r+2.1)*t*.33,Math.sin(r+2.1)*t*.33),e.stroke()}}),n(G.cross,(e,t)=>{e.translate(t/2,t/2);for(let n of[0,Math.PI/2]){e.save(),e.rotate(n+Math.PI/4);let r=e.createLinearGradient(-t/2,0,t/2,0);r.addColorStop(0,`rgba(255,255,255,0)`),r.addColorStop(.5,`rgba(255,255,255,1)`),r.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=r,e.fillRect(-t/2,-t*.03,t,t*.06),e.restore()}}),n(G.feather,(e,t)=>{e.translate(t/2,t/2),e.fillStyle=`rgba(255,255,255,0.9)`,e.beginPath(),e.ellipse(0,0,t*.1,t*.45,.3,0,Math.PI*2),e.fill()}),n(G.glint,(e,t)=>{r(e,t,[[0,`rgba(255,255,255,1)`],[.1,`rgba(255,255,255,0.5)`],[.3,`rgba(255,255,255,0)`]]),e.translate(t/2,t/2);for(let n=0;n<4;n++){e.rotate(Math.PI/4);let r=e.createLinearGradient(-t/2,0,t/2,0);r.addColorStop(0,`rgba(255,255,255,0)`),r.addColorStop(.5,n%2?`rgba(255,255,255,0.5)`:`rgba(255,255,255,1)`),r.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=r,e.fillRect(-t/2,-t*.012,t,t*.024)}}),n(G.bubble,(e,t)=>r(e,t,[[0,`rgba(255,255,255,0)`],[.75,`rgba(255,255,255,0.15)`],[.9,`rgba(255,255,255,0.9)`],[1,`rgba(255,255,255,0)`]])),fp=dp(e,!1)}function mp(e,t,n,r=4){let{c:i,g:a}=up(e),o=a.createImageData(e,e),s=(e,t)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)},c=(e,t,n)=>{let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,c=e=>e*e*(3-2*e),l=e=>(e%n+n)%n,u=s(l(r),l(i)),d=s(l(r+1),l(i)),f=s(l(r),l(i+1)),p=s(l(r+1),l(i+1));return u+(d-u)*c(a)+(f-u)*c(o)+(u-d-f+p)*c(a)*c(o)};for(let n=0;n<e;n++)for(let i=0;i<e;i++){let a=0,s=.5,l=t;for(let t=0;t<r;t++)a+=c(i/e*l,n/e*l,l)*s,s*=.5,l*=2;let u=(n*e+i)*4,d=Math.floor(a*255);o.data[u]=o.data[u+1]=o.data[u+2]=d,o.data[u+3]=255}return a.putImageData(o,0,0),i}function hp(e,t,n,r=1,i=512,a=.5){let o=mp(i,6,r),{c:s,g:c}=up(i);c.fillStyle=e,c.fillRect(0,0,i,i),c.globalAlpha=.55,c.globalCompositeOperation=`multiply`,c.drawImage(o,0,0),c.globalCompositeOperation=`source-over`,c.globalAlpha=1;let l=vp(r);for(let e=0;e<900*a;e++){c.fillStyle=l()<.5?t:n,c.globalAlpha=.12+l()*.2;let e=l()*i,r=l()*i,a=1+l()*4;c.beginPath(),c.ellipse(e,r,a*1.6,a,l()*3,0,Math.PI*2),c.fill()}return c.globalAlpha=1,dp(s,!0,!0)}function gp(e,t,n=2,r=512,i=4){let{c:a,g:o}=up(r);o.fillStyle=e,o.fillRect(0,0,r,r);let s=vp(n),c=r/i;for(let e=0;e<i;e++)for(let n=0;n<i;n++){let r=e%2?c/2:0,i=.88+s()*.2;o.fillStyle=`rgba(${Math.floor(255*i)},${Math.floor(255*i)},${Math.floor(255*i)},0.18)`,o.globalCompositeOperation=`multiply`,o.fillRect(n*c+r+3,e*c+3,c-6,c-6),o.globalCompositeOperation=`source-over`,o.strokeStyle=t,o.lineWidth=3,o.strokeRect(n*c+r+1.5,e*c+1.5,c-3,c-3),r&&o.strokeRect(n*c-c/2+1.5,e*c+1.5,c-3,c-3)}let l=mp(r,8,n+3,3);return o.globalAlpha=.25,o.globalCompositeOperation=`multiply`,o.drawImage(l,0,0),o.globalAlpha=1,o.globalCompositeOperation=`source-over`,dp(a,!0,!0)}function _p(e=3,t=`#c0182e`,n=`#f3ead6`){let{c:r,g:i}=up(128,256);i.fillStyle=n,i.fillRect(0,0,128,256),i.strokeStyle=t,i.lineWidth=3,i.strokeRect(8,8,112,240);let a=vp(e);i.lineCap=`round`,i.lineWidth=7;for(let e=0;e<5;e++){let t=40+e*40;i.beginPath(),i.moveTo(39+a()*10,t+a()*8),i.quadraticCurveTo(64+a()*20-10,t-15+a()*30,84+a()*8,t+10+a()*8),i.stroke(),i.beginPath(),i.moveTo(64+a()*6-3,t-14),i.lineTo(64+a()*6-3,t+18),i.stroke()}return i.fillStyle=t,i.beginPath(),i.arc(64,222,12,0,Math.PI*2),i.fill(),dp(r)}function vp(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var yp=`
attribute vec3 iPos;
attribute vec3 iVel;
attribute vec4 iColor;
attribute vec4 iMisc; // size, stretch, rot, tex
varying vec2 vUv;
varying vec4 vColor;
#include <fog_pars_vertex>
void main() {
  vColor = iColor;
  float tex = iMisc.w;
  vec2 cell = vec2(mod(tex, 4.0), floor(tex / 4.0));
  vec2 luv = uv;
  vUv = (cell + vec2(luv.x, 1.0 - luv.y)) / 4.0;
  vUv.y = 1.0 - vUv.y;
  vec4 mv = modelViewMatrix * vec4(iPos, 1.0);
  vec2 corner = position.xy; // -0.5..0.5
  float size = iMisc.x;
  if (iMisc.y > 0.0) {
    vec3 vv = (viewMatrix * vec4(iVel, 0.0)).xyz;
    vec2 d = vv.xy;
    float l = length(d);
    vec2 A = l > 1e-4 ? d / l : vec2(1.0, 0.0);
    vec2 B = vec2(-A.y, A.x);
    float len = size + l * iMisc.y;
    mv.xy += A * corner.x * len + B * corner.y * size * 0.5;
  } else {
    float c = cos(iMisc.z), s = sin(iMisc.z);
    mv.xy += vec2(c * corner.x - s * corner.y, s * corner.x + c * corner.y) * size;
  }
  gl_Position = projectionMatrix * mv;
  vec4 mvPosition = mv;
  #include <fog_vertex>
}
`,bp=`
uniform sampler2D uTex;
uniform float uBoost;
varying vec2 vUv;
varying vec4 vColor;
#include <fog_pars_fragment>
void main() {
  vec4 t = texture2D(uTex, vUv);
  vec4 c = vec4(vColor.rgb * t.rgb * uBoost, vColor.a * t.a);
  if (c.a < 0.003) discard;
  gl_FragColor = c;
  #include <fog_fragment>
}
`,xp=4096,Sp=new B,Cp=new B,wp=class{mesh;n=0;px=new Float32Array(xp);py=new Float32Array(xp);pz=new Float32Array(xp);vx=new Float32Array(xp);vy=new Float32Array(xp);vz=new Float32Array(xp);life=new Float32Array(xp);maxLife=new Float32Array(xp);s0=new Float32Array(xp);s1=new Float32Array(xp);c0=new Float32Array(xp*4);c1=new Float32Array(xp*4);rot=new Float32Array(xp);rotV=new Float32Array(xp);drag=new Float32Array(xp);grav=new Float32Array(xp);stretch=new Float32Array(xp);tex=new Float32Array(xp);clock=new Uint8Array(xp);fadeIn=new Float32Array(xp);swirl=new Float32Array(xp);cx=new Float32Array(xp);cz=new Float32Array(xp);floor=new Float32Array(xp);aPos;aVel;aCol;aMisc;geo;constructor(e){let t=new xa(1,1),n=new bo;n.index=t.index,n.setAttribute(`position`,t.getAttribute(`position`)),n.setAttribute(`uv`,t.getAttribute(`uv`)),this.aPos=new ji(new Float32Array(xp*3),3).setUsage(et),this.aVel=new ji(new Float32Array(xp*3),3).setUsage(et),this.aCol=new ji(new Float32Array(xp*4),4).setUsage(et),this.aMisc=new ji(new Float32Array(xp*4),4).setUsage(et),n.setAttribute(`iPos`,this.aPos),n.setAttribute(`iVel`,this.aVel),n.setAttribute(`iColor`,this.aCol),n.setAttribute(`iMisc`,this.aMisc),n.instanceCount=0,this.geo=n;let r=new Na({uniforms:Aa.merge([V.fog,{uTex:{value:pp()},uBoost:{value:e?.95:1}}]),vertexShader:yp,fragmentShader:bp,transparent:!0,depthWrite:!1,blending:e?2:1,fog:!0});this.mesh=new pi(n,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=e?10:9}get count(){return this.n}emit(e){if(this.n>=xp)return;let t=this.n++;this.px[t]=e.pos.x,this.py[t]=e.pos.y,this.pz[t]=e.pos.z;let n=e.vel;this.vx[t]=n?n.x:0,this.vy[t]=n?n.y:0,this.vz[t]=n?n.z:0,this.life[t]=0,this.maxLife[t]=e.life,this.s0[t]=e.size,this.s1[t]=e.size1??e.size;let r=Sp.set(e.color),i=Cp.set(e.color1??e.color);this.c0[t*4]=r.r,this.c0[t*4+1]=r.g,this.c0[t*4+2]=r.b,this.c0[t*4+3]=e.alpha??1,this.c1[t*4]=i.r,this.c1[t*4+1]=i.g,this.c1[t*4+2]=i.b,this.c1[t*4+3]=e.alpha1??0,this.rot[t]=e.rot??Math.random()*6.28,this.rotV[t]=e.rotVel??0,this.drag[t]=e.drag??0,this.grav[t]=e.gravity??0,this.stretch[t]=e.stretch??0,this.tex[t]=e.tex??0,this.clock[t]=e.clock===`w`?1:e.clock===`r`?2:0,this.fadeIn[t]=e.fadeIn??0,this.swirl[t]=e.swirl??0,this.cx[t]=e.center?.x??0,this.cz[t]=e.center?.z??0,this.floor[t]=e.floor??-1e9}kill(e){let t=--this.n;if(e!==t){this.px[e]=this.px[t],this.py[e]=this.py[t],this.pz[e]=this.pz[t],this.vx[e]=this.vx[t],this.vy[e]=this.vy[t],this.vz[e]=this.vz[t],this.life[e]=this.life[t],this.maxLife[e]=this.maxLife[t],this.s0[e]=this.s0[t],this.s1[e]=this.s1[t];for(let n=0;n<4;n++)this.c0[e*4+n]=this.c0[t*4+n],this.c1[e*4+n]=this.c1[t*4+n];this.rot[e]=this.rot[t],this.rotV[e]=this.rotV[t],this.drag[e]=this.drag[t],this.grav[e]=this.grav[t],this.stretch[e]=this.stretch[t],this.tex[e]=this.tex[t],this.clock[e]=this.clock[t],this.fadeIn[e]=this.fadeIn[t],this.swirl[e]=this.swirl[t],this.cx[e]=this.cx[t],this.cz[e]=this.cz[t],this.floor[e]=this.floor[t]}}update(e,t,n){let r=this.aPos.array,i=this.aVel.array,a=this.aCol.array,o=this.aMisc.array,s=0;for(;s<this.n;){let r=this.clock[s]===0?e:this.clock[s]===1?t:n;if(this.life[s]+=r,this.life[s]>=this.maxLife[s]){this.kill(s);continue}let i=Math.exp(-this.drag[s]*r);if(this.vx[s]*=i,this.vy[s]=this.vy[s]*i-this.grav[s]*r,this.vz[s]*=i,this.swirl[s]!==0){let e=this.px[s]-this.cx[s],t=this.pz[s]-this.cz[s],n=this.swirl[s]*r,i=Math.cos(n),a=Math.sin(n);this.px[s]=this.cx[s]+e*i-t*a,this.pz[s]=this.cz[s]+e*a+t*i}this.px[s]+=this.vx[s]*r,this.py[s]+=this.vy[s]*r,this.pz[s]+=this.vz[s]*r,this.py[s]<this.floor[s]&&(this.py[s]=this.floor[s],this.vy[s]=0,this.vx[s]*=.9,this.vz[s]*=.9),this.rot[s]+=this.rotV[s]*r,s++}for(let e=0;e<this.n;e++){let t=this.life[e]/this.maxLife[e];r[e*3]=this.px[e],r[e*3+1]=this.py[e],r[e*3+2]=this.pz[e],i[e*3]=this.vx[e],i[e*3+1]=this.vy[e],i[e*3+2]=this.vz[e];let n=1;this.fadeIn[e]>0&&t<this.fadeIn[e]&&(n=t/this.fadeIn[e]);for(let n=0;n<3;n++)a[e*4+n]=this.c0[e*4+n]+(this.c1[e*4+n]-this.c0[e*4+n])*t;a[e*4+3]=(this.c0[e*4+3]+(this.c1[e*4+3]-this.c0[e*4+3])*t)*n,o[e*4]=this.s0[e]+(this.s1[e]-this.s0[e])*t,o[e*4+1]=this.stretch[e],o[e*4+2]=this.rot[e],o[e*4+3]=this.tex[e]}this.geo.instanceCount=this.n,this.aPos.needsUpdate=!0,this.aVel.needsUpdate=!0,this.aCol.needsUpdate=!0,this.aMisc.needsUpdate=!0,this.aPos.addUpdateRange(0,this.n*3),this.aVel.addUpdateRange(0,this.n*3),this.aCol.addUpdateRange(0,this.n*4),this.aMisc.addUpdateRange(0,this.n*4)}clear(){this.n=0,this.geo.instanceCount=0}},Tp=`
varying vec2 vUv;
#include <fog_pars_vertex>
void main() {
  vUv = uv;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,Ep=`
uniform float uT;
uniform float uAlpha;
uniform vec3 uColor;
uniform vec3 uCore;
uniform float uTrail;
varying vec2 vUv;
#include <fog_pars_fragment>
void main() {
  float u = vUv.x, v = vUv.y;
  float head = uT * (1.0 + uTrail);
  float tail = head - uTrail;
  float a = smoothstep(tail, tail + uTrail * 0.6, u) * (1.0 - smoothstep(head - 0.04, head + 0.01, u));
  float across = smoothstep(0.05, 0.8, v) * (1.0 - smoothstep(0.95, 1.0, v));
  across *= across;
  float core = smoothstep(0.72, 0.9, v) * (1.0 - smoothstep(0.95, 1.0, v));
  float streak = 0.7 + 0.3 * sin(v * 55.0 + u * 9.0) * sin(v * 23.0 - u * 4.0);
  vec3 col = mix(uColor * 1.25, uCore, core) * streak;
  float alpha = clamp(a * across * uAlpha * 1.15, 0.0, 1.0);
  gl_FragColor = vec4(col * alpha * 1.35, alpha);
  #include <fog_fragment>
}`,Dp=`
uniform float uAlpha;
uniform vec3 uColor;
uniform float uSoft;
varying vec2 vUv;
void main() {
  float v = vUv.y;
  float a = smoothstep(0.0, uSoft, v) * (1.0 - smoothstep(1.0 - uSoft * 0.3, 1.0, v));
  float alpha = a * uAlpha;
  gl_FragColor = vec4(uColor * alpha * 1.3, alpha);
}`,Op=`
uniform float uFill;
uniform float uHalf;
uniform vec3 uColor;
uniform float uAlpha;
uniform float uTime;
uniform float uRect;
varying vec2 vUv;
void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float inside, fillMask, edge;
  if (uRect > 0.5) {
    // rectangle: x across, y along (0..1 from start)
    float along = vUv.y;
    inside = step(abs(p.x), 1.0);
    edge = smoothstep(0.86, 0.96, abs(p.x)) + smoothstep(0.96, 1.0, along) + (1.0 - smoothstep(0.0, 0.04, along));
    fillMask = step(along, uFill);
  } else {
    float r = length(p);
    float ang = abs(atan(p.x, p.y));
    inside = step(r, 1.0) * step(ang, uHalf);
    float angEdge = uHalf < 3.1 ? smoothstep(uHalf - 0.06, uHalf, ang) : 0.0;
    edge = smoothstep(0.9, 0.98, r) + angEdge;
    fillMask = step(r, uFill);
  }
  float pulse = 0.75 + 0.25 * sin(uTime * 14.0);
  float a = inside * (0.16 + 0.5 * fillMask + 0.8 * clamp(edge, 0.0, 1.0) * pulse) * uAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(uColor * a * 1.4, a);
}`,kp=`
uniform float uAlpha;
uniform vec3 uColor;
uniform vec3 uCore;
uniform float uTime;
varying vec2 vUv;
void main() {
  // vUv.x around circumference, vUv.y along length
  float around = abs(vUv.x * 2.0 - 1.0);
  float body = 1.0 - around;
  float n = 0.75 + 0.25 * sin(vUv.y * 40.0 - uTime * 50.0) * sin(vUv.x * 25.0 + uTime * 9.0);
  float core = smoothstep(0.55, 0.95, body);
  vec3 col = mix(uColor, uCore, core) * n;
  float endFade = smoothstep(0.0, 0.03, vUv.y) * (1.0 - smoothstep(0.97, 1.0, vUv.y));
  float a = (0.35 + 0.65 * body) * uAlpha * endFade;
  gl_FragColor = vec4(col * a * 1.25, a);
}`,Ap=`
varying vec3 vN;
varying vec3 vV;
#include <fog_pars_vertex>
void main() {
  vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
  vN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
  vV = normalize(cameraPosition - wp.xyz);
  vec4 mvPosition = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,jp=`
uniform vec3 uColor;
uniform vec3 uDeep;
varying vec3 vN;
varying vec3 vV;
#include <fog_pars_fragment>
void main() {
  float f = 1.0 - abs(dot(normalize(vN), normalize(vV)));
  float facet = step(0.5, fract(dot(vN, vec3(3.1, 2.3, 1.7))));
  vec3 c = mix(uDeep, uColor, 0.35 + 0.4 * facet) + vec3(0.9, 0.97, 1.0) * pow(f, 2.5) * 1.6;
  gl_FragColor = vec4(c, 0.92);
  #include <fog_fragment>
}`,Mp=class{group=new Bn;add;alpha;items=[];arcCache=new Map;ringGeo=new Sa(.85,1,64,1);discGeo=new xa(2,2).rotateX(-Math.PI/2);beamGeo;crystal;crystals=[];time=0;constructor(){this.add=new wp(!0),this.alpha=new wp(!1),this.group.add(this.alpha.mesh,this.add.mesh);let e=this.ringGeo.getAttribute(`position`),t=this.ringGeo.getAttribute(`uv`);for(let n=0;n<e.count;n++){let r=Math.hypot(e.getX(n),e.getY(n));t.setXY(n,Math.atan2(e.getY(n),e.getX(n))/nd+.5,(r-.85)/.15)}this.ringGeo.rotateX(-Math.PI/2);let n=new ua(1,1,1,24,1,!0);n.rotateX(Math.PI/2),n.translate(0,0,.5),this.beamGeo=n;let r=new ba(1,0);r.scale(.35,1,.35),r.translate(0,.6,0);let i=new Na({uniforms:Aa.merge([V.fog,{uColor:{value:new B(0xbfeaff)},uDeep:{value:new B(3833808)}}]),vertexShader:Ap,fragmentShader:jp,fog:!0,transparent:!0});this.crystal=new zi(r,i,256),this.crystal.count=0,this.crystal.frustumCulled=!1,this.group.add(this.crystal)}p(e){this.add.emit(e)}pa(e){this.alpha.emit(e)}custom(e,t,n,r,i){this.group.add(e),this.items.push({obj:e,t:0,dur:t,clock:n,update:r,dispose:i})}arcGeo(e,t,n,r){let i=`${e.toFixed(0)}_${t.toFixed(0)}_${n.toFixed(2)}_${r.toFixed(2)}`,a=this.arcCache.get(i);if(a)return a;let o=[],s=[],c=[];for(let i=0;i<=40;i++){let a=i/40,l=(e+t*a)*Math.PI/180,u=r*Math.sin(Math.PI*Math.min(1,a*1.05))**.55+.004,d=n,f=n-u,p=Math.sin(l),m=Math.cos(l);if(o.push(p*f,0,m*f,p*d,0,m*d),s.push(a,0,a,1),i<40){let e=i*2;c.push(e,e+1,e+3,e,e+3,e+2)}}return a=new Ur,a.setAttribute(`position`,new jr(o,3)),a.setAttribute(`uv`,new jr(s,2)),a.setIndex(c),this.arcCache.set(i,a),a}slash(e){let t=this.arcGeo(e.start,e.sweep,e.radius??1.7,e.thick??.45),n=new Na({uniforms:Aa.merge([V.fog,{uT:{value:0},uAlpha:{value:e.alpha??1},uColor:{value:new B(e.color??6277375)},uCore:{value:new B(e.core??0xffffff)},uTrail:{value:e.trail??.8}}]),vertexShader:Tp,fragmentShader:Ep,transparent:!0,depthWrite:!1,blending:2,side:2,fog:!0}),r=new pi(t,n);r.position.copy(e.center);let i=new R().setFromEuler(new Sn((e.pitch??0)*Math.PI/180,e.yaw,0,`YXZ`)),a=new R().setFromAxisAngle(new z(0,0,1),(e.roll??0)*Math.PI/180);r.quaternion.copy(i).multiply(a),r.renderOrder=11,r.frustumCulled=!1;let o=e.dur??.28;return this.custom(r,o,e.clock??`p`,t=>{n.uniforms.uT.value=Math.min(1,t*1.6),n.uniforms.uAlpha.value=(e.alpha??1)*(t<.6?1:1-(t-.6)/.4);let i=1+t*.08;r.scale.set(i,i,i)},()=>n.dispose()),r}ring(e,t,n,r,i,a={}){let o=new Na({uniforms:{uAlpha:{value:1},uColor:{value:new B(i)},uSoft:{value:a.soft??.5}},vertexShader:Tp.replace(`#include <fog_pars_vertex>`,``).replace(`#include <fog_vertex>`,``),fragmentShader:Dp,transparent:!0,depthWrite:!1,blending:2,side:2}),s=new pi(this.ringGeo,o);s.position.copy(e),a.up&&s.quaternion.setFromUnitVectors(new z(0,1,0),a.up.clone().normalize()),s.renderOrder=11,this.custom(s,r,a.clock??`p`,e=>{let r=1-(1-e)**3,i=t+(n-t)*r;s.scale.set(i,i,i),o.uniforms.uAlpha.value=(a.alpha??1)*(1-e)},()=>o.dispose())}telegraph(e,t){let n=new Na({uniforms:{uFill:{value:0},uHalf:{value:t.halfAngle??Math.PI},uColor:{value:new B(t.color??0xff3a3a)},uAlpha:{value:1},uTime:{value:0},uRect:{value:+!!t.rect}},vertexShader:Tp.replace(`#include <fog_pars_vertex>`,``).replace(`#include <fog_vertex>`,``),fragmentShader:Op,transparent:!0,depthWrite:!1,blending:2}),r=new pi(this.discGeo,n);return r.position.copy(e),r.position.y+=.03,r.rotation.y=t.yaw??0,t.rect?(r.geometry=this.rectGeo(),r.scale.set(t.rect.width/2,1,t.rect.length)):r.scale.set(t.radius,1,t.radius),r.renderOrder=5,this.custom(r,t.dur,t.clock??`w`,e=>{n.uniforms.uFill.value=e,n.uniforms.uTime.value+=.016,n.uniforms.uAlpha.value=e>.92?(1-e)/.08:Math.min(1,e*6)},()=>n.dispose()),r}_rect=null;rectGeo(){if(!this._rect){let e=new xa(2,1).rotateX(-Math.PI/2);e.translate(0,0,.5);let t=e.getAttribute(`position`),n=e.getAttribute(`uv`);for(let e=0;e<t.count;e++)n.setXY(e,(t.getX(e)+1)/2,t.getZ(e));this._rect=e}return this._rect}beam(e,t,n,r,i,a=0xffffff,o=`p`){let s=new Na({uniforms:{uAlpha:{value:1},uColor:{value:new B(i)},uCore:{value:new B(a)},uTime:{value:0}},vertexShader:Tp.replace(`#include <fog_pars_vertex>`,``).replace(`#include <fog_vertex>`,``),fragmentShader:kp,transparent:!0,depthWrite:!1,blending:2,side:2}),c=new pi(this.beamGeo,s),l=t.clone().sub(e),u=l.length();return c.position.copy(e),c.quaternion.setFromUnitVectors(new z(0,0,1),l.normalize()),c.renderOrder=12,c.frustumCulled=!1,this.custom(c,r,o,(e,t)=>{let r=n*(e<.1?e/.1:1-((e-.1)/.9)**2*.9);c.scale.set(r,r,u),s.uniforms.uTime.value+=t,s.uniforms.uAlpha.value=e<.7?1:1-(e-.7)/.3},()=>s.dispose()),c}crystalBurst(e,t,n,r,i=1.2,a=`p`){for(let o=0;o<t&&!(this.crystals.length>=256);o++){let t=H(0,nd),s=Math.sqrt(Math.random())*n,c=e.clone().add(new z(Math.cos(t)*s,0,Math.sin(t)*s));c.y=Math.max(0,e.y-.2);let l=new Sn(H(-.5,.5),H(0,nd),H(-.5,.5)),u=new R().setFromEuler(l),d=r*H(.5,1.1);this.crystals.push({pos:c,q:u,s:new z(d*.6,d,d*.6),t:-o*.012,dur:i,grow:.08,clock:a})}}hitSpark(e,t,n,r=!1){let i=r?16:9;for(let a=0;a<i;a++){let i=new z(H(-1,1),H(-.6,1),H(-1,1)).normalize().multiplyScalar(H(4,11)*(r?1.3:1));i.addScaledVector(t,4),this.p({pos:e,vel:i,life:H(.12,.3),size:H(.04,.08),color:n,color1:n,alpha:1,alpha1:0,tex:G.spark,stretch:.05,drag:6})}this.p({pos:e,life:.12,size:r?.95:.6,size1:r?1.4:.9,color:0xffffff,color1:n,alpha:.75,alpha1:0,tex:G.flare,rot:H(0,3)}),this.p({pos:e,life:.18,size:r?1.1:.7,size1:r?1.7:1.1,color:n,alpha:.6,alpha1:0,tex:G.cross,rot:H(0,3)})}flare(e,t,n,r=.25,i=`p`){this.p({pos:e,life:r,size:t*.7,size1:t*.9,color:0xffffff,color1:n,alpha:.7,alpha1:0,tex:G.flare,clock:i})}burst(e,t,n,r,i=G.dot,a=.12,o=.6,s={}){for(let c=0;c<t;c++){let t=new z(H(-1,1),H(-.2,1),H(-1,1)).normalize().multiplyScalar(n*H(.4,1));this.p({pos:e,vel:t,life:o*H(.6,1.1),size:a,size1:0,color:r,alpha:1,alpha1:0,tex:i,drag:2,...s})}}update(e,t,n){this.time+=n,this.add.update(e,t,n),this.alpha.update(e,t,n);for(let r=this.items.length-1;r>=0;r--){let i=this.items[r],a=i.clock===`p`?e:i.clock===`w`?t:n;i.t+=a;let o=Math.min(1,i.t/i.dur);i.update(o,a),i.t>=i.dur&&(this.group.remove(i.obj),i.dispose?.(),this.items.splice(r,1))}let r=new fn,i=0;for(let r=this.crystals.length-1;r>=0;r--){let i=this.crystals[r];i.t+=i.clock===`p`?e:i.clock===`w`?t:n,i.t>=i.dur&&this.crystals.splice(r,1)}for(let e of this.crystals){if(e.t<0)continue;let t=Math.min(1,e.t/e.grow),n=e.t>e.dur*.75?1-(e.t-e.dur*.75)/(e.dur*.25):1,a=(1-(1-t)**3)*n;r.compose(e.pos,e.q,e.s.clone().multiplyScalar(Math.max(a,.001))),this.crystal.setMatrixAt(i++,r)}this.crystal.count=i,this.crystal.instanceMatrix.needsUpdate=!0}clear(){for(let e of this.items)this.group.remove(e.obj),e.dispose?.();this.items=[],this.crystals=[],this.add.clear(),this.alpha.clear()}},Np=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
}
`,Pp=`
#define PI 3.14159265
uniform float uTime;
uniform vec3 uZenith, uMid, uHorizon, uBelow;
uniform float uMidH;
uniform vec3 uGlowDir, uGlowColor;
uniform float uGlowStr, uGlowSpread, uGlowH;
uniform vec3 uMoonDir, uMoonColor, uMoonGlow;
uniform float uMoonSize, uMoonAmt, uMoonGlowSize, uMoonGlowStr, uMoonDetail;
uniform float uStars, uStarBright;
uniform vec3 uStarColor;
uniform float uClouds, uCloudCover, uCloudScale, uCloudSpeed, uCloudBand;
uniform vec3 uCloudColor, uCloudShade, uCloudRim;
uniform float uAurora, uAuroraAz, uAuroraWidth, uAuroraBase, uAuroraHeight;
uniform vec3 uAuroraA, uAuroraB;
varying vec3 vDir;

float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 hash22(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x), mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * vnoise(p); p = p * 2.03 + vec2(17.1, 9.2); a *= 0.5; }
  return v;
}

// stars on a cube-face grid (one jittered candidate per cell)
float starLayer(vec3 d, float scale, float thr, float rad) {
  vec3 a = abs(d);
  vec2 uv; float face;
  if (a.x > a.y && a.x > a.z) { uv = d.yz / a.x; face = d.x > 0.0 ? 0.0 : 1.0; }
  else if (a.y > a.z) { uv = d.xz / a.y; face = d.y > 0.0 ? 2.0 : 3.0; }
  else { uv = d.xy / a.z; face = d.z > 0.0 ? 4.0 : 5.0; }
  vec2 p = uv * scale;
  vec2 id = floor(p);
  vec2 f = fract(p) - 0.5;
  float h = hash12(id + face * 137.0);
  if (h < thr) return 0.0;
  vec2 o = (hash22(id + face * 31.0) - 0.5) * 0.6;
  float r = length(f - o);
  float tw = 0.6 + 0.4 * sin(uTime * (1.3 + h * 4.0) + h * 91.0);
  return smoothstep(rad, 0.0, r) * tw * (0.35 + 0.65 * (h - thr) / (1.0 - thr));
}

vec3 aurora(vec3 d) {
  float e = asin(clamp(d.y, -1.0, 1.0));
  if (e < -0.02) return vec3(0.0);
  float az = atan(d.x, d.z);
  float a = az - uAuroraAz;
  a = mod(a + PI, 2.0 * PI) - PI;
  float win = smoothstep(uAuroraWidth, uAuroraWidth * 0.35, abs(a));
  if (win <= 0.0) return vec3(0.0);
  vec3 acc = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float t = uTime * (0.11 + fi * 0.04);
    float base = uAuroraBase + fi * 0.045
      + 0.05 * sin(a * (2.3 + fi * 0.9) + t + fi * 2.1)
      + 0.022 * sin(a * (6.5 + fi) - t * 1.9 + fi * 4.0);
    float x = e - base;
    float h = uAuroraHeight * (1.0 - fi * 0.18);
    float prof = smoothstep(-0.014, 0.01, x) * exp(-max(x, 0.0) / h * 2.4);
    float s = a * (1.0 + 0.15 * sin(x * 9.0 + t)); // slight curtain lean
    float rays = vnoise(vec2(s * 48.0 + fi * 31.0 + t * 2.5, fi * 7.0 + t * 0.4)) * 0.6
               + vnoise(vec2(s * 131.0 - t * 4.0, fi * 3.0)) * 0.4;
    rays = 0.2 + 1.25 * rays * rays;
    float wave = 0.5 + 0.5 * sin(a * 2.6 - uTime * 0.3 + fi * 1.7);
    vec3 c = mix(uAuroraA, uAuroraB, smoothstep(0.02, h * 0.55, x));
    c += uAuroraA * smoothstep(0.025, 0.0, abs(x)) * 0.7;
    acc += c * prof * rays * (0.35 + 0.65 * wave) * (1.0 - fi * 0.22);
  }
  return acc * win * uAurora;
}

void main() {
  vec3 d = normalize(vDir);
  float y = d.y;
  // gradient: horizon -> mid -> zenith
  vec3 col;
  if (y >= 0.0) {
    float k1 = smoothstep(0.0, uMidH, y);
    float k2 = smoothstep(uMidH, 1.0, y);
    col = mix(uHorizon, uMid, pow(k1, 0.7));
    col = mix(col, uZenith, k2);
  } else {
    col = mix(uHorizon, uBelow, smoothstep(0.0, -0.25, y));
  }
  // horizon glow toward a direction
  if (uGlowStr > 0.0) {
    vec2 hd = normalize(d.xz + 1e-5);
    float az = max(dot(hd, normalize(uGlowDir.xz + 1e-5)), 0.0);
    float g = pow(az, uGlowSpread) * exp(-max(y, 0.0) / uGlowH);
    col += uGlowColor * g * uGlowStr;
  }

  // stars
  float starMask = smoothstep(0.03, 0.3, y);
  vec3 stars = vec3(0.0);
  if (uStars > 0.0 && y > 0.0) {
    float s = starLayer(d, 150.0, 1.0 - 0.09 * uStars, 0.16) + starLayer(d, 46.0, 1.0 - 0.05 * uStars, 0.09) * 1.8;
    stars = uStarColor * s * uStarBright * starMask;
  }

  // moon
  float cm = dot(d, uMoonDir);
  float ang = acos(clamp(cm, -1.0, 1.0));
  float moonDisc = 0.0;
  vec3 moonCol = vec3(0.0);
  if (uMoonAmt > 0.0) {
    col += uMoonGlow * (exp(-ang / uMoonGlowSize) * uMoonGlowStr + exp(-ang / (uMoonGlowSize * 0.22)) * uMoonGlowStr * 0.55);
    moonDisc = smoothstep(uMoonSize, uMoonSize * 0.975, ang);
    if (moonDisc > 0.0) {
      vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), uMoonDir));
      vec3 up = cross(uMoonDir, right);
      vec2 q = vec2(dot(d, right), dot(d, up)) / sin(uMoonSize);
      float m = fbm(q * 2.2 + 3.7);
      float maria = smoothstep(0.42, 0.68, m) * uMoonDetail;
      float crater = smoothstep(0.62, 0.75, vnoise(q * 7.0 + 11.0)) * uMoonDetail;
      moonCol = uMoonColor * (1.0 - maria * 0.2 - crater * 0.08);
      moonCol *= 0.9 + 0.1 * sqrt(max(0.0, 1.0 - dot(q, q)));
      moonCol *= uMoonAmt;
    }
    stars *= smoothstep(uMoonSize * 1.2, uMoonSize * 4.0, ang);
  }
  col += stars * (1.0 - moonDisc);
  col = mix(col, moonCol, moonDisc);

  // aurora (behind clouds)
  if (uAurora > 0.0) col += aurora(d) * smoothstep(-0.02, 0.03, y);

  // two-tone anime clouds
  if (uClouds > 0.0 && y > -0.02) {
    vec2 cp = d.xz / (y + 0.09) * uCloudScale;
    cp += vec2(uTime * uCloudSpeed, uTime * uCloudSpeed * 0.35);
    float n = fbm(cp);
    // concentrate clouds in a band above the horizon
    float band = mix(1.0, smoothstep(0.0, 0.08, y) * (1.0 - smoothstep(0.18, 0.55, y)) * 1.15, uCloudBand);
    n = n * mix(0.85, 1.0, band) + band * 0.04;
    float cov = smoothstep(uCloudCover, uCloudCover + 0.1, n);
    vec2 ld = normalize(uMoonDir.xz + 1e-4) * 0.25;
    float nl = fbm(cp + ld);
    float lit = smoothstep(-0.02, 0.04, n - nl);
    vec3 cc = mix(uCloudShade, uCloudColor, lit);
    float edge = cov * (1.0 - smoothstep(uCloudCover + 0.02, uCloudCover + 0.13, n));
    float nearMoon = exp(-ang * 2.4);
    cc += uCloudRim * (edge * 1.4 + 0.25) * nearMoon;
    cov *= smoothstep(0.0, 0.1, y) * uClouds;
    col = mix(col, cc, cov);
  }

  gl_FragColor = vec4(col, 1.0);
}
`,Fp=class{mesh;material;uniforms;constructor(e){let t=(e,t)=>new B(e??t),n=e.moon,r=e.clouds,i=e.aurora,a=e.glow;this.uniforms={uTime:{value:0},uZenith:{value:t(e.zenith,0)},uMid:{value:e.mid===void 0?t(e.horizon,0).lerp(t(e.zenith,0),.5):t(e.mid,0)},uMidH:{value:e.midHeight??.25},uHorizon:{value:t(e.horizon,0)},uBelow:{value:t(e.below??e.horizon,0)},uGlowDir:{value:(a?.dir??new z(0,0,1)).clone().normalize()},uGlowColor:{value:t(a?.color,0)},uGlowStr:{value:a?a.strength??1:0},uGlowSpread:{value:a?.spread??4},uGlowH:{value:a?.height??.2},uMoonDir:{value:(n?.dir??new z(0,1,0)).clone().normalize()},uMoonSize:{value:n?.size??.05},uMoonColor:{value:t(n?.color,0xfff6e0)},uMoonAmt:{value:n?n.intensity??1.6:0},uMoonGlow:{value:t(n?.glow,8425664)},uMoonGlowSize:{value:n?.glowSize??.25},uMoonGlowStr:{value:n?.glowStrength??.5},uMoonDetail:{value:n?.detail??1},uStars:{value:e.stars?e.stars.density??1:0},uStarBright:{value:e.stars?.brightness??1.2},uStarColor:{value:t(e.stars?.color,0xeef2ff)},uClouds:{value:r?r.opacity??1:0},uCloudCover:{value:r?.cover??.55},uCloudScale:{value:r?.scale??.6},uCloudSpeed:{value:r?.speed??.01},uCloudBand:{value:r?.band??0},uCloudColor:{value:t(r?.color,0xffffff)},uCloudShade:{value:t(r?.shade,8947848)},uCloudRim:{value:t(r?.rim,0)},uAurora:{value:i?i.intensity??1:0},uAuroraAz:{value:i?.azimuth??0},uAuroraWidth:{value:i?.width??1.6},uAuroraBase:{value:i?.base??.1},uAuroraHeight:{value:i?.height??.35},uAuroraA:{value:t(i?.a,4259738)},uAuroraB:{value:t(i?.b,0x9a50ff)}},this.material=new Na({uniforms:this.uniforms,vertexShader:Np,fragmentShader:Pp,side:1,depthWrite:!1,depthTest:!1,fog:!1});let o=new Ca(e.radius??340,48,24);this.mesh=new pi(o,this.material),this.mesh.renderOrder=-1e3,this.mesh.frustumCulled=!1,this.mesh.name=`sky`,this.mesh.matrixAutoUpdate=!0}update(e,t){this.mesh.position.copy(t.position),this.uniforms.uTime.value=e}dispose(){this.mesh.geometry.dispose(),this.material.dispose()}},K=Math.PI*2,q=(e=0,t=0,n=0)=>new z(e,t,n),J=e=>new B(e),Y=(e,t,n)=>t+(n-t)*e(),Ip=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function Lp(e,t,n){let r=Math.imul(e|0,374761393)^Math.imul(t|0,668265263)^Math.imul(n|0,0x55fdc781);return r=Math.imul(r^r>>>13,0x4bf19f61),r^=r>>>16,(r>>>0)/4294967296}function Rp(e,t,n=0){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=Lp(r,i,n),u=Lp(r+1,i,n),d=Lp(r,i+1,n),f=Lp(r+1,i+1,n);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c}function zp(e,t,n=4,r=0){let i=0,a=.5,o=1,s=0;for(let c=0;c<n;c++)i+=Rp(e*o,t*o,r+c*17)*a,s+=a,a*=.5,o*=2.03;return i/s}function Bp(e,t,n=4,r=0){let i=0,a=.5,o=1,s=0;for(let c=0;c<n;c++){let n=1-Math.abs(Rp(e*o,t*o,r+c*23)*2-1);i+=n*n*a,s+=a,a*=.5,o*=2.1}return i/s}var Vp=new Sn,Hp=new R,Up=new z,Wp=new z;function Gp(e,t,n,r=0,i=1,a=0,o=0){return Vp.set(a,r,o,`YXZ`),Hp.setFromEuler(Vp),Up.set(e,t,n),typeof i==`number`?Wp.set(i,i,i):Wp.set(i[0],i[1],i[2]),new fn().compose(Up,Hp,Wp)}function Kp(e,t,n={}){wu(e);let r=new pi(e,t);return r.castShadow=n.cast??!1,r.receiveShadow=n.receive??!0,n.outline&&Eu(r,n.outline,n.outlineColor??1906214,n.outlineTint??.6),r}function qp(e,t,n,r={}){wu(e);let i=new zi(e,t,Math.max(n.length,1));if(i.count=n.length,n.forEach((e,t)=>i.setMatrixAt(t,e)),r.colors&&r.colors.forEach((e,t)=>i.setColorAt(t,e)),i.instanceMatrix.needsUpdate=!0,i.castShadow=r.cast??!1,i.receiveShadow=r.receive??!0,i.computeBoundingSphere(),r.outline){let e=Eu(i,r.outline,r.outlineColor??1906214,r.outlineTint??.6);e.boundingSphere=i.boundingSphere}return i}function Jp(e={}){return yu({vertexColors:!0,...e})}function Yp(e,t){wu(e);let n=e.getAttribute(`params`);for(let e=0;e<n.count;e++)n.setW(e,t);n.needsUpdate=!0}function Xp(e,t,n,r,i={}){let a=i.closed??!1;if(i.out&&!i.flat){let e=new z,a=new z;e:for(let o=0;o<t;o++)for(let t=0;t<n;t++){e.subVectors(r(o+1,t+1),r(o,t)),a.subVectors(r(o+1,t),r(o,t+1));let n=e.cross(a);if(n.lengthSq()>1e-10){i={...i,flip:n.dot(i.out)<0};break e}}}let o=e=>a&&e>=n?e-n:e,s=new z,c=new z,l=new z;if(i.flat){for(let a=0;a<t;a++)for(let t=0;t<n;t++){let n=r(a,o(t)),u=r(a,o(t+1)),d=r(a+1,o(t+1)),f=r(a+1,o(t));if(s.subVectors(d,n),c.subVectors(f,u),l.crossVectors(s,c),l.lengthSq()<1e-12)continue;l.normalize();let p=i.out?l.dot(i.out)<0:!!i.flip;p&&l.negate();let m=i.color?.(a,t),h=e.vertex(n,l,0,0,void 0,m),g=e.vertex(u,l,1,0,void 0,m),_=e.vertex(d,l,1,1,void 0,m),v=e.vertex(f,l,0,1,void 0,m);p?(e.tri(h,_,g),e.tri(h,v,_)):(e.tri(h,g,_),e.tri(h,_,v))}return}let u=[],d=a?n:n+1;for(let a=0;a<=t;a++){let o=[];for(let s=0;s<d;s++)o.push(e.vertex(r(a,s),null,s/n,a/t,void 0,i.color?.(a,s)));u.push(o)}for(let r=0;r<t;r++)for(let t=0;t<n;t++){let o=a?(t+1)%n:t+1,s=u[r][t],c=u[r][o],l=u[r+1][o],d=u[r+1][t];i.flip?(e.tri(s,l,c),e.tri(s,d,l)):(e.tri(s,c,l),e.tri(s,l,d))}}function Zp(e,t,n,r={}){let i=r.rot??0,a=r.cx??0,o=r.cz??0,s=(e,r)=>{let s=i+r/n*K;return q(a+Math.sin(s)*t[e][0],t[e][1],o+Math.cos(s)*t[e][0])};Xp(e,t.length-1,n,s,{closed:!0,flat:r.flat??!0});let c=(r,i)=>{let[c,l]=t[r];if(c<1e-4)return;let u=q(0,i?1:-1,0),d=e.vertex(q(a,l,o),u),f=[];for(let t=0;t<n;t++)f.push(e.vertex(s(r,t),u));for(let t=0;t<n;t++){let r=(t+1)%n;i?e.tri(d,f[t],f[r]):e.tri(d,f[r],f[t])}};r.capTop&&c(t.length-1,!0),r.capBottom&&c(0,!1)}var Qp=[[q(1,0,0),q(0,0,-1),q(0,1,0)],[q(-1,0,0),q(0,0,1),q(0,1,0)],[q(0,1,0),q(1,0,0),q(0,0,-1)],[q(0,-1,0),q(1,0,0),q(0,0,1)],[q(0,0,1),q(1,0,0),q(0,1,0)],[q(0,0,-1),q(-1,0,0),q(0,1,0)]];function X(e,t,n,r,i){let a=q(n[0]/2,n[1]/2,n[2]/2),o=e=>Math.abs(e.x)*a.x+Math.abs(e.y)*a.y+Math.abs(e.z)*a.z,s=new z;for(let[n,a,c]of Qp){let l=o(n),u=o(a),d=o(c),f=n.clone(),p=a.clone(),m=c.clone();r&&(f.applyQuaternion(r),p.applyQuaternion(r),m.applyQuaternion(r));let h=i&&n.y>.5?i:void 0,g=[];for(let[n,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.copy(t).addScaledVector(f,l).addScaledVector(p,n*u).addScaledVector(m,r*d),g.push(e.vertex(s,f,(n+1)/2,(r+1)/2,void 0,h));e.tri(g[0],g[1],g[2]),e.tri(g[0],g[2],g[3])}}function $p(e,t){let n=t.sides*2,r=[[t.r*.84,t.y],[t.r,t.y+t.thick*.45],[t.r*.98,t.y+t.thick],[t.r*.62,t.y+t.thick+(t.top-t.y-t.thick)*.38],[t.r*.36,t.y+t.thick+(t.top-t.y-t.thick)*.76],[t.rTop,t.top]],i=t.rot??0,a=(e,a)=>{let o=i+a/n*K,s=a%2==0,c=r[e][0]*(s?1:Math.cos(Math.PI/t.sides)),l=r[e][1];return s&&e<=2?(c*=1.07,l+=t.lift):s&&e===3&&(l+=t.lift*.3),q(Math.sin(o)*c,l,Math.cos(o)*c)};Xp(e,r.length-1,n,a,{closed:!0,flat:!0,color:e=>e===0&&t.under?t.under:void 0});let o=q(0,-1,0),s=e.vertex(q(0,t.y+t.thick*.2,0),o,0,0,void 0,t.under),c=[];for(let r=0;r<n;r++)c.push(e.vertex(a(0,r),o,0,0,void 0,t.under));for(let t=0;t<n;t++)e.tri(s,c[(t+1)%n],c[t])}function em(e,t,n,r,i={base:J(7829367)}){let a=new R().setFromAxisAngle(q(0,1,0),i.yaw??0),o=i.topAmt??.45,s=new B;e.ellipsoid(q(t.x,t.y-(i.sink??.15)*n[1],t.z),n,{segs:i.segs??9,rings:Math.max(5,Math.round((i.segs??9)*.66)),quat:a,deform:(e,t)=>{let i=1+(Rp(t.x*2.1+r,t.z*2.1+t.y*1.3,r)-.5)*.45;e.multiplyScalar(i),e.y<-n[1]*.35&&(e.y=-n[1]*.35),e.y>n[1]*.75&&(e.y=n[1]*.75+(e.y-n[1]*.75)*.4)},color:e=>{let t=Rp(e.x*3+r*1.7,e.z*3,r+5)*.35,n=i.top?Ip(1-o-.05,1-o+.12,e.y*.5+.5+t-.17):0;return s.copy(i.base).multiplyScalar(.9+t*.4),i.top&&s.lerp(i.top,n),s.clone()}})}function tm(e,t,n,r){let i=t.distanceTo(n),a=Math.max(14,Math.round(i*3.2)),o=r.strands??2,s=r.twist??2.4,c=r.belly??.35,l=(e,i)=>i.lerpVectors(t,n,e).setY(t.y+(n.y-t.y)*e-r.sag*4*e*(1-e)),u=[];for(let e=0;e<=a;e++)u.push(l(e/a,q()));let d=q(0,1,0),f=r.color??J(0xd8c58e),p=r.color2??J(0xb39a62);e.params2({1:0});for(let t=0;t<o;t++){let n=[],l=[];for(let e=0;e<=a;e++){let f=e/a,p=u[Math.min(e+1,a)].clone().sub(u[Math.max(e-1,0)]).normalize(),m=d.clone().addScaledVector(p,-d.dot(p)).normalize(),h=q().crossVectors(p,m),g=r.thick*(1-c+c*Math.sin(Math.PI*f)),_=t/o*K+f*i*s;n.push(u[e].clone().addScaledVector(m,Math.cos(_)*g*.45).addScaledVector(h,Math.sin(_)*g*.45)),l.push(g*.62)}e.color(t%2?p:f),e.tube(n,l,{segs:r.segs??7,capStart:!0,capEnd:!0})}let m=r.shide??0,h=r.shideLen??.55,g=n.clone().sub(t).setY(0).normalize(),_=q().crossVectors(g,d).normalize();for(let t=0;t<m;t++){let n=(t+.5)/m,i=l(n,q());i.y-=r.thick*(1-c+c*Math.sin(Math.PI*n))*.7,nm(e,i,g,_,h,r.shideColor??J(0xf6f3ea))}let v=r.tassels??0;for(let t=0;t<v;t++){let n=l((t+.5)/v,q());n.y-=r.thick*.5;let i=r.thick*2.6;e.color(f).params2({1:.02,3:1}),e.loft([{c:n.clone(),rx:r.thick*.22,rz:r.thick*.22},{c:n.clone().setY(n.y-i*.5),rx:r.thick*.3,rz:r.thick*.3},{c:n.clone().setY(n.y-i),rx:r.thick*.36,rz:r.thick*.36}],{segs:6,capStart:!0,capEnd:!0})}e.params2({1:0,3:1})}function nm(e,t,n,r,i,a){let o=i*.14,s=i*.17;e.color(a).params({0:.12});for(let a of[1,-1]){let c=r.clone().multiplyScalar(a),l=r.clone().multiplyScalar(a*.004);for(let r=0;r<4;r++){let a=-(r/4)*i,u=-((r+1)/4)*i,d=(r%2==0?0:s)-s*.5,f=(r%2==0?s:0)-s*.5,p=.02+r/4*.09,m=.02+(r+1)/4*.09,h=(e,r)=>t.clone().addScaledVector(n,e).add(l).setY(t.y+r);e.params2({1:p,3:0});let g=e.vertex(h(d-o/2,a),c),_=e.vertex(h(d+o/2,a),c);e.params2({1:m,3:0});let v=e.vertex(h(f+o/2,u),c),y=e.vertex(h(f-o/2,u),c),b=h(d+o/2,a).sub(h(d-o/2,a)),x=h(f+o/2,u).sub(h(d-o/2,a));b.cross(x).dot(c)>0?(e.tri(g,_,v),e.tri(g,v,y)):(e.tri(g,v,_),e.tri(g,y,v))}}e.params({0:0}).params2({1:0,3:1})}function rm(e,t){let n=(t.h??2.3)/2.3,r=t.stone,i=t.dark??r.clone().multiplyScalar(.7),a=e=>e.map(([e,t])=>[e*n,t*n]);e.color(t.moss?r.clone().lerp(t.moss,.35):r),Zp(e,a([[.5,0],[.5,.12],[.42,.2],[.24,.3]]),6,{capTop:!0,rot:Math.PI/6}),e.color(r),e.tube([q(0,.28*n,0),q(0,.68*n,0),q(0,1.08*n,0)],[.15*n,.14*n,.15*n],{segs:10}),e.tube([q(0,.64*n,0),q(0,.72*n,0)],.175*n,{segs:10}),Zp(e,a([[.18,1.05],[.36,1.14],[.4,1.22],[.4,1.3]]),6,{capTop:!0,rot:Math.PI/6});for(let t=0;t<6;t++){let r=Math.PI/6+t/6*K;X(e,q(Math.sin(r)*.3*n,1.51*n,Math.cos(r)*.3*n),[.08*n,.42*n,.08*n],new R().setFromAxisAngle(q(0,1,0),r))}t.glow?(e.color(t.glow).params({0:1,3:0}),Zp(e,a([[.25,1.3],[.25,1.72]]),6,{rot:Math.PI/6}),e.params({0:0,3:1})):(e.color(i),Zp(e,a([[.25,1.3],[.25,1.72]]),6,{rot:Math.PI/6})),e.color(r),$p(e,{y:1.71*n,r:.56*n,thick:.1*n,top:2.02*n,rTop:.09*n,sides:6,lift:.07*n,rot:Math.PI/6,under:i}),Zp(e,a([[.1,2],[.12,2.06],[.06,2.1]]),8,{}),e.ellipsoid(q(0,2.18*n,0),[.08*n,.09*n,.08*n],{segs:8,rings:6}),e.loft([{c:q(0,2.24*n,0),rx:.05*n,rz:.05*n},{c:q(0,2.32*n,0),rx:.001,rz:.001}],{segs:8})}function im(e,t,n){let r=vp(t),i=n.h??7,a=n.spread??3.4,o=n.trunk??J(3877427),s=n.top??J(0xffc2da),c=n.bottom??J(0xf283b2),l=n.deep??J(0xb5528c),u=n.segs??8;e.color(o).params2({1:0});let d=Y(r,0,K),f=Y(r,.2,.55),p=q(Math.sin(d)*f,i*.42,Math.cos(d)*f),m=[q(0,-.2,0),q(Math.sin(d+1.4)*.18,i*.16,Math.cos(d+1.4)*.18),q(p.x*.6,i*.3,p.z*.6),p];e.tube(m,[.46,.34,.29,.25],{segs:8});for(let t=0;t<4;t++){let n=t/4*K+r();e.tube([q(Math.sin(n)*.15,.35,Math.cos(n)*.15),q(Math.sin(n)*.5,.05,Math.cos(n)*.5),q(Math.sin(n)*.75,-.1,Math.cos(n)*.75)],[.16,.09,.03],{segs:5})}let h=[];for(let t=0;t<5;t++){let n=t/5*K+Y(r,-.35,.35),s=a*Y(r,.7,1.05),c=q(Math.sin(n)*s,i*Y(r,.62,.82),Math.cos(n)*s),l=p.clone().lerp(c,.45).add(q(0,i*.12,0)),u=Ud(p.clone().add(q(0,-.3,0)),l,c,5);e.color(o),e.tube(u,[.2,.16,.12,.08,.05],{segs:5}),h.push({p:c,s:1}),h.push({p:p.clone().lerp(c,.55).add(q(0,i*.13,0)),s:.85});let d=c.clone().add(q(Math.sin(n+.9)*.9,.5,Math.cos(n+.9)*.9));e.tube([u[3],d],[.07,.03],{segs:4}),h.push({p:d,s:.6})}h.push({p:p.clone().add(q(0,i*.42,0)),s:1.15}),h.push({p:p.clone().add(q(.6,i*.33,-.5)),s:1});let g=new B,_=n.blobs??h.length,v=[];for(let e=0;e<Math.min(_,h.length);e++){let t=h[e],n=Y(r,1,1.4)*t.s*(a/3.4),i=t.p.clone().add(q(Y(r,-.3,.3),Y(r,.05,.4),Y(r,-.3,.3)));if(v.push({c:i,R:n}),e%3!=2){let e=r()*K;v.push({c:i.clone().add(q(Math.sin(e)*n*.95,Y(r,-.45,.25)*n,Math.cos(e)*n*.95)),R:n*Y(r,.45,.62)})}}let y=q();for(let e of v)y.add(e.c);y.multiplyScalar(1/v.length).y-=i*.08;let b=e.count;for(let n=0;n<v.length;n++){let{c:a,R:o}=v[n],d=Y(r,-.06,.06),f=.05+.05*(a.y/i);e.params2({1:f}).params({0:.07}),e.ellipsoid(a,[o*Y(r,1,1.25),o*Y(r,.68,.82),o*Y(r,1,1.25)],{segs:o<.8?Math.max(6,u-2):u,rings:o<.8?4:Math.round(u*.62),quat:new R().setFromAxisAngle(q(0,1,0),r()*K),smoothNormal:!0,deform:(e,r)=>{let i=Rp(r.x*2.3+t+n,r.z*2.3+r.y*1.7,t+n);e.multiplyScalar(.9+i*.25),r.y<-.4&&(e.y*=.82)},color:e=>{let t=Ip(-.75,.85,e.y);return g.copy(l).lerp(c,Ip(-1,-.2,e.y)).lerp(s,t),g.offsetHSL(d*.15,0,d),g.clone()}})}let x=q(),S=q();for(let t=b;t<e.count;t++)x.set(e.nrm[t*3],e.nrm[t*3+1],e.nrm[t*3+2]),S.set(e.pos[t*3]-y.x,(e.pos[t*3+1]-y.y)*1.3,e.pos[t*3+2]-y.z).normalize(),x.multiplyScalar(.5).addScaledVector(S,.5).normalize(),e.nrm[t*3]=x.x,e.nrm[t*3+1]=x.y,e.nrm[t*3+2]=x.z;e.params({0:0}),e.params2({1:0})}function am(e,t,n){let r=vp(t),i=n.h??16,a=n.r??2.6,o=n.tiers??5;e.color(n.trunk??J(3811878)),e.tube([q(0,-.3,0),q(0,i*.5,0),q(0,i*.92,0)],[.42,.3,.12],{segs:7});let s=n.leaf??J(2046518),c=n.tip??J(3103310);for(let t=0;t<o;t++){let n=t/(o-1),l=i*(.22+.68*n*.94),u=i*(.26-.1*n),d=a*(1-n*.78)*Y(r,.92,1.08),f=r()*K,p=7+Math.floor(r()*3);e.color(s),e.loft([{c:q(0,l-u*.1,0),rx:d*.55,rz:d*.55,shape:e=>1+.12*Math.sin(e*p+f)},{c:q(0,l,0),rx:d,rz:d,shape:e=>1+.2*Math.sin(e*p+f),color:s},{c:q(0,l+u*.45,0),rx:d*.55,rz:d*.55,color:s.clone().lerp(c,.5)},{c:q(0,l+u,0),rx:.02,rz:.02,color:c}],{segs:8,capStart:!0})}}function om(e){let t=[],n=[],r=[],i=[],a=e.power??1.6,o=new B,s=e.cx??0,c=e.cz??0,l=(i,a)=>{let l=i+s,u=a+c,d=e.height(l,u);t.push(l,d,u),n.push(l/e.uvScale,u/e.uvScale),o.setRGB(1,1,1),e.color?.(l,u,d,o),r.push(o.r,o.g,o.b)};l(0,0);for(let t=1;t<=e.rings;t++){let n=e.radius*(t/e.rings)**+a;for(let t=0;t<e.segs;t++){let r=t/e.segs*K;l(Math.sin(r)*n,Math.cos(r)*n)}}for(let t=0;t<e.segs;t++)i.push(0,1+t,1+(t+1)%e.segs);for(let t=1;t<e.rings;t++){let n=1+(t-1)*e.segs,r=1+t*e.segs;for(let t=0;t<e.segs;t++){let a=(t+1)%e.segs;i.push(n+t,r+a,n+a),i.push(n+t,r+t,r+a)}}let u=new Ur;return u.setAttribute(`position`,new jr(t,3)),u.setAttribute(`uv`,new jr(n,2)),u.setAttribute(`color`,new jr(r,3)),u.setIndex(i),u.computeVertexNormals(),Yp(u,0),u}function sm(e,t,n,r=2,i=0){wu(e);let a=e.getAttribute(`position`),o=e.getAttribute(`params2`);for(let e=0;e<a.count;e++)o.setY(e,i+n*(Math.max(0,a.getY(e))/t)**+r);o.needsUpdate=!0}function cm(e,t,n,r,i,a=!1){let o=e>0?new Sa(e,t,n,a?8:2):new la(t,n);o.rotateX(-Math.PI/2),o.translate(0,r,0);let s=o.getAttribute(`position`),c=o.getAttribute(`uv`);for(let t=0;t<s.count;t++){let n=s.getX(t),r=s.getZ(t);if(a){let a=Math.atan2(n,r),o=Math.hypot(n,r);c.setXY(t,a*o/i,(o-e)/i)}else c.setXY(t,n/i,r/i)}return Yp(o,0),o}function lm(e,t,n,r,i,a,o=!1){let s=new xa(n-e,r-t,1,Math.max(1,Math.round(Math.abs(r-t)/4)));s.rotateX(-Math.PI/2),s.translate((e+n)/2,i,(t+r)/2);let c=s.getAttribute(`position`),l=s.getAttribute(`uv`);for(let t=0;t<c.count;t++){let r=c.getX(t),i=c.getZ(t);o?l.setXY(t,(r-e)/(n-e),i/a):l.setXY(t,r/a,i/a)}return Yp(s,0),s}var um=`
attribute vec3 color;
varying vec3 vN;
varying vec3 vCol;
varying vec2 vUv;
void main() {
  vN = normalize(mat3(modelMatrix) * normal);
  vCol = color;
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
}`,dm=`
uniform vec3 uLightDir;
uniform vec3 uLit, uShade, uSnowLit, uSnowShade, uHaze, uRim;
uniform float uHazeAmt, uFootHaze;
varying vec3 vN;
varying vec3 vCol;
varying vec2 vUv;
void main() {
  vec3 N = normalize(vN);
  float ndl = dot(N, uLightDir);
  float lit = smoothstep(0.02, 0.12, ndl);
  vec3 rock = mix(uShade, uLit, lit) * vCol;
  vec3 snow = mix(uSnowShade, uSnowLit, lit);
  vec3 c = mix(rock, snow, vUv.x);
  // faint rim on ridges facing up
  c += uRim * smoothstep(0.75, 0.98, N.y) * vUv.y * 0.6;
  float haze = clamp(uHazeAmt + (1.0 - smoothstep(0.0, 0.55, vUv.y)) * uFootHaze, 0.0, 1.0);
  c = mix(c, uHaze, haze);
  gl_FragColor = vec4(c, 1.0);
}`;function fm(e){let t=e.segs??288,n=e.rows??10,r=[],i=[],a=[],o=[],s=[],c=e.scale??70,l=e.sharp??1.6;for(let i=0;i<=n;i++){let o=i/n,u=e.r0+(e.r1-e.r0)*o;for(let n=0;n<t;n++){let i=n/t*K,d=Math.sin(i)*u,f=Math.cos(i)*u,p=Math.sin(Math.PI*Math.min(1,o*1.25))*(o<.8?1:1-(o-.8)*1.5),m=zp(d/(c*3.2),f/(c*3.2),3,e.seed),h=Bp(d/c,f/c,e.oct??4,e.seed+9)**+l*(.35+m*1.1)*Math.max(p,0);e.mask&&(h*=e.mask(i)),h=Math.max(0,h);let g=e.base+h*e.height;r.push(d,g,f),s.push(h);let _=.85+Rp(d*.05,f*.05,e.seed+3)*.3;a.push(_,_,_)}}for(let e=0;e<n;e++)for(let n=0;n<t;n++){let r=(n+1)%t,i=e*t+n,a=e*t+r,s=(e+1)*t+r,c=(e+1)*t+n;o.push(i,s,a,i,c,s)}let u=new Ur;u.setAttribute(`position`,new jr(r,3)),u.setAttribute(`color`,new jr(a,3)),u.setIndex(o),u.computeVertexNormals();let d=u.getAttribute(`normal`),f=0;for(let e of s)f=Math.max(f,e);let p=e.snowLine??1.1;for(let t=0;t<d.count;t++){let n=d.getY(t);n<0&&d.setXYZ(t,-d.getX(t),-n,-d.getZ(t));let a=r[t*3],o=r[t*3+2],c=s[t]/(f||1),l=(Rp(a*.08,o*.08,e.seed+7)-.5)*.22,u=Math.abs(d.getY(t)),m=p<1?Ip(p-.06,p+.06,c+l+(u-.6)*.15):0;i.push(m,c)}u.setAttribute(`uv`,new jr(i,2));let m=new pi(u,new Na({uniforms:{uLightDir:gu.uLightDir,uLit:{value:J(e.lit)},uShade:{value:J(e.shade)},uSnowLit:{value:J(e.snowLit??0xffffff)},uSnowShade:{value:J(e.snowShade??8952268)},uHaze:{value:J(e.haze)},uHazeAmt:{value:e.hazeAmt},uFootHaze:{value:e.footHaze??.7},uRim:{value:J(e.rim??0)}},vertexShader:um,fragmentShader:dm,fog:!1}));return m.renderOrder=-900,m.frustumCulled=!1,m.name=`mountains`,m}var pm=`
attribute vec3 iPos;
attribute vec4 iColor;
attribute vec3 iMisc; // size, phase, rot
uniform float uTime, uFlicker, uDrift, uBob;
varying vec2 vUv;
varying vec4 vCol;
varying float vDepth;
varying float vPhase;
void main() {
  vUv = uv;
  vPhase = iMisc.y;
  vec3 c = iPos;
  c.x += sin(uTime * 0.07 + iMisc.y * 6.28) * uDrift;
  c.z += cos(uTime * 0.05 + iMisc.y * 4.1) * uDrift * 0.6;
  c.y += sin(uTime * 0.6 + iMisc.y * 9.0) * uBob;
  vec4 mv = modelViewMatrix * vec4(c, 1.0);
  float fl = 1.0 + uFlicker * (sin(uTime * 7.3 + iMisc.y * 20.0) * 0.45 + sin(uTime * 12.7 + iMisc.y * 7.0) * 0.3 + sin(uTime * 1.9 + iMisc.y * 3.0) * 0.25);
  float cr = cos(iMisc.z), sr = sin(iMisc.z);
  vec2 q = vec2(cr * position.x - sr * position.y, sr * position.x + cr * position.y);
  mv.xy += q * iMisc.x;
  vCol = iColor;
  vCol.rgb *= fl;
  vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`,mm=`
uniform float fogNear, fogFar;
uniform float uNearFade;
varying vec2 vUv;
varying vec4 vCol;
varying float vDepth;
void main() {
  float r = length(vUv - 0.5) * 2.0;
  float a = exp(-r * r * 3.2) * (1.0 - smoothstep(0.75, 1.0, r));
  a += exp(-r * r * 28.0) * 0.6;
  float f = 1.0 - smoothstep(fogNear, fogFar * 1.15, vDepth);
  f *= smoothstep(uNearFade * 0.4, uNearFade, vDepth);
  gl_FragColor = vec4(vCol.rgb, a * vCol.a * f);
}`,hm=`
uniform sampler2D uMap;
uniform vec3 fogColor;
uniform float fogNear, fogFar;
uniform float uNearFade;
varying vec2 vUv;
varying vec4 vCol;
varying float vDepth;
void main() {
  vec4 t = texture2D(uMap, vUv);
  float f = smoothstep(fogNear, fogFar, vDepth);
  vec3 c = mix(vCol.rgb, fogColor, f * 0.7);
  float a = t.a * vCol.a * smoothstep(uNearFade * 0.3, uNearFade, vDepth);
  if (a < 0.004) discard;
  gl_FragColor = vec4(c * t.rgb, a);
}`,gm=class{mesh;material;constructor(e,t){let n=new xa(1,1),r=new bo;r.index=n.index,r.setAttribute(`position`,n.getAttribute(`position`)),r.setAttribute(`uv`,n.getAttribute(`uv`));let i=e.length,a=new Float32Array(i*3),o=new Float32Array(i*4),s=new Float32Array(i*3),c=new B;e.forEach((e,t)=>{a.set([e.pos.x,e.pos.y,e.pos.z],t*3),c.set(e.color),o.set([c.r,c.g,c.b,e.alpha??1],t*4),s.set([e.size,e.phase??Math.random(),e.rot??0],t*3)}),r.setAttribute(`iPos`,new ji(a,3)),r.setAttribute(`iColor`,new ji(o,4)),r.setAttribute(`iMisc`,new ji(s,3)),r.instanceCount=i;let l=t.mode===`glow`;this.material=new Na({uniforms:Aa.merge([V.fog,{uTime:{value:0},uFlicker:{value:t.flicker??0},uDrift:{value:t.drift??0},uBob:{value:t.bob??0},uNearFade:{value:t.nearFade??1.5},uMap:{value:t.map??null}}]),vertexShader:t.flat?pm.replace(`mv.xy += q * iMisc.x;`,`mv = modelViewMatrix * vec4(c + vec3(q.x, 0.0, q.y) * iMisc.x, 1.0);`):pm,fragmentShader:l?mm:hm,transparent:!0,depthWrite:!1,blending:l?2:1,fog:!0}),this.mesh=new pi(r,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=t.renderOrder??(l?8:7)}update(e){this.material.uniforms.uTime.value=e}},_m=`
attribute vec3 iPos;
attribute vec4 iColor;
attribute vec3 iMisc; // width, length, phase
uniform vec3 uAxis;
uniform float uTime;
varying vec2 vUv;
varying vec4 vCol;
varying float vDepth;
varying float vFacing;
void main() {
  vec3 axis = normalize(uAxis);
  vec3 toCam = normalize(cameraPosition - iPos);
  vec3 side = normalize(cross(axis, toCam));
  vec3 p = iPos + side * position.x * iMisc.x + axis * (position.y + 0.5) * iMisc.y;
  vUv = uv;
  vCol = iColor;
  vCol.a *= 0.65 + 0.35 * sin(uTime * 0.45 + iMisc.z * 6.28);
  vFacing = 1.0 - abs(dot(axis, toCam));
  vec4 mv = viewMatrix * vec4(p, 1.0);
  vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`,vm=`
uniform float fogNear, fogFar;
uniform float uTime;
varying vec2 vUv;
varying vec4 vCol;
varying float vDepth;
varying float vFacing;
void main() {
  float across = 1.0 - abs(vUv.x * 2.0 - 1.0);
  float a = pow(max(across, 0.0), 1.6);
  a *= smoothstep(0.0, 0.07, vUv.y) * (1.0 - smoothstep(0.35, 1.0, vUv.y));
  float streak = 0.65 + 0.35 * sin(vUv.x * 23.0 + sin(vUv.x * 7.0 + uTime * 0.2) * 2.0);
  a *= streak * smoothstep(0.1, 0.5, vFacing);
  a *= smoothstep(2.0, 7.0, vDepth) * (1.0 - smoothstep(fogNear, fogFar * 1.3, vDepth) * 0.7);
  gl_FragColor = vec4(vCol.rgb, a * vCol.a);
}`,ym=class{mesh;material;constructor(e,t){let n=new xa(1,1),r=new bo;r.index=n.index,r.setAttribute(`position`,n.getAttribute(`position`)),r.setAttribute(`uv`,n.getAttribute(`uv`));let i=e.length,a=new Float32Array(i*3),o=new Float32Array(i*4),s=new Float32Array(i*3),c=new B;e.forEach((e,t)=>{a.set([e.pos.x,e.pos.y,e.pos.z],t*3),c.set(e.color),o.set([c.r,c.g,c.b,e.alpha],t*4),s.set([e.width,e.length,Math.random()],t*3)}),r.setAttribute(`iPos`,new ji(a,3)),r.setAttribute(`iColor`,new ji(o,4)),r.setAttribute(`iMisc`,new ji(s,3)),r.instanceCount=i,this.material=new Na({uniforms:Aa.merge([V.fog,{uAxis:{value:t.clone().normalize()},uTime:{value:0}}]),vertexShader:_m,fragmentShader:vm,transparent:!0,depthWrite:!1,blending:2,side:2,fog:!0}),this.mesh=new pi(r,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8}update(e){this.material.uniforms.uTime.value=e}};function bm(e){let t=e.size??512,n=e.cells??8,r=e.seed??1,i=vp(r),a=new Float32Array(n*n),o=new Float32Array(n*n),s=new Float32Array(n*n),c=new Float32Array(n*n);for(let t=0;t<n*n;t++)a[t]=.22+i()*.56,o[t]=.22+i()*.56,s[t]=1+(i()-.5)*2*(e.vary??.12),c[t]=+(i()<(e.tintAmt??0));let{c:l,g:u}=up(t),d=u.createImageData(t,t),f=new B(e.base),p=new B(e.line),m=new B(e.tint??e.base),h=e.square??.35,g=e.lineW??.05,_=new B;for(let e=0;e<t;e++)for(let r=0;r<t;r++){let i=r/t*n,l=e/t*n,u=Math.floor(i),v=Math.floor(l),y=1e9,b=1e9,x=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let r=u+t,s=v+e,c=(r+n)%n,d=(s+n)%n*n+c,f=r+a[d],p=s+o[d],m=i-f,g=l-p,_=Math.sqrt(m*m+g*g)*(1-h)+Math.max(Math.abs(m),Math.abs(g))*h;_<y?(b=y,y=_,x=d):_<b&&(b=_)}let S=b-y,C=(e*t+r)*4;if(S<g)_.copy(p);else{_.copy(f).multiplyScalar(s[x]),c[x]&&_.lerp(m,.35);let e=Ip(g,g*3.5,S);_.multiplyScalar(.82+.18*e)}d.data[C]=Math.min(255,_.r*255),d.data[C+1]=Math.min(255,_.g*255),d.data[C+2]=Math.min(255,_.b*255),d.data[C+3]=255}u.putImageData(d,0,0);let v=mp(t,10,r+11,4);return u.globalCompositeOperation=`multiply`,u.globalAlpha=.28,u.drawImage(v,0,0),u.globalAlpha=1,u.globalCompositeOperation=`source-over`,dp(l,!0,!0)}function xm(e){let t=e.size??512,{c:n,g:r}=up(t);r.fillStyle=e.base,r.fillRect(0,0,t,t);let i=mp(t,6,(e.seed??1)+2,4);r.globalCompositeOperation=`multiply`,r.globalAlpha=e.noise??.35,r.drawImage(i,0,0),r.globalCompositeOperation=`source-over`,r.globalAlpha=1;let a=vp(e.seed??1);if(e.rake){let n=e.rakeN??10;r.strokeStyle=e.rake;for(let e=0;e<n;e++){let i=(e+.5)*(t/n);for(let a of[-t/n/5,t/n/5]){r.lineWidth=2.5,r.globalAlpha=.5,r.beginPath();for(let n=0;n<=t;n+=8){let o=i+a+Math.sin(n/t*K*2+e)*1.5;n===0?r.moveTo(n,o):r.lineTo(n,o)}r.stroke()}}r.globalAlpha=1}let o=e.count??2500,s=e.specSize??1;for(let n=0;n<o;n++){r.fillStyle=e.specks[Math.floor(a()*e.specks.length)],r.globalAlpha=.25+a()*.5;let n=a()*t,i=a()*t,o=(.6+a()*1.8)*s;r.beginPath(),r.ellipse(n,i,o*1.3,o,a()*3,0,K),r.fill()}return r.globalAlpha=1,dp(n,!0,!0)}function Sm(e){let t=e.size??256,{c:n,g:r}=up(t),i=vp(e.seed??4);for(let n=0;n<e.count;n++){let n,a;if(e.radial??!0){let e=i()*K,r=i()**.75*t*.47;n=t/2+Math.cos(e)*r,a=t/2+Math.sin(e)*r}else n=i()*t,a=i()*t;r.save(),r.translate(n,a),r.rotate(i()*K),r.fillStyle=e.colors[Math.floor(i()*e.colors.length)],r.globalAlpha=.75+i()*.25;let o=(e.len??5)*(.7+i()*.6),s=(e.wid??3.2)*(.7+i()*.6);r.beginPath(),r.ellipse(0,0,o,s,0,0,K),r.fill(),r.restore()}return dp(n,!0,!1)}function Cm(e=3,t=128){let{c:n,g:r}=up(t),i=vp(e);for(let e=0;e<14;e++){let e=t/2+(i()-.5)*t*.45,n=t/2+(i()-.5)*t*.3,a=t*(.16+i()*.18),o=r.createRadialGradient(e,n,0,e,n,a);o.addColorStop(0,`rgba(255,255,255,0.32)`),o.addColorStop(1,`rgba(255,255,255,0)`),r.fillStyle=o,r.fillRect(0,0,t,t)}return dp(n,!1,!1)}function wm(e){return(t,n)=>{let r=1/0,i=t.x,a=t.z;for(let o of e){let e,s;if(`ax`in o){let n=o.bx-o.ax,r=o.bz-o.az,i=n*n+r*r,a=i>0?((t.x-o.ax)*n+(t.z-o.az)*r)/i:0;a=a<0?0:a>1?1:a,e=o.ax+n*a,s=o.az+r*a}else e=o.x,s=o.z;let c=t.x-e,l=t.z-s,u=Math.sqrt(c*c+l*l),d=Math.max(.01,o.r-n);if(u<=d)return;let f=u-d;if(f<r){r=f;let t=d/u;i=e+c*t,a=s+l*t}}t.x=i,t.z=a}}function Tm(e,t,n,r=10,i=7){let a=vp(i),o=Math.atan2(-t,-n),s=[];for(let t=0;t<r;t++){let n=o+((r===1?.5:t/(r-1))-.5)*2*1.75+(a()-.5)*.15,i=e.radius*(t%2==0?.72:.5)*(.92+a()*.12);s.push(new z(e.center.x+Math.sin(n)*i,e.center.y,e.center.z+Math.cos(n)*i))}return s}var Em=class{rate;fn;acc=0;constructor(e,t){this.rate=e,this.fn=t}update(e){this.acc+=e*this.rate;let t=0;for(;this.acc>=1&&t<64;)--this.acc,this.fn(),t++;this.acc>4&&(this.acc=0)}};function Dm(e){let t=new Set,n=new Set;e.traverse(e=>{let r=e;r.geometry&&t.add(r.geometry),r.material&&(Array.isArray(r.material)?r.material:[r.material]).forEach(e=>n.add(e))}),t.forEach(e=>e.dispose()),n.forEach(e=>{let t=e.uniforms;if(t)for(let e in t)t[e]?.value instanceof on&&e!==`uTex`&&t[e].value.dispose();e.dispose()}),e.parent?.remove(e)}var Z={stone:J(0x9d97ad),stoneDark:J(6248818),stoneLight:J(0xb9b3c8),red:J(0xd9442c),redDark:J(0x9c2c24),black:J(2498860),wood:J(7228992),woodDark:J(4666159),plaster:J(0xebe5dc),roof:J(4156270),roofEdge:J(0xc39058),roofUnder:J(3023912),gold:J(0xe8bd58),straw:J(0xdcc68e),straw2:J(0xb69f66),paper:J(0xf7f3ec),glow:J(0xffa850),curtain:J(5386378),water:J(2767466)};function Om(e){let t=new Bn;t.name=`stage1-shrine`,e.scene.add(t);let n=vp(1101),r=-17.6,i=Math.PI/180,a=(e,t)=>q(Math.sin(e*i)*t,0,Math.cos(e*i)*t),o=-25*i,s=7.9*i,c=q(Math.sin(o)*Math.cos(s),Math.sin(s),Math.cos(o)*Math.cos(s)),l=-58*i,u=50*i,d=q(Math.sin(l)*Math.cos(u),Math.sin(u),Math.cos(l)*Math.cos(u)),f=4602234,p=new Fp({zenith:526372,mid:2301020,midHeight:.24,horizon:f,below:2366532,glow:{dir:c,color:8021176,strength:.55,spread:3,height:.18},moon:{dir:c,size:.05,color:0xfff1e2,intensity:1.22,glow:0x9d8ee8,glowSize:.3,glowStrength:.34,detail:1},stars:{density:1.1,brightness:1.5,color:0xeef0ff},clouds:{color:9273548,shade:2893408,rim:0xe6deff,cover:.56,scale:.5,speed:.006,opacity:.92,band:.7}});t.add(p.mesh),t.add(fm({r0:170,r1:280,height:70,base:-8,seed:11,lit:6971048,shade:4207994,haze:f,hazeAmt:.45,footHaze:.7,rim:9075408,scale:90}),fm({r0:105,r1:165,height:34,base:-6,seed:23,lit:4208750,shade:2498378,haze:f,hazeAmt:.18,footHaze:.85,rim:5917850,scale:55,sharp:1.3}));let m=(e,t)=>{let n=Math.hypot(e,t),r=Ip(27,80,n)*11+(zp(e*.035,t*.035,3,5)-.45)*6*Ip(26,48,n);return t<-12&&(r*=Ip(6,16,Math.abs(e))),Math.max(r,0)},h=Kp(om({radius:160,rings:44,segs:112,power:1.75,height:m,uvScale:7,color:(e,t,n,r)=>{let i=.78+zp(e*.08,t*.08,3,9)*.4,a=Math.hypot(e,t);r.setRGB(i,i*.97,i*1.02).multiplyScalar(1-Ip(40,110,a)*.35)}}),yu({map:hp(`#5c6a5a`,`#38423a`,`#7e8a72`,3,512,.7),vertexColors:!0}),{receive:!0});t.add(h);let g=xm({base:`#9894a8`,specks:[`#6c6882`,`#c4c0d2`,`#5c5870`,`#aaa6bc`],rake:`#5e5a74`,rakeN:5,count:6e3,seed:8,specSize:.75}),_=Kp(cm(5.4,18.3,180,.008,2.2,!0),yu({map:g}),{receive:!0});t.add(_);let v=bm({base:`#a7a2b4`,vary:.12,line:`#4c465a`,seed:5,cells:8,lineW:.04,tint:`#929ea0`,tintAmt:.15});t.add(Kp(cm(0,6,96,.014,4.2),yu({map:v}),{receive:!0})),t.add(Kp(cm(6,6.45,96,.013,1.6,!0),yu({map:v,color:7827594}),{receive:!0}));let y=gp(`#a8a3b6`,`#5a546a`,9,512,4);t.add(Kp(lm(-2.1,-60,2.1,15.7,.011,4.2,!0),yu({map:y}),{receive:!0}));let b=new Bd;b.color(Z.stoneDark),Zp(b,[[18.6,-.05],[18.6,.08],[18.28,.08],[18.28,-.05]],128,{flat:!0});for(let e of[-1,1])X(b,q(e*2.22,.03,-39.15),[.2,.06,41.7]);km(b,r),Am(b),Nm(b,17.3),Pm(b,a(-150,20.6),-150*i+Math.PI),Fm(b,a(152,20.2),152*i+Math.PI,n);let x=Kp(b.build(!1),Jp({emissiveBoost:1.8}),{outline:2,cast:!0,receive:!0});t.add(x);let S=new Bd;tm(S,q(-4.4,5.05,17.95),q(4.4,5.05,17.95),{sag:.55,thick:.36,strands:3,twist:1.15,belly:.55,shide:6,shideLen:.8,tassels:5,color:Z.straw,color2:Z.straw2,shideColor:Z.paper}),tm(S,q(-3,4.25,-17.650000000000002),q(3,4.25,-17.650000000000002),{sag:.25,thick:.1,strands:2,twist:3,belly:.3,shide:4,shideLen:.5,color:Z.straw,color2:Z.straw2});for(let e of[-5.28,5.28])Im(S,q(e,4.25,18.05),.34);Lm(S,q(0,4.55,18.3));let C=Kp(S.build(!1),Jp({wind:1,emissiveBoost:2.2}),{outline:1.8,cast:!0,receive:!0});t.add(C);let w=Mm();t.add(w);let T=[];for(let e of[32,62,92,122,150,-32,-62,-92,-122,-150])T.push(a(e,15.55));for(let e of[-22,-28,-34,-40])for(let t of[-1,1])T.push(q(t*3.5,0,e));for(let e of[-1,1])T.push(q(e*3.55,0,15.2));let E=new Bd;rm(E,{stone:Z.stone,dark:Z.stoneDark,glow:Z.glow,moss:J(8361080)});let D=E.build(!1),O=T.map(e=>Gp(e.x,0,e.z,Math.atan2(e.x,e.z)+Y(n,-.1,.1),Math.abs(e.z)>20?.92:1)),k=qp(D,Jp({emissiveBoost:2.6}),O,{outline:2,cast:!0});t.add(k);let A=[],j=(e,t,r)=>{let i=a(e+Y(n,-3,3),t+Y(n,-1,1));i.y=m(i.x,i.z),A.push({p:i,s:r})};j(47,20.5,1.28);for(let e of[76,103,128])j(e,19.6,Y(n,.95,1.1));for(let e of[-80,-106,-130])j(e,19.8,Y(n,.95,1.1));for(let e of[62,88,114,138,163,-68,-94,-118,-140,-164])j(e,Y(n,25,28.5),Y(n,.95,1.2));for(let e of[70,100,130,-100,-130])j(e,Y(n,33,37),Y(n,1,1.25));j(30,33,1.1);for(let[e,t]of[[-38,32],[-50,33],[-30,40],[-44,41],[-58,39]]){let r=a(e+Y(n,-2,2),t+Y(n,-1,1));r.y=m(r.x,r.z),A.push({p:r,s:.75})}let ee=[0,1,2,3].map(e=>{let t=new Bd;return im(t,300+e*17,{h:7.2-e%2*.5,spread:3.5+e*.15,segs:e<2?8:7}),t.build(!1)}),M=Jp({wind:1}),te=[],ne=ee.map(()=>({mats:[],cols:[]})),re=0,ie=0;A.forEach(e=>{let t=Math.hypot(e.p.x,e.p.z)<23?re++%2:2+ie++%2;ne[t].mats.push(Gp(e.p.x,e.p.y,e.p.z,n()*K,e.s)),ne[t].cols.push(new B(1,1,1).offsetHSL(Y(n,-.012,.012),0,Y(n,-.04,.03))),te.push({x:e.p.x,z:e.p.z,r:.5*e.s})}),ee.forEach((e,n)=>{ne[n].mats.length&&t.add(qp(e,M,ne[n].mats,{outline:1.7,cast:n<2,colors:ne[n].cols}))});let ae=[];for(let e=0;e<9;e++){let t=-12+e*3+Y(n,-.8,.8),r=31.5+e%2*4+Y(n,-1,1);ae.push(Gp(t,m(t,r),r,n()*K,Y(n,.95,1.25)))}for(let e=16;e<=296;e+=8){if(e>168&&e<192)continue;let t=e%16==0?44:51,r=a(e+Y(n,-3,3),t+Y(n,-3,3));ae.push(Gp(r.x,m(r.x,r.z)-.5,r.z,n()*K,Y(n,.9,1.35)))}let oe=new Bd;am(oe,77,{h:17,r:2.8,leaf:J(1913398),tip:J(3034706),trunk:J(2891806)}),t.add(qp(oe.build(!1),Jp({}),ae,{outline:1.5,outlineColor:1183260}));let se=Sm({size:512,colors:[`#ffc6da`,`#ffb2cb`,`#ffe2ec`,`#f7a4c0`],count:4200,seed:12,len:2.6,wid:1.6}),ce=[];A.forEach(e=>{Math.hypot(e.p.x,e.p.z)>30||ce.push(Gp(e.p.x+Y(n,-1,1),e.p.y+.03,e.p.z+Y(n,-1,1),n()*K,7.5*e.s))});for(let e=0;e<26;e++){let t=n()*K,r=e<12?Y(n,6.5,12.5):Y(n,12.5,17.5),i=Math.sin(t)*r,a=Math.cos(t)*r;a<-12&&Math.abs(i)<4||ce.push(Gp(i,.026,a,n()*K,Y(n,2.5,4)))}let le=qp(new xa(1,1).rotateX(-Math.PI/2),yu({map:se,transparent:!0,depthWrite:!1,color:0xe8c8dc}),ce,{receive:!0});le.renderOrder=2,t.add(le);let ue=[],N=[];T.forEach(e=>{let t=Math.abs(e.z)>20?.92:1;ue.push({pos:q(e.x,1.52*t,e.z),size:2.3,color:0xff9a48,alpha:.55}),N.push({pos:q(e.x,.035,e.z),size:5.5,color:0xff8a3a,alpha:.32,rot:n()*K})});for(let e of[-5.28,5.28])ue.push({pos:q(e,4.1,18.05),size:2,color:0xff6a3a,alpha:.6});for(let e of[-5.3,-2.64,0,2.64,5.3])ue.push({pos:q(e,3.1,19.4),size:4.2,color:0xff9a50,alpha:.08});N.push({pos:q(0,1.24,19.2),size:12,color:0xff9a50,alpha:.16});let de=new gm(ue,{mode:`glow`,flicker:.12,nearFade:2}),fe=new gm(N,{mode:`glow`,flicker:.06,nearFade:1,flat:!0});t.add(de.mesh,fe.mesh);let pe=e.fx,me=q(),he=q(),ge=q(),_e=q(),ve={pos:ge,vel:_e,life:9,size:.16,color:0xffd8ea,alpha:1,alpha1:.35,tex:G.petal,rotVel:1,clock:`w`,floor:.03,fadeIn:.08},ye={pos:ge,vel:_e,life:5,size:.09,size1:.05,color:0xe6ff9a,color1:0xb8ff70,alpha:1,alpha1:0,tex:G.dot,clock:`w`,fadeIn:.35},be=e=>{let t=n()*K,r=Math.sqrt(n())*17;ge.set(me.x+he.x*9+Math.cos(t)*r,e?Y(n,.3,9):Y(n,5,10),me.z+he.z*9+Math.sin(t)*r),_e.set(Y(n,.35,.8),-Y(n,.45,.8),Y(n,-.1,.35)),ve.life=Y(n,8,12),ve.size=Y(n,.12,.19),ve.rot=n()*K,ve.rotVel=Y(n,-2.5,2.5),pe.pa(ve)},xe=()=>{let e=n()*K,t=Y(n,11,24);ge.set(Math.sin(e)*t,Y(n,.4,3.2),Math.cos(e)*t),ge.distanceToSquared(me)<9||(_e.set(Y(n,-.25,.25),Y(n,-.05,.18),Y(n,-.25,.25)),ye.life=Y(n,3.5,6.5),pe.p(ye))},Se=new Em(26,()=>be(!1)),Ce=new Em(9,xe),we=!1,Te=[{center:q(0,0,0),radius:13}],Ee=wm([{x:0,z:0,r:14.3},{ax:0,az:-14,bx:0,bz:-24,r:2.1}]),De=[...T.map(e=>({x:e.x,z:e.z,r:.55})),{x:-3.2,z:r,r:.45},{x:3.2,z:r,r:.45},...te];return{id:1,name:`夜樱神社`,subtitle:`SAKURA SHRINE · NIGHT`,lighting:{lightDir:d,lightColor:0xc9cfff,sky:6976704,ground:4075096,ambient:.4,shade:8747460,skinShade:0xe0a8c4,rim:0xb0bcff,rimStrength:.6,fog:f,fogNear:26,fogFar:120,shadowAmt:.75},grade:{sat:1.12,contrast:1.05,vignette:.42,tint:0xf6f2ff,lift:459800},bloom:{strength:.7,radius:.55,threshold:1},playerStart:q(0,0,-10.5),playerYaw:0,zones:Te,walk:Ee,colliders:De,groundAt:()=>0,shadowExtent:18,spawnPoints:e=>Tm(Te[e]??Te[0],0,-1,10,31),update(e,t,n){if(p.update(t,n),de.update(t),fe.update(t),me.copy(n.position),n.getWorldDirection(he),he.y=0,he.normalize(),!we){we=!0;for(let e=0;e<200;e++)be(!0);for(let e=0;e<30;e++)xe()}Se.update(e),Ce.update(e)},dispose(){Dm(t)}}}function km(e,t){let n=6.1;for(let r of[-1,1]){let i=r*3.2,a=r*3.06;e.color(Z.red),e.tube([q(i,0,t),q((i+a)/2,n*.5,t),q(a,5.6499999999999995,t)],[.37,.34,.31],{segs:14}),e.color(Z.black),e.tube([q(i,-.05,t),q(i,.62,t)],[.43,.42],{segs:14}),e.tube([q(i,.62,t),q(i,.7,t)],[.4,.38],{segs:14})}e.color(Z.red),X(e,q(0,n*.72,t),[8.3,.42,.32]),X(e,q(0,n*.84,t),[.32,n*.2,.26]),e.color(Z.black),X(e,q(0,n*.835,t-.16),[.86,1.02,.07]),e.color(Z.gold).params2({0:.6}),X(e,q(0,n*.835,t-.2),[.66,.82,.02]),e.params2({0:0}),e.color(Z.black),X(e,q(0,n*.835,t-.215),[.5,.66,.012]);let r=e=>t=>1/(Math.abs(Math.cos(t))**+e+Math.abs(Math.sin(t))**+e)**(1/e),i=(n,i,a,o,s,c)=>{let l=[];for(let e=0;e<=18;e++){let c=-o+2*o*e/18,u=Math.abs(c)/o;l.push({c:q(c,n+s*u**2.6,t),rx:a/2,rz:i/2*(1+.15*u**4),front:q(0,1,0),shape:r(5)})}e.color(c),e.loft(l,{segs:12,capStart:!0,capEnd:!0})};i(5.8999999999999995,.42,.46,4.45,.22,Z.red),i(6.319999999999999,.46,.62,4.95,.46,Z.black)}function Am(e){let t=18.4,n=20.2,r=26.2,i=[-6.6,-3.96,-1.32,1.32,3.96,6.6];e.color(Z.stone),X(e,q(0,.5,22.4),[14.8,1,9.2]),e.color(Z.stoneLight),X(e,q(0,1,22.4),[15.1,.1,9.5]),e.color(Z.stone);for(let t=0;t<4;t++){let n=.25*(t+1),r=15.7+.52*t;X(e,q(0,n/2,(r+17.75)/2),[4.4,n,17.75-r])}e.color(Z.stoneDark);for(let t of[-1,1]){let n=new R().setFromAxisAngle(q(1,0,0),Math.atan2(1,2.1));X(e,q(t*2.36,.55,16.75),[.32,.5,2.3],n)}e.color(Z.woodDark),X(e,q(0,1.13,22.4),[14.4,.14,8.9]);let a=(t,n)=>{e.color(Z.red),e.tube([q(t,1.18,n),q(t,6,n)],.2,{segs:10}),e.color(Z.black),e.tube([q(t,1.18,n),q(t,1.44,n)],.25,{segs:10})};for(let e of i)a(e,t),a(e,n),a(e,r);for(let e of[-1,1])a(e*6.6,23.2);e.color(Z.red);for(let i of[t,n,r])X(e,q(0,5.3,i),[13.6,.3,.22]),X(e,q(0,2.2,i),[13.6,.18,.16]);for(let t of[-1,1])X(e,q(t*6.6,5.3,22.3),[.22,.3,8]);for(let n of i)for(let i of[t,r])e.color(Z.woodDark),X(e,q(n,5.62,i),[.46,.22,.46]),e.color(Z.gold),X(e,q(n,5.78,i),[.7,.1,.4]),e.color(Z.woodDark),X(e,q(n,5.9,i),[.55,.16,.44]);e.color(Z.woodDark),X(e,q(0,6.1,t),[16,.3,.32]),X(e,q(0,6.1,r),[16,.3,.32]),e.color(Z.plaster);for(let t of[-1,1])X(e,q(t*6.6,3.3,23.2),[.12,4.2,6]);X(e,q(0,3.3,r),[13.2,4.2,.12]),e.color(Z.woodDark),X(e,q(0,6.3,n),[13.4,2,.14]),X(e,q(0,6.3,r),[13.4,1.6,.14]),X(e,q(0,1.31,n),[13.2,.22,.1]),e.color(Z.black),X(e,q(0,5.05,n),[13.2,.34,.08]),e.color(Z.red);for(let t of[-1,1]){X(e,q(t*4.55,1.78,17.95),[4.3,.1,.1]),X(e,q(t*4.55,1.45,17.95),[4.3,.08,.08]);for(let n of[2.45,4,5.5,6.95])X(e,q(t*n,1.5,17.95),[.12,.7,.12]),e.color(Z.gold),X(e,q(t*n,1.88,17.95),[.16,.08,.16]),e.color(Z.red)}e.color(Z.curtain),X(e,q(0,4.55,20.08),[2.5,.9,.05]),e.color(Z.plaster),e.tube([q(0,4.55,20.04),q(0,4.55,20.05)],.28,{segs:16}),e.color(Z.woodDark),X(e,q(0,1.6,19),[2.1,.8,.85]),e.color(Z.wood);for(let t=0;t<6;t++)X(e,q(0,2.02,18.7+t*.12),[2.1,.05,.05]);e.color(Z.gold),X(e,q(0,1.6,18.56),[1.7,.08,.02]),e.color(Z.gold).params2({0:.8}),e.ellipsoid(q(0,4.42,18.3),[.24,.22,.24],{segs:12,rings:8}),e.params2({0:0}),jm(e,{ridgeY:9.5,ridgeZ:22.9,halfW:8.5,frontRun:6.8,frontDrop:3.35,backRun:5.7,backDrop:3.15,lift:.6,thick:.4});for(let t of[-1,1]){let n=q(t,0,0),r=[q(t*6.72,6.2,18),q(t*6.72,6.2,26.7),q(t*6.72,9,22.9)];e.color(Z.plaster);let i=r.map(t=>e.vertex(t,n));t>0?e.tri(i[0],i[2],i[1]):e.tri(i[0],i[1],i[2]),e.color(Z.woodDark),X(e,q(t*6.74,7,22.4),[.08,.18,8.6]),X(e,q(t*6.74,7.7,22.9),[.08,1.9,.16]),e.color(Z.gold),X(e,q(t*8.62,8.75,22.9),[.12,.5,.36])}}function jm(e,t){let n=(e,t)=>t*(1.7*e-.7*e*e);for(let r of[-1,1]){let i=r<0?t.frontRun:t.backRun,a=r<0?t.frontDrop:t.backDrop,o=(e,o,s)=>{let c=e/12,l=o/28*2-1,u=Math.abs(l),d=t.ridgeY-n(c,a)+t.lift*u**3.2*c*c+s,f=t.ridgeZ+r*i*c*(1+.05*u**4*c);return q(l*t.halfW*(1+.035*c*u**3),d,f)};e.color(Z.roof),Xp(e,12,28,(e,t)=>o(e,t,0),{out:q(0,1,0)}),e.color(Z.roofUnder),Xp(e,12,28,(e,n)=>o(e,n,-t.thick),{out:q(0,-1,0)}),e.color(Z.roofEdge),Xp(e,1,28,(e,n)=>o(12,n,e===0?-t.thick:-t.thick*.45),{flat:!0,out:q(0,.2,r)}),e.color(Z.woodDark),Xp(e,1,28,(e,n)=>o(12,n,e===0?-t.thick*.45:0),{flat:!0,out:q(0,.2,r)});for(let n of[0,28])e.color(Z.roofEdge),Xp(e,1,12,(e,r)=>o(r,n,e===0?-t.thick:0),{flat:!0,out:q(n===0?-1:1,0,0)})}e.color(Z.black),X(e,q(0,t.ridgeY+.12,t.ridgeZ),[t.halfW*2+.5,.42,.7]),e.color(Z.gold);for(let n of[-1,1])X(e,q(n*(t.halfW+.26),t.ridgeY+.12,t.ridgeZ),[.06,.44,.72]);for(let n of[-5.4,-2.7,0,2.7,5.4]){e.color(Z.black),e.tube([q(n,t.ridgeY+.5,t.ridgeZ-.75),q(n,t.ridgeY+.5,t.ridgeZ+.75)],.2,{segs:10}),e.color(Z.gold);for(let r of[-1,1])e.tube([q(n,t.ridgeY+.5,t.ridgeZ+r*.75),q(n,t.ridgeY+.5,t.ridgeZ+r*.8)],.205,{segs:10})}e.color(Z.black);for(let n of[-1,1])for(let r of[q(0,.85,1).normalize(),q(0,.85,-1).normalize()]){let i=new R().setFromUnitVectors(q(0,1,0),r);X(e,q(n*(t.halfW-.05),t.ridgeY+.2,t.ridgeZ).addScaledVector(r,.7),[.14,2,.34],i)}}function Mm(){let{c:e,g:t}=up(256,512),n=t.createLinearGradient(0,0,0,512);n.addColorStop(0,`#d98a48`),n.addColorStop(.45,`#f2b36c`),n.addColorStop(1,`#c9783e`),t.fillStyle=n,t.fillRect(0,0,256,512),t.fillStyle=`#1e1210`;for(let e=0;e<=4;e++)t.fillRect(e*246/4,0,e===0||e===4?16:9,512);for(let e=0;e<=9;e++)t.fillRect(0,e*504/9,256,e===0||e===9?16:7);t.fillRect(0,399.36,256,14),t.fillRect(122,0,12,512);let r=dp(e,!0,!1),i=new Bd;i.color(0xffffff).params({0:1,3:0});let a=[-6.6,-3.96,-1.32,1.32,3.96,6.6];for(let e=0;e<5;e++){let t=a[e]+.2,n=a[e+1]-.2,r=20.15,o=q(0,0,-1),s=i.vertex(q(n,1.42,r),o,1,0),c=i.vertex(q(t,1.42,r),o,0,0),l=i.vertex(q(t,4.88,r),o,0,1),u=i.vertex(q(n,4.88,r),o,1,1);i.tri(s,c,l),i.tri(s,l,u)}return Kp(i.build(!1),yu({map:r,vertexColors:!0,emissiveBoost:1.35}),{receive:!1})}function Nm(e,t){let n=e=>Math.abs(Math.atan2(Math.sin(e),Math.cos(e)))<.16||Math.abs(Math.atan2(Math.sin(e-Math.PI),Math.cos(e-Math.PI)))<.18;for(let r=0;r<64;r++){let i=r/64*K,a=(r+1)/64*K;if(n(i))continue;let o=q(Math.sin(i)*t,0,Math.cos(i)*t),s=new R().setFromAxisAngle(q(0,1,0),i);if(e.color(Z.red),X(e,q(o.x,.62,o.z),[.14,1.24,.14],s),e.color(Z.black),X(e,q(o.x,1.28,o.z),[.18,.08,.18],s),n(a))continue;let c=q(Math.sin(a)*t,0,Math.cos(a)*t),l=o.clone().add(c).multiplyScalar(.5),u=o.distanceTo(c),d=new R().setFromAxisAngle(q(0,1,0),(i+a)/2);e.color(Z.red),X(e,q(l.x,1.06,l.z),[u,.09,.07],d),X(e,q(l.x,.42,l.z),[u,.07,.06],d)}}function Pm(e,t,n){let r=Gp(t.x,0,t.z,n);e.setXform(r),e.color(Z.stoneDark),X(e,q(0,.08,0),[3.2,.16,2.4]),e.color(Z.red);for(let t of[-1.25,1.25])for(let n of[-.85,.85])e.tube([q(t,.1,n),q(t,2.55,n)],.1,{segs:8});e.color(Z.woodDark),X(e,q(0,2.5,-.85),[2.8,.14,.14]),X(e,q(0,2.5,.85),[2.8,.14,.14]),e.color(Z.roof),$p(e,{y:2.55,r:2.35,thick:.18,top:3.55,rTop:.25,sides:4,lift:.22,rot:Math.PI/4,under:Z.roofUnder}),e.color(Z.stone),X(e,q(0,.45,0),[1.6,.7,.85]),e.color(Z.water).params({0:.25}),X(e,q(0,.81,0),[1.4,.02,.65]),e.params({0:0}),e.color(Z.wood);for(let t of[-.4,0,.4])e.tube([q(t,.84,-.1),q(t+.05,.86,.45)],.02,{segs:4});e.setXform(null)}function Fm(e,t,n,r){e.setXform(Gp(t.x,0,t.z,n)),e.color(Z.wood);for(let t of[-1.4,1.4])X(e,q(t,1.1,0),[.14,2.2,.14]);for(let t of[1,1.55])X(e,q(0,t,0),[2.9,.08,.06]);e.color(Z.roof);let i=new R().setFromAxisAngle(q(1,0,0),.5),a=new R().setFromAxisAngle(q(1,0,0),-.5);X(e,q(0,2.3,-.26),[3.3,.07,.7],i),X(e,q(0,2.3,.26),[3.3,.07,.7],a);for(let t=0;t<2;t++)for(let n=0;n<9;n++){let i=-1.2+n*.3+Y(r,-.03,.03),a=(t?1.55:1)-.16,o=new R().setFromAxisAngle(q(0,0,1),Y(r,-.15,.15));e.color(r()<.2?J(0xe7d2a6):J(0xd9bf8c)),X(e,q(i,a,-.06-n*.002),[.24,.17,.02],o)}e.setXform(null)}function Im(e,t,n){let r=J(0xff5a36);e.color(Z.black).params2({1:0}),e.tube([t.clone().setY(t.y+n*2.4),t.clone().setY(t.y+n*1.25)],.015,{segs:4}),e.tube([t.clone().setY(t.y+n*1.28),t.clone().setY(t.y+n*1.08)],n*.55,{segs:12}),e.params2({1:.03}).params({0:.85}),e.color(r),e.ellipsoid(t,[n,n*1.2,n],{segs:14,rings:10,color:e=>Math.abs(e.y)>.9?Z.black.clone():Math.abs(Math.sin(e.y*9))>.93?J(0xc03a22):r.clone()}),e.params({0:0}),e.color(Z.black).params2({1:.04}),e.tube([t.clone().setY(t.y-n*1.08),t.clone().setY(t.y-n*1.28)],n*.5,{segs:12}),e.params2({1:0})}function Lm(e,t){let n=[J(0xd83a3a),J(0xf2ede4),J(6961832)];for(let r=0;r<3;r++){let i=[];for(let e=0;e<=14;e++){let n=e/14,a=r/3*K+n*22;i.push(q(t.x+Math.cos(a)*.035,t.y-n*2.5,t.z+Math.sin(a)*.035))}e.color(n[r]).params2({1:0}),e.tube(i,.035,{segs:5})}}var Rm={culmLow:J(6130748),culmHigh:J(0xa2c862),leafA:J(8367686),leafB:J(0xa8cc5c),leafC:J(0xc9d670),leafDark:J(5077556),wood:J(0x9b7b5c),woodDark:J(6178872),red:J(0xc8452e),bronze:J(8034940),stone:J(0x9aa294),stoneDark:J(6713442),moss:J(8300616),straw:J(0xdcc68e),straw2:J(0xb69f66)},zm={x:0,z:0,r:12},Bm={x:0,z:32,r:12.6},Vm={ax:0,az:10,bx:0,bz:21,r:2.2},Hm=16,Um={z0:11.6,z1:20.4,h:.8,half:2.45},Wm=e=>Hm+(2.4*Math.sin(.07*e)+1*Math.sin(.19*e+.6))*Ip(6,22,Math.abs(e));function Gm(e,t){let n=Vm.bz-Vm.az,r=(t-Vm.az)/n;return r=r<0?0:r>1?1:r,Math.hypot(e-Vm.ax,t-(Vm.az+n*r))}function Km(e,t){return Math.min(Math.hypot(e-zm.x,t-zm.z)-zm.r,Math.hypot(e-Bm.x,t-Bm.z)-Bm.r,Gm(e,t)-Vm.r)}function qm(e){let t=(Um.z1-Um.z0)/2,n=(e-(Um.z0+Um.z1)/2)/t;return Math.max(0,Um.h*(1-n*n))}function Jm(e,t){let n=Km(e,t),r=Ip(3.2,22,n)*4.5+Ip(24,62,Math.abs(e))*16+(zp(e*.05,t*.05,3,41)-.5)*3*Ip(4,20,n);r=Math.max(0,r);let i=Math.abs(t-Wm(e)),a=-.72+Ip(1.8,3,i)*.72+Math.max(0,i-3)*.9;return Math.min(r,a)}function Ym(e){let t=new Bn;t.name=`stage2-bamboo`,e.scene.add(t);let n=vp(2202),r=Math.PI/180,i=-62*r,a=40*r,o=q(Math.sin(i)*Math.cos(a),Math.sin(a),Math.cos(i)*Math.cos(a)),s=q(Math.sin(i)*Math.cos(16*r),Math.sin(16*r),Math.cos(i)*Math.cos(16*r)),c=12835e3,l=new Fp({zenith:8368854,mid:0xb6d6d6,midHeight:.3,horizon:c,below:0xb8ccae,glow:{dir:s,color:0xfff0b8,strength:.55,spread:2.5,height:.3},moon:{dir:s,size:.03,color:0xfffbe8,intensity:1.5,glow:0xfff2c4,glowSize:.35,glowStrength:.45,detail:0},clouds:{color:0xffffff,shade:0xc4d6da,rim:0xfff6d8,cover:.58,scale:.45,speed:.012,opacity:.75,band:.4}});t.add(l.mesh),t.add(fm({r0:160,r1:260,height:62,base:-6,seed:51,lit:0xa8c4b0,shade:8823964,haze:c,hazeAmt:.55,footHaze:.75,rim:0xffffff,scale:70,sharp:1.2}),fm({r0:95,r1:150,height:36,base:-4,seed:63,lit:8167032,shade:5930092,haze:c,hazeAmt:.32,footHaze:.9,rim:0xeef6d8,scale:45,sharp:1}));let u=J(0xf4f2b4),d=J(8820314),f=J(7636058),p=om({cx:0,cz:16,radius:150,rings:54,segs:136,power:1.7,height:Jm,uvScale:6,color:(e,t,n,r)=>{let i=Km(e,t),a=zp(e*.09,t*.09,3,7);r.copy(u).lerp(d,Ip(.5,7,i+(a-.5)*3));let o=Math.abs(t-Wm(e));r.lerp(f,(1-Ip(2.4,4.2,o))*.8),r.multiplyScalar(.9+a*.25)}}),m=hp(`#bccb72`,`#83974a`,`#e2e096`,21,512,.9);t.add(Kp(p,yu({map:m,vertexColors:!0}),{receive:!0}));let h=Zm(),g=new xa(2.6,60,1,30).rotateX(-Math.PI/2);{let e=g.getAttribute(`position`),t=g.getAttribute(`uv`);for(let n=0;n<e.count;n++){let r=e.getZ(n)+16,i=Math.sin(r*.21)*.35+Math.sin(r*.07+1)*.5;e.setXYZ(n,e.getX(n)+i*Ip(0,8,Math.abs(r-16)-3),.012,r),t.setXY(n,t.getX(n),r/3.2)}}let _=Kp(g,yu({map:h,transparent:!0,depthWrite:!1}),{receive:!0});_.renderOrder=1,t.add(_);let v=ih();t.add(v.mesh);let y=new Bd;th(y);let b=[];for(let e=0;e<70&&b.length<30;e++){let e=n()*K,t=n()<.5?zm:Bm,r=t.r+Y(n,.6,3.6),i=t.x+Math.sin(e)*r,a=t.z+Math.cos(e)*r;Km(i,a)<.5||Math.abs(a-Wm(i))<3.2||b.push([i,a,Y(n,.35,.9)])}for(let[e,t,n]of[[-4.2,-1.2,.7],[-6.5,.9,.5],[4.6,1.3,.8],[7.2,-.6,.55],[-9,.3,.6],[10.5,-1,.7],[3.6,-2,.45],[-3.4,2.1,.5]])b.push([e,Wm(e)+t,n]);b.forEach(([e,t,r],i)=>{let a=Jm(e,t);em(y,q(e,Math.max(a,-.5),t),[r*Y(n,1,1.5),r*Y(n,.6,.9),r*Y(n,.9,1.3)],900+i,{base:Rm.stone,top:Rm.moss,topAmt:.5,yaw:n()*K,segs:9})});for(let[e,t]of[[-3.6,8.6],[3.4,23.2],[-8.5,-8.2],[9.2,41.5]])eh(y,q(e,Jm(e,t),t),n);let x=q(0,0,49.5);em(y,x.clone().setY(Jm(x.x,x.z)+.6),[2.6,2.2,2.2],1234,{base:J(9344650),top:Rm.moss,topAmt:.35,segs:14,sink:.05});let S=y.build(!1);t.add(Kp(S,Jp({}),{outline:2,outlineColor:1845786,cast:!0}));let C=new Bd,w=Jm(x.x,x.z)+1.6,T=[0,1,2,3,4,5].map(e=>{let t=e/6*K;return q(x.x+Math.sin(t)*2.55,w+Math.cos(t*2)*.08,x.z+Math.cos(t)*2.25)});for(let e=0;e<6;e++)tm(C,T[e],T[(e+1)%6],{sag:.12,thick:.13,strands:2,twist:2.5,belly:.2,shide:e%2==0?2:1,shideLen:.45,color:Rm.straw,color2:Rm.straw2});t.add(Kp(C.build(!1),Jp({wind:1}),{outline:1.6,outlineColor:1845786,cast:!0}));let E=new Bd;rm(E,{stone:Rm.stone,dark:Rm.stoneDark,glow:null,moss:Rm.moss,h:1.75});let D=[q(-3.3,0,10.4),q(3.3,0,10.4),q(-3.3,0,21.6),q(3.3,0,21.6),q(-3.6,0,48.6),q(3.6,0,48.6)];t.add(qp(E.build(!1),Jp({}),D.map(e=>Gp(e.x,Jm(e.x,e.z),e.z,n()*K)),{outline:1.8,outlineColor:1845786,cast:!0}));let O=(e,t)=>Math.hypot(e-x.x,t-x.z)<5.2||Math.abs(t-Wm(e))<3,k=[[],[],[]],A=[],j=[[],[],[]],ee=[],M=(e,t,r)=>{let i=Km(e,t),a=.4,o=Km(e+a,t)-Km(e-a,t),s=Km(e,t+a)-Km(e,t-a),c=Math.hypot(o,s)||1,l=(r?Y(n,.04,.1):Y(n,0,.05))*(1-Ip(4,14,i)),u=r?Y(n,.85,1.2):Y(n,.95,1.35),d=Y(n,.8,1.25),f=new fn,p=new R().setFromAxisAngle(q(-s/c,0,o/c).normalize(),-l);if(p.multiply(new R().setFromAxisAngle(q(0,1,0),n()*K)),f.compose(q(e,Jm(e,t)-.1,t),p,q(d,u,d)),r){let r=t<9?0:t<23?1:2;k[r].push(f),j[r].push(new B(1,1,1).offsetHSL(Y(n,-.02,.03),0,Y(n,-.06,.05))),i<2.9&&ee.push({x:e,z:t,r:.14*d})}else A.push(f)},te=(e,t,r,i)=>{for(let a=-44;a<=44;a+=e)for(let o=-36;o<=70;o+=e){let s=a+Y(n,-.45,.45)*e,c=o+Y(n,-.45,.45)*e,l=Km(s,c);if(!(l<t||l>=r||O(s,c))&&(M(s,c,i),i&&n()<.3)){let e=n()*K,r=s+Math.sin(e)*.45,i=c+Math.cos(e)*.45;Km(r,i)>=t&&!O(r,i)&&M(r,i,!0)}}};te(1.6,2.3,9.5,!0),te(3.2,9.5,25,!1);let ne=Xm(),re=Qm({h:12.5,r:.12,gaps:5,sprays:7,leaves:5,seed:7,low:!0,segs:5}),ie=Qm({h:13.5,r:.13,gaps:3,sprays:4,leaves:5,seed:9,low:!1,segs:5}),ae=yu({map:ne,vertexColors:!0,wind:1}),oe=Jp({wind:1,side:2});k.forEach((e,n)=>{e.length&&(t.add(qp(re.culm,ae,e,{outline:1.5,outlineColor:1979416,cast:!0,colors:j[n]})),t.add(qp(re.leaves,oe,e,{cast:!0})))}),t.add(qp(ie.culm,ae,A,{})),t.add(qp(ie.leaves,oe,A,{}));let se=[];for(let e=0;e<900&&se.length<230;e++){let e=Y(n,-30,30),t=Y(n,-22,56),r=Km(e,t);if(r<.35||r>5.5||O(e,t)||Math.abs(t-Wm(e))<3.3)continue;let i=Y(n,.7,1.25)*(.75+Ip(0,4,r)*.45);se.push(Gp(e,Jm(e,t),t,n()*K,[i,i*Y(n,.8,1.2),i]))}t.add(qp($m(),Jp({wind:1,side:2}),se,{outline:!1,cast:!1}));let ce=new ym([[-9.5,4,2.2],[-6.5,9,1.8],[3.5,9.5,1.4],[9.5,5.5,2],[-11,-3,1.6],[11.5,-2,1.5],[-2.5,15.5,1.6],[3.5,27.5,2],[-6.5,36,1.7],[7.5,39,1.8],[.5,44,2.4],[-10,28,1.5],[10.5,31,1.4]].map(([e,t,r])=>({pos:q(e,Jm(e,t),t),width:r*1.3,length:26,color:0xffe9b0,alpha:Y(n,.34,.52)})),o);t.add(ce.mesh);let le=[];for(let e=0;e<400&&le.length<70;e++){let e=Y(n,-26,26),t=Y(n,-24,58),r=Km(e,t);r<3.5||r>16||le.push({pos:q(e,Jm(e,t)+Y(n,.6,2.4),t),size:Y(n,6,11),color:0xeef6e6,alpha:Y(n,.22,.38),rot:n()*K})}for(let e=0;e<14;e++){let e=Y(n,-22,22);Math.abs(e)<3||le.push({pos:q(e,.2,Wm(e)),size:Y(n,4,7),color:0xf4fbf4,alpha:Y(n,.3,.45),rot:n()*K})}let ue=new gm(le,{mode:`mist`,map:Cm(5),drift:1.6,nearFade:7});t.add(ue.mesh);let N=e.fx,de=q(),fe=q(),pe=q(),me=q(),he={pos:pe,vel:me,life:10,size:.2,color:0xc8d68a,alpha:1,alpha1:.4,tex:G.leaf,rotVel:1,clock:`w`,floor:.03,fadeIn:.1},ge={pos:pe,vel:me,life:5,size:.07,size1:.04,color:0xfff2b8,color1:0xfff8d8,alpha:.9,alpha1:0,tex:G.dot,clock:`w`,fadeIn:.4},_e=e=>{let t=n()*K,r=Math.sqrt(n())*16;pe.set(de.x+fe.x*8+Math.cos(t)*r,e?Y(n,.5,9):Y(n,6,11),de.z+fe.z*8+Math.sin(t)*r),me.set(Y(n,.2,.5),-Y(n,.5,.85),Y(n,-.1,.3)),he.life=Y(n,9,13),he.size=Y(n,.16,.24),he.rotVel=Y(n,-3,3),N.pa(he)},ve=()=>{let e=n()*K,t=Math.sqrt(n())*14;pe.set(de.x+fe.x*7+Math.cos(e)*t,Y(n,.3,4.5),de.z+fe.z*7+Math.sin(e)*t),pe.distanceToSquared(de)<9||(me.set(Y(n,-.12,.12),Y(n,.03,.18),Y(n,-.12,.12)),ge.life=Y(n,4,7),ge.size=Y(n,.05,.09),N.p(ge))},ye=new Em(5,()=>_e(!1)),be=new Em(14,ve),xe=!1,Se=[{center:q(0,0,0),radius:11},{center:q(0,0,32),radius:12}],Ce=wm([zm,Bm,Vm]);for(let e of D)ee.push({x:e.x,z:e.z,r:.45});return{id:2,name:`竹林雾谷`,subtitle:`BAMBOO MIST VALLEY`,lighting:{lightDir:o,lightColor:0xffecc4,sky:0xd6ecd6,ground:8293464,ambient:.36,shade:8363660,skinShade:0xf0bfae,rim:0xfff2c0,rimStrength:.5,fog:c,fogNear:13,fogFar:82,shadowAmt:.7},grade:{sat:1.1,contrast:1.05,vignette:.32,tint:0xfffaea,lift:461314},bloom:{strength:.5,radius:.6,threshold:1},playerStart:q(0,0,-8),playerYaw:0,zones:Se,walk:Ce,colliders:ee,groundAt:(e,t)=>Math.abs(e)<Um.half+.2&&t>Um.z0&&t<Um.z1?qm(t):Jm(e,t),shadowExtent:16,spawnPoints:e=>Tm(Se[e]??Se[0],0,-1,10,61+e),update(e,t,n){if(l.update(t,n),ce.update(t),ue.update(t),v.update(t),de.copy(n.position),n.getWorldDirection(fe),fe.y=0,fe.normalize(),!xe){xe=!0;for(let e=0;e<45;e++)_e(!0);for(let e=0;e<60;e++)ve()}ye.update(e),be.update(e)},dispose(){Dm(t)}}}function Xm(){let{c:e,g:t}=up(32,128),n=t.createLinearGradient(0,0,0,128);n.addColorStop(0,`#f4f8ea`),n.addColorStop(.55,`#ffffff`),n.addColorStop(1,`#e6efd6`),t.fillStyle=n,t.fillRect(0,0,32,128),t.fillStyle=`#596f3a`,t.fillRect(0,122,32,3),t.fillStyle=`#fbfff0`,t.fillRect(0,125,32,3),t.fillStyle=`rgba(255,255,255,0.45)`,t.fillRect(0,0,32,7);for(let e=0;e<10;e++)t.fillStyle=`rgba(80,110,50,${.05+Math.random()*.08})`,t.fillRect(Math.random()*32,0,1+Math.random()*2,128);return dp(e,!0,!0)}function Zm(){let{c:e,g:t}=up(256),n=mp(256,5,77,4);t.fillStyle=`#c4ae80`,t.fillRect(0,0,256,256),t.globalCompositeOperation=`multiply`,t.globalAlpha=.5,t.drawImage(n,0,0),t.globalCompositeOperation=`source-over`,t.globalAlpha=1;let r=vp(5);for(let e=0;e<260;e++)t.fillStyle=r()<.5?`#8a7450`:`#d0bc8a`,t.globalAlpha=.3+r()*.4,t.beginPath(),t.ellipse(r()*256,r()*256,1+r()*3,1+r()*2,r()*3,0,K),t.fill();let i=t.getImageData(0,0,256,256),a=n.getContext(`2d`).getImageData(0,0,256,256).data;for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=1-Ip(.5,.95,Math.abs(t/256-.5)*2+(a[(e*256+t*3%256)*4]/255-.5)*.45);i.data[(e*256+t)*4+3]=Math.round(n*170)}return t.putImageData(i,0,0),dp(e,!0,!0)}function Qm(e){let t=vp(e.seed),n=new Bd,r=[];for(let t=0;t<=e.gaps;t++){let n=t/e.gaps;r.push({c:q(0,n*e.h,0),rx:e.r*(1-.35*n),rz:e.r*(1-.35*n),color:Rm.culmLow.clone().lerp(Rm.culmHigh,n**.8)})}n.loft(r,{segs:e.segs??6,capEnd:!0,uvScale:[1,e.h/.62]});let i=n.build(!1);sm(i,e.h,.38,2);let a=new Bd,o=(e,t,n,r,i)=>{let o=q().crossVectors(t,q(0,1,0));o.lengthSq()<1e-4&&o.set(1,0,0),o.normalize();let s=e.clone().addScaledVector(t,n);s.y-=n*.25;let c=e.clone().addScaledVector(t,n*.38),l=c.clone().addScaledVector(o,r),u=c.clone().addScaledVector(o,-r),d=q().subVectors(s,e).cross(o).normalize();d.y<0&&d.negate(),a.color(i);let f=a.vertex(e,d),p=a.vertex(u,d),m=a.vertex(s,d),h=a.vertex(l,d);a.tri(f,p,m),a.tri(f,m,h)},s=[Rm.leafA,Rm.leafB,Rm.leafC,Rm.leafDark],c=(n,r,i)=>{let a=e.r*(1-.35*(n/e.h)),c=q(Math.sin(r)*a,n,Math.cos(r)*a).clone().add(q(Math.sin(r)*.35*i,.12*i,Math.cos(r)*.35*i));for(let n=0;n<e.leaves;n++){let a=r+(n/(e.leaves-1)-.5)*1.6+Y(t,-.15,.15),l=Y(t,-.25,.35),u=q(Math.sin(a),l,Math.cos(a)).normalize(),d=s[Math.floor(t()*s.length)].clone().offsetHSL(0,0,Y(t,-.04,.04));o(c,u,Y(t,.55,.85)*i,Y(t,.07,.1)*i,d)}};for(let n=0;n<e.sprays;n++){let r=.55+.42*(n/Math.max(1,e.sprays-1));c(r*e.h,n*2.4+Y(t,-.4,.4),1.25-r*.35)}e.low&&c(e.h*Y(t,.32,.42),t()*K,1);let l=a.build(!1);return sm(l,e.h,.38,2,.02),{culm:i,leaves:l}}function $m(){let e=new Bd,t=vp(99),n=[J(6197050),J(8367686),J(9748306),J(4880944)];for(let r=0;r<13;r++){let i=r/13*K+Y(t,-.2,.2),a=Y(t,.45,1.05),o=Y(t,.5,.85),s=q(Math.sin(i)*Math.cos(a),Math.sin(a),Math.cos(i)*Math.cos(a)),c=q(Math.sin(i)*.06,0,Math.cos(i)*.06),l=q().crossVectors(s,q(0,1,0)).normalize(),u=c.clone().addScaledVector(s,o*.55),d=c.clone().addScaledVector(s,o);d.y-=o*.3;let f=Y(t,.07,.11),p=q().subVectors(d,c).cross(l).normalize();p.y<0&&p.negate();let m=n[Math.floor(t()*n.length)];e.color(m.clone().multiplyScalar(.8));let h=e.vertex(c.clone().addScaledVector(l,f*.3),p),g=e.vertex(c.clone().addScaledVector(l,-f*.3),p);e.color(m);let _=e.vertex(u.clone().addScaledVector(l,-f),p),v=e.vertex(u.clone().addScaledVector(l,f),p);e.color(m.clone().offsetHSL(.02,0,.08));let y=e.vertex(d,p);e.tri(h,g,_),e.tri(h,_,v),e.tri(v,_,y)}let r=e.build(!1);return sm(r,.8,.06,1.5),r}function eh(e,t,n){let r=new R().setFromAxisAngle(q(0,1,0),n()*K);e.color(Rm.stoneDark),X(e,t.clone().add(q(0,.12,0)),[.7,.24,.55],r),e.color(Rm.stone),X(e,t.clone().add(q(0,.75,0)),[.38,1.1,.26],r),e.color(Rm.stone.clone().lerp(Rm.moss,.55)),e.loft([{c:t.clone().add(q(0,1.3,0)),rx:.22,rz:.16},{c:t.clone().add(q(0,1.48,0)),rx:.01,rz:.01}],{segs:4,capStart:!0})}function th(e){let{z0:t,z1:n,half:r}=Um,i=e=>t+(n-t)*e/20;Xp(e,20,1,(e,t)=>q(t===0?r:-r,qm(i(e)),i(e)),{flat:!0,out:q(0,1,0),color:e=>e%2?Rm.wood:Rm.wood.clone().multiplyScalar(.9)}),e.color(Rm.woodDark),Xp(e,20,1,(e,t)=>q(t===0?r:-r,qm(i(e))-.22,i(e)),{flat:!0,out:q(0,-1,0)});for(let a of[-1,1]){e.color(Rm.red),Xp(e,20,1,(e,t)=>q(a*(r+.06),qm(i(e))+(t===0?.04:-.42),i(e)),{flat:!0,out:q(a,0,0)}),Xp(e,20,1,(e,t)=>q(a*(r-.08),qm(i(e))+(t===0?.04:-.42),i(e)),{flat:!0,out:q(-a,0,0)});for(let i=0;i<=9;i++){let o=t+.25+(n-t-.5)*i/9,s=qm(o);e.color(Rm.red),X(e,q(a*r,s+.48,o),[.14,.96,.14]),(i===0||i===9)&&(e.color(Rm.bronze).params2({0:.4}),e.ellipsoid(q(a*r,s+1.05,o),[.12,.12,.12],{segs:10,rings:7}),e.loft([{c:q(a*r,s+1.14,o),rx:.06,rz:.06},{c:q(a*r,s+1.32,o),rx:.005,rz:.005}],{segs:8}),e.params2({0:0}))}e.color(Rm.red);let o=e=>Array.from({length:15},(i,o)=>{let s=t+.25+(n-t-.5)*o/14;return q(a*r,qm(s)+e,s)});e.tube(o(.92),.055,{segs:6}),e.tube(o(.5),.04,{segs:6})}e.color(Rm.woodDark);for(let t of[14.2,17.8]){for(let n of[-1.9,0,1.9])e.tube([q(n,-1,t),q(n,qm(t)-.2,t)],.13,{segs:7});X(e,q(0,qm(t)-.3,t),[r*2,.16,.2])}e.color(Rm.stoneDark);for(let i of[t-.3,n+.3])X(e,q(0,-.43,i),[r*2+.8,.8,1])}var nh=`
varying vec2 vUv;
varying vec3 vWP;
#include <fog_pars_vertex>
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWP = wp.xyz;
  vec4 mvPosition = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,rh=`
uniform float uTime;
uniform vec3 uDeep, uShallow, uFoam, uSky;
varying vec2 vUv;
varying vec3 vWP;
#include <fog_pars_fragment>
float h12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h12(i), h12(i + vec2(1, 0)), u.x), mix(h12(i + vec2(0, 1)), h12(i + vec2(1, 1)), u.x), u.y); }
void main() {
  float across = abs(vUv.y);
  vec3 c = mix(uDeep, uShallow, smoothstep(0.15, 0.9, across));
  vec2 p = vec2(vWP.x * 0.32 - uTime * 0.75, vUv.y * 2.6);
  float n = vn(p * vec2(1.0, 2.2)) * 0.6 + vn(p * vec2(2.1, 4.4) + 7.0) * 0.4;
  float streak = smoothstep(0.6, 0.66, n) * (1.0 - smoothstep(0.72, 0.8, n));
  c = mix(c, uFoam, streak * 0.6);
  // sky reflection band
  vec3 V = normalize(cameraPosition - vWP);
  float fres = pow(1.0 - max(V.y, 0.0), 3.0);
  c = mix(c, uSky, fres * 0.5);
  float edge = smoothstep(0.72, 0.9, across + (n - 0.5) * 0.2);
  c = mix(c, uFoam, edge * 0.75);
  float sp = smoothstep(0.9, 0.97, vn(vec2(vWP.x * 2.6 - uTime * 1.6, vWP.z * 2.6 + uTime * 0.4)));
  c += vec3(1.0, 0.98, 0.9) * sp * 0.9;
  gl_FragColor = vec4(c, 1.0);
  #include <fog_fragment>
}`;function ih(){let e=2.9,t=[],n=[],r=[];for(let r=0;r<=160;r++){let i=-95+190*r/160,a=Wm(i),o=(Wm(i+.5)-Wm(i-.5))/1,s=Math.hypot(1,o),c=-o/s,l=1/s;for(let r of[-1,0,1])t.push(i+c*e*r,-.3,a+l*e*r),n.push(i,r)}for(let e=0;e<160;e++)for(let t=0;t<2;t++){let n=e*3+t,i=n+1,a=n+4,o=n+3;r.push(n,i,a,n,a,o)}let i=new Ur;i.setAttribute(`position`,new jr(t,3)),i.setAttribute(`uv`,new jr(n,2)),i.setIndex(r),i.computeVertexNormals();let a=new Na({uniforms:Aa.merge([V.fog,{uTime:{value:0},uDeep:{value:J(4033156)},uShallow:{value:J(9227700)},uFoam:{value:J(0xf2fbf0)},uSky:{value:J(0xd8ecec)}}]),vertexShader:nh,fragmentShader:rh,fog:!0,side:2}),o=new pi(i,a);return o.receiveShadow=!1,{mesh:o,update:e=>a.uniforms.uTime.value=e}}var ah={stone:J(9410484),stoneDark:J(5791870),stoneLight:J(0xb4bcd6),snow:J(0xe2e9fb),snowShade:J(0xc6d2ee),rock:J(6055042),straw:J(0xd8c890),straw2:J(0xae9c6c),paper:J(0xf8f8f4),ice:J(0x9fe6ff)},oh=17.6,sh=16.75,ch=12;function lh(e){let t=new Bn;t.name=`stage3-altar`,e.scene.add(t);let n=vp(3303),r=Math.PI/180,i=35*r,a=46*r,o=q(Math.sin(i)*Math.cos(a),Math.sin(a),Math.cos(i)*Math.cos(a)),s=150*r,c=24*r,l=q(Math.sin(s)*Math.cos(c),Math.sin(c),Math.cos(s)*Math.cos(c)),u=2372446,d=new Fp({zenith:330272,mid:991048,midHeight:.28,horizon:u,below:1845842,glow:{dir:q(-.8,0,-.6),color:6965914,strength:.5,spread:2,height:.12},moon:{dir:l,size:.03,color:0xf2f6ff,intensity:1.3,glow:6982352,glowSize:.3,glowStrength:.3,detail:1},stars:{density:1.4,brightness:1.7,color:0xeaf2ff},clouds:{color:5925544,shade:1844818,rim:0x9ab0ff,cover:.62,scale:.42,speed:.008,opacity:.55,band:.9},aurora:{a:3469480,b:0xa04cff,azimuth:0,width:1.9,intensity:1.1,base:.07,height:.3}});t.add(d.mesh),t.add(fm({r0:150,r1:335,height:135,base:-55,seed:71,lit:5925012,shade:2502226,snowLit:0xd2ddf8,snowShade:6846128,snowLine:.46,haze:u,hazeAmt:.4,footHaze:.5,rim:7399624,scale:100,sharp:1.5,oct:3}),fm({r0:95,r1:175,height:60,base:-52,seed:83,lit:4871810,shade:1843778,snowLit:0xc8d4f4,snowShade:5661854,snowLine:.5,haze:u,hazeAmt:.24,footHaze:.5,rim:6348992,scale:62,sharp:1.45,oct:3,mask:e=>.35+.65*Ip(.25,1.1,Math.abs(Math.atan2(Math.sin(e),Math.cos(e))))}));let f=xh(u);t.add(f.mesh);let p=(e,t)=>{let n=Math.hypot(e,t),r=Math.atan2(e,t),i=Math.exp(-((r/.55)**2))*Ip(27,36,n)*(1-Ip(44,58,n))*5.5,a=29+zp(Math.cos(r)*3,Math.sin(r)*3,3,4)*12+Math.exp(-((r/.7)**2))*18,o=-2.1+(zp(e*.07,t*.07,4,9)-.45)*3.6*Ip(19.5,27,n)+i;return o-=Math.max(0,n-a)**1.35*1.6,t<-17&&Math.abs(e)<3.2&&(o=Math.min(o,-2.1-Math.max(0,-t-21)*.55)),Math.max(o,-70)},m=om({radius:95,rings:50,segs:128,power:1.25,height:p,uvScale:8,color:(e,t,n,r)=>{let i=zp(e*.1,t*.1,3,5),a=Math.max(Ip(-3.5,-9,n)*(.55+i*.45),Ip(.55,.7,i)*.35);r.copy(ah.snow).lerp(ah.rock,a).multiplyScalar(.9+i*.18)}}),h=fh();t.add(Kp(m,yu({map:h,vertexColors:!0}),{receive:!0}));let g=dh(),_=Kp(cm(0,oh,128,0,oh*2),yu({map:g}),{receive:!0});{let e=_.geometry.getAttribute(`position`),t=_.geometry.getAttribute(`uv`);for(let n=0;n<e.count;n++)t.setXY(n,e.getX(n)/(oh*2)+.5,e.getZ(n)/(oh*2)+.5)}t.add(_);let v=hh();t.add(v.mesh);let y=new Bd;y.color(ah.stoneDark),Zp(y,[[17.950000000000003,-1.05],[17.950000000000003,-.18],[17.720000000000002,-.05],[oh,0]],128,{flat:!0}),y.color(ah.snow),Zp(y,[[19.8,-1.25],[19.8,-1.05],[17.900000000000002,-1.05]],128,{flat:!0}),y.color(ah.stoneDark),Zp(y,[[20.05,-2.6],[20.05,-1.4],[19.8,-1.25]],128,{flat:!0}),y.color(ah.stone);for(let e=0;e<10;e++){let t=-.3-e*.32,n=-17.8-e*.55;X(y,q(0,t-.5,n-.4),[5.2,1,.8],void 0,e%3==0?ah.snow:void 0)}for(let e of[-1,1]){y.color(ah.stoneDark);let t=new R().setFromAxisAngle(q(1,0,0),-Math.atan2(.32,.55));X(y,q(e*2.85,-1.9,-20.5),[.5,1,6.6],t,ah.snow)}y.color(ah.snow);for(let e=0;e<ch;e++){if(n()<.3)continue;let t=(e+.5)/ch*K+Y(n,-.1,.1);if(Math.abs(Math.atan2(Math.sin(t-Math.PI),Math.cos(t-Math.PI)))<.22)continue;let r=Y(n,17,17.4),i=new R().setFromAxisAngle(q(0,1,0),t);y.ellipsoid(q(Math.sin(t)*r,-.05,Math.cos(t)*r),[Y(n,1.6,2.6),Y(n,.32,.5),Y(n,.55,.8)],{segs:12,rings:6,vRange:[.5,1],quat:i,smoothNormal:!1,deform:(e,t)=>{e.y*=.75+.5*Math.max(0,t.z)}})}let b=[];for(let e=0;e<ch;e++){let t=(e+.5)/ch*K;b.push(q(Math.sin(t)*sh,0,Math.cos(t)*sh))}for(let e=0;e<26;e++){let t=n()*K,r=Y(n,20.6,30);if(Math.abs(Math.atan2(Math.sin(t-Math.PI),Math.cos(t-Math.PI)))<.2)continue;let i=Math.sin(t)*r,a=Math.cos(t)*r,o=Y(n,.6,1.8);em(y,q(i,p(i,a),a),[o*1.3,o*.8,o],500+e,{base:ah.rock,top:ah.snow,topAmt:.42,yaw:n()*K,segs:8})}for(let e=0;e<9;e++){let t=Y(n,-.6,.6),r=Y(n,28,40),i=Math.sin(t)*r,a=Math.cos(t)*r,o=Y(n,1.8,3.6);em(y,q(i,p(i,a),a),[o,o*Y(n,1,1.8),o*.9],700+e,{base:ah.rock,top:ah.snow,topAmt:.36,yaw:n()*K,segs:9})}let x=y.build(!1);t.add(Kp(x,Jp({}),{outline:2,outlineColor:1186358,cast:!0}));let S=new Bd;uh(S);let C=b.map(e=>Gp(e.x,0,e.z,Math.atan2(e.x,e.z)));t.add(qp(S.build(!1),Jp({emissiveBoost:2}),C,{outline:2,outlineColor:1186358,cast:!0}));let w=new xa(.42,.84),T=b.map(e=>{let t=Math.atan2(e.x,e.z)+Math.PI,r=q(-e.x,0,-e.z).normalize();return Gp(e.x+r.x*.47,2.55,e.z+r.z*.47,t,1,0,Y(n,-.06,.06))});t.add(qp(w,yu({map:_p(17,`#b0182e`,`#f2ecdc`),side:2}),T,{}));let E=new Bd;for(let e=0;e<ch;e++){let t=b[e],n=b[(e+1)%ch];tm(E,t.clone().setY(5.25),n.clone().setY(5.25),{sag:.95,thick:.17,strands:2,twist:1.6,belly:.35,shide:3,shideLen:.62,tassels:0,color:ah.straw,color2:ah.straw2,shideColor:ah.paper})}t.add(Kp(E.build(!1),Jp({wind:1,emissiveBoost:1.6}),{outline:1.6,outlineColor:1186358,cast:!0}));let D=[],O=[],k=(e,t,r,i,a=!1)=>{let o=p(e,t);for(let a=0;a<r;a++){let r=n()*K,s=a===0?0:Y(n,.3,1.4)*i,c=e+Math.sin(r)*s,l=t+Math.cos(r)*s,u=(a===0?Y(n,2.6,3.4):Y(n,1,2.4))*i,d=a===0?Y(n,-.12,.12):Y(n,.25,.7),f=new fn,m=new R().setFromEuler(new Sn(Math.cos(r)*d,n()*K,-Math.sin(r)*d,`YXZ`)),h=u*Y(n,.22,.3);f.compose(q(c,Math.min(o,p(c,l))-.15,l),m,q(h,u,h)),D.push(f)}O.push({pos:q(e,o+1.2*i,t),size:(a?5.5:4.2)*i,color:5945599,alpha:a?.5:.4})};for(let e=0;e<9;e++){let t=(e+.5)/9*K+Y(n,-.15,.15);if(Math.abs(Math.atan2(Math.sin(t-Math.PI),Math.cos(t-Math.PI)))<.35)continue;let r=Y(n,21.6,26.6);k(Math.sin(t)*r,Math.cos(t)*r,5+Math.floor(n()*4),Y(n,.7,1.15))}k(0,33,9,2.4,!0),k(-6.5,30.5,6,1.4),k(7,31,6,1.5);for(let e=0;e<ch;e+=3){let t=b[e].clone().multiplyScalar(18.15/sh);k(t.x,t.z,3,.45)}let A=vh(D);t.add(A);let j=new gm(O,{mode:`glow`,flicker:.05,nearFade:3});t.add(j.mesh);let ee=e.fx,M=q(),te=q(),ne=q(),re=q(),ie={pos:ne,vel:re,life:8,size:.09,color:0xf4f8ff,alpha:.95,alpha1:.5,tex:G.snow,clock:`w`,floor:.02,fadeIn:.1},ae={pos:ne,vel:re,life:2,size:.12,size1:.02,color:0xc8f0ff,color1:8440063,alpha:.9,alpha1:0,tex:G.glint,clock:`w`,fadeIn:.3},oe=0,se=e=>{let t=n()*K,r=Math.sqrt(n())*18;ne.set(M.x+te.x*8+Math.cos(t)*r,e?Y(n,.3,11):Y(n,8,12),M.z+te.z*8+Math.sin(t)*r),ne.distanceToSquared(M)<4||(re.set(Y(n,.3,.9)+oe,-Y(n,.9,1.4),Y(n,-.2,.35)),ie.life=Y(n,8,11),ie.size=Y(n,.06,.12),ee.pa(ie))},ce=()=>{let e=O[Math.floor(n()*O.length)],t=e.size*.3;ne.set(e.pos.x+Y(n,-t,t),e.pos.y+Y(n,-t*.6,t),e.pos.z+Y(n,-t,t)),re.set(Y(n,-.1,.1),Y(n,.05,.3),Y(n,-.1,.1)),ae.life=Y(n,1.2,2.4),ae.rot=n()*K,ee.p(ae)},le=new Em(42,()=>se(!1)),ue=new Em(16,ce),N=!1,de=[{center:q(0,0,0),radius:15}],fe=wm([{x:0,z:0,r:15.7}]),pe=b.map(e=>({x:e.x,z:e.z,r:.7}));return{id:3,name:`雪山祭坛`,subtitle:`FROST ALTAR`,lighting:{lightDir:o,lightColor:0xb4c4ee,sky:5927092,ground:8425668,ambient:.38,shade:6187692,skinShade:0xd8b0c8,rim:9434854,rimStrength:.65,fog:u,fogNear:34,fogFar:150,shadowAmt:.75},grade:{sat:1.1,contrast:1.06,vignette:.42,tint:0xf2f6ff,lift:132634},bloom:{strength:.8,radius:.55,threshold:1},playerStart:q(0,0,-12.8),playerYaw:0,zones:de,walk:fe,colliders:pe,groundAt:()=>0,shadowExtent:19,spawnPoints:e=>Tm(de[e]??de[0],0,-1,10,91),update(e,t,n){if(d.update(t,n),j.update(t),v.update(t),f.update(t),A.userData.update(t),M.copy(n.position),n.getWorldDirection(te),te.y=0,te.normalize(),oe=Math.max(0,Math.sin(t*.21)*Math.sin(t*.13+1))*1.4,!N){N=!0;for(let e=0;e<260;e++)se(!0)}le.update(e),ue.update(e)},dispose(){Dm(t)}}}function uh(e){let t=ah.stone,n=ah.stoneDark,r=ah.stoneLight;e.color(n),Zp(e,[[.86,-.1],[.86,.32],[.72,.42]],4,{rot:Math.PI/4,capTop:!0}),e.color(t),Zp(e,[[.66,.4],[.6,3.7],[.56,6.7]],4,{rot:Math.PI/4}),e.color(r);for(let t of[1.25,4.6])Zp(e,[[.68,t],[.7,t+.06],[.7,t+.22],[.68,t+.28]],4,{rot:Math.PI/4});e.color(J(9100543)).params({0:.9,3:0}),X(e,q(0,3.6,-.445),[.12,1.5,.02]),X(e,q(0,3.6,-.445),[.34,.06,.02]),X(e,q(0,3.1,-.445),[.26,.05,.02]),X(e,q(0,4.15,-.445),[.26,.05,.02]),e.params({0:0,3:1}),e.color(n),Zp(e,[[.56,6.680000000000001],[.82,7],[.82,7.2],[.7,7.28]],4,{rot:Math.PI/4}),e.color(t),X(e,q(0,7.380000000000001,0),[1.75,.22,1.75]),e.color(ah.snow),e.ellipsoid(q(0,7.5,0),[.95,.28,.95],{segs:10,rings:5,vRange:[.5,1]}),e.color(ah.ice).params({0:.25});for(let t=0;t<8;t++){let n=t/8*K+.3,r=.8,i=Math.sin(n)*r*(Math.abs(Math.cos(n))>.7||Math.abs(Math.sin(n))>.7?1:1.2),a=Math.cos(n)*r,o=.25+t*37%5*.08;e.loft([{c:q(i,7.2700000000000005,a),rx:.05,rz:.05},{c:q(i,7.2700000000000005-o,a),rx:.004,rz:.004}],{segs:5,capStart:!0})}e.params({0:0}),e.color(ah.straw);for(let[t,n,r,i]of[[1,1,1,-1],[1,-1,-1,-1],[-1,-1,-1,1],[-1,1,1,1]])e.tube([q(t*.47,5.25,n*.47),q(r*.47,5.25,i*.47)],.085,{segs:6});e.color(ah.snow),e.ellipsoid(q(0,0,.25),[1.15,.36,.95],{segs:10,rings:5,vRange:[.5,1]})}function dh(){let e=2048,{c:t,g:n}=up(e),r=e/2,i=e/2,a=e/2,o=e=>e/oh*a;n.fillStyle=`#8f95b0`,n.fillRect(0,0,e,e);let s=mp(512,8,33,4);n.globalCompositeOperation=`multiply`,n.globalAlpha=.35,n.drawImage(s,0,0,e,e),n.globalAlpha=1,n.globalCompositeOperation=`source-over`;let c=vp(8),l=[0,2.2,4,6,8,10.2,12.4,14.4,16.4,oh];for(let e=0;e<l.length-1;e++){let t=o(l[e]),a=o(l[e+1]),s=e===0?1:Math.round((l[e]+l[e+1])*Math.PI/1.6),u=c()*K;for(let e=0;e<s;e++){let o=u+e/s*K,l=u+(e+1)/s*K,d=.8+c()*.34;n.fillStyle=`rgba(${Math.round(146*d)},${Math.round(152*d)},${Math.round(182*d)},0.6)`,n.beginPath(),n.arc(r,i,a,o,l),t>0?n.arc(r,i,t,l,o,!0):n.lineTo(r,i),n.closePath(),n.fill(),s>1&&(n.strokeStyle=`#59607e`,n.lineWidth=2.5,n.beginPath(),n.moveTo(r+Math.cos(o)*t,i+Math.sin(o)*t),n.lineTo(r+Math.cos(o)*a,i+Math.sin(o)*a),n.stroke())}n.strokeStyle=`#535a78`,n.lineWidth=3.5,n.beginPath(),n.arc(r,i,a,0,K),n.stroke()}for(let[e,t]of[[3,10],[7,14],[11.8,22],[15.4,12]])n.strokeStyle=`#5c6486`,n.lineWidth=t,n.beginPath(),n.arc(r,i,o(e),0,K),n.stroke(),n.strokeStyle=`rgba(220,228,250,0.6)`,n.lineWidth=2,n.beginPath(),n.arc(r,i,o(e)+t/2+1,0,K),n.stroke();n.strokeStyle=`#5c6486`,n.lineWidth=8;for(let e=0;e<12;e++){let t=(e+.5)/12*K;n.beginPath(),n.moveTo(r+Math.cos(t)*o(7.2),i+Math.sin(t)*o(7.2)),n.lineTo(r+Math.cos(t)*o(11.6),i+Math.sin(t)*o(11.6)),n.stroke()}n.save(),n.translate(r,i),n.strokeStyle=`#4e5678`,n.lineWidth=9;for(let e=0;e<8;e++)n.rotate(K/8),n.beginPath(),n.moveTo(0,o(.5)),n.quadraticCurveTo(o(.7),o(1.4),0,o(2.6)),n.quadraticCurveTo(-o(.7),o(1.4),0,o(.5)),n.stroke();n.restore();let u=mp(512,5,91,4).getContext(`2d`).getImageData(0,0,512,512).data,d=n.getImageData(0,0,e,e);for(let t=0;t<e;t+=1)for(let n=0;n<e;n+=1){let o=(n-r)/a,s=(t-i)/a,c=Math.sqrt(o*o+s*s),l=u[((t>>2&511)*512+(n>>2&511))*4]/255,f=Ip(.7,1,c+(l-.5)*.5)*.85+Ip(.62,.8,l)*.35;if(f<=.01)continue;let p=(t*e+n)*4;d.data[p]+=(244-d.data[p])*f,d.data[p+1]+=(248-d.data[p+1])*f,d.data[p+2]+=(255-d.data[p+2])*f}n.putImageData(d,0,0);let f=dp(t,!0,!1);return f.anisotropy=8,f}function fh(){let{c:e,g:t}=up(512);t.fillStyle=`#ffffff`,t.fillRect(0,0,512,512);let n=mp(512,6,55,4);t.globalCompositeOperation=`multiply`,t.globalAlpha=.22,t.drawImage(n,0,0),t.globalAlpha=1,t.globalCompositeOperation=`source-over`;let r=vp(3);for(let e=0;e<900;e++)t.fillStyle=r()<.7?`rgba(200,214,240,0.35)`:`rgba(255,255,255,0.8)`,t.beginPath(),t.ellipse(r()*512,r()*512,1+r()*3,1+r()*1.5,r()*3,0,K),t.fill();return dp(e,!0,!0)}var ph=`
varying vec2 vUv;
varying vec3 vWP;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWP = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,mh=`
uniform sampler2D uMap;
uniform float uTime;
uniform vec3 uColor;
varying vec2 vUv;
varying vec3 vWP;
void main() {
  vec4 t = texture2D(uMap, vUv);
  float ang = atan(vWP.x, vWP.z);
  float r = length(vWP.xz);
  float wave = 0.55 + 0.45 * sin(ang * 3.0 - uTime * 0.9) * sin(uTime * 0.7 + r * 0.4);
  float pulse = 0.75 + 0.25 * sin(uTime * 1.6);
  float a = t.a * (0.35 + 0.65 * wave) * pulse;
  gl_FragColor = vec4(uColor * a * 1.25, a);
}`;function hh(){let{c:e,g:t}=up(1024),n=e=>e/13.6*512;t.strokeStyle=`rgba(255,255,255,1)`,t.fillStyle=`rgba(255,255,255,1)`,t.shadowColor=`white`,t.shadowBlur=6,t.lineWidth=3;for(let e of[11.25,12.35])t.beginPath(),t.arc(512,512,n(e),0,K),t.stroke();let r=vp(21);for(let e=0;e<72;e++){let i=e/72*K;t.save(),t.translate(512+Math.cos(i)*n(11.8),512+Math.sin(i)*n(11.8)),t.rotate(i+Math.PI/2),t.lineWidth=2.6;let a=n(.22),o=n(.3);t.beginPath();let s=2+Math.floor(r()*3);for(let e=0;e<s;e++){let e=(r()-.5)*a*2,n=(r()-.5)*o*2;t.moveTo(e,n),t.lineTo(e+(r()-.5)*a*2,n+(r()-.5)*o*2)}t.stroke(),t.restore()}t.lineWidth=4,t.beginPath(),t.arc(512,512,n(2),0,K),t.stroke(),t.lineWidth=2.5;for(let e=0;e<6;e++){let r=e/6*K;t.beginPath(),t.moveTo(512+Math.cos(r)*n(2),512+Math.sin(r)*n(2)),t.lineTo(512+Math.cos(r+K*2/6)*n(2),512+Math.sin(r+K*2/6)*n(2)),t.stroke()}let i=dp(e,!1,!1),a=new xa(27.2,27.2).rotateX(-Math.PI/2);a.translate(0,.02,0);let o=new Na({uniforms:{uMap:{value:i},uTime:{value:0},uColor:{value:J(8378623)}},vertexShader:ph,fragmentShader:mh,transparent:!0,depthWrite:!1,blending:2}),s=new pi(a,o);return s.renderOrder=3,{mesh:s,update:e=>o.uniforms.uTime.value=e}}var gh=`
#include <common>
#include <fog_pars_vertex>
varying vec3 vN;
varying vec3 vV;
varying float vH;
varying vec3 vWP;
void main() {
  vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
  vN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
  vV = normalize(cameraPosition - wp.xyz);
  vH = position.y;
  vWP = wp.xyz;
  vec4 mvPosition = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,_h=`
uniform vec3 uColor, uDeep, uCore, uLightDir;
uniform float uTime;
varying vec3 vN;
varying vec3 vV;
varying float vH;
varying vec3 vWP;
#include <fog_pars_fragment>
void main() {
  vec3 N = normalize(vN);
  float f = 1.0 - abs(dot(N, normalize(vV)));
  float lit = smoothstep(0.0, 0.1, dot(N, uLightDir));
  vec3 c = mix(uDeep, uColor, 0.35 + 0.45 * lit);
  // inner glow rising from the base, slow shimmer
  float core = (1.0 - smoothstep(0.0, 0.85, vH)) * (0.75 + 0.25 * sin(uTime * 1.3 + vWP.x * 0.7 + vWP.z * 0.5));
  c += uCore * core * 0.9;
  c += vec3(0.85, 0.97, 1.0) * smoothstep(0.55, 0.95, f) * 0.9;
  // facet sparkle
  c += vec3(1.0) * smoothstep(0.985, 1.0, dot(reflect(-normalize(vV), N), uLightDir)) * 1.2;
  gl_FragColor = vec4(c, 1.0);
  #include <fog_fragment>
}`;function vh(e){let t=new Bd;Zp(t,[[.5,0],[.5,.72],[0,1]],6,{capBottom:!0});let n=t.build(!1),r=new Na({uniforms:Aa.merge([V.fog,{uColor:{value:J(9099519)},uDeep:{value:J(2117808)},uCore:{value:J(0x9af0ff)},uTime:{value:0}}]),vertexShader:gh,fragmentShader:_h,fog:!0});r.uniforms.uLightDir=gu.uLightDir;let i=qp(n,r,e,{cast:!1,outline:1.5,outlineColor:924224,outlineTint:.2});return i.userData.update=e=>r.uniforms.uTime.value=e,i}var yh=`
varying vec3 vWP;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWP = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,bh=`
uniform float uTime;
uniform vec3 uTop, uShade, uGap, uHaze, uLightDir, uAurora;
varying vec3 vWP;
float h12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h12(i), h12(i + vec2(1, 0)), u.x), mix(h12(i + vec2(0, 1)), h12(i + vec2(1, 1)), u.x), u.y); }
float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a * vn(p); p = p * 2.02 + 3.1; a *= 0.5; } return v; }
void main() {
  vec2 p = vWP.xz * 0.012 + vec2(uTime * 0.004, uTime * 0.0015);
  float n = fbm(p);
  float nl = fbm(p + normalize(uLightDir.xz) * 0.04);
  float cov = smoothstep(0.33, 0.45, n);
  float lit = smoothstep(-0.015, 0.03, n - nl);
  vec3 c = mix(uShade, uTop, lit);
  c = mix(uGap, c, cov);
  // aurora tint toward the north
  float north = smoothstep(-0.2, 1.0, normalize(vWP.xz).y);
  c += uAurora * north * cov * 0.18;
  float d = length(vWP.xz - cameraPosition.xz);
  c = mix(c, uHaze, smoothstep(90.0, 330.0, d));
  gl_FragColor = vec4(c, 1.0);
}`;function xh(e){let t=new la(370,64).rotateX(-Math.PI/2);t.translate(0,-34,0);let n=new Na({uniforms:{uTime:{value:0},uTop:{value:J(0xa4b2e8)},uShade:{value:J(4872856)},uGap:{value:J(1845328)},uHaze:{value:J(e)},uAurora:{value:J(4259760)},uLightDir:gu.uLightDir},vertexShader:yh,fragmentShader:bh,fog:!1}),r=new pi(t,n);return r.renderOrder=-800,r.frustumCulled=!1,{mesh:r,update:e=>n.uniforms.uTime.value=e}}function Sh(e,t){switch(e){case 2:return Ym(t);case 3:return lh(t);default:return Om(t)}}var Ch=class{engine;scene=new Yn;camera=new go(50,1,.1,400);controls;light;fx=new Mp;stage;capsule;markers=new Bn;t=0;follow=!0;constructor(e,t){this.engine=e,this.scene.add(this.fx.group);let n=performance.now();this.stage=Sh(t,{scene:this.scene,fx:this.fx});let r=performance.now()-n,i=this.stage;this.light=new td(this.scene,2048,i.shadowExtent??16),this.light.apply(i.lighting,this.scene),this.light.follow(i.playerStart);let a=e.post.u,o=i.grade??{};a.uSat.value=o.sat??1.12,a.uContrast.value=o.contrast??1.04,a.uVignette.value=o.vignette??.35,a.uTint.value.set(o.tint??0xffffff),a.uLift.value.set(o.lift??0);let s=i.bloom??{};e.post.bloom.strength=s.strength??.6,e.post.bloom.radius=s.radius??.45,e.post.bloom.threshold=s.threshold??1,this.capsule=Tu(new ca(.27,1.08,6,14),yu({color:0xf2ecf6}),2.2),this.capsule.castShadow=!0;let c=i.playerStart;this.capsule.position.set(c.x,i.groundAt(c.x,c.z)+.81,c.z),this.scene.add(this.capsule);for(let e of i.zones){let t=[];for(let n=0;n<=96;n++){let r=n/96*Math.PI*2;t.push(new z(e.center.x+Math.sin(r)*e.radius,.06,e.center.z+Math.cos(r)*e.radius))}let n=new ea(new Ur().setFromPoints(t),new Ki({color:0xff3060,fog:!1}));this.markers.add(n)}this.markers.visible=!1,this.scene.add(this.markers),this.controls=new Hu(this.camera,e.canvas),this.gameplay(),e.renderer.info.autoReset=!1;let l=this;window.__stage={stage:i,buildMs:r,shot(t,n,r,i,a,o){l.camera.position.set(t,n,r),l.controls.target.set(i,a,o),l.controls.update(),e.manual&&e.step(1)},gameplay(t=0){l.gameplay(t),e.manual&&e.step(1)},info(){return{...e.renderer.info.render}},sceneInfo(){let t=e.renderer;t.info.reset(),t.setRenderTarget(null),t.render(l.scene,l.camera);let n={...t.info.render,geometries:t.info.memory.geometries,textures:t.info.memory.textures,programs:t.info.programs?.length};return t.info.reset(),n},zones(t=!0){l.markers.visible=t,e.manual&&e.step(1)},particles(){return{add:l.fx.add.count,alpha:l.fx.alpha.count}},walk(e,t,n=.4){let r=new z(e,0,t);return i.walk(r,n),[r.x,r.z,i.groundAt(r.x,r.z)]},spawns(e=0){return i.spawnPoints(e).map(e=>[+e.x.toFixed(2),+e.z.toFixed(2)])},showSpawns(e=0){let t=new ti({color:0xff2040,fog:!1});for(let n of i.spawnPoints(e)){let e=new pi(new ua(.3,.3,1.6,8),t);e.position.copy(n).setY(.8),l.markers.add(e)}l.markers.visible=!0},capsule:l.capsule,scene:l.scene,camera:l.camera}}gameplay(e=0){let t=this.stage,n=t.playerYaw+e,r=new z(Math.sin(n),0,Math.cos(n)),i=t.playerStart,a=new z(i.x,t.groundAt(i.x,i.z)+1.15,i.z),o=.2,s=4.7;this.camera.position.copy(a).addScaledVector(r,-Math.cos(o)*s),this.camera.position.y+=Math.sin(o)*s+.35,this.controls.target.copy(a).add(new z(0,.25,0)),this.controls.update()}update(e){this.engine.renderer.info.reset(),this.t+=e,this.controls.update(),this.stage.update(e,this.t,this.camera),this.fx.update(e,e,e)}dispose(){this.controls.dispose(),this.stage.dispose?.(),this.engine.renderer.info.autoReset=!0}};function wh(e,t){let n=new Ch(e,t);e.setScreen(n),window.__preview=n}var Th=null,Eh=null,Dh=null,Oh=null,kh=null,Ah=null,jh=null,Mh=null,Nh=.8,Ph=!1,Fh=.35,Ih=1,Lh=[],Rh=()=>Th,zh=()=>Oh,Bh=()=>Dh,Vh=()=>Ah,Hh=()=>jh,Uh=()=>Mh;function Wh(e){Th?e(Th):Lh.push(e)}function Gh(){let e=2048,t=new Float32Array(e),n=.72;for(let r=0;r<e;r++){let e=r/2047*2-1,i=Math.abs(e),a=i<n?i:n+.28*Math.tanh((i-n)/.28);t[r]=Math.sign(e)*a}return t}function Kh(e,t){let n=e.sampleRate,r=Math.floor(n*t),i=Math.floor(n*.012),a=e.createBuffer(2,r,n),o=1234567,s=()=>(o=o*1664525+0x3c6ef35f>>>0,o/4294967296);for(let e=0;e<2;e++){let t=a.getChannelData(e),n=0;for(let e=i;e<r;e++){let a=(e-i)/(r-i),o=(1-a)**2.6,c=.75-.6*a;n+=c*(s()*2-1-n),t[e]=n*o}}return a}function qh(){if(Th)return Th.state===`suspended`&&Th.resume().catch(()=>{}),Th;let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;let t;try{t=new e({latencyHint:`interactive`})}catch{return null}Eh=t.createGain(),Eh.gain.value=Ph?0:Nh;let n=t.createDynamicsCompressor();n.threshold.value=-10,n.knee.value=8,n.ratio.value=4,n.attack.value=.003,n.release.value=.22;let r=t.createWaveShaper();r.curve=Gh(),r.oversample=`none`,Eh.connect(n),n.connect(r),r.connect(t.destination),Dh=t.createGain(),Dh.gain.value=Ih,Dh.connect(Eh),Oh=t.createGain(),Oh.gain.value=Fh,Oh.connect(Eh),kh=t.createGain();let i=t.createConvolver();i.buffer=Kh(t,2.4);let a=t.createGain();a.gain.value=.55,kh.connect(i),i.connect(a),a.connect(Eh),Ah=t.createGain(),Ah.gain.value=Fh,Ah.connect(kh),jh=t.createGain(),jh.gain.value=Ih,jh.connect(kh),Mh=t.createBuffer(1,Math.floor(t.sampleRate*2),t.sampleRate);let o=Mh.getChannelData(0);for(let e=0;e<o.length;e++)o[e]=Math.random()*2-1;Th=t,t.state===`suspended`&&t.resume().catch(()=>{});let s=Lh.splice(0);for(let e of s)try{e(t)}catch(e){console.warn(`[audio] ready callback failed`,e)}return t}function Jh(e,t,n=.05){if(!Th){e.value=t;return}let r=Th.currentTime;e.cancelScheduledValues(r),e.setTargetAtTime(t,r,n)}function Yh(){return Ph=!Ph,Eh&&Jh(Eh.gain,Ph?0:Nh),Ph}var Xh=null;function Zh(e){Xh=e}var Qh=(e,t)=>Xh?.play(e,t),Q={play:Qh,hit(e,t){Qh(e===`ice`?`hit_ice`:e===`star`?`hit_star`:e===`fire`?`hit_fire`:`hit`,{vol:t?1:.75,pitch:t?.85:1+Math.random()*.15})},swing(e=!1){Qh(e?`swing_heavy`:`swing`,{pitch:.9+Math.random()*.25})},dodge(){Qh(`dodge`)},perfect(){Qh(`perfect`)},swap(){Qh(`swap`)},ui(e=`move`){Qh(`ui_`+e)},boom(e=!1){Qh(e?`boom_big`:`boom`)},ice(){Qh(`ice`)},star(){Qh(`star`)},beam(){Qh(`beam`)},charge(){Qh(`charge`)},chargeReady(){Qh(`charge_ready`)},sheathe(){Qh(`sheathe`)},blink(){Qh(`blink`)},ult(){Qh(`ult`)},enemyWind(){Qh(`enemy_wind`)},enemyHit(){Qh(`enemy_attack`)},fireball(){Qh(`fireball`)},hurt(){Qh(`hurt`)},shieldBreak(){Qh(`shield_break`)},roar(){Qh(`roar`)},barrier(){Qh(`barrier`)},victory(){Qh(`victory`)},step(){Qh(`step`,{vol:.25,pitch:.9+Math.random()*.2})}},$h=e=>440*2**((e-69)/12);function eg(e,t){e.onended=()=>{for(let e of t)e.disconnect()}}var tg=new Map;function ng(e,t,n,r,i,a,o){let s=e.sampleRate,c=Math.floor(s*n),l=e.createBuffer(1,c,s),u=l.getChannelData(0),d=Math.max(2,s/t-.5),f=Math.floor(d),p=d-f,m=Math.min(.9995,.02**(1/(i*t))),h=f+1,g=new Float32Array(h),_=o>>>0||1,v=0,y=0;for(let e=0;e<h;e++){_^=_<<13,_^=_>>>17,_^=_<<5,_>>>=0;let t=_/4294967296*2-1;v+=r*(t-v),g[e]=v,y+=v}y/=h;for(let e=0;e<h;e++)g[e]-=y;let b=Math.max(1,Math.floor(h*a));for(let e=h-1;e>=b;e--)g[e]-=g[e-b];let x=1e-6;for(let e=0;e<c;e++){let t=e-f>=0?u[e-f]:0,n=e-f-1>=0?u[e-f-1]:0,r=e-f-2>=0?u[e-f-2]:0,i=(1-p)*t+p*n,a=(1-p)*n+p*r,o=(e<h?g[e]:0)+m*.5*(i+a);u[e]=o;let s=o<0?-o:o;s>x&&(x=s)}let S=.9/x,C=Math.floor(s*.04);for(let e=0;e<c;e++){let t=S;e>c-C&&(t*=(c-e)/C),u[e]*=t}return l}function rg(e,t){let n=`k`+t,r=tg.get(n);return r||(r=ng(e,$h(t),t>82?1.3:1.8,.55,t>82?1:1.5,.18,9001+t*77),tg.set(n,r)),r}function ig(e,t){let n=`s`+t,r=tg.get(n);return r||(r=ng(e,$h(t),.9,.85,.55,.09,4242+t*31),tg.set(n,r)),r}function ag(e,t,n,r,i,a){let o=rg(e,r),s=e.createBufferSource();s.buffer=o;let c=e.createGain();c.gain.setValueAtTime(i,n);let l=n+o.duration;a!==void 0&&n+a+.5<l&&(c.gain.setTargetAtTime(0,n+a,.07),l=n+a+.5),s.connect(c),c.connect(t),s.start(n),s.stop(l),eg(s,[s,c])}function og(e,t,n,r,i,a){let o=ig(e,r),s=e.createBufferSource();s.buffer=o,s.playbackRate.setValueAtTime(1.012,n),s.playbackRate.setTargetAtTime(1,n,.025);let c=e.createGain();c.gain.setValueAtTime(i,n);let l=n+o.duration;a!==void 0&&n+a+.3<l&&(c.gain.setTargetAtTime(0,n+a,.05),l=n+a+.3),s.connect(c),c.connect(t),s.start(n),s.stop(l),eg(s,[s,c])}function sg(e,t,n,r,i,a){let o=Uh(),s=$h(r),c=Math.min(.12,a*.4),l=.2,u=n+a+l+.02,d=e.createGain();d.gain.setValueAtTime(0,n),d.gain.linearRampToValueAtTime(i,n+c),d.gain.linearRampToValueAtTime(i*.8,n+Math.max(c+.01,a)),d.gain.linearRampToValueAtTime(0,n+a+l),d.connect(t);let f=e.createOscillator();f.type=`sine`,f.frequency.value=s;let p=e.createOscillator();p.type=`triangle`,p.frequency.value=s;let m=e.createGain();m.gain.value=.35,f.connect(d),p.connect(m),m.connect(d);let h=e.createOscillator();h.frequency.value=5.1;let g=e.createGain();g.gain.setValueAtTime(0,n),g.gain.linearRampToValueAtTime(0,n+Math.min(.35,a*.5)),g.gain.linearRampToValueAtTime(a>.6?18:8,n+a),h.connect(g);for(let e of[f,p])e.detune.setValueAtTime(-45,n),e.detune.linearRampToValueAtTime(0,n+.09),g.connect(e.detune);let _=[d,f,p,m,h,g];if(o){let t=e.createBufferSource();t.buffer=o,t.loop=!0;let r=e.createBiquadFilter();r.type=`bandpass`,r.frequency.value=s*1.5,r.Q.value=2.5;let i=e.createGain();i.gain.setValueAtTime(.5,n),i.gain.setTargetAtTime(.16,n+.06,.12),t.connect(r),r.connect(i),i.connect(d),t.start(n,Math.random()*1.5),t.stop(u),_.push(t,r,i)}for(let e of[f,p,h])e.start(n),e.stop(u);eg(f,_)}function cg(e,t,n,r,i,a,o=1){let s=Math.min(.8,a*.35),c=n+a+1+.05,l=e.createBiquadFilter();l.type=`lowpass`,l.Q.value=.7,l.frequency.setValueAtTime(450*o,n),l.frequency.linearRampToValueAtTime(1300*o,n+a*.5),l.frequency.linearRampToValueAtTime(650*o,n+a+1);let u=e.createGain();u.gain.setValueAtTime(0,n),u.gain.linearRampToValueAtTime(i,n+s),u.gain.setValueAtTime(i,n+a),u.gain.linearRampToValueAtTime(0,n+a+1);let d=e.createGain();d.gain.value=1.5/(r.length*2),d.connect(l),l.connect(u),u.connect(t);let f=[l,u,d],p=null;for(let t of r)for(let r of[-9,8]){let i=e.createOscillator();i.type=`sawtooth`,i.frequency.value=$h(t),i.detune.value=r,i.connect(d),i.start(n),i.stop(c),f.push(i),p||=i}p&&eg(p,f)}function lg(e,t,n,r,i,a=1.3){let o=$h(r),s=e.createOscillator();s.frequency.value=o;let c=e.createOscillator();c.frequency.value=o*3.5;let l=e.createGain();l.gain.setValueAtTime(o*1.6,n),l.gain.exponentialRampToValueAtTime(o*.02,n+a*.7),c.connect(l),l.connect(s.frequency);let u=e.createGain();u.gain.setValueAtTime(0,n),u.gain.linearRampToValueAtTime(i,n+.004),u.gain.exponentialRampToValueAtTime(5e-4,n+a),u.gain.linearRampToValueAtTime(0,n+a+.02),s.connect(u),u.connect(t);let d=n+a+.05;s.start(n),c.start(n),s.stop(d),c.stop(d),eg(s,[s,c,l,u])}var ug={odaiko:{f:50,dec:1,nType:`lowpass`,nf:700,nDec:.07,nAmt:.45},taiko:{f:86,dec:.45,nType:`lowpass`,nf:1300,nDec:.05,nAmt:.4},shime:{f:340,dec:.1,nType:`bandpass`,nf:2800,nDec:.06,nAmt:.75}};function dg(e,t,n,r,i){let a=ug[r],o=e.createOscillator();o.type=`sine`,o.frequency.setValueAtTime(a.f*2.4,n),o.frequency.exponentialRampToValueAtTime(a.f*1.05,n+.025),o.frequency.exponentialRampToValueAtTime(a.f*.85,n+a.dec);let s=e.createGain();s.gain.setValueAtTime(0,n),s.gain.linearRampToValueAtTime(i,n+.002),s.gain.exponentialRampToValueAtTime(5e-4,n+a.dec),s.gain.linearRampToValueAtTime(0,n+a.dec+.01),o.connect(s),s.connect(t);let c=n+a.dec+.03;o.start(n),o.stop(c);let l=[o,s],u=Uh();if(u){let r=e.createBufferSource();r.buffer=u;let o=e.createBiquadFilter();o.type=a.nType,o.frequency.value=a.nf,o.Q.value=.8;let s=e.createGain();s.gain.setValueAtTime(0,n),s.gain.linearRampToValueAtTime(i*a.nAmt,n+.001),s.gain.exponentialRampToValueAtTime(5e-4,n+a.nDec),s.gain.linearRampToValueAtTime(0,n+a.nDec+.01),r.connect(o),o.connect(s),s.connect(t),r.start(n,Math.random()*1.5),r.stop(n+a.nDec+.03),l.push(r,o,s)}eg(o,l)}function fg(e,t,n,r){let i=[],a=e.createGain();a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(r,n+.001),a.gain.exponentialRampToValueAtTime(5e-4,n+.22),a.gain.linearRampToValueAtTime(0,n+.23),a.connect(t),i.push(a);let o=null;for(let[t,r]of[[1,.5],[2.37,.3],[3.93,.2]]){let s=e.createOscillator();s.frequency.value=1250*t;let c=e.createGain();c.gain.value=r,s.connect(c),c.connect(a),s.start(n),s.stop(n+.25),i.push(s,c),o||=s}o&&eg(o,i)}function pg(e,t,n,r){let i=Uh();if(!i)return;let a=e.createBufferSource();a.buffer=i;let o=e.createBiquadFilter();o.type=`highpass`,o.frequency.value=6500;let s=e.createGain();s.gain.setValueAtTime(0,n),s.gain.linearRampToValueAtTime(r,n+.012),s.gain.exponentialRampToValueAtTime(5e-4,n+.075),s.gain.linearRampToValueAtTime(0,n+.08),a.connect(o),o.connect(s),s.connect(t),a.start(n,Math.random()*1.5),a.stop(n+.09),eg(a,[a,o,s])}var mg={hit:6,hit_ice:5,hit_star:5,hit_fire:5,swing:4,swing_heavy:3,dodge:3,step:3,ui_move:3,ui_ok:3,ui_back:3,ui_start:2,boom:4,boom_big:2,ult:2,roar:2,perfect:2,beam:3,charge:2,shield_break:3,fireball:4,enemy_wind:4,enemy_attack:4,victory:1},hg={step:[.05,`drop`],ui_move:[.03,`drop`],hit:[.03,`duck`],hit_ice:[.03,`duck`],hit_star:[.03,`duck`],hit_fire:[.03,`duck`],swing:[.03,`duck`],boom:[.04,`duck`],boom_big:[.06,`duck`]},gg=48,_g=class{c;v;t;p;noise;verb;constructor(e,t,n,r,i,a){this.c=e,this.v=t,this.t=n,this.p=r,this.noise=i,this.verb=a}get out(){return this.v.out}reg(e){return this.v.nodes.push(e),e}src(e,t,n){return this.reg(e),this.v.srcs.push(e),this.v.live++,e.start(t),e.stop(n),e}gain(e,t=1){let n=this.reg(this.c.createGain());return n.gain.value=t,e instanceof AudioParam,n.connect(e),n}filt(e,t,n,r){let i=this.reg(this.c.createBiquadFilter());return i.type=e,i.frequency.value=t,i.Q.value=n,i.connect(r),i}osc(e,t,n,r,i){let a=this.c.createOscillator();return a.type=e,a.frequency.value=t,a.connect(n),this.src(a,r,i)}noiseSrc(e,t,n,r=1){let i=this.c.createBufferSource();return i.buffer=this.noise,i.loop=!0,i.playbackRate.value=r,i.connect(e),this.reg(i),this.v.srcs.push(i),this.v.live++,i.start(t,Math.random()*1.5),i.stop(n),i}send(e){this.verb&&this.v.out.connect(this.gain(this.verb,e))}};function vg(e,t,n,r,i){let a=Math.max(1e-4,r);return e.setValueAtTime(0,t),e.linearRampToValueAtTime(a,t+n),e.exponentialRampToValueAtTime(a*.001,t+n+i),e.linearRampToValueAtTime(0,t+n+i+.01),t+n+i+.02}function yg(e,t,n,r,i){e.setValueAtTime(n,t),e.exponentialRampToValueAtTime(r,t+i)}function bg(e,t,n,r,i=.05){return e.setValueAtTime(1e-4,t),e.exponentialRampToValueAtTime(Math.max(2e-4,r),t+n),e.linearRampToValueAtTime(0,t+n+i),t+n+i+.02}function xg(e,t,n,r,i,a,o,s,c,l){let u=e.gain(t,0),d=e.filt(r,i,a,u);l&&yg(d.frequency,n,i,l,o+s);let f=vg(u.gain,n,o,c,s);e.noiseSrc(d,n,f)}function Sg(e,t,n,r=2500,i=.012){xg(e,e.out,t,`highpass`,r,.7,8e-4,i,n)}function Cg(e,t,n,r,i,a,o=`sine`){let s=e.gain(e.out,0),c=vg(s.gain,t,.002,i,a);yg(e.osc(o,n,s,t,c).frequency,t,n,r,a*.7)}function wg(e,t,n,r,i,a,o,s){let c=e.gain(e.out,0),l=e.filt(`bandpass`,n,o,c);l.frequency.setValueAtTime(n,t),l.frequency.exponentialRampToValueAtTime(r,t+a*.4),l.frequency.exponentialRampToValueAtTime(i,t+a),c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(s,t+a*.35),c.gain.exponentialRampToValueAtTime(s*.002,t+a),c.gain.linearRampToValueAtTime(0,t+a+.01),e.noiseSrc(l,t,t+a+.02)}function Tg(e,t,n,r,i=e.out){for(let[a,o,s]of r){let r=e.gain(i,0),c=vg(r.gain,t,.001,o,s);e.osc(`sine`,n*a,r,t,c)}}function Eg(e,t,n,r,i,a,o){let s=e.gain(e.out,0),c=vg(s.gain,t,.002,a,o),l=e.osc(`sine`,n,s,t,c),u=e.gain(l.frequency,n*i);u.gain.setValueAtTime(n*i,t),u.gain.exponentialRampToValueAtTime(n*i*.02,t+o*.8),e.osc(`sine`,n*r,u,t,c)}function Dg(e,t,n,r){let i=rg(e.c,n),a=e.c.createBufferSource();a.buffer=i,a.playbackRate.value=e.p,a.connect(e.gain(e.out,r)),e.src(a,t,t+i.duration/e.p)}function Og(e,t,n,r,i,a,o=8){let s=e.osc(t,n,r,i,a),c=e.osc(t,n,r,i,a);return s.detune.value=-o,c.detune.value=o,[s,c]}var kg={hit(e){let{t,p:n}=e;Sg(e,t,.4),Cg(e,t,190*n,55*n,.72,.16),xg(e,e.out,t,`bandpass`,1100*n,.9,.001,.09,.38)},hit_ice(e){let{t,p:n}=e;Sg(e,t,.4,3e3),Cg(e,t,170*n,60*n,.6,.12),xg(e,e.out,t,`highpass`,3500*n,.7,.001,.14,.3),xg(e,e.out,t,`bandpass`,6e3*n,3,.001,.25,.2),Tg(e,t,1568*n,[[1,.15,.6],[2.76,.09,.35],[5.4,.05,.2],[8.93,.03,.12]]),Tg(e,t+.015,2093*n,[[1,.07,.45],[2.76,.04,.25]]),e.send(.25)},hit_star(e){let{t,p:n}=e;Sg(e,t,.4),Cg(e,t,200*n,70*n,.55,.12),Eg(e,t,1760*n,3,1.5,.12,.5),Eg(e,t+.03,2637*n,1.5,2,.08,.4),xg(e,e.out,t,`highpass`,7e3,.7,.002,.2,.12),e.send(.3)},hit_fire(e){let{t,p:n}=e;Sg(e,t,.45),Cg(e,t,160*n,50*n,.8,.18),xg(e,e.out,t,`lowpass`,4e3*n,.8,.004,.3,.5,400*n),xg(e,e.out,t+.04,`highpass`,3e3,.7,.001,.025,.25),xg(e,e.out,t+.09,`highpass`,3500,.7,.001,.02,.18)},swing(e){let{t,p:n}=e;wg(e,t,500*n,3200*n,900*n,.16,1.4,.55),xg(e,e.out,t+.02,`highpass`,4500*n,.7,.03,.08,.1)},swing_heavy(e){let{t,p:n}=e;wg(e,t,250*n,2e3*n,500*n,.3,1.1,.7),wg(e,t+.03,1500*n,6e3*n,2e3*n,.22,2,.18);let r=e.gain(e.out,0);r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(.35,t+.08),r.gain.exponentialRampToValueAtTime(5e-4,t+.3),r.gain.linearRampToValueAtTime(0,t+.31),yg(e.osc(`sine`,95*n,r,t,t+.33).frequency,t,95*n,45*n,.3)},dodge(e){let{t,p:n}=e;wg(e,t,2600*n,1800*n,600*n,.2,1.2,.35),Cg(e,t,900*n,500*n,.06,.06)},perfect(e){let{t,p:n}=e,r=.42;for(let i of[1318.5,1975.5,2637,3951]){let a=e.gain(e.out,0),o=bg(a.gain,t,r,.055);Og(e,`sine`,i*n,a,t,o,6)}{let n=e.gain(e.out,0),i=e.filt(`highpass`,3e3,.7,n);e.noiseSrc(i,t,bg(n.gain,t,r,.18))}Eg(e,t+r,2637*n,2,.8,.09,.9);let i=e.gain(e.out,0);i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(.22,t+.3),i.gain.exponentialRampToValueAtTime(5e-4,t+1.6),i.gain.linearRampToValueAtTime(0,t+1.62);let a=e.filt(`lowpass`,500,1.2,i);for(let r of Og(e,`sawtooth`,98*n,a,t,t+1.65,10))yg(r.frequency,t,98*n,49*n,1.2);yg(e.osc(`sine`,49*n,i,t,t+1.65).frequency,t,49*n,36*n,1.2),e.send(.45)},swap(e){let{t,p:n}=e;Dg(e,t,81,.35),Dg(e,t+.06,88,.3),wg(e,t,800*n,4e3*n,2e3*n,.15,1.5,.25),e.send(.2)},ui_move(e){Dg(e,e.t,86,.28),e.send(.15)},ui_ok(e){Dg(e,e.t,81,.3),Dg(e,e.t+.07,88,.32),e.send(.2)},ui_back(e){Dg(e,e.t,86,.25),Dg(e,e.t+.06,79,.25),e.send(.15)},ui_start(e){let{t,p:n}=e;[62,69,74,76,81,83].forEach((n,r)=>Dg(e,t+r*.03,n,.24)),Eg(e,t+.16,1760*n,3.5,1.2,.08,1),Cg(e,t,80*n,50*n,.4,.4),e.send(.35)},boom(e){let{t,p:n}=e;Sg(e,t,.5,1500,.02),Cg(e,t,130*n,38*n,.85,.55),xg(e,e.out,t,`lowpass`,2500*n,.7,.003,.6,.5,250*n),xg(e,e.out,t,`bandpass`,600*n,.8,.003,.35,.3),e.send(.2)},boom_big(e){let{t,p:n}=e;Sg(e,t,.55,1200,.025),Cg(e,t,100*n,26*n,.85,1.1),Cg(e,t,60*n,30*n,.4,1.4),xg(e,e.out,t,`lowpass`,3e3*n,.7,.004,1.5,.55,150*n),xg(e,e.out,t,`bandpass`,400*n,.7,.004,.9,.35),xg(e,e.out,t+.05,`highpass`,2500,.7,.01,.8,.12),e.send(.35)},ice(e){let{t,p:n}=e;[2093,2637,3136,4186].forEach((r,i)=>Tg(e,t+i*.035,r*n,[[1,.09,.45],[2.76,.03,.2]])),xg(e,e.out,t,`highpass`,5e3,.7,.05,.35,.18),xg(e,e.out,t,`bandpass`,3e3*n,4,.001,.05,.2),e.send(.35)},star(e){let{t,p:n}=e;[1760,2349.3,1975.5,2637].forEach((r,i)=>Eg(e,t+i*.045,r*n,3.01,1.2,.08,.6)),xg(e,e.out,t,`highpass`,8e3,.7,.01,.3,.1),e.send(.4)},beam(e){let{t,p:n}=e,r=.55,i=e.gain(e.out,0);i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(1,t+.03),i.gain.linearRampToValueAtTime(.75,t+r*.6),i.gain.linearRampToValueAtTime(0,t+r);let a=e.filt(`bandpass`,800*n,2,e.gain(i,.16));a.frequency.setValueAtTime(800*n,t),a.frequency.exponentialRampToValueAtTime(2400*n,t+.12),a.frequency.exponentialRampToValueAtTime(1400*n,t+r),Og(e,`sawtooth`,220*n,a,t,t+r+.02,12),e.osc(`square`,440*n,a,t,t+r+.02);let o=e.osc(`sine`,880*n,e.gain(i,.08),t,t+r+.02),s=e.gain(o.frequency,25*n);e.osc(`sine`,30,s,t,t+r+.02),e.noiseSrc(e.filt(`highpass`,3e3,.7,e.gain(i,.12)),t,t+r+.02),e.send(.2)},charge(e){let{t,p:n}=e,r=.7,i=e.gain(e.out,0);i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(1,t+.6),i.gain.linearRampToValueAtTime(0,t+r),yg(e.osc(`sine`,330*n,e.gain(i,.14),t,t+r+.02).frequency,t,330*n,990*n,.65),yg(e.osc(`triangle`,495*n,e.gain(i,.05),t,t+r+.02).frequency,t,495*n,1485*n,.65);let a=e.filt(`bandpass`,600*n,5,e.gain(i,.3));yg(a.frequency,t,600*n,4e3*n,r),e.noiseSrc(a,t,t+r+.02),e.send(.2)},charge_ready(e){let{t,p:n}=e;Tg(e,t,2093*n,[[1,.18,.8],[2,.08,.5],[3.01,.06,.35],[4.2,.04,.25]]),Eg(e,t+.02,3136*n,2,.8,.06,.4),e.send(.35)},sheathe(e){let{t,p:n}=e;{let r=e.gain(e.out,0);r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(.12,t+.08),r.gain.linearRampToValueAtTime(0,t+.13);let i=e.filt(`bandpass`,2500*n,3,r);yg(i.frequency,t,2500*n,5e3*n,.13),e.noiseSrc(i,t,t+.14)}let r=t+.13;Sg(e,r,.45,3e3,.008),Cg(e,r,300*n,150*n,.15,.05),Tg(e,r,2400*n,[[1,.06,.7],[1.49,.05,.55],[2.13,.04,.45],[2.9,.025,.3]]),e.send(.2)},blink(e){let{t,p:n}=e;wg(e,t,900*n,6500*n,3e3*n,.1,3,.4);let r=e.gain(e.out,0),i=vg(r.gain,t,.005,.08,.08);yg(e.osc(`sine`,700*n,r,t,i).frequency,t,700*n,2800*n,.08),e.send(.15)},ult(e){let{t,p:n}=e,r=.75,i=e.gain(e.out,0);bg(i.gain,t,r,.12,.04);let a=e.filt(`lowpass`,300,3,i);yg(a.frequency,t,300,5e3,r);for(let i of[146.8,220,293.7])for(let o of Og(e,`sawtooth`,i*n,a,t,t+r+.06,10))yg(o.frequency,t,i*n*.75,i*n,r);{let n=e.gain(e.out,0),i=e.filt(`highpass`,800,.7,n);yg(i.frequency,t,800,6e3,r),e.noiseSrc(i,t,bg(n.gain,t,r,.25,.04))}let o=t+r;Sg(e,o,.5,1500,.02),Cg(e,o,120*n,35*n,.75,.8);let s=e.gain(e.out,0),c=vg(s.gain,o,.005,1,1.4),l=e.filt(`lowpass`,6e3,.8,s);yg(l.frequency,o,6e3,1200,1.2);for(let t of[293.7,440,587.3,659.3,880])e.osc(`sawtooth`,t*n,e.gain(l,.05),o,c),e.osc(`triangle`,t*n*1.003,e.gain(l,.04),o,c);Eg(e,o,1760*n,3.5,1.2,.08,1.5),Eg(e,o+.02,2637*n,3.5,1.2,.06,1.3),xg(e,e.out,o,`highpass`,4e3,.7,.002,1,.25),e.send(.45)},enemy_wind(e){let{t,p:n}=e,r=.4,i=e.gain(e.out,0);i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(1,t+.3),i.gain.linearRampToValueAtTime(0,t+r);let a=e.filt(`bandpass`,300*n,2,e.gain(i,.35));yg(a.frequency,t,300*n,1400*n,r),e.noiseSrc(a,t,t+r+.02);for(let a of[180,190])yg(e.osc(`sine`,a*n,e.gain(i,.08),t,t+r+.02).frequency,t,a*n,a*2*n,r)},enemy_attack(e){let{t,p:n}=e;wg(e,t,1800*n,1200*n,500*n,.2,1,.45),Cg(e,t+.05,110*n,45*n,.6,.2)},fireball(e){let{t,p:n}=e,r=.6,i=e.gain(e.out,0);i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(1,t+.04),i.gain.exponentialRampToValueAtTime(.002,t+r),i.gain.linearRampToValueAtTime(0,t+r+.01);let a=e.gain(i,.75);e.osc(`square`,18,e.gain(a.gain,.25),t,t+r+.02);let o=e.filt(`lowpass`,900*n,.8,e.gain(a,.45));o.frequency.setValueAtTime(900*n,t),o.frequency.exponentialRampToValueAtTime(2500*n,t+.12),o.frequency.exponentialRampToValueAtTime(700*n,t+r),e.noiseSrc(o,t,t+r+.02),e.noiseSrc(e.filt(`highpass`,3500,.7,e.gain(a,.12)),t,t+r+.02),Cg(e,t,160*n,70*n,.25,.4)},hurt(e){let{t,p:n}=e;Cg(e,t,150*n,55*n,.8,.18),xg(e,e.out,t,`lowpass`,700*n,.7,.001,.12,.45);let r=e.gain(e.out,0),i=vg(r.gain,t,.003,.08,.12);yg(e.osc(`square`,240*n,e.filt(`lowpass`,900,.7,r),t,i).frequency,t,240*n,120*n,.12)},shield_break(e){let{t,p:n}=e;Sg(e,t,.5,2e3),Cg(e,t,200*n,60*n,.5,.15);for(let r=0;r<10;r++){let r=(2200+Math.random()*5300)*n,i=e.gain(e.out,0),a=t+Math.random()*.09,o=vg(i.gain,a,.001,.04+Math.random()*.03,.08+Math.random()*.22);e.osc(`sine`,r,i,a,o)}xg(e,e.out,t,`highpass`,4e3,.7,.001,.45,.3),xg(e,e.out,t,`bandpass`,7e3,2,.001,.2,.2),e.send(.3)},roar(e){let{t,p:n}=e,r=1.6,i=e.gain(e.out,0);i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(.5,t+.18),i.gain.setValueAtTime(.5,t+r-.5),i.gain.linearRampToValueAtTime(0,t+r);let a=e.gain(i,.65);e.osc(`sine`,11,e.gain(a.gain,.35),t,t+r+.02);let o=e.filt(`lowpass`,250,4,a);o.frequency.setValueAtTime(250,t),o.frequency.exponentialRampToValueAtTime(1300,t+.35),o.frequency.exponentialRampToValueAtTime(500,t+r);let s=e.gain(o,.3);for(let i of[72,73.3,70.6]){let a=e.osc(`sawtooth`,i*n*.85,s,t,t+r+.02);a.frequency.setValueAtTime(i*n*.85,t),a.frequency.exponentialRampToValueAtTime(i*n*1.05,t+.4),a.frequency.exponentialRampToValueAtTime(i*n*.8,t+r)}e.osc(`square`,36*n,e.gain(o,.15),t,t+r+.02),e.noiseSrc(e.filt(`bandpass`,500,.8,e.gain(o,.5)),t,t+r+.02),e.send(.3)},barrier(e){let{t,p:n}=e,r=e.gain(e.out,0);r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(1,t+.12),r.gain.exponentialRampToValueAtTime(.001,t+1.1),r.gain.linearRampToValueAtTime(0,t+1.12);let i=e.gain(r,.6);e.osc(`sine`,9,e.gain(i.gain,.4),t,t+1.15);for(let r of[880,1318.5,1760,2217.5])e.osc(`sine`,r*n,e.gain(i,.06),t,t+1.15);{let n=e.gain(e.out,0);n.gain.setValueAtTime(0,t),n.gain.linearRampToValueAtTime(.08,t+.15),n.gain.exponentialRampToValueAtTime(5e-4,t+.75),n.gain.linearRampToValueAtTime(0,t+.76),e.noiseSrc(e.filt(`highpass`,6e3,.7,n),t,t+.78)}Eg(e,t,3520*n,1.5,1,.05,.8),e.send(.5)},victory(e){let{t,p:n}=e,r=[74,76,81,83,86];r.forEach((r,i)=>{Dg(e,t+i*.09,r,.3),Eg(e,t+i*.09,440*2**((r+12-69)/12)*n,3.5,.8,.035,.5)});let i=t+r.length*.09;Dg(e,i,62,.3),Dg(e,i+.01,93,.25),Eg(e,i,2349.3*n,3.5,1,.08,1.5),e.send(.4)},step(e){let{t,p:n}=e;xg(e,e.out,t,`bandpass`,1400*n,1.2,.001,.035,.5),Cg(e,t,110*n,70*n,.25,.05)}};function Ag(e,t,n,r){let i=new Map,a=new Map,o=0;for(let t of[62,69,74,76,79,81,83,86,88,93])rg(e,t);let s=e=>{let t=i.get(e.name);if(!t)return;let n=t.indexOf(e);n>=0&&t.splice(n,1)},c=e=>{if(!e.dead){e.dead=!0,o--,s(e);for(let t of e.nodes)try{t.disconnect()}catch{}}},l=t=>{s(t);let n=e.currentTime,r=t.out.gain;r.cancelScheduledValues(n),r.setValueAtTime(r.value,n),r.linearRampToValueAtTime(0,n+.02);for(let e of t.srcs)try{e.stop(n+.03)}catch{}};return{play(s,u){let d=kg[s];if(!d||e.state!==`running`)return;let f=e.currentTime,p=Math.max(0,Math.min(2,u?.vol??1)),m=Math.max(.25,Math.min(4,u?.pitch??1));if(p<=.001)return;let h=hg[s],g=a.get(s)??-1;if(h&&f-g<h[0]){if(h[1]===`drop`)return;p*=.55}if(o>=gg)return;a.set(s,f);let _=i.get(s);_||(_=[],i.set(s,_));let v=mg[s]??6;for(;_.length>=v;)l(_[0]);let y=e.createGain();y.gain.value=p;let b={name:s,out:y,srcs:[],nodes:[y],live:0,dead:!1},x=u?.pan??0;if(x&&e.createStereoPanner){let n=e.createStereoPanner();n.pan.value=Math.max(-1,Math.min(1,x)),y.connect(n),n.connect(t),b.nodes.push(n)}else y.connect(t);o++,_.push(b);let S=new _g(e,b,f+.005,m,r,n);try{d(S)}catch(e){console.warn(`[sfx]`,s,e)}if(b.srcs.length===0)c(b);else for(let e of b.srcs)e.onended=()=>{b.live--,b.live<=0&&c(b)}}}}var jg=!1;function Mg(){let e=qh();if(!e||jg)return;let t=Bh(),n=Uh();t&&n&&(jg=!0,Zh(Ag(e,t,Hh(),n)))}function Ng(){let{c:e,g:t}=up(1024);t.translate(512,512),t.strokeStyle=`rgba(255,255,255,0.95)`,t.shadowColor=`white`,t.shadowBlur=12;for(let[e,n]of[[490,6],[460,2],[330,4],[300,2],[160,3]])t.lineWidth=n,t.beginPath(),t.arc(0,0,e,0,nd),t.stroke();t.lineWidth=3;for(let e=0;e<8;e++){let n=e/8*nd;t.beginPath(),t.moveTo(Math.cos(n)*300,Math.sin(n)*300),t.lineTo(Math.cos(n+3*nd/8)*300,Math.sin(n+3*nd/8)*300),t.stroke()}t.font=`bold 44px serif`,t.fillStyle=`white`,t.textAlign=`center`;for(let e=0;e<24;e++){let n=e/24*nd;t.save(),t.rotate(n),t.fillText(`星霜月雪桜竹風雷光影天地`[e%12],0,-395),t.restore()}return dp(e,!1)}var Pg=class{engine;scene=new Yn;camera=new go(32,16/9,.1,500);light;fx=new Mp;slots=[];lead=`rin`;mode=`title`;t=0;rune;camPos=new z(0,2.2,9);camLook=new z(0,1.1,0);constructor(e){this.engine=e,this.light=new td(this.scene,1024,5),this.light.apply({lightDir:new z(-.4,.75,.6),lightColor:0xf4ecff,sky:6974128,ground:2760768,ambient:.38,shade:0x9a92d4,skinShade:0xeab0c0,rim:0xa8d8ff,rimStrength:.85,fog:4864120,fogNear:16,fogFar:75},this.scene),this.light.follow(new z),this.scene.add(this.fx.group),this.buildEnv();let t=Ng();this.rune=new pi(new la(2.6,64).rotateX(-Math.PI/2),new ti({map:t,color:new B(0x9fc8ff).multiplyScalar(1.3),transparent:!0,blending:2,depthWrite:!1})),this.rune.position.y=.32,this.scene.add(this.rune);let n=(e,t,n)=>{let r=t(),i=new Ad(r.rig,r.faceMat);return i.register(n),i.play(`idle`,{fade:0,at:H(0,2)}),this.scene.add(r.root),{id:e,model:r,anim:i,x:0,z:0,yaw:0}};this.slots.push(n(`rin`,Cf,Wf)),this.slots.push(n(`ruri`,Yf,lp)),this.setLead(`rin`,!1);for(let e of this.slots)e.model.root.position.set(e.x,.3,e.z),e.model.root.updateMatrixWorld(!0),e.model.springs.reset()}sky;buildEnv(){let e=new z(.35,.42,-1).normalize();this.sky=new Fp({zenith:526372,mid:2760546,midHeight:.24,horizon:6965900,below:2366532,glow:{dir:e,color:9072840,strength:.6,spread:3,height:.2},moon:{dir:e,size:.06,color:0xfff1e2,intensity:1.25,glow:0x9d8ee8,glowSize:.32,glowStrength:.4,detail:1},stars:{density:1.2,brightness:1.5,color:0xeef0ff},clouds:{color:9273548,shade:2893408,rim:0xe6deff,cover:.5,scale:.5,speed:.006,opacity:.9,band:.7}}),this.scene.add(this.sky.mesh),this.scene.add(fm({r0:70,r1:120,height:34,base:-6,seed:11,lit:6971048,shade:4207994,haze:3812458,hazeAmt:.45,footHaze:.7,rim:9075408,scale:50}));let t=[0,1].map(e=>{let t=new Bd;return im(t,410+e*23,{h:6.8,spread:3.4}),t.build(!1)}),n=[[-7.5,-9,1,0],[6.5,-10,1.1,1],[-12,-4,.95,1],[11,-5,1,0],[-3,-15,1.2,1],[3.5,-16,1,0],[-16,-12,1.1,0],[15,-13,1.05,1]],r=Jp({wind:1});t.forEach((e,t)=>{let i=n.filter(e=>e[3]===t).map(e=>Gp(e[0],0,e[1],H(0,nd),e[2]));this.scene.add(qp(e,r,i,{outline:2,cast:!0}))});let i=Tu(new ua(3.2,3.5,.3,64,1),yu({color:4867174}),2);i.position.y=.15,i.receiveShadow=!0,this.scene.add(i);let a=Tu(new ua(3,3,.04,64),yu({color:6972048}),!1);a.position.y=.31,a.receiveShadow=!0,this.scene.add(a);let o=Tu(new la(60,48).rotateX(-Math.PI/2),yu({color:1841204}),!1);o.receiveShadow=!0,this.scene.add(o);let s=yu({color:0xa82a3a});for(let e of[-1,1])for(let t of[-6]){let n=Tu(new ua(.18,.2,5,12),s,2.2);n.position.set(e*3.2,2.5,t),this.scene.add(n)}let c=Tu(new sa(8.2,.35,.45),yu({color:2366508}),2.2);c.position.set(0,5.1,-6),this.scene.add(c);let l=Tu(new sa(7.2,.22,.3),s,2.2);l.position.set(0,4.4,-6),this.scene.add(l)}setLead(e,t=!0){this.lead=e;for(let n of this.slots){let r=n.id===e;n.x=r?0:-1.1,n.z=r?.55:-.9,n.yaw=r?.12:.5,r&&t&&n.anim.play(`win`,{fade:.2})}}update(e,t){let n=t;this.t+=n,this.sky.update(this.t,this.camera),this.rune.rotation.y+=n*.12;for(let e of this.slots){let t=e.model.root;t.position.x=cd(t.position.x,e.x,5,n),t.position.z=cd(t.position.z,e.z,5,n),t.rotation.y=cd(t.rotation.y,e.yaw,5,n),e.anim.finished&&e.anim.clip?.name===`win`&&e.anim.play(`idle`,{fade:.5}),e.anim.update(n),e.anim.apply(),t.updateMatrixWorld(!0),e.model.springs.update(n),e.id===`ruri`&&e.model.props&&(e.model.props[0].rotation.z+=n*.6,e.model.props.slice(1).forEach((e,t)=>{let r=this.t*1.2+t/3*nd;e.position.set(Math.cos(r)*.6,1.48+Math.sin(this.t*2+t)*.08,Math.sin(r)*.6),e.rotation.y+=n*3}))}if(Math.random()<.5&&this.fx.pa({pos:new z(H(-8,8),H(4,7),H(-6,3)),vel:new z(H(.2,.6),H(-.6,-.3),H(-.1,.2)),life:9,size:H(.07,.12),color:0xffc8dc,alpha:.9,alpha1:.6,tex:G.petal,rotVel:H(-3,3),fadeIn:.1,clock:`r`}),Math.random()<.35){let e=H(0,nd),t=H(.5,2.8);this.fx.p({pos:new z(Math.cos(e)*t,.35,Math.sin(e)*t),vel:new z(0,H(.3,.8),0),life:2.5,size:H(.03,.07),size1:0,color:0xa8d0ff,alpha:.9,alpha1:0,tex:G.star,clock:`r`})}this.fx.update(n,n,n);let r=this.mode===`title`?new z(Math.sin(this.t*.08)*2.2,1.9,7.6):new z(.55,1.4,6.2),i=this.mode===`title`?new z(0,1.35,0):new z(.75,1,0);this.camPos.lerp(r,1-Math.exp(-2.5*n)),this.camLook.lerp(i,1-Math.exp(-2.5*n)),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook)}},Fg={normal:{fill:[`#ffffff`,`#d8e6ff`],stroke:`#1a1830`,size:26},crit:{fill:[`#fff6c8`,`#ffb43c`],stroke:`#3a1a08`,size:36},ice:{fill:[`#ffffff`,`#8fe0ff`],stroke:`#0b2a4a`,size:30},star:{fill:[`#fff8ff`,`#c7a6ff`],stroke:`#26104a`,size:30},hurt:{fill:[`#ffd0d0`,`#ff4a5a`],stroke:`#3a0810`,size:28},text:{fill:[`#ffffff`,`#ffe9a6`],stroke:`#2a1a40`,size:24}},Ig=class{canvas;g;items=[];v=new z;dpr=1;constructor(e){this.canvas=e,this.g=e.getContext(`2d`),this.resize(),window.addEventListener(`resize`,()=>this.resize())}resize(){this.dpr=Math.min(window.devicePixelRatio||1,2),this.canvas.width=window.innerWidth*this.dpr,this.canvas.height=window.innerHeight*this.dpr}spawn(e,t,n=`normal`){this.items.length>80&&this.items.shift(),this.items.push({pos:e.clone(),text:typeof t==`number`?String(Math.round(t)):t,style:n,t:0,dur:n===`text`?1.2:.9,dx:(Math.random()-.5)*40,scale:1})}draw(e,t){let n=this.g,r=this.canvas.width,i=this.canvas.height;n.clearRect(0,0,r,i),n.textAlign=`center`,n.textBaseline=`middle`;for(let a=this.items.length-1;a>=0;a--){let o=this.items[a];if(o.t+=t,o.t>=o.dur){this.items.splice(a,1);continue}if(this.v.copy(o.pos),this.v.y+=o.t*.6,this.v.project(e),this.v.z>1)continue;let s=o.t/o.dur,c=(this.v.x*.5+.5)*r+o.dx*this.dpr*s,l=(-this.v.y*.5+.5)*i,u=Fg[o.style],d=s<.12?1.6-s/.12*.6:1,f=u.size*d*this.dpr;n.globalAlpha=s>.7?1-(s-.7)/.3:1,n.font=`italic 900 ${f}px 'Avenir Next', 'Helvetica Neue', 'PingFang SC', sans-serif`,n.lineWidth=f*.16,n.strokeStyle=u.stroke,n.lineJoin=`round`,n.strokeText(o.text,c,l);let p=n.createLinearGradient(0,l-f/2,0,l+f/2);p.addColorStop(0,u.fill[0]),p.addColorStop(1,u.fill[1]),n.fillStyle=p,n.fillText(o.text,c,l)}n.globalAlpha=1}clear(){this.items=[],this.g.clearRect(0,0,this.canvas.width,this.canvas.height)}},Lg=class{cam;yaw=Math.PI;pitch=.2;dist=4.7;baseFov=50;fovKick=0;focus=new z;smoothFocus=new z;shakeAmt=0;shakeT=0;lockTarget=null;lastManual=0;cine=null;cineT=0;cineBlend=0;cinePos=new z;cineLook=new z;arenaCenter=null;arenaRadius=0;sensitivity=.0026;zoom=1;constructor(e){this.cam=e}snap(e,t){this.focus.copy(e),this.smoothFocus.copy(e),t!==void 0&&(this.yaw=t),this.update(0,0,0,0)}shake(e){this.shakeAmt=Math.max(this.shakeAmt,e)}punch(e){this.fovKick=Math.max(this.fovKick,e)}startCine(e){if(this.cine=e,this.cineT=0,this.cineBlend<=.001){this.cinePos.copy(this.cam.position);let e=new z;this.cam.getWorldDirection(e),this.cineLook.copy(this.cam.position).addScaledVector(e,5)}}endCine(){this.cine=null}forward(e=new z){return e.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}right(e=new z){return e.set(-Math.cos(this.yaw),0,Math.sin(this.yaw)).multiplyScalar(-1)}update(e,t,n,r,i=0){if(t||n||r||i?this.lastManual=0:this.lastManual+=e,this.yaw-=t*this.sensitivity+r*e*2.2,this.pitch=rd(this.pitch+n*this.sensitivity*.8+i*e*1.6,-.15,1.05),this.lockTarget&&this.lastManual>.8){let t=this.lockTarget.x-this.focus.x,n=this.lockTarget.z-this.focus.z;if(Math.hypot(t,n)>1.5){let r=Math.atan2(-t,-n),i=ud(r-this.yaw);Math.abs(i)>.5&&(this.yaw=ld(this.yaw,r-Math.sign(i)*.5,1.2,e))}}this.smoothFocus.x=cd(this.smoothFocus.x,this.focus.x,9,e),this.smoothFocus.y=cd(this.smoothFocus.y,this.focus.y,6,e),this.smoothFocus.z=cd(this.smoothFocus.z,this.focus.z,9,e),e===0&&this.smoothFocus.copy(this.focus);let a=this.dist*this.zoom,o=Math.cos(this.pitch),s=Math.sin(this.pitch),c=new z(this.smoothFocus.x+Math.sin(this.yaw)*o*a,this.smoothFocus.y+s*a+.35,this.smoothFocus.z+Math.cos(this.yaw)*o*a);c.y<.35&&(c.y=.35);let l=this.smoothFocus.clone().add(new z(0,.25,0)),u=+!!this.cine;if(this.cineBlend=cd(this.cineBlend,u,this.cine?this.cine.blend??6:4,e),this.cine&&(this.cineT+=e,this.cinePos.lerp(this.cine.pos,1-Math.exp(-(this.cine.blend??6)*e)),this.cineLook.lerp(this.cine.look,1-Math.exp(-(this.cine.blend??6)*e)),this.cineT>=this.cine.dur&&(this.cine=null)),this.cineBlend>.001&&(c.lerp(this.cinePos,this.cineBlend),l.lerp(this.cineLook,this.cineBlend)),this.shakeT+=e*60,this.shakeAmt>.001){let t=this.shakeAmt;c.x+=(Math.sin(this.shakeT*1.7)+Math.sin(this.shakeT*3.1))*t*.5,c.y+=(Math.sin(this.shakeT*2.3)+Math.cos(this.shakeT*4.7))*t*.5,l.x+=Math.sin(this.shakeT*2.9)*t*.3,this.shakeAmt=cd(this.shakeAmt,0,7,e)}this.cam.position.copy(c),this.cam.lookAt(l),this.fovKick=cd(this.fovKick,0,6,e);let d=(this.cine?.fov??this.baseFov)*this.cineBlend+this.baseFov*(1-this.cineBlend)+this.fovKick;Math.abs(this.cam.fov-d)>.01&&(this.cam.fov=d,this.cam.updateProjectionMatrix())}},Rg=class{input;post;scene=new Yn;camera=new go(52,16/9,.1,400);cam;fx=new Mp;nums;team;enemies=[];projectiles=[];combo=0;comboTimer=0;maxCombo=0;dmgTaken=0;elapsed=0;kills=0;arenaCenter=new z;arenaRadius=40;barrierOn=!1;walk=null;colliders=[];hooks={};tokens=new Set;maxTokens=2;groundAt=()=>0;updaters=[];dimmer=0;constructor(e,t,n){this.input=e,this.post=n,this.cam=new Lg(this.camera),this.nums=new Ig(t),this.scene.add(this.fx.group)}get player(){return this.team.active}addUpdater(e){this.updaters.push(e)}aliveEnemies(){return this.enemies.filter(e=>e.alive&&e.targetable)}inSector(e,t,n,r,i=this.aliveEnemies()){return i.filter(i=>{let a=fd(e,i.pos)-i.radius;if(a>n)return!1;if(a<.6)return!0;let o=Math.atan2(i.pos.x-e.x,i.pos.z-e.z);return Math.abs(ud(o-t))<=r+Math.atan2(i.radius,Math.max(a,.1))})}inCircle(e,t,n=this.aliveEnemies()){return n.filter(n=>fd(e,n.pos)-n.radius<=t)}inCapsule(e,t,n,r=this.aliveEnemies()){let i=new z(t.x-e.x,0,t.z-e.z),a=i.lengthSq();return r.filter(t=>{let r=a>0?((t.pos.x-e.x)*i.x+(t.pos.z-e.z)*i.z)/a:0;r=Math.max(0,Math.min(1,r));let o=e.x+i.x*r,s=e.z+i.z*r;return Math.hypot(t.pos.x-o,t.pos.z-s)<=n+t.radius})}nearestEnemy(e,t=30,n,r=this.aliveEnemies()){let i=null,a=1/0;for(let o of r){let r=fd(e,o.pos);if(r>t)continue;let s=r;n&&n.lengthSq()>.01&&(s=r*(1.6-new z(o.pos.x-e.x,0,o.pos.z-e.z).normalize().dot(n)*.8)),o.isBoss&&(s*=.8),s<a&&(a=s,i=o)}return i}hitEnemies(e,t,n,r){let i=0;for(let a of t){let t=n.crit??Math.random()<.18,o={...n,crit:t,dmg:Math.round(n.dmg*(t?1.6:1)*H(.94,1.06))};if(a.takeHit(o,e,r)!==`hit`)continue;i++;let s=a.center,c=e?e.center:s.clone().add(new z(0,0,-1)),l=s.clone().sub(c).setY(0).normalize(),u=r??s.clone().addScaledVector(l,-a.radius*.6).add(new z(H(-.15,.15),H(-.2,.25),0));if(this.fx.hitSpark(u,l,n.color??0x9fe4ff,!!n.heavySpark||!!t),!n.noNumber){let e=t?`crit`:n.element===`ice`?`ice`:n.element===`star`?`star`:`normal`;this.nums.spawn(s.clone().add(new z(H(-.3,.3),.5,0)),a.lastDamage,e)}n.dot||(this.combo++,this.comboTimer=3.2,this.maxCombo=Math.max(this.maxCombo,this.combo)),e&&(this.team.addSp(n.sp??1.2),e.onDealHit(a,o))}return i>0&&(n.stop&&Ou.addHitstop(n.stop),n.shake&&this.cam.shake(n.shake),Q.hit(n.element??`phys`,!!n.heavySpark)),i}hitPlayer(e,t,n){let r=this.team.active;if(!r||!r.alive||r.state===`out`)return`none`;let i=t(r.pos),a=r.dodgeWindow>0&&t(r.dodgeOrigin);return!i&&!a?`none`:r.invuln>0||a?r.dodgeWindow>0?(r.onPerfectDodge(e),`dodged`):i?`immune`:`none`:r.takeHit(n,e)}requestToken(e){if(this.tokens.has(e))return!0;for(let e of[...this.tokens])e.alive||this.tokens.delete(e);return this.tokens.size<this.maxTokens&&(this.tokens.add(e),!0)}releaseToken(e){this.tokens.delete(e)}addEnemy(e){e.world=this,this.enemies.push(e),this.scene.add(e.root),e.onSpawn()}resolve(){let e=[...this.enemies.filter(e=>e.alive&&e.solid),...this.team.members.filter(e=>e.alive&&e.state!==`out`)];for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++){let r=e[t],i=e[n],a=i.pos.x-r.pos.x,o=i.pos.z-r.pos.z,s=Math.hypot(a,o),c=r.radius+i.radius;if(s<c&&s>1e-4){let e=(c-s)/s,t=i.mass/(r.mass+i.mass),n=r.mass/(r.mass+i.mass),l=r.side===`player`&&r.invuln>0?0:1,u=i.side===`player`&&i.invuln>0?0:1;r.pos.x-=a*e*t*l,r.pos.z-=o*e*t*l,i.pos.x+=a*e*n*u,i.pos.z+=o*e*n*u}}for(let t of e){for(let e of this.colliders){let n=t.pos.x-e.x,r=t.pos.z-e.z,i=Math.hypot(n,r),a=e.r+t.radius;i<a&&i>1e-4&&(t.pos.x=e.x+n/i*a,t.pos.z=e.z+r/i*a)}if(this.barrierOn||!this.walk){let e=t.pos.x-this.arenaCenter.x,n=t.pos.z-this.arenaCenter.z,r=Math.hypot(e,n),i=this.arenaRadius-t.radius;r>i&&(t.pos.x=this.arenaCenter.x+e/r*i,t.pos.z=this.arenaCenter.z+n/r*i)}this.walk&&this.walk(t.pos,t.radius),t.pos.y=this.groundAt(t.pos.x,t.pos.z)}}update(e,t){let n=t*Ou.player;this.elapsed+=n,this.comboTimer>0&&(this.comboTimer-=n,this.comboTimer<=0&&(this.combo=0)),this.team.update(n,e);for(let t of this.enemies)t.update(e);for(let t=this.projectiles.length-1;t>=0;t--){let r=this.projectiles[t];r.update(r.owner===`player`?n:e),r.alive||(r.dispose(),this.projectiles.splice(t,1))}this.resolve();for(let e of this.enemies)e.syncVisual();this.team.syncVisual();for(let e=this.enemies.length-1;e>=0;e--){let t=this.enemies[e];!t.alive&&t.removeMe&&(this.scene.remove(t.root),this.enemies.splice(e,1))}for(let n of this.updaters)n(e,t);this.fx.update(n,e,t);let r=this.team.active,i=r.pos.clone();i.y+=1.15+r.air*.6,this.cam.focus.copy(i);let a=this.nearestEnemy(r.pos,14,r.facing());this.cam.lockTarget=a?a.pos:null;let o=this.input.lookAxis();this.cam.update(t,this.input.mouseDX,this.input.mouseDY,o.x,o.y);let s=this.camera.position;for(let e of this.enemies){if(e.isBoss)continue;let n=e.center,r=Math.hypot(n.x-s.x,n.y-s.y,n.z-s.z),i=r<2.6?Math.min(.7,(2.6-r)*.6+.3):0;if(Math.abs(e.dither-i)>.01){e.dither+=(i-e.dither)*Math.min(1,t*10);for(let t of e.mats.toon)t.uniforms.uDither.value=e.dither;for(let t of e.mats.outline)t.uniforms.uDither.value=e.dither}}this.post.u.uWitch.value=Ou.witchFx,this.post.u.uRadial.value*=Math.exp(-t*8),this.post.u.uCA.value*=Math.exp(-t*6),this.post.u.uFlash.value*=Math.exp(-t*10),this.invertT>0&&(this.invertT-=t,this.invertT<=0&&(this.post.u.uInvert.value=0));let c=this.dimmer,l=this.post.u.uExposure.value;this.post.u.uExposure.value=l+(1-c*.55-l)*Math.min(1,t*6)}impact(e){this.cam.shake(.05*e),this.post.u.uCA.value=Math.max(this.post.u.uCA.value,.004*e)}radial(e,t){if(this.post.u.uRadial.value=Math.max(this.post.u.uRadial.value,e),t){let e=t.clone().project(this.camera);this.post.u.uCenter.value.set(e.x*.5+.5,e.y*.5+.5)}else this.post.u.uCenter.value.set(.5,.5)}impactFrame(){this.post.u.uInvert.value=1,this.invertT=.05}invertT=0;screenFlash(e,t=0xffffff){this.post.u.uFlash.value=Math.max(this.post.u.uFlash.value,e),this.post.u.uFlashColor.value.set(t)}dispose(){this.fx.clear(),this.nums.clear();for(let e of this.projectiles)e.dispose();let e=new Set,t=new Set;this.scene.traverse(t=>{let n=t;n.geometry&&n.geometry.dispose?.();let r=Array.isArray(n.material)?n.material:n.material?[n.material]:[];for(let t of r)e.add(t)});for(let n of e){let e=n.uniforms;if(e)for(let n in e)e[n].value&&e[n].value.isTexture&&t.add(e[n].value);let r=n;r.map&&t.add(r.map),n.dispose()}for(let e of t)e.dispose()}},zg=class{world;members;idx=0;sp=30;spMax=100;swapCd=0;swapCdMax=2.2;qte=0;constructor(e,t){this.world=e,this.members=t;for(let e of t)e.team=this;for(let e=0;e<t.length;e++)t[e].setOut(e!==this.idx);e.team=this}get active(){return this.members[this.idx]}get bench(){return this.members[1-this.idx]}addSp(e){this.sp=Math.min(this.spMax,this.sp+e)}markQte(e){this.bench&&this.bench.alive&&(this.qte=3)}canSwap(){return this.swapCd<=0&&this.bench&&this.bench.alive&&this.active.state!==`down`}swap(e=!1){if(!e&&!this.canSwap())return!1;let t=this.active,n=this.bench;if(!n||!n.alive)return!1;let r=this.qte>0;this.world.fx.flare(t.center,2.2,t.theme,.3);for(let e=0;e<18;e++)this.world.fx.p({pos:t.center.add(new z(H(-.4,.4),H(-.7,.7),H(-.4,.4))),vel:new z(H(-1,1),H(1,4),H(-1,1)),life:H(.4,.8),size:H(.05,.12),size1:0,color:t.theme,alpha:1,alpha1:0,tex:G.star,drag:2});t.spawnGhost(.5,1),t.setOut(!0),n.pos.copy(t.pos),n.yaw=t.yaw,n.vel.set(0,0,0),n.air=0,n.setOut(!1),this.idx=this.members.indexOf(n),this.swapCd=this.swapCdMax,this.qte=0,Q.swap();let i=this.world.nearestEnemy(n.pos,14,n.facing());return n.onEnter(r,i),r&&this.world.hooks.toast?.(`连携 · `+n.displayName),!0}update(e,t){this.swapCd>0&&(this.swapCd-=e),this.qte>0&&(this.qte-=e);let n=this.active;(this.world.input.pressed(`swap`)&&n.alive&&n.state!==`action`||this.world.input.pressed(`swap`)&&n.alive&&n.state===`action`&&n.action&&n.action.t>n.action.def.dur*.5)&&this.swap();let r=this.bench;r&&r.alive&&r.heal(r.maxHp*.01*e);for(let t of this.members)t===n?t.update(e):t.state===`out`&&t.ghosts.update(e);!n.alive&&n.state===`down`&&(n.hitT+=e,n.hitT>1.2&&(r&&r.alive?(this.swapCd=0,this.swap(!0)):this.world.hooks.onTeamWiped?.()))}syncVisual(){for(let e of this.members)e.state!==`out`&&e.syncVisual()}},Bg=class{world;side=`enemy`;name=`actor`;root=new Bn;pos=new z;yaw=0;vel=new z;air=0;vy=0;radius=.45;height=1.6;mass=1;hp=100;maxHp=100;alive=!0;invuln=0;superArmor=!1;hitstun=0;frozen=0;stunned=0;hitFlash=0;pulled=0;pullTarget=new z;mats={toon:[],outline:[]};gravity=22;ground=0;airborneHang=0;get center(){return new z(this.pos.x,this.pos.y+this.air+this.height*.55,this.pos.z)}get isAirborne(){return this.air>.05}get controllable(){return this.alive&&this.frozen<=0&&this.stunned<=0}facing(e=new z){return e.set(Math.sin(this.yaw),0,Math.cos(this.yaw))}physics(e){if(this.frozen>0&&(this.frozen-=e,this.vel.multiplyScalar(Math.exp(-10*e))),this.pulled>0){this.pulled-=e;let t=this.pullTarget.clone().sub(this.pos);t.y=0;let n=t.length();n>.4&&this.vel.addScaledVector(t.normalize(),Math.min(30,9+n*4)*e*6),this.vel.multiplyScalar(Math.exp(-5*e))}this.pos.addScaledVector(this.vel,e);let t=this.air>.05?1.5:9;if(this.vel.x=cd(this.vel.x,0,t,e),this.vel.z=cd(this.vel.z,0,t,e),(this.air>0||this.vy>0)&&(this.airborneHang>0?(this.airborneHang-=e,this.vy=Math.max(this.vy,-1),this.vy-=this.gravity*.15*e):this.vy-=this.gravity*e,this.air+=this.vy*e,this.air<=0&&(this.air=0,this.vy=0,this.onLand())),this.hitFlash>0){this.hitFlash=Math.max(0,this.hitFlash-e*6);for(let e of this.mats.toon)e.uniforms.uFlash.value=this.hitFlash*.7}let n=+(this.frozen>0);for(let t of this.mats.toon)t.uniforms.uFrozen.value=cd(t.uniforms.uFrozen.value,n,10,e||.016)}onLand(){}flash(e=1,t=0xffffff){this.hitFlash=e;for(let e of this.mats.toon)e.uniforms.uFlashColor.value.set(t)}syncVisual(){this.root.position.set(this.pos.x,this.pos.y+this.air,this.pos.z),this.root.rotation.y=this.yaw}takeHit(e,t,n){return`none`}die(...e){this.alive=!1}},Vg=`
attribute float aAge;
varying float vAge;
varying float vEdge;
attribute float aEdge;
void main() {
  vAge = aAge;
  vEdge = aEdge;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Hg=`
uniform vec3 uColor;
uniform vec3 uCore;
uniform float uAlpha;
varying float vAge;
varying float vEdge;
void main() {
  float a = pow(1.0 - clamp(vAge, 0.0, 1.0), 1.6) * uAlpha;
  float tipBright = smoothstep(0.3, 1.0, vEdge);
  vec3 c = mix(uColor, uCore, tipBright * (1.0 - vAge));
  a *= 0.35 + 0.65 * vEdge;
  gl_FragColor = vec4(c * a * 2.0, a);
}`,Ug=class{baseObj;tipObj;mesh;N=28;base=[];tip=[];ages=[];pos;age;geo;mat;active=!1;life=.16;wb=new z;wt=new z;constructor(e,t,n,r=0xffffff){this.baseObj=e,this.tipObj=t,this.geo=new Ur,this.pos=new Float32Array(this.N*2*3),this.age=new Float32Array(this.N*2);let i=new Float32Array(this.N*2);for(let e=0;e<this.N;e++)i[e*2]=0,i[e*2+1]=1;let a=[];for(let e=0;e<this.N-1;e++){let t=e*2;a.push(t,t+1,t+3,t,t+3,t+2)}this.geo.setAttribute(`position`,new Or(this.pos,3).setUsage(et)),this.geo.setAttribute(`aAge`,new Or(this.age,1).setUsage(et)),this.geo.setAttribute(`aEdge`,new Or(i,1)),this.geo.setIndex(a),this.mat=new Na({uniforms:{uColor:{value:new B(n)},uCore:{value:new B(r)},uAlpha:{value:1}},vertexShader:Vg,fragmentShader:Hg,transparent:!0,depthWrite:!1,blending:2,side:2}),this.mesh=new pi(this.geo,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=12}setColor(e){this.mat.uniforms.uColor.value.set(e)}update(e){for(let t=0;t<this.ages.length;t++)this.ages[t]+=e;for(;this.ages.length&&this.ages[this.ages.length-1]>this.life;)this.ages.pop(),this.base.pop(),this.tip.pop();if(this.active&&e>0){if(this.baseObj.getWorldPosition(this.wb),this.tipObj.getWorldPosition(this.wt),this.base.length){let t=this.base[0],n=this.tip[0],r=n.distanceTo(this.wt),i=Math.min(4,Math.floor(r/.15));for(let r=1;r<=i;r++){let a=r/(i+1);this.base.unshift(t.clone().lerp(this.wb,a)),this.tip.unshift(n.clone().lerp(this.wt,a)),this.ages.unshift(e*(1-a))}}for(this.base.unshift(this.wb.clone()),this.tip.unshift(this.wt.clone()),this.ages.unshift(0);this.base.length>this.N;)this.base.pop(),this.tip.pop(),this.ages.pop()}let t=this.base.length;for(let e=0;e<this.N;e++){let n=Math.min(e,t-1);if(t===0){this.pos.fill(0);break}let r=this.base[n],i=this.tip[n];this.pos.set([r.x,r.y,r.z,i.x,i.y,i.z],e*6);let a=e<t?this.ages[n]/this.life:1;this.age[e*2]=a,this.age[e*2+1]=a}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aAge.needsUpdate=!0,this.mesh.visible=t>1}clear(){this.base=[],this.tip=[],this.ages=[]}},Wg=`
#include <common>
#include <skinning_pars_vertex>
varying vec3 vN;
varying vec3 vV;
void main() {
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <defaultnormal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  #include <project_vertex>
  vN = normalize(transformedNormal);
  vV = normalize(-mvPosition.xyz);
}`,Gg=`
uniform vec3 uColor;
uniform float uAlpha;
varying vec3 vN;
varying vec3 vV;
void main() {
  float f = 1.0 - abs(dot(normalize(vN), normalize(vV)));
  float a = (0.18 + pow(f, 2.0) * 0.9) * uAlpha;
  gl_FragColor = vec4(uColor * a * 1.6, a);
}`,Kg=class{ghosts=[];group=new Bn;src;constructor(e,t,n=4){this.src=e.rig.bones;let r=()=>new Na({uniforms:{uColor:{value:new B(t)},uAlpha:{value:0}},vertexShader:Wg,fragmentShader:Gg,transparent:!0,depthWrite:!1,blending:2});for(let t=0;t<n;t++){let t=new Bn,n=e.rig.root.clone(!1),i=[],a=new Map;for(let t of e.rig.bones){let r=t===e.rig.root?n:t.clone(!1);a.set(t,r),i.push(r),t!==e.rig.root&&a.get(t.parent).add(r)}t.add(n),t.updateMatrixWorld(!0);let o=new Ai(i,e.rig.skeleton.boneInverses),s=r();for(let n of[e.body,e.face]){let e=new Ti(n.geometry,s);e.bind(o,n.bindMatrix),e.frustumCulled=!1,t.add(e)}t.visible=!1,this.group.add(t),this.ghosts.push({root:t,bones:i,mat:s,t:0,dur:.4,a0:1})}}spawn(e,t,n=.45,r=1){let i=this.ghosts.find(e=>!e.root.visible);i||=this.ghosts.reduce((e,t)=>e.t/e.dur>t.t/t.dur?e:t),i.root.visible=!0,i.t=0,i.dur=n,i.a0=r,i.mat.uniforms.uAlpha.value=r,i.root.position.copy(e.position),i.root.quaternion.copy(e.quaternion);for(let e=0;e<this.src.length;e++)i.bones[e].position.copy(this.src[e].position),i.bones[e].quaternion.copy(this.src[e].quaternion);i.root.updateMatrixWorld(!0)}update(e){for(let t of this.ghosts){if(!t.root.visible)continue;t.t+=e;let n=t.t/t.dur;n>=1?t.root.visible=!1:t.mat.uniforms.uAlpha.value=t.a0*(1-n)}}},qg=new z,Jg=class extends Bg{kind=`rin`;displayName=``;title=``;theme=new B(0x9fdcff);model;anim;trail=null;ghosts;state=`free`;action=null;moveSpeed=6.6;comboIdx=0;comboTimer=0;skillCd=0;skillCdMax=8;dodgeCd=0;dodgeWindow=0;dodgeOrigin=new z;buf={attack:-1,dodge:-1,skill:-1,ult:-1};attackHeld=0;attackHolding=!1;hitT=0;team;ghostTimer=0;moving=!1;runBlend=0;lastMoveDir=new z(0,0,1);stepT=0;extras=new Bn;constructor(e,t,n,r){super(),this.side=`player`,this.world=e,this.team=void 0,this.model=t,this.root=t.root,this.anim=new Ad(t.rig,t.faceMat),this.anim.register(n),this.anim.onEvent=(e,t)=>this.onAnimEvent(e,t),this.mats=t.mats,this.ghosts=new Kg(t,r,5),e.scene.add(this.ghosts.group),e.scene.add(this.extras),t.weaponBase&&t.weaponTip&&(this.trail=new Ug(t.weaponBase,t.weaponTip,r),e.scene.add(this.trail.mesh)),this.team=void 0,this.height=1.6,this.radius=.38,this.mass=1.4,this.anim.play(`idle`,{fade:0})}get input(){return this.world.input}get isActive(){return this.team.active===this}onAnimEvent(e,t){}onDealHit(e,t){}kitUpdate(e){}onPerfectDodgeKit(){}inputDir(e=new z){let t=this.input.axis();if(Math.abs(t.x)+Math.abs(t.y)<.1)return e.set(0,0,0);let n=this.world.cam.forward(qg),r=n.x,i=n.z,a=-i,o=r;return e.set(r*t.y+a*t.x,0,i*t.y+o*t.x).normalize()}findTarget(e=8){let t=this.inputDir();return this.world.nearestEnemy(this.pos,e,t.lengthSq()>0?t:this.facing())}doAction(e,t=null,n={}){this.action&&this.action.def.end?.(this,this.action),this.state=`action`;let r=t??(e.noTrack?null:this.findTarget(e.lunge?e.lunge+3:7));if(this.action={def:e,t:0,target:r,data:n},r&&!e.noTrack)this.yaw=pd(this.pos,r.pos);else if(!e.noTrack){let e=this.inputDir();e.lengthSq()>0&&(this.yaw=Math.atan2(e.x,e.z))}e.clip&&this.anim.play(e.clip,{fade:e.fade??.06,speed:e.clipSpeed??1}),e.combo!==void 0&&(this.comboIdx=e.combo,this.comboTimer=.9)}endAction(){let e=this.action;this.action=null,this.state=`free`,e&&e.def.end?.(this,e),this.trail&&(this.trail.active=!1),this.invuln=0,this.superArmor=!1,this.anim.play(this.moving?`run`:`idle`,{fade:.2})}dodge(){if(this.dodgeCd>0)return!1;let e=this.inputDir(),t=e.lengthSq()===0;t||(this.yaw=Math.atan2(e.x,e.z)),this.dodgeCd=.38,this.dodgeWindow=.26,this.dodgeOrigin.copy(this.pos),Q.dodge(),this.doAction({name:`dodge`,clip:t?`dodge_back`:`dash`,dur:t?.42:.36,noTrack:!0,invuln:[0,.32],cancel:.24,skillCancel:.18,moveCancel:.3,dodgeCancel:.3,move:t?e=>e<.3?-9*(1-e/.3)-1:0:e=>e<.26?16*(1-e/.26)+3:2,tick:(e,t,n)=>{e.ghostTimer-=n,e.ghostTimer<=0&&t.t<.3&&(e.ghostTimer=.05,e.spawnGhost(.3,.7))}},null);for(let e=0;e<6;e++)this.world.fx.pa({pos:this.pos.clone().add(new z(H(-.3,.3),.1,H(-.3,.3))),vel:new z(H(-1,1),H(.3,1),H(-1,1)),life:.5,size:.4,size1:.9,color:0xd8d0e0,alpha:.35,alpha1:0,tex:G.smoke});return!0}spawnGhost(e=.4,t=.8){this.root.updateMatrixWorld(!0),this.ghosts.spawn(this.root,this.model.rig.byName,e,t)}onPerfectDodge(e){Ou.witch>0||(this.dodgeWindow=0,Ou.startWitch(3.2),Q.perfect(),this.team.addSp(12),this.world.screenFlash(.35,0xc8b8ff),this.world.radial(.6),this.world.hooks.toast?.(`极限闪避 · 凝时`),this.spawnGhost(.8,1),this.world.fx.ring(this.center,.3,6,.6,0xb89cff,{clock:`r`}),this.onPerfectDodgeKit())}takeHit(e,t){if(!this.alive||this.state===`out`)return`none`;if(this.invuln>0)return`immune`;let n=Math.round(e.dmg);if(this.hp-=n,this.world.dmgTaken+=n,this.world.nums.spawn(this.center.add(new z(0,.4,0)),n,`hurt`),this.flash(1,0xff6070),this.world.cam.shake(.12),this.world.post.u.uCA.value=.006,Q.hurt(),this.world.combo=0,this.hp<=0)return this.hp=0,this.goDown(),`hit`;if(!this.superArmor){this.action&&=(this.action.def.end?.(this,this.action),null),this.trail&&(this.trail.active=!1),this.state=`hit`,this.hitT=e.kind===`heavy`||e.kind===`knock`?.55:.38,this.anim.play(`hit`,{fade:.04});let n=t?this.pos.clone().sub(t.pos).setY(0).normalize():this.facing().negate();this.vel.addScaledVector(n,e.push??4),this.invuln=.25}return`hit`}goDown(){this.alive=!1,this.hitT=0,this.state=`down`,this.action=null,this.trail&&(this.trail.active=!1),this.anim.play(`down`,{fade:.1}),this.world.hooks.onPlayerDown?.(this)}update(e){if(this.state===`out`)return;let t=this.input,n=this.isActive;for(let t of Object.keys(this.buf))this.buf[t]>=0&&(this.buf[t]+=e);for(let e of Object.keys(this.buf))this.buf[e]>.35&&(this.buf[e]=-1);n&&this.alive&&(t.pressed(`attack`)&&(this.buf.attack=0),t.pressed(`dodge`)&&(this.buf.dodge=0),t.pressed(`skill`)&&(this.buf.skill=0),t.pressed(`ult`)&&(this.buf.ult=0)),this.dodgeCd=Math.max(0,this.dodgeCd-e),this.dodgeWindow=Math.max(0,this.dodgeWindow-e),this.skillCd=Math.max(0,this.skillCd-e),this.comboTimer>0&&(this.comboTimer-=e,this.comboTimer<=0&&this.state===`free`&&(this.comboIdx=0)),this.invuln>0&&!this.action?.def.invuln&&(this.invuln=Math.max(0,this.invuln-e)),this.alive&&this.physics(e),this.alive&&n&&this.kitUpdate(e),n&&this.alive&&(t.isDown(`attack`)?(this.attackHeld+=e,this.attackHolding=!0,this.onAttackHold(this.attackHeld,e)):this.attackHolding&&(this.attackHolding=!1,this.onAttackRelease(this.attackHeld),this.attackHeld=0)),this.state===`hit`?(this.hitT-=e,this.hitT<=0&&(this.state=`free`,this.anim.play(`idle`,{fade:.15}))):this.state===`action`&&this.action&&this.runAction(e),this.state===`free`&&this.alive&&this.freeMove(e,n),this.state===`free`&&this.alive&&n&&this.consumeBuffers(0),this.anim.update(e),this.anim.apply(),this.syncVisual(),this.root.updateMatrixWorld(!0),this.model.springs.update(e),this.trail&&this.trail.update(e),this.ghosts.update(e)}consumeBuffers(e){let t=this.action?.def;if(this.buf.ult>=0&&(!t||e>=(t.skillCancel??t.dur*.6))){if(this.team.sp>=100&&this.onUlt()){this.buf.ult=-1;return}this.team.sp<100&&(this.buf.ult=-1)}if(this.buf.dodge>=0&&(!t||e>=(t.dodgeCancel??.1))&&this.dodge())this.buf.dodge=-1;else{if(this.buf.skill>=0&&(!t||e>=(t.skillCancel??t.dur*.6))){if(this.skillCd<=0&&this.onSkill()){this.buf.skill=-1;return}this.skillCd>0&&(this.buf.skill=-1)}this.buf.attack>=0&&(!t||e>=(t.cancel??t.dur))&&(this.buf.attack=-1,this.onAttack())}}runAction(e){let t=this.action,n=t.def,r=t.t;if(t.t+=e,n.invuln&&(this.invuln=+(t.t>=n.invuln[0]&&t.t<=n.invuln[1])),this.superArmor=!!n.armor,this.trail&&(this.trail.active=!!n.trail&&t.t>=n.trail[0]&&t.t<=n.trail[1]),n.lunge&&t.target&&t.target.alive&&t.t<.16){let r=fd(this.pos,t.target.pos)-t.target.radius,i=n.reach??1.3;if(r>i){let t=Math.min(r-i,n.lunge/.16*e);this.pos.addScaledVector(this.facing(qg),t)}this.yaw=ld(this.yaw,pd(this.pos,t.target.pos),20,e)}if(n.move){let r=n.move(t.t);t.target&&t.target.alive&&r>0&&fd(this.pos,t.target.pos)<t.target.radius+.9&&(r=Math.min(r,.5)),this.pos.addScaledVector(this.facing(qg),r*e)}if(n.ev)for(let[e,i]of n.ev)e>r&&e<=t.t&&i(this,t);if(r===0&&n.ev)for(let[e,r]of n.ev)e===0&&r(this,t);if(n.tick?.(this,t,e),this.action===t){if(this.isActive){if(this.consumeBuffers(t.t),this.action!==t)return;let e=n.moveCancel??n.dur;if(t.t>=e&&this.inputDir().lengthSq()>0){this.endAction();return}}t.t>=n.dur&&this.endAction()}}freeMove(e,t){let n=t?this.inputDir():qg.set(0,0,0),r=n.lengthSq()>0;if(r){this.lastMoveDir.copy(n);let t=Math.atan2(n.x,n.z);this.yaw=ld(this.yaw,t,14,e),this.pos.addScaledVector(n,this.moveSpeed*e),this.stepT+=e,this.stepT>.31&&(this.stepT=0,Q.step())}(r!==this.moving||this.anim.clip?.name!==`run`&&this.anim.clip?.name!==`idle`)&&this.anim.play(r?`run`:`idle`,{fade:r?.12:.2}),this.moving=r}setOut(e){this.action&&this.action.def.end?.(this,this.action),this.attackHolding=!1,this.attackHeld=0,this.state=e?`out`:`free`,this.root.visible=!e,this.extras.visible=!e,this.trail&&(this.trail.active=!1,this.trail.clear()),this.action=null,this.invuln=0,this.superArmor=!1,e||(this.root.updateMatrixWorld(!0),this.model.springs.reset())}heal(e){this.hp=rd(this.hp+e,0,this.maxHp)}},Yg=8378623,Xg=0xeafaff,Zg=e=>new z(0,e,0),Qg=class extends Jg{frost=0;frostHitThisAction=!1;charging=!1;chargeT=0;counterReady=!1;sayaSlot;grip;constructor(e){super(e,Cf(),Wf,Yg),this.kind=`rin`,this.displayName=`凛`,this.title=`霜月之刃`,this.theme=new B(Yg),this.hp=this.maxHp=3200,this.skillCdMax=9,this.grip=this.model.weapon.parent;let t=this.model.rig.b(`hips`).getObjectByName(`saya`);this.sayaSlot=new zn,this.sayaSlot.position.set(0,0,-.07),t.children[0].add(this.sayaSlot)}sheatheSword(){let e=this.model.weapon;this.sayaSlot.add(e),e.position.set(0,0,0),e.quaternion.identity()}drawSword(){let e=this.model.weapon;this.grip.add(e),e.position.set(0,0,0),e.quaternion.identity()}onAnimEvent(e){e===`sheathe`?this.sheatheSword():e===`draw`?this.drawSword():e===`click`&&Q.sheathe()}chest(e=.25,t=1.05){return this.pos.clone().add(Zg(t+this.air)).addScaledVector(this.facing(),e)}slashFx(e){let t=this.chest(e.fwd??.2,e.y??1.05);e.side&&t.addScaledVector(new z(Math.cos(this.yaw),0,-Math.sin(this.yaw)),e.side),this.world.fx.slash({center:t,yaw:this.yaw,roll:e.roll,pitch:e.pitch,start:e.start,sweep:e.sweep,radius:e.radius??1.9,thick:e.thick??.5,color:e.color??Yg,core:Xg,dur:e.dur??.26})}sectorHit(e,t,n){let r=this.world.inSector(this.pos,this.yaw,e,t*Math.PI/180);return this.world.hitEnemies(this,r,{element:`ice`,color:Yg,...n})}onDealHit(e,t){!t.dot&&!this.frostHitThisAction&&this.action?.def.combo&&(this.frostHitThisAction=!0,this.frost=Math.min(5,this.frost+1))}consumeFrost(){let e=this.frost;return this.frost=0,1+e*.18}doAction(e,t=null,n={}){this.frostHitThisAction=!1,super.doAction(e,t,n)}atk(e){let t={lunge:3.2,reach:1.3,dodgeCancel:.04,skillCancel:.1};switch(e){case 1:return{...t,name:`atk1`,clip:`atk1`,dur:.44,cancel:.2,moveCancel:.32,combo:1,trail:[.05,.2],move:e=>e<.14?2.5:0,ev:[[.08,e=>{Q.swing(),e.slashFx({start:-110,sweep:220,roll:10,radius:1.9})}],[.1,e=>e.sectorHit(2.4,80,{dmg:58,push:2.2,stop:.04,sp:1.4})]]};case 2:return{...t,name:`atk2`,clip:`atk2`,dur:.46,cancel:.21,moveCancel:.34,combo:2,trail:[.05,.22],move:e=>e<.14?2.5:0,ev:[[.09,e=>{Q.swing(),e.slashFx({start:105,sweep:-215,roll:-32,radius:1.95,y:1.1})}],[.11,e=>e.sectorHit(2.4,80,{dmg:64,push:2.2,stop:.045,sp:1.4})]]};case 3:return{...t,name:`atk3`,clip:`atk3`,dur:.54,cancel:.27,moveCancel:.4,combo:3,trail:[.12,.26],move:e=>e>.12&&e<.24?4:0,ev:[[.15,e=>{Q.swing(!0),e.slashFx({start:125,sweep:-205,roll:90,radius:1.75,y:1,side:-.15,thick:.6})}],[.18,e=>{let t=e;t.sectorHit(2.6,45,{dmg:86,kind:`heavy`,push:3,stop:.07,shake:.08,sp:2}),t.world.fx.ring(t.pos.clone().addScaledVector(t.facing(),1.6).setY(.06),.2,1.6,.35,Yg)}]]};case 4:return{...t,name:`atk4`,clip:`atk4`,dur:.58,cancel:.36,moveCancel:.46,combo:4,trail:[.08,.42],move:e=>e<.4?1.6:0,tick:(e,t,n)=>{t.t>.08&&t.t<.42&&(e.yaw+=nd/.34*n)},ev:[[.09,e=>{Q.swing(),e.slashFx({start:-90,sweep:360,roll:6,radius:2.1,dur:.36,thick:.4})}],[.12,e=>e.circleHit(2.6,{dmg:30,push:1,stop:.02,sp:1})],[.22,e=>{Q.swing(),e.circleHit(2.6,{dmg:30,push:1,stop:.02,sp:1})}],[.25,e=>e.slashFx({start:-90,sweep:360,roll:-8,radius:2.2,dur:.34,thick:.4,y:1.15})],[.33,e=>e.circleHit(2.6,{dmg:38,push:2,stop:.04,sp:1})]],end:(e,t)=>{t.target&&t.target.alive&&(e.yaw=pd(e.pos,t.target.pos))}};default:return{...t,name:`atk5`,clip:`atk5`,dur:.7,cancel:.5,moveCancel:.55,combo:5,trail:[.14,.3],move:e=>e<.12?1.5:0,ev:[[.17,e=>{Q.swing(!0),e.slashFx({start:-60,sweep:200,roll:90,radius:2.1,thick:.7,y:.9,side:-.1})}],[.19,e=>{let t=e;t.sectorHit(2.6,55,{dmg:112,kind:`launch`,launch:9,push:1.5,stop:.08,shake:.1,sp:2.5,heavySpark:!0}),t.world.fx.burst(t.chest(1.2,.6),12,7,Yg,G.shard,.18,.5,{gravity:10})}]],end:e=>{e.comboIdx=0}}}}circleHit(e,t){let n=this.world.inCircle(this.pos,e);return this.world.hitEnemies(this,n,{element:`ice`,color:Yg,...t})}onAttack(){if(this.charging)return;if(this.counterReady&&Ou.witch>0){this.counterReady=!1,this.doAction(this.counter());return}let e=this.comboTimer>0||this.state===`action`?this.comboIdx%5+1:1;this.doAction(this.atk(e))}onAttackHold(e,t){if(this.charging){this.chargeT+=t;return}if(e<.3)return;let n=this.action;(this.state===`free`||n&&n.def.combo&&n.t>=(n.def.cancel??0)*.9)&&this.startCharge()}startCharge(){this.charging=!0,this.chargeT=0,Q.charge(),this.doAction({name:`iai_charge`,clip:`iai_charge`,dur:99,noTrack:!1,fade:.1,dodgeCancel:.05,skillCancel:.1,ev:[[0,e=>e.sheatheSword()]],tick:(e,t,n)=>{let r=e,i=r.chargeT,a=r.inputDir();if(a.lengthSq()>0?r.yaw+=Math.atan2(Math.sin(Math.atan2(a.x,a.z)-r.yaw),Math.cos(Math.atan2(a.x,a.z)-r.yaw))*Math.min(1,n*6):t.target&&t.target.alive&&(r.yaw=pd(r.pos,t.target.pos)),Math.random()<.6){let e=r.chest(0,.95),t=new z(H(-1.5,1.5),H(-.6,1.2),H(-1.5,1.5));r.world.fx.p({pos:e.clone().add(t),vel:t.clone().multiplyScalar(-2.2),life:.45,size:H(.04,.09),size1:.01,color:Yg,alpha:0,alpha1:1,tex:G.dot,fadeIn:.3})}i>=.85&&i-n<.85&&(Q.chargeReady(),r.world.fx.flare(r.chest(.05,.95),2.6,Yg,.35),r.world.fx.ring(r.chest(0,.95),.2,1.4,.3,Xg,{up:r.facing()}))},end:e=>{let t=e;t.charging&&(t.charging=!1,t.drawSword())}})}onAttackRelease(e){if(!this.charging)return;let t=this.chargeT;this.charging=!1;let n=t>=.75&&t<=1.2,r=t<.5?.6:1;this.iaiSlash(n,r)}iaiSlash(e,t){let n=this.findTarget(10);n&&(this.yaw=pd(this.pos,n.pos));let r=this.pos.clone(),i=6.5;n&&(i=Math.min(9,fd(this.pos,n.pos)+2.2));let a=this.consumeFrost();this.doAction({name:`iai_slash`,clip:`iai_slash`,dur:.62,noTrack:!0,invuln:[0,.3],cancel:.42,dodgeCancel:.3,skillCancel:.3,moveCancel:.48,fade:.02,trail:[0,.12],ev:[[0,e=>{let t=e;t.drawSword(),Q.blink(),t.spawnGhost(.5,1),t.world.radial(.8,t.chest()),t.world.cam.punch(6)}],[.06,n=>{let o=n,s=o.pos.clone(),c=o.world.inCapsule(r,s,1.4);Q.swing(!0),o.slashFx({start:100,sweep:-220,roll:4,radius:2.4,thick:.75,dur:.32,fwd:-.6});let l=r.clone().lerp(s,.5).setY(1);o.world.fx.slash({center:l,yaw:o.yaw,roll:2,start:-8,sweep:16,radius:i*3,thick:.35,color:Yg,core:0xffffff,dur:.4,trail:1.2});let u=o.world.hitEnemies(o,c,{dmg:(e?320:190)*t*a,element:`ice`,kind:`heavy`,push:2,stop:e?.12:.07,shake:e?.22:.12,sp:4,color:Yg,heavySpark:!0,freeze:e?1.4:0});if(e&&(o.world.screenFlash(.25,0xd8f4ff),o.world.hooks.toast?.(`居合 · 霜华 — 完美`)),u>0){let e=c.slice();o.world.fx.custom(new zn,.45,`p`,()=>{},()=>{for(let t of e)t.alive&&(o.world.fx.crystalBurst(t.pos,7,.9,1.4),o.world.fx.flare(t.center,2.2,Yg));Q.ice(),o.world.hitEnemies(o,e.filter(e=>e.alive),{dmg:120*a,element:`ice`,push:.5,stop:.04,sp:2,color:Yg,noNumber:!1,dot:!0})})}}]],move:e=>e<.06?i/.06:0})}onPerfectDodgeKit(){this.counterReady=!0}counter(){return{name:`counter`,clip:`atk2`,dur:.62,cancel:.45,dodgeCancel:.3,skillCancel:.3,lunge:6,reach:1.2,combo:3,trail:[0,.5],invuln:[0,.5],ev:[[0,e=>{e.spawnGhost(.4,1),Q.blink()}],[.09,e=>{Q.swing(),e.slashFx({start:105,sweep:-215,roll:-32,radius:2.1,color:0xb89cff})}],[.11,e=>e.sectorHit(2.6,90,{dmg:140,push:1,stop:.05,sp:3,color:0xc8b0ff})],[.24,e=>{e.anim.play(`atk3`,{fade:.03,at:.1,speed:1.3})}],[.3,e=>{Q.swing(!0),e.slashFx({start:125,sweep:-205,roll:90,radius:1.9,side:-.15,color:0xb89cff,thick:.7})}],[.32,e=>e.sectorHit(2.8,55,{dmg:180,kind:`heavy`,push:3,stop:.08,shake:.12,sp:3,color:0xc8b0ff,heavySpark:!0})]]}}onSkill(){let e=this.world.aliveEnemies().filter(e=>fd(e.pos,this.pos)<13).sort((e,t)=>fd(e.pos,this.pos)-fd(t.pos,this.pos));if(!e.length)return!1;let t=[];for(let n=0;n<5;n++)t.push(e[n%e.length]);this.skillCd=this.skillCdMax;let n=this.consumeFrost(),r=new Set,i=.15,a=[];t.forEach((e,t)=>{a.push([.02+t*i,i=>{let a=i;if(!e.alive)return;a.spawnGhost(.35,.9);let o=pd(a.pos,e.pos)+(t%2?.6:-.6),s=e.radius+1;a.pos.set(e.pos.x+Math.sin(o)*s,0,e.pos.z+Math.cos(o)*s),a.yaw=pd(a.pos,e.pos),a.anim.play(t%2?`blink_b`:`blink_a`,{fade:.02}),Q.blink(),Q.swing(),a.world.fx.flare(a.chest(),1.4,Yg,.2),a.slashFx(t%2?{start:105,sweep:-215,roll:-30,radius:2}:{start:-110,sweep:220,roll:12,radius:2}),a.world.hitEnemies(a,[e],{dmg:72*n,push:.3,stop:.03,sp:1.5,element:`ice`,color:Yg}),r.add(e)}])});let o=.02+t.length*i;return a.push([o,e=>{e.anim.play(`sheathe`,{fade:.08})}]),a.push([o+.58,e=>{let t=e;t.world.screenFlash(.3,0xe0f6ff),t.world.impact(3),t.world.cam.shake(.25),Ou.addHitstop(.08),Q.ice(),Q.boom(!0);for(let e of r)e.alive&&(t.world.fx.crystalBurst(e.pos,10,1.2,1.8),t.world.fx.flare(e.center,3,Yg,.35),t.world.fx.slash({center:e.center,yaw:H(0,nd),roll:H(-60,60),start:-60,sweep:120,radius:1.6,thick:.25,color:Yg,core:0xffffff,dur:.25}),t.world.fx.slash({center:e.center,yaw:H(0,nd),roll:H(-60,60),start:-60,sweep:120,radius:1.6,thick:.25,color:Yg,core:0xffffff,dur:.25}));t.world.hitEnemies(t,[...r].filter(e=>e.alive),{dmg:210*n,element:`ice`,kind:`heavy`,freeze:2.2,push:1,sp:4,color:Yg,heavySpark:!0})}]),this.doAction({name:`skill`,dur:o+.9,noTrack:!0,invuln:[0,o+.9],armor:!0,trail:[0,o],cancel:o+.75,dodgeCancel:o+.7,moveCancel:o+.8,ev:a}),this.world.hooks.toast?.(`瞬华`),!0}onUlt(){this.team.sp=0;let e=this.world,t=this.pos.clone();Q.ult(),Ou.startWitch(4.2),e.dimmer=1,e.hooks.banner?.(`月蚀 · 千重霜`,`ECLIPSE · THOUSANDFOLD FROST`);let n=this.facing();e.cam.startCine({pos:t.clone().addScaledVector(n,4.2).add(new z(Math.cos(this.yaw)*1.6,.8,-Math.sin(this.yaw)*1.6)),look:t.clone().add(Zg(2.6)),fov:46,blend:5,dur:1.2});let r=$g();r.position.copy(t).addScaledVector(n,-9).add(Zg(7)),e.fx.custom(r,3.6,`p`,t=>{let n=(t<.15?t/.15:1)*7;r.scale.set(n,n,n),r.lookAt(e.camera.position),r.userData.mat.uniforms.uA.value=t<.8?Math.min(1,t*5):1-(t-.8)/.2});let i=[];i.push([0,e=>{e.anim.play(`ult_rise`,{fade:.05})}]);for(let e=0;e<14;e++)i.push([.75+e*.1,n=>{let r=n,i=r.world.inCircle(t,9.5),a=i.length?i[e%i.length]:null,o=a?a.center:t.clone().add(new z(H(-4,4),1,H(-4,4)));r.spawnGhost(.25,.7),r.world.fx.slash({center:o,yaw:H(0,nd),roll:H(-70,70),pitch:H(-20,20),start:-100,sweep:200,radius:H(1.8,2.8),thick:.35,color:e%3==0?0xb89cff:Yg,core:0xffffff,dur:.22}),Q.swing(),e%2==0&&r.world.hitEnemies(r,i,{dmg:48,element:`ice`,push:.2,stop:.015,sp:0,color:Yg,dot:!1}),e===0&&r.world.cam.startCine({pos:t.clone().add(new z(Math.sin(r.yaw+2.4)*10,6,Math.cos(r.yaw+2.4)*10)),look:t.clone().add(Zg(1)),fov:56,blend:3,dur:1.5})}]);return i.push([.75,e=>{e.root.visible=!1}]),i.push([2.25,e=>{let n=e;n.root.visible=!0,n.pos.copy(t),n.air=2.4,n.vy=0,n.anim.play(`ult_final`,{fade:.02}),n.world.cam.startCine({pos:t.clone().addScaledVector(n.facing(),-5.5).add(new z(0,2.4,0)).add(new z(Math.cos(n.yaw)*2,0,-Math.sin(n.yaw)*2)),look:t.clone().addScaledVector(n.facing(),2).add(Zg(.8)),fov:58,blend:8,dur:1.2})}]),i.push([2.4,e=>{let n=e;n.air=0,Q.boom(!0),Q.ice(),n.slashFx({start:150,sweep:-240,roll:90,radius:5.5,thick:1.6,y:2.2,dur:.5,fwd:1.5}),n.world.fx.ring(t.clone().setY(.08),.5,11,.8,Yg),n.world.fx.ring(t.clone().setY(.1),.3,7,.6,0xffffff),n.world.fx.crystalBurst(t,46,9,2.4,1.8),n.world.screenFlash(.45,0xffffff),n.world.impactFrame(),n.world.impact(5),n.world.cam.shake(.45),n.world.radial(.7,t.clone().add(Zg(1))),Ou.addHitstop(.14),n.world.hitEnemies(n,n.world.inCircle(t,10),{dmg:620,element:`ice`,kind:`knock`,freeze:3,push:4,stop:.1,sp:0,color:Yg,heavySpark:!0,crit:!0})}]),this.doAction({name:`ult`,dur:3.5,noTrack:!0,invuln:[0,3.5],armor:!0,float:!0,cancel:3.3,dodgeCancel:3.2,moveCancel:3.3,tick:(e,t)=>{let n=e;t.t<.7&&(n.air=Math.min(2.4,t.t*5))},ev:i,end:e=>{let t=e;t.root.visible=!0,t.air=0,t.world.dimmer=0,t.world.cam.endCine()}}),!0}onEnter(e,t){if(t){let e=pd(t.pos,this.pos),n=t.radius+1.3;this.pos.set(t.pos.x+Math.sin(e)*n,0,t.pos.z+Math.cos(e)*n),this.yaw=pd(this.pos,t.pos)}this.spawnGhost(.4,1),this.world.fx.flare(this.chest(),2.4,Yg,.3);let n=this.atk(5);n.name=`enter`,n.invuln=[0,.5];let r=n.ev.slice();e&&r.push([.22,e=>{let t=e;t.world.hitEnemies(t,t.world.inCircle(t.pos,3.5),{dmg:260,element:`ice`,freeze:1.5,push:1,stop:.08,sp:6,color:Yg,heavySpark:!0}),t.world.fx.crystalBurst(t.pos.clone().addScaledVector(t.facing(),1.2),12,1.6,1.6),t.world.screenFlash(.2,0xd8f4ff)}]),n.ev=r,this.doAction(n,t)}setOut(e){super.setOut(e),this.charging=!1,this.drawSword()}kitUpdate(e){Ou.witch<=0&&(this.counterReady=!1)}};function $g(){let e=new Na({uniforms:{uA:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
      uniform float uA; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
      void main(){
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        float disc = smoothstep(0.52, 0.5, r);
        float craters = 0.0;
        for (int i = 0; i < 6; i++) {
          vec2 c = vec2(h(vec2(float(i), 1.0)), h(vec2(float(i), 2.0))) - 0.5;
          craters += smoothstep(0.12, 0.0, length(p - c * 0.7)) * 0.15;
        }
        vec3 moon = mix(vec3(0.85, 0.93, 1.0), vec3(0.55, 0.7, 0.95), craters + p.y * -0.15);
        float glow = exp(-max(r - 0.5, 0.0) * 6.0) * 0.8;
        float ring = smoothstep(0.03, 0.0, abs(r - 0.78)) * 0.6;
        vec3 col = moon * disc * 1.6 + vec3(0.5, 0.75, 1.0) * (glow * (1.0 - disc) + ring);
        float a = (disc + glow * (1.0 - disc) + ring) * uA;
        gl_FragColor = vec4(col * uA, a);
      }`,transparent:!0,depthWrite:!1,blending:2}),t=new pi(new xa(2,2),e);return t.userData.mat=e,t.renderOrder=-1,t}var e_=class{world;o;alive=!0;owner;pos;vel;t=0;hit=new Set;constructor(e,t){this.world=e,this.o=t,this.owner=t.owner,this.pos=t.pos.clone(),this.vel=t.vel.clone(),t.mesh&&(t.mesh.position.copy(this.pos),e.scene.add(t.mesh))}update(e){if(!this.alive)return;this.t+=e;let t=this.o;if(this.t>t.life)this.alive=!1,t.onExpire?.(this);else if(t.delay&&this.t<t.delay)t.trail?.(this,e),t.mesh&&t.mesh.position.copy(this.pos);else{if(t.homing&&t.homing.alive){let n=t.homing.center.sub(this.pos).normalize(),r=this.vel.length(),i=this.vel.clone().normalize();i.lerp(n,Math.min(1,(t.turnRate??6)*e)).normalize(),this.vel.copy(i.multiplyScalar(r))}if(t.maxSpeed&&t.accel){let n=this.vel.length();n<t.maxSpeed&&this.vel.setLength(Math.min(t.maxSpeed,n+t.accel*e))}if(this.pos.addScaledVector(this.vel,e),t.mesh&&(t.mesh.position.copy(this.pos),this.vel.lengthSq()>.01&&t.mesh.lookAt(this.pos.clone().add(this.vel))),t.trail?.(this,e),t.ground&&this.pos.y<=.05)this.alive=!1,t.onHit?.(this,null);else if(this.owner===`player`&&t.spec.dmg>0){let e=this.world.inCircle(this.pos,t.radius).filter(e=>!this.hit.has(e)&&Math.abs(e.center.y-this.pos.y)<e.height*.7+t.radius);if(e.length){for(let t of e)this.hit.add(t);this.world.hitEnemies(this.world.team.active,t.pierce?e:[e[0]],t.spec,this.pos.clone()),t.onHit?.(this,e[0]),t.pierce||(this.alive=!1)}}else if(this.owner===`enemy`){let e=this.world.hitPlayer(null,e=>fd(e,this.pos)<t.radius+.4&&this.pos.y<2.2,t.spec);(e===`hit`||e===`immune`)&&(t.onHit?.(this,null),this.alive=!1)}}}dispose(){this.o.mesh&&this.world.scene.remove(this.o.mesh)}},t_=0xb89cff,n_=0xffd98a,r_=e=>new z(0,e,0),i_=null,a_=null;function o_(e=0xffe6a8,t=1){i_||=new ba(.09,0).scale(1,1,2.2),a_||=new ti({color:new B(e).multiplyScalar(1.6),transparent:!0,blending:2,depthWrite:!1});let n=new pi(i_,a_);return n.scale.setScalar(t),n}var s_=class extends Jg{starlight=0;charging=!1;chargeT=0;chargeLv=0;cores=[];coreFire=[0,0,0];halo;castOverlay=0;sings=[];t=0;constructor(e){super(e,Yf(),lp,t_),this.kind=`ruri`,this.displayName=`琉璃`,this.title=`观星司`,this.theme=new B(t_),this.hp=this.maxHp=2700,this.skillCdMax=10,this.moveSpeed=6.3;let t=this.model.props;this.halo=t[0],this.cores=t.slice(1);for(let e of this.cores)this.extras.add(e);e.addUpdater(e=>this.updateSingularities(e))}hands(e=.55,t=1.25){return this.pos.clone().add(r_(t+this.air)).addScaledVector(this.facing(),e)}addStar(e){this.starlight=Math.min(100,this.starlight+e)}onDealHit(e,t){this.addStar(3.5)}fireStar(e,t,n){let r=this.world,i=this.cores[e%3].getWorldPosition(new z);this.coreFire[e%3]=.25;let a=(t?t.center:this.hands(8,1.1)).clone().sub(i).normalize();a.x+=H(-.35,.35),a.y+=H(.1,.4),a.z+=H(-.35,.35),a.normalize(),r.fx.flare(i,.7,n_,.15),Q.star();let o=new e_(r,{owner:`player`,pos:i,vel:a.multiplyScalar(14),maxSpeed:30,accel:50,life:1.3,radius:.5,homing:t,turnRate:9,mesh:o_(),spec:{dmg:n,element:`star`,color:t_,push:.8,stop:.02,sp:1.1},trail:e=>{r.fx.p({pos:e.pos,vel:e.vel.clone().multiplyScalar(-.05),life:.22,size:.16,size1:.02,color:n_,color1:t_,alpha:.9,alpha1:0,tex:G.star,rot:H(0,6)})},onHit:e=>{r.fx.burst(e.pos,6,4,t_,G.star,.1,.35)}});r.projectiles.push(o)}onAttack(){if(this.charging)return;let e=this.comboTimer>0||this.state===`action`?this.comboIdx%4+1:1,t=this.findTarget(16);if(this.inputDir().lengthSq()>0&&this.state===`free`&&e<4){this.comboIdx=e,this.comboTimer=.9;for(let n=0;n<e;n++)this.fireStar(n,t,40-n*2);this.castOverlay=.28;return}if(e===4){this.doAction({name:`ring`,clip:`ring`,dur:.7,cancel:.45,dodgeCancel:.1,skillCancel:.2,moveCancel:.5,combo:4,noTrack:!1,ev:[[.14,e=>e.starRing()]],end:e=>{e.comboIdx=0}},t);return}let n=e===1?`cast_a`:e===2?`cast_b`:`cast_c`;this.doAction({name:`cast`+e,clip:n,dur:.36+(e===3?.1:0),cancel:.16,dodgeCancel:.04,skillCancel:.1,moveCancel:.12,combo:e,ev:[[.05,n=>{for(let r=0;r<e;r++)n.fireStar(r,t,42-r*2)}]]},t)}starRing(){let e=this.world;Q.star(),Q.boom();let t=this.pos.clone().add(r_(1));e.fx.ring(this.pos.clone().setY(.08),.4,4.6,.45,t_),e.fx.ring(t,.3,3.6,.35,n_,{up:new z(0,1,0)});for(let n=0;n<26;n++){let r=n/26*nd;e.fx.p({pos:t,vel:new z(Math.cos(r)*9,H(-.5,.8),Math.sin(r)*9),life:.4,size:.22,size1:.02,color:n_,color1:t_,alpha:1,alpha1:0,tex:G.star,drag:3})}e.hitEnemies(this,e.inCircle(this.pos,4.4),{dmg:120,element:`star`,kind:`heavy`,push:5,stop:.06,shake:.08,sp:2.5,color:t_,heavySpark:!0})}onAttackHold(e,t){if(this.charging){this.chargeT+=t;let e=this.chargeT>=1.6?3:this.chargeT>=.95?2:+(this.chargeT>=.4);e>this.chargeLv&&(this.chargeLv=e,Q.chargeReady(),this.world.fx.ring(this.hands(),.1,.9+e*.3,.3,e===3?0xffffff:t_,{up:this.facing()})),this.chargeT>2.8&&this.releaseBeam();return}if(e<.3)return;let n=this.action;(this.state===`free`||n&&n.def.combo&&n.t>=(n.def.cancel??0)*.8)&&(this.charging=!0,this.chargeT=0,this.chargeLv=0,this.starlight>=100&&(this.starlight=0,this.chargeT=1.6,this.chargeLv=3,this.world.hooks.toast?.(`星辉满盈 · 瞬时满蓄`),this.world.fx.flare(this.hands(),3,n_,.4)),Q.charge(),this.doAction({name:`charge`,clip:`charge`,dur:99,fade:.1,dodgeCancel:.05,skillCancel:.1,tick:(e,t,n)=>{let r=e,i=r.inputDir();t.target&&t.target.alive?r.yaw=pd(r.pos,t.target.pos):i.lengthSq()>0&&(r.yaw=Math.atan2(i.x,i.z));let a=r.hands(),o=r.chargeLv,s=o>=3?0xffffff:o===2?n_:t_;if(Math.random()<.8){let e=new z(H(-1.2,1.2),H(-1,1.2),H(-1.2,1.2));r.world.fx.p({pos:a.clone().add(e),vel:e.clone().multiplyScalar(-2.6),life:.38,size:.08,size1:.02,color:s,alpha:0,alpha1:1,tex:G.star,fadeIn:.3})}r.world.fx.p({pos:a,life:n*2.2,size:.22+o*.12+Math.sin(r.t*30)*.03,color:s,alpha:.7,alpha1:.7,tex:G.flare})},end:e=>{e.charging=!1}}))}onAttackRelease(){this.charging&&this.releaseBeam()}releaseBeam(){let e=Math.max(1,this.chargeLv);this.charging=!1;let t=this.world,n=this.findTarget(18);n&&(this.yaw=pd(this.pos,n.pos));let r=[0,.38,.6,.95][e],i=[0,2,3,5][e],a=[0,85,110,135][e];this.doAction({name:`beam`,clip:`beam_fire`,dur:.8,noTrack:!0,cancel:.62,dodgeCancel:.4,skillCancel:.4,moveCancel:.62,armor:e>=2,ev:[[0,n=>{let o=n,s=o.hands(.5,1.2),c=s.clone().addScaledVector(o.facing(),16);Q.beam(),e>=3&&Q.boom(!0),t.fx.beam(s,c,r,.55+e*.08,e>=3?n_:t_,0xffffff),t.fx.beam(s,c,r*.4,.5+e*.08,0xfff6e0,0xffffff),t.fx.flare(s,1.6+e*.6,n_,.3),t.radial(.4+e*.25,s),t.cam.shake(.05*e),t.cam.punch(2+e*2),o.vel.addScaledVector(o.facing(),-2-e);for(let n=0;n<i;n++)t.fx.custom(new zn,.06+n*.1,`p`,()=>{},()=>{let s=o.hands(.5,1.2),c=s.clone().addScaledVector(o.facing(),16),l=t.inCapsule(s,c,r+.5),u=n===i-1;t.hitEnemies(o,l,{dmg:a,element:`star`,color:t_,push:u?4:.6,kind:u&&e>=3?`knock`:`light`,stop:u?.05:.015,shake:u?.1:0,sp:1.2,heavySpark:u});for(let e of o.sings){if(e.done)continue;let t=c.clone().sub(s).setY(0),n=Math.max(0,Math.min(1,((e.pos.x-s.x)*t.x+(e.pos.z-s.z)*t.z)/t.lengthSq())),i=s.x+t.x*n,a=s.z+t.z*n;Math.hypot(e.pos.x-i,e.pos.z-a)<r+1.4&&o.supernova(e)}})}]]}),this.chargeLv=0}onSkill(){let e=this.world,t=this.findTarget(14),n=t?t.pos.clone():this.pos.clone().addScaledVector(this.facing(),7);return n.y=0,this.skillCd=this.skillCdMax,this.doAction({name:`skill`,clip:`throw`,dur:.62,cancel:.42,dodgeCancel:.3,moveCancel:.45,skillCancel:.5,ev:[[.22,t=>{let r=t,i=r.hands(.3,1.6),a=.38,o=n.clone().sub(i).multiplyScalar(1/a);o.y=(n.y-i.y)/a+11*a,Q.star();let s=o.y,c=o_(0xc8b0ff,2.2),l=new e_(e,{owner:`player`,pos:i,vel:new z(o.x,0,o.z),life:a,radius:.01,spec:{dmg:0},mesh:c,trail:(t,n)=>{s-=22*n,t.pos.y+=s*n,e.fx.p({pos:t.pos,life:.3,size:.3,size1:0,color:t_,alpha:.8,alpha1:0,tex:G.dot})},onExpire:()=>r.spawnSingularity(n)});e.projectiles.push(l)}]]},t),e.hooks.toast?.(`引星阵`),!0}spawnSingularity(e){let t=this.world,n=new Bn;n.position.copy(e).add(r_(1.1));let r=new pi(new Ca(.45,20,14),new ti({color:656920})),i=new pi(new Ca(.62,20,14),new ti({color:new B(t_).multiplyScalar(.9),transparent:!0,opacity:.3,blending:2,depthWrite:!1,side:1}));n.add(r,i),t.scene.add(n),Q.barrier(),t.fx.ring(e.clone().setY(.06),5.5,.6,.6,t_);let a={pos:e.clone(),t:0,dur:2.6,tick:0,done:!1,obj:n};this.sings.push(a),t.fx.telegraph(e,{radius:5.5,dur:2.6,color:9071871,clock:`w`})}updateSingularities(e){let t=this.world;this.t+=e;for(let n of this.sings){if(n.done)continue;n.t+=e,n.tick-=e;let r=n.t/n.dur;n.obj.scale.setScalar(.7+Math.sin(n.t*20)*.05+r*.5),n.obj.rotation.y+=e*3;for(let e=0;e<3;e++){let r=H(0,nd),i=H(2.5,5.5);t.fx.p({pos:new z(n.pos.x+Math.cos(r)*i,H(.2,2.2),n.pos.z+Math.sin(r)*i),vel:new z(-Math.cos(r)*i*1.6,0,-Math.sin(r)*i*1.6),life:.55,size:H(.05,.12),size1:.01,color:e?t_:n_,alpha:.2,alpha1:1,tex:G.star,swirl:4,center:n.pos,clock:`w`,drag:1})}for(let r of t.inCircle(n.pos,5.6))r.isBoss||(r.pulled=.2,r.pullTarget.copy(n.pos),n.t<e*2&&t.team.markQte(r));n.tick<=0&&(n.tick=.45,t.hitEnemies(this,t.inCircle(n.pos,5.6),{dmg:26,element:`star`,push:0,sp:.6,color:t_,noNumber:!1,dot:!0})),n.t>=n.dur&&this.collapse(n,!1)}this.sings=this.sings.filter(e=>!e.done)}collapse(e,t){let n=this.world;e.done=!0,n.scene.remove(e.obj);let r=e.pos.clone().add(r_(1)),i=t?6.5:4.5;n.fx.ring(e.pos.clone().setY(.08),.5,i*1.4,.6,t?n_:t_),n.fx.ring(r,.3,i,.45,0xffffff,{up:new z(0,1,0)}),n.fx.flare(r,t?7:4,t?n_:t_,.4),n.fx.burst(r,t?60:30,t?14:9,t?n_:t_,G.star,.18,.8),Q.boom(t),n.impact(t?5:2.5),t&&(n.screenFlash(.3,0xfff2d0),n.impactFrame(),n.radial(.55,r),Ou.addHitstop(.1),n.hooks.toast?.(`星爆`)),n.hitEnemies(this,n.inCircle(e.pos,i),{dmg:t?680:260,element:`star`,kind:t?`knock`:`launch`,launch:7,push:t?6:2,stop:.06,shake:t?.3:.15,sp:t?8:3,color:t?n_:t_,heavySpark:!0,crit:t?!0:void 0})}supernova(e){e.done||this.collapse(e,!0)}dodge(){if(this.dodgeCd>0)return!1;let e=this.world,t=this.inputDir(),n=t.lengthSq()>0?t.clone():this.facing().negate();t.lengthSq()>0&&(this.yaw=Math.atan2(t.x,t.z)),this.dodgeCd=.38,this.dodgeWindow=.28,this.dodgeOrigin.copy(this.pos),Q.blink();let r=this.pos.clone();return this.doAction({name:`dodge`,clip:`blink`,dur:.36,noTrack:!0,invuln:[0,.3],cancel:.14,skillCancel:.1,moveCancel:.16,dodgeCancel:.26,ev:[[0,t=>{let i=t;i.spawnGhost(.45,1),e.fx.burst(i.pos.clone().add(r_(1)),14,5,t_,G.star,.12,.4),i.pos.addScaledVector(n,4.6),e.fx.flare(i.pos.clone().add(r_(1)),1.6,t_,.2);let a=r.clone();e.fx.telegraph(a,{radius:2.4,dur:.7,color:0xb89cff,clock:`p`}),e.fx.custom(new zn,.7,`p`,()=>{},()=>{e.fx.ring(a.clone().setY(.08),.4,3,.35,t_),e.fx.flare(a.clone().add(r_(.8)),2.4,n_,.25),Q.star(),e.hitEnemies(i,e.inCircle(a,2.6),{dmg:115,element:`star`,push:2,stop:.03,sp:2,color:t_})})}]]}),!0}onUlt(){this.team.sp=0;let e=this.world,t=this.pos.clone().addScaledVector(this.facing(),3.5);Q.ult(),Ou.startWitch(4.6),e.dimmer=1,e.hooks.banner?.(`星陨 · 天球仪`,`STARFALL · CELESTIAL ORRERY`);let n=this.facing();e.cam.startCine({pos:this.pos.clone().addScaledVector(n,3.4).add(r_(.9)).add(new z(Math.cos(this.yaw)*1.4,0,-Math.sin(this.yaw)*1.4)),look:this.pos.clone().add(r_(1.8)),fov:44,blend:5,dur:1.1});let r=new Bn;r.position.copy(t).add(r_(6.5));let i=new ti({color:new B(n_).multiplyScalar(1.8),transparent:!0,opacity:0,blending:2,depthWrite:!1,side:2}),a=[];for(let e=0;e<4;e++){let t=new pi(new wa(3.2+e*.6,.04+(e===0?.04:0),6,96),i);t.rotation.set(H(0,3),H(0,3),0),r.add(t),a.push(t)}let o=new pi(new Ca(.7,20,14),new ti({color:new B(0xfff0c8).multiplyScalar(3),transparent:!0,opacity:0,blending:2,depthWrite:!1}));r.add(o),e.fx.custom(r,4,`p`,(t,n)=>{let s=t<.15?t/.15:t>.85?(1-t)/.15:1;i.opacity=s,o.material.opacity=s,a.forEach((e,t)=>{e.rotation.x+=n*(.6+t*.25),e.rotation.y+=n*(.4-t*.15)}),r.scale.setScalar(.6+.4*Math.min(1,t*4)),Math.random()<.3&&e.fx.p({pos:r.position.clone().add(new z(H(-6,6),H(-3,3),H(-6,6))),life:1.2,size:H(.05,.14),color:0xffffff,color1:t_,alpha:0,alpha1:0,tex:G.star,fadeIn:.4})});let s=[[0,e=>e.anim.play(`ult_raise`,{fade:.08})]];s.push([.75,()=>{e.cam.startCine({pos:t.clone().add(new z(Math.sin(this.yaw+2.6)*11,7.5,Math.cos(this.yaw+2.6)*11)),look:t.clone().add(r_(1.5)),fov:58,blend:3,dur:2})}]);for(let e=0;e<16;e++)s.push([.8+e*.12,n=>n.meteor(t,e)]);return s.push([2.7,n=>{n.anim.play(`ult_cast`,{fade:.05}),e.cam.startCine({pos:n.pos.clone().addScaledVector(n.facing(),-4.5).add(r_(2.6)),look:t.clone().add(r_(1.2)),fov:60,blend:7,dur:1.2})}]),s.push([2.9,n=>{let r=n,i=t.clone().add(r_(28));e.fx.beam(i,t.clone().setY(0),3.2,1,n_,0xffffff),e.fx.beam(i,t.clone().setY(0),1.4,1,0xffffff,0xffffff),e.fx.ring(t.clone().setY(.08),1,10,.9,n_),e.fx.ring(t.clone().setY(.1),.5,7,.7,0xffffff),e.fx.burst(t.clone().add(r_(1)),80,16,n_,G.star,.2,1),e.screenFlash(.4,0xfff4d8),e.impact(5),e.cam.shake(.45),e.radial(.7,t),Ou.addHitstop(.12),Q.boom(!0),e.hitEnemies(r,e.inCircle(t,8),{dmg:560,element:`star`,kind:`knock`,push:6,stop:.1,sp:0,color:n_,heavySpark:!0,crit:!0})}]),this.doAction({name:`ult`,dur:3.9,noTrack:!0,invuln:[0,3.9],armor:!0,cancel:3.7,dodgeCancel:3.6,moveCancel:3.7,ev:s,end:()=>{e.dimmer=0,e.cam.endCine()}}),!0}meteor(e,t){let n=this.world,r=n.inCircle(e,10),i=r.length?r[t%r.length].pos.clone():e.clone().add(new z(H(-5,5),0,H(-5,5)));i.x+=H(-.8,.8),i.z+=H(-.8,.8);let a=i.clone().add(new z(H(-6,6),16,H(-6,6))),o=.32,s=new e_(n,{owner:`player`,pos:a,vel:i.clone().sub(a).multiplyScalar(1/o),life:o,radius:.01,spec:{dmg:0},mesh:o_(0xffe0a0,3),trail:e=>{n.fx.p({pos:e.pos,life:.35,size:.5,size1:.05,color:n_,color1:t_,alpha:.9,alpha1:0,tex:G.dot}),n.fx.p({pos:e.pos,vel:e.vel.clone().multiplyScalar(.02),life:.25,size:.2,color:0xffffff,alpha:1,alpha1:0,tex:G.spark,stretch:.05})},onExpire:()=>{n.fx.ring(i.clone().setY(.08),.3,3,.35,n_),n.fx.flare(i.clone().add(r_(.5)),2.5,n_,.25),n.fx.burst(i.clone().add(r_(.3)),10,7,t_,G.star,.14,.5),Q.boom(),n.cam.shake(.08),n.hitEnemies(this,n.inCircle(i,2.4),{dmg:88,element:`star`,push:1.5,stop:.02,sp:0,color:n_})}});n.projectiles.push(s)}onEnter(e,t){let n=this.world,r=t?t.pos.clone():this.pos.clone().addScaledVector(this.facing(),4);t&&(this.yaw=pd(this.pos,t.pos)),this.spawnGhost(.4,1),n.fx.flare(this.hands(0,1.2),2.4,t_,.3),this.doAction({name:`enter`,clip:`cast_c`,dur:.6,cancel:.35,dodgeCancel:.2,skillCancel:.3,moveCancel:.4,noTrack:!0,invuln:[0,.4],ev:[[.06,()=>{let t=r.clone().add(new z(0,14,0)),i=.3,a=new e_(n,{owner:`player`,pos:t,vel:new z(0,-14/i,0),life:i,radius:.01,spec:{dmg:0},mesh:o_(0xffe8b0,4),trail:e=>n.fx.p({pos:e.pos,life:.3,size:.6,size1:.05,color:n_,alpha:.9,alpha1:0,tex:G.dot}),onExpire:()=>{let t=e?5:3.5;n.fx.ring(r.clone().setY(.08),.3,t*1.3,.45,t_),n.fx.flare(r.clone().add(r_(.6)),4,n_,.3),n.fx.burst(r.clone().add(r_(.4)),24,9,n_,G.star,.16,.6),Q.boom(!0),n.impact(3);let i=n.inCircle(r,t);if(e)for(let e of i)e.pulled=.6,e.pullTarget.copy(r);n.hitEnemies(this,i,{dmg:e?320:190,element:`star`,kind:`heavy`,stun:1.2,push:e?0:3,stop:.06,sp:5,color:t_,heavySpark:!0})}});n.projectiles.push(a)}]]})}kitUpdate(e){this.t+=e,this.halo.rotation.z+=e*.6;for(let t=0;t<3;t++){let n=this.cores[t];this.coreFire[t]=Math.max(0,this.coreFire[t]-e);let r=this.t*1.3+t/3*nd,i=+!!this.charging,a=.62-i*.25,o=this.pos.clone().add(new z(Math.cos(r)*a,1.45+Math.sin(this.t*2+t)*.08+i*-.15+this.air,Math.sin(r)*a));this.charging&&o.addScaledVector(this.facing(),.45),this.coreFire[t]>0&&o.addScaledVector(this.facing(),this.coreFire[t]*1.2),n.position.x=cd(n.position.x,o.x,10,e),n.position.y=cd(n.position.y,o.y,10,e),n.position.z=cd(n.position.z,o.z,10,e),n.rotation.y+=e*3,n.rotation.x+=e*1.7,Math.random()<.15&&this.world.fx.p({pos:n.position,vel:new z(0,-.3,0),life:.4,size:.06,size1:0,color:n_,alpha:.8,alpha1:0,tex:G.star})}if(this.anim.clearAdd(),this.castOverlay>0){this.castOverlay-=e;let t=Math.min(1,this.castOverlay/.28)*Math.min(1,(.28-this.castOverlay)/.05+.2);this.anim.addRot(`upperArmR`,-1.6*t,.3*t,.4*t),this.anim.addRot(`foreArmR`,.9*t,0,0)}}setOut(e){if(super.setOut(e),!e)for(let e of this.cores)e.position.copy(this.pos).add(r_(1.4))}get distToNearest(){let e=this.world.nearestEnemy(this.pos);return e?fd(e.pos,this.pos):99}},c_=class extends Bg{isBoss=!1;elite=!1;targetable=!0;solid=!0;removeMe=!1;displayName=`敌人`;shield=0;shieldMax=0;state=`spawn`;stateT=0;lastDamage=0;speed=2.6;attackRange=1.8;attackCd=H(.8,2);attackIdx=0;deathT=0;hpBarShow=0;spawnDur=.8;dmgScale=1;body=new Bn;tGauge=0;dither=0;constructor(){super(),this.side=`enemy`,this.root.add(this.body)}setup(e){this.hp=this.maxHp=e,this.mats=Du(this.root)}get target(){return this.world.team.active}setState(e){this.state=e,this.stateT=0}onSpawn(){this.setState(`spawn`);let e=this.pos.clone();this.world.fx.ring(e.clone().setY(.05),.2,1.8,.6,0xff5a7a,{clock:`w`});for(let t=0;t<14;t++)this.world.fx.p({pos:e.clone().add(new z(H(-.6,.6),H(0,1.6),H(-.6,.6))),vel:new z(0,H(1,3),0),life:H(.5,.9),size:H(.1,.25),size1:0,color:0xff7aa0,alpha:1,alpha1:0,tex:G.rune,clock:`w`});for(let e of this.mats.toon)e.uniforms.uDissolve.value=.99}takeHit(e,t,n){if(!this.alive||this.state===`spawn`)return`immune`;let r=e.dmg;if(this.hpBarShow=4,this.shield>0){let t=e.breakDmg??e.dmg*.6;this.shield=Math.max(0,this.shield-t),r*=.35,this.shield<=0&&this.onShieldBreak()}return this.frozen>0&&(r*=1.15),r=Math.max(1,Math.round(r)),this.lastDamage=r,this.hp-=r,this.flash(.9,e.element===`ice`?0xbfefff:e.element===`star`?0xe6d6ff:0xffffff),e.freeze&&(this.frozen=Math.max(this.frozen,e.freeze*(this.isBoss?.4:1)),this.world.team.markQte(this)),this.hp<=0?(this.hp=0,this.die(t,e),`hit`):(this.react(e,t),`hit`)}react(e,t){let n=this.superArmor||this.shield>0&&this.elite||this.isBoss,r=e.dir?e.dir.clone():t?this.pos.clone().sub(t.pos).setY(0).normalize():new z;if(e.pullTo){let t=e.pullTo.clone().sub(this.pos).setY(0);this.vel.addScaledVector(t.normalize(),Math.min(t.length()*4,10))}else n&&e.kind!==`knock`||this.vel.addScaledVector(r,(e.push??2)/this.mass);n?this.tGauge+=e.dmg:this.frozen>0||(e.kind===`launch`||this.isAirborne&&e.kind!==`knock`?(this.vy=Math.max(this.vy,e.launch??(this.isAirborne?3.2:8.5)),this.air<=0&&(this.air=.06),e.kind===`launch`&&this.world.team.markQte(this),this.airborneHang=this.isAirborne?.12:0,this.setState(`air`),this.releaseToken()):e.kind===`knock`?(this.vy=4,this.air=.06,this.setState(`air`),this.releaseToken()):(this.hitstun=e.stun??(e.kind===`heavy`?.6:.38),this.setState(`hit`),this.releaseToken()))}onShieldBreak(){Q.shieldBreak(),this.world.fx.burst(this.center,30,9,0x9fe4ff,G.shard,.25,.8,{gravity:9,clock:`w`}),this.world.fx.ring(this.center,.4,3.5,.5,0xbfefff,{up:new z(0,0,1).applyAxisAngle(new z(0,1,0),this.yaw)}),this.world.nums.spawn(this.center.add(new z(0,.8,0)),`破盾`,`text`),this.stunned=4,this.setState(`stun`),this.releaseToken(),this.world.impact(2)}releaseToken(){this.world.releaseToken(this)}die(e,t){this.alive=!1,this.releaseToken(),this.setState(`dead`),this.deathT=0;let n=e?this.pos.clone().sub(e.pos).setY(0).normalize():new z;this.vel.addScaledVector(n,5),this.isBoss||(this.vy=4,this.air=Math.max(this.air,.05)),this.world.kills++,this.world.hooks.onEnemyKilled?.(this)}faceTarget(e,t=8){let n=this.target;n&&(this.yaw=ld(this.yaw,pd(this.pos,n.pos),t,e))}distToTarget(){let e=this.target;return e?fd(this.pos,e.pos):99}moveToward(e,t,n){let r=new z(e.x-this.pos.x,0,e.z-this.pos.z),i=r.length();i<.01||(r.multiplyScalar(1/i),this.pos.addScaledVector(r,Math.min(i,t*n)))}update(e){if(this.stateT+=e,this.state===`spawn`){let t=Math.min(1,this.stateT/this.spawnDur);for(let e of this.mats.toon)e.uniforms.uDissolve.value=1-t;if(t>=1){for(let e of this.mats.toon)e.uniforms.uDissolve.value=0;this.setState(`idle`)}this.faceTarget(e,4),this.animate(e)}else if(this.hpBarShow>0&&(this.hpBarShow-=e),this.state===`dead`){this.deathT+=e,this.physics(e);let t=Math.min(1,this.deathT/1.1);for(let e of this.mats.toon)e.uniforms.uDissolve.value=Math.max(0,(t-.25)/.75);for(let e of this.mats.outline)e.uniforms.uDissolve.value=+(t>.3);this.deathT>.4&&this.deathT-e<=.4&&this.world.fx.burst(this.center,18,3,this.isBoss?0x9fe4ff:0xff8fb0,G.dot,.12,.9,{clock:`w`,gravity:-1}),this.deathT>1.2&&(this.removeMe=!0),this.animate(e)}else this.frozen>0?this.physics(e):(this.stunned>0&&(this.stunned-=e,this.stunned<=0&&(this.shield=this.shieldMax,this.setState(`idle`))),this.attackCd>0&&(this.attackCd-=e),this.physics(e),this.state===`hit`?(this.hitstun-=e,this.hitstun<=0&&this.setState(`idle`)):this.state===`air`?!this.isAirborne&&this.stateT>.1&&this.setState(`down`):this.state===`down`?this.stateT>.7&&this.setState(`getup`):this.state===`getup`?this.stateT>.45&&this.setState(`idle`):this.state!==`stun`&&this.think(e),this.animate(e))}},l_=null;function u_(){if(l_)return l_;let e=new Bd;e.color(0xf4ecdc),e.loft([{c:W(0,0,0),rx:.15,rz:.05},{c:W(0,.3,0),rx:.19,rz:.06},{c:W(0,.56,0),rx:.22,rz:.06},{c:W(0,.62,0),rx:.12,rz:.05}],{segs:4,capStart:!0,capEnd:!0}),e.color(0xc8283c),e.loft([{c:W(0,.12,0),rx:.175,rz:.075},{c:W(0,.16,0),rx:.18,rz:.078}],{segs:4,capStart:!0,capEnd:!0});let t=e.build(!1),n=t.getAttribute(`position`),r=t.getAttribute(`uv`);for(let e=0;e<n.count;e++)r.setXY(e,n.getX(e)/.44+.5,n.getY(e)/.62);e=new Bd,e.color(0xfbf6ea),e.loft([{c:W(0,0,0),rx:.02,rz:.02},{c:W(0,.13,0),rx:.15,rz:.08},{c:W(0,.3,0),rx:.02,rz:.02}],{segs:4,capStart:!0,capEnd:!0}),e.color(0xff2a3a).params({0:1}),e.superellipsoid(W(0,.14,.075),[.055,.018,.01],3);let i=e.build(!1);e=new Bd,e.color(0xf1e6d2),e.box(W(0,-.22,0),[.08,.44,.02]);let a=e.build(!1);e=new Bd,e.color(0xfdfaf2),e.loft([{c:W(0,0,0),rx:.006,rz:.04,front:W(0,1,0)},{c:W(0,0,.5),rx:.006,rz:.05,front:W(0,1,0)},{c:W(0,.03,.9),rx:.004,rz:.002,front:W(0,1,0)}],{segs:4,capStart:!0,capEnd:!0}),e.color(0xc8283c),e.box(W(0,0,-.06),[.03,.05,.14]);let o=e.build(!1);e=new Bd,e.color(0xf3e7cf),e.box(W(0,0,0),[.1,.18,.01]);let s=e.build(!1);return e=new Bd,e.color(0xd8283c),e.loft([{c:W(0,0,0),rx:.006,rz:.05,front:W(1,0,0)},{c:W(0,-.35,-.05),rx:.005,rz:.045,front:W(1,0,0)},{c:W(0,-.62,-.02),rx:.004,rz:.03,front:W(1,0,0)}],{segs:4,capStart:!0,capEnd:!0}),l_={torso:t,head:i,strip:a,blade:o,charm:s,ribbon:e.build(!1),tex:_p(5)}}var d_=class extends c_{torso;headP=new Bn;armL=new Bn;armR=new Bn;legL=new Bn;legR=new Bn;charms=[];ribbons=[];phase=H(0,10);swing=0;strafeDir=Math.random()<.5?1:-1;hitsDone=0;constructor(e,t=620){super(),this.displayName=`纸式神·斩`,this.pos.copy(e),this.height=1.45,this.radius=.42,this.speed=2.9,this.attackRange=1.9;let n=u_(),r=yu({vertexColors:!0,map:n.tex,mapOverlay:!1}),i=yu({vertexColors:!0}),a=Tu(n.torso,r,2.4);a.position.y=.55,a.castShadow=!0,this.torso=a,this.body.add(a);let o=Tu(n.head,i,2.2);this.headP.position.set(0,1.2,0),this.headP.add(o),this.body.add(this.headP);for(let[e,t]of[[this.armL,.22],[this.armR,-.22]])e.position.set(t,1.12,0),e.add(Tu(n.strip,i,2)),this.body.add(e);let s=Tu(n.blade,i,2);s.position.set(0,-.42,.02),this.armR.add(s);for(let[e,t]of[[this.legL,.09],[this.legR,-.09]]){e.position.set(t,.58,0);let r=Tu(n.strip,i,2);r.scale.set(.9,1.25,1),e.add(r),this.body.add(e)}for(let e=0;e<2;e++){let e=Tu(n.charm,r,1.6);this.charms.push(e),this.body.add(e)}for(let e of[1,-1]){let t=Tu(n.ribbon,i,1.6);t.position.set(e*.1,1.15,-.07),this.ribbons.push(t),this.body.add(t)}this.root.traverse(e=>e.castShadow=!0),this.setup(t)}think(e){let t=this.distToTarget(),n=this.target;switch(this.state){case`idle`:case`chase`:case`strafe`:if(this.faceTarget(e,7),t>this.attackRange){this.state!==`chase`&&this.setState(`chase`);let r=t>6?this.speed*1.25:this.speed;this.moveToward(n.pos,r,e)}else if(this.attackCd<=0&&this.world.requestToken(this))this.setState(`windup`),Q.enemyWind(),this.world.fx.telegraph(this.pos,{radius:2.3,yaw:this.yaw,halfAngle:.95,dur:.6});else{this.state!==`strafe`&&this.setState(`strafe`);let t=pd(n.pos,this.pos)+this.strafeDir*e*.5,r=2.6,i=n.pos.x+Math.sin(t)*r,a=n.pos.z+Math.cos(t)*r;this.moveToward(new z(i,0,a),this.speed*.5,e),this.stateT>2.5&&(this.strafeDir*=-1)}break;case`windup`:this.stateT<.35&&this.faceTarget(e,6),this.stateT>=.6&&(this.setState(`attack`),this.hitsDone=0);break;case`attack`:{let e=[.02,.3];if(this.hitsDone<e.length&&this.stateT>=e[this.hitsDone]){this.hitsDone++,Q.enemyHit();let e=this.yaw,t=this.pos.clone();this.world.fx.slash({center:t.clone().add(new z(0,1,0)).addScaledVector(this.facing(),.3),yaw:e,roll:this.hitsDone===1?20:-20,start:this.hitsDone===1?-80:80,sweep:this.hitsDone===1?160:-160,radius:1.5,thick:.3,color:0xff4a5a,core:0xffd0d0,dur:.22,clock:`w`}),this.world.hitPlayer(this,n=>fd(n,t)<2.4&&Math.abs(ud(pd(t,n)-e))<1.05,{dmg:140*this.dmgScale,push:3}),this.hitsDone===1&&this.pos.addScaledVector(this.facing(),.3)}this.stateT>.55&&this.setState(`recover`);break}case`recover`:this.stateT>.6&&(this.releaseToken(),this.attackCd=H(1.6,3.2),this.setState(`idle`))}}animate(e){this.phase+=e;let t=this.phase,n=this.state,r=Math.sin(t*3.2)*.04,i=0,a=Math.sin(t*1.6)*.04,o=.3,s=-.2,c=.1,l=0,u=0,d=0;if(n===`chase`)l=Math.sin(t*11)*.6,r=Math.abs(Math.sin(t*11))*.08,i=.2,c=-Math.sin(t*11)*.5,o=.6;else if(n===`strafe`)l=Math.sin(t*7)*.35,r=Math.abs(Math.sin(t*7))*.05;else if(n===`windup`){let e=Math.min(1,this.stateT/.45);o=-2.3*e,s=-.6*e,i=-.15*e,c=.6*e,this.body.rotation.y=-.5*e}else if(n===`attack`){let e=this.stateT<.3?Math.min(1,this.stateT/.06):1-Math.min(1,(this.stateT-.3)/.06);o=-2.3+3.4*(this.hitsDone>=1?e:0),s=-.4,i=.35,this.body.rotation.y=.5-(this.hitsDone>=2?.9:0)}else n===`hit`?(i=-.4*Math.max(0,this.hitstun*2),u=-.3):n===`air`?d=-.6-this.stateT*2:n===`down`?(d=-Math.PI/2,r=-.5):n===`getup`?(d=-Math.PI/2*(1-this.stateT/.45),r=-.5*(1-this.stateT/.45)):n===`dead`?d=-Math.min(1.4,this.deathT*3):n===`spawn`&&(r=-.5*(1-Math.min(1,this.stateT/this.spawnDur)));n!==`windup`&&n!==`attack`&&(this.body.rotation.y=cd(this.body.rotation.y,0,8,e)),this.body.position.y=r,this.body.rotation.x=cd(this.body.rotation.x,d===0?i:d,n===`down`?20:12,e),this.body.rotation.z=a,this.armR.rotation.x=cd(this.armR.rotation.x,o,18,e),this.armR.rotation.z=s,this.armL.rotation.x=cd(this.armL.rotation.x,c,10,e),this.armL.rotation.z=.25,this.legL.rotation.x=l,this.legR.rotation.x=-l,this.headP.rotation.x=u+Math.sin(t*2.1)*.05,this.ribbons.forEach((e,r)=>{let i=n===`chase`?2.2:1;e.rotation.x=.35*i+Math.sin(t*5+r*1.3)*.18*i,e.rotation.z=(r?-1:1)*(.15+Math.sin(t*3.3+r)*.1)}),this.charms.forEach((e,n)=>{let r=t*1.8+n*Math.PI;e.position.set(Math.cos(r)*.45,1+Math.sin(t*2+n)*.12,Math.sin(r)*.45),e.rotation.y=-r})}},f_=null;function p_(){if(f_)return f_;let e=new Bd,t=[];for(let e=0;e<=14;e++){let n=e/14,r=-.42+n*.84,i=.36*Math.sin(Math.PI*(.12+n*.76))+.02;t.push({c:W(0,r,0),rx:i,rz:i,color:e%2==0?U(0xffb46a):U(0xff9a50),params:[.55,0,0,1]})}e.loft(t,{segs:20,capStart:!0,capEnd:!0}),e.color(2759188).params({0:0}),e.loft([{c:W(0,.4,0),rx:.17,rz:.17},{c:W(0,.48,0),rx:.15,rz:.15}],{segs:16,capStart:!0,capEnd:!0}),e.loft([{c:W(0,-.48,0),rx:.15,rz:.15},{c:W(0,-.4,0),rx:.17,rz:.17}],{segs:16,capStart:!0,capEnd:!0}),e.tube([W(0,.48,0),W(0,.62,0),W(.06,.68,0)],.015,{segs:5}),e.color(0xc8283c),e.tube([W(0,-.48,0),W(0,-.62,0)],[.02,.012],{segs:5}),e.ellipsoid(W(0,-.7,0),[.035,.09,.035],{segs:8,rings:6}),e.color(3804176),e.superellipsoid(W(0,-.14,.3),[.17,.04,.05],3);let n=e.build(!1);e=new Bd,e.color(0xfffaf0),e.ellipsoid(W(0,0,0),[.14,.12,.05],{segs:14,rings:8}),e.color(1706512),e.ellipsoid(W(0,0,.04),[.05,.07,.03],{segs:10,rings:6}),e.color(0xffffff).params({0:1}),e.ellipsoid(W(-.025,.03,.065),[.018,.018,.01],{segs:6,rings:4});let r=e.build(!1);return e=new Bd,e.color(0xe0506a),e.loft([{c:W(0,0,0),rx:.05,rz:.012},{c:W(0,-.12,.03),rx:.045,rz:.012},{c:W(0,-.22,.02),rx:.025,rz:.01}],{segs:8,capStart:!0,capEnd:!0}),f_={body:n,eye:r,tongue:e.build(!1)}}var m_=class extends c_{lamp=new Bn;eye;tongue;phase=H(0,10);fired=0;wantDist=H(6.5,8.5);orbit=Math.random()<.5?1:-1;constructor(e,t=480){super(),this.displayName=`提灯妖`,this.pos.copy(e),this.height=1.9,this.radius=.45,this.speed=2.4,this.mass=.7,this.gravity=10;let n=p_(),r=yu({vertexColors:!0,emissiveBoost:1.9}),i=Tu(n.body,r,2.4,2757132);i.castShadow=!0,this.lamp.add(i),this.eye=Tu(n.eye,yu({vertexColors:!0}),1.6),this.eye.position.set(0,.08,.33),this.lamp.add(this.eye),this.tongue=Tu(n.tongue,yu({vertexColors:!0}),1.4),this.tongue.position.set(0,-.15,.33),this.lamp.add(this.tongue),this.lamp.position.y=1.45,this.body.add(this.lamp),this.setup(t)}get center(){return new z(this.pos.x,this.pos.y+this.air+1.45+this.lamp.position.y-1.45,this.pos.z)}think(e){let t=this.target,n=this.distToTarget();switch(this.faceTarget(e,5),this.state){case`idle`:case`chase`:case`strafe`:{let r=pd(t.pos,this.pos)+this.orbit*e*.35,i=new z(t.pos.x+Math.sin(r)*this.wantDist,0,t.pos.z+Math.cos(r)*this.wantDist);this.moveToward(i,n<4?this.speed*1.4:this.speed*.8,e),this.stateT>3&&(this.orbit*=-1,this.stateT=0),this.attackCd<=0&&n<13&&this.world.requestToken(this)&&(this.setState(`windup`),this.fired=0,Q.enemyWind());break}case`windup`:Math.random()<.5&&this.world.fx.p({pos:this.center.add(new z(H(-.6,.6),H(-.4,.6),H(-.6,.6))),vel:new z(0,0,0),life:.3,size:.12,size1:0,color:0xff9a40,alpha:0,alpha1:1,tex:G.ember,clock:`w`}),this.stateT>.85&&this.setState(`attack`);break;case`attack`:this.fired<3&&this.stateT>this.fired*.14&&(this.shoot(this.fired-1),this.fired++),this.stateT>.6&&this.setState(`recover`);break;case`recover`:this.stateT>.5&&(this.releaseToken(),this.attackCd=H(2.6,4.2),this.setState(`idle`))}}shoot(e){let t=this.world;Q.fireball();let n=this.center.add(this.facing().multiplyScalar(.4)).add(new z(0,-.1,0)),r=this.target.center.clone().sub(n).normalize();r.applyAxisAngle(new z(0,1,0),e*.22);let i=new pi(new Ca(.16,10,8),new ti({color:new B(0xff8a30).multiplyScalar(2.5),transparent:!0,blending:2,depthWrite:!1})),a=new e_(t,{owner:`enemy`,pos:n,vel:r.multiplyScalar(7.5),life:3.2,radius:.35,homing:null,mesh:i,spec:{dmg:110*this.dmgScale,element:`fire`,push:3},trail:e=>{t.fx.p({pos:e.pos,vel:new z(H(-.3,.3),.6,H(-.3,.3)),life:.4,size:.3,size1:.05,color:0xffc070,color1:0xff3a20,alpha:.9,alpha1:0,tex:G.ember,clock:`w`})},onHit:e=>{t.fx.burst(e.pos,10,4,0xff8a30,G.ember,.2,.4,{clock:`w`})}});t.projectiles.push(a)}animate(e){this.phase+=e;let t=this.phase,n=this.state,r=1.45+Math.sin(t*2.2)*.12,i=Math.sin(t*1.3)*.08,a=Math.sin(t*1.7)*.1,o=1,s=.2+Math.sin(t*4)*.15;n===`windup`?(o=1+Math.min(1,this.stateT/.85)*.15+Math.sin(this.stateT*40)*.02,s=.9):n===`attack`?(i=-.3,s=1.2):n===`hit`?(i=-.5,a=.3):n===`air`||n===`down`?(a=this.stateT*6,r=1):n===`dead`&&(a=this.deathT*5,r=1.45-this.deathT*1.2),this.lamp.position.y=cd(this.lamp.position.y,r,6,e),this.lamp.rotation.x=cd(this.lamp.rotation.x,i,8,e),this.lamp.rotation.z=n===`air`||n===`down`||n===`dead`?a:cd(this.lamp.rotation.z,a,8,e),this.lamp.scale.setScalar(cd(this.lamp.scale.x,o,12,e)),this.tongue.rotation.x=s,this.eye.scale.y=n===`hit`?.2:1,Math.random()<.25&&n!==`dead`&&this.world.fx.p({pos:this.center.add(new z(0,.62,0)),vel:new z(H(-.1,.1),.8,H(-.1,.1)),life:.5,size:.14,size1:.02,color:0xffd080,color1:0xff5020,alpha:.9,alpha1:0,tex:G.ember,clock:`w`})}},h_=Math.PI/180,g_=class{joints=new Map;cur=new Map;rest={};add(e,t){return this.joints.set(e,t),this.cur.set(e,new Sn),t}sample(e,t){if(t<=e[0].t)return{...this.rest,...e[0].p};for(let n=0;n<e.length-1;n++){let r=e[n],i=e[n+1];if(t<=i.t){let e=od((t-r.t)/Math.max(1e-4,i.t-r.t));return this.lerp({...this.rest,...r.p},{...this.rest,...i.p},e)}}return{...this.rest,...e[e.length-1].p}}lerp(e,t,n){let r={},i=new Set([...Object.keys(e),...Object.keys(t)]);for(let a of i){let i=e[a]??[0,0,0],o=t[a]??[0,0,0];r[a]=[i[0]+(o[0]-i[0])*n,i[1]+(o[1]-i[1])*n,i[2]+(o[2]-i[2])*n]}return r}apply(e,t,n){let r=t<=0?1:1-Math.exp(-t*n);for(let[t,n]of this.joints){let i=e[t]??this.rest[t]??[0,0,0],a=this.cur.get(t);a.x+=(i[0]*h_-a.x)*r,a.y+=(i[1]*h_-a.y)*r,a.z+=(i[2]*h_-a.z)*r,n.rotation.copy(a)}}},__=U(0xa3202e),v_=U(1907236),y_=U(0xc79a6a),b_=U(0xe8c37a);function x_(e,t=2.4){let n=new Bd;e(n);let r=Tu(n.build(!1),yu({vertexColors:!0,emissiveBoost:2.2}),t,1313810);return r.castShadow=!0,r}var S_=class extends c_{rp=new g_;atk=`sweep`;hitDone=!1;phase=H(0,10);dashDir=new z;constructor(e,t=3400){super(),this.displayName=`傀儡武者`,this.elite=!0,this.pos.copy(e),this.height=2.1,this.radius=.6,this.mass=4,this.speed=2.2,this.attackRange=3.2,this.shieldMax=this.shield=900,this.spawnDur=1.2,this.build(),this.setup(t)}build(){let e=this.rp,t=e.add(`hips`,new Bn);t.position.y=1,this.body.add(t),t.add(x_(e=>{e.color(__);for(let t=0;t<4;t++){let n=t/4*Math.PI*2+Math.PI/4,r=new R().setFromEuler(new Sn(0,n,0)),i=new z(Math.sin(n)*.2,-.18,Math.cos(n)*.17);e.superellipsoid(i,[.15,.17,.025],5,{quat:r.multiply(new R().setFromEuler(new Sn(.25,0,0)))})}e.color(b_),e.loft([{c:W(0,-.02,0),rx:.24,rz:.2},{c:W(0,.04,0),rx:.24,rz:.2}],{segs:16,capStart:!0,capEnd:!0})}));let n=e.add(`torso`,new Bn);n.position.y=.08,t.add(n),n.add(x_(e=>{e.color(y_),e.ellipsoid(W(0,.12,0),[.17,.16,.14],{segs:12,rings:8}),e.color(__).params2({0:.5});let t=[{c:W(0,.18,0),rx:.26,rz:.19},{c:W(0,.36,.01),rx:.31,rz:.22},{c:W(0,.55,0),rx:.3,rz:.2},{c:W(0,.62,0),rx:.18,rz:.14}];t.forEach((e,t)=>e.color=t===2?v_:__),e.loft(t,{segs:18,capStart:!0,capEnd:!0}),e.color(b_).params({0:.3}),e.ellipsoid(W(0,.42,.22),[.06,.06,.02],{segs:10,rings:6})}));let r=e.add(`head`,new Bn);r.position.y=.68,n.add(r),r.add(x_(e=>{e.color(y_),e.ellipsoid(W(0,.13,0),[.12,.14,.12],{segs:12,rings:8}),e.color(v_).params2({0:.6}),e.ellipsoid(W(0,.2,-.01),[.16,.13,.17],{segs:16,rings:8,vRange:[.45,1]});let t=[{c:W(0,.19,-.02),rx:.17,rz:.18},{c:W(0,.08,-.04),rx:.25,rz:.24}];t.forEach(e=>e.color=__),e.loft(t,{segs:18,thickness:.012,arc:[Math.PI*.55,Math.PI*1.45]}),e.color(b_).params({0:.4}).params2({0:.8});let n=[];for(let e=0;e<=10;e++){let t=-1.2+e/10*2.4;n.push(W(Math.sin(t)*.2,.36+Math.cos(t)*.1,.12))}e.tube(n,n.map((e,t)=>.004+.014*Math.sin(t/10*Math.PI)),{segs:5}),e.color(U(6950936)).params({0:0}).params2({0:0}),e.superellipsoid(W(0,.08,.1),[.1,.08,.04],3),e.color(U(0xff3040)).params({0:1});for(let t of[1,-1])e.ellipsoid(W(t*.045,.13,.13),[.025,.012,.01],{segs:8,rings:4});e.color(U(0xfff4e0)).params({0:0});for(let t of[1,-1])e.tube([W(t*.03,.04,.135),W(t*.035,0,.13)],[.008,.001],{segs:4})}));for(let t of[1,-1]){let r=t>0?`L`:`R`,i=e.add(`sh`+r,new Bn);i.position.set(t*.34,.5,0),n.add(i),i.add(x_(e=>{e.color(y_),e.ellipsoid(W(0,0,0),[.075,.075,.075],{segs:10,rings:6}),e.tube([W(0,0,0),W(0,-.34,0)],[.06,.05],{segs:10}),e.color(__).params2({0:.4});let n=new R().setFromEuler(new Sn(0,0,t*.25));e.superellipsoid(W(t*.06,-.1,0),[.04,.16,.15],5,{quat:n}),e.color(b_),e.superellipsoid(W(t*.09,0,0),[.03,.03,.13],4,{quat:n})}));let a=e.add(`fore`+r,new Bn);if(a.position.set(0,-.36,0),i.add(a),a.add(x_(e=>{e.color(y_),e.ellipsoid(W(0,0,0),[.055,.055,.055],{segs:10,rings:6}),e.color(v_),e.tube([W(0,-.02,0),W(0,-.3,0)],[.058,.048],{segs:10}),e.color(y_),e.ellipsoid(W(0,-.36,.01),[.05,.06,.05],{segs:10,rings:6})})),t<0){let t=e.add(`wpn`,new Bn);t.position.set(-.07,-.36,.02),a.add(t),t.add(x_(e=>{e.color(U(3810328)),e.tube([W(0,.7,0),W(0,-1.35,0)],.025,{segs:8}),e.color(b_),e.tube([W(0,-1.32,0),W(0,-1.42,0)],.035,{segs:8}),e.color(U(0xdfe6f0)).params2({0:.9});let t=[];for(let e=0;e<=10;e++){let n=e/10;t.push({c:W(0,-1.42-n*.62,.05*n*n),rx:.008*(1-n*.6),rz:.05*(1-n**3)+.002,front:W(0,0,1),color:n>.1?U(0xdfe6f0):b_,params:[n>.2?.25:0,0,0,1]})}e.loft(t,{segs:6,capStart:!0,capEnd:!0})},1.8))}}for(let n of[1,-1]){let r=n>0?`L`:`R`,i=e.add(`leg`+r,new Bn);i.position.set(n*.15,0,0),t.add(i),i.add(x_(e=>{e.color(y_),e.ellipsoid(W(0,0,0),[.08,.08,.08],{segs:10,rings:6}),e.color(v_),e.tube([W(0,0,0),W(0,-.45,0)],[.075,.06],{segs:10})}));let a=e.add(`knee`+r,new Bn);a.position.set(0,-.48,0),i.add(a),a.add(x_(e=>{e.color(y_),e.ellipsoid(W(0,0,0),[.065,.065,.065],{segs:10,rings:6}),e.color(__),e.superellipsoid(W(0,-.22,.03),[.07,.22,.06],4),e.color(v_),e.superellipsoid(W(0,-.5,.06),[.08,.04,.14],4)}))}e.rest={hips:[0,0,0],torso:[6,0,0],head:[-4,0,0],shL:[-40,20,10],foreL:[-60,0,0],shR:[-40,-10,-12],foreR:[-40,0,0],wpn:[-50,0,0],legL:[-10,0,6],kneeL:[14,0,0],legR:[12,0,-6],kneeR:[14,0,0]}}think(e){let t=this.distToTarget(),n=this.target;switch(this.state){case`idle`:case`chase`:case`strafe`:this.faceTarget(e,4),this.attackCd<=0&&t<7?(this.atk=t>4.2?`thrust`:Math.random()<.55?`sweep`:`slam`,this.startWindup()):t>this.attackRange?(this.state!==`chase`&&this.setState(`chase`),this.moveToward(n.pos,this.speed,e)):this.state!==`idle`&&this.setState(`idle`);break;case`windup`:{let t=this.atk===`slam`?1:.9;this.stateT<t*.5&&this.faceTarget(e,3),this.stateT>=t&&(this.setState(`attack`),this.hitDone=!1,this.atk===`thrust`&&this.dashDir.copy(this.facing()));break}case`attack`:this.doAttack(e);break;case`recover`:this.stateT>.8&&(this.attackCd=H(1.2,2.4),this.setState(`idle`))}}startWindup(){this.setState(`windup`),Q.enemyWind();let e=this.world;this.atk===`sweep`?e.fx.telegraph(this.pos,{radius:3.8,yaw:this.yaw,halfAngle:1.75,dur:.9}):this.atk===`thrust`?e.fx.telegraph(this.pos,{radius:1,yaw:this.yaw,rect:{width:1.8,length:6.5},dur:.9}):e.fx.telegraph(this.pos.clone().addScaledVector(this.facing(),2.4),{radius:2.8,dur:1})}doAttack(e){let t=this.world,n=this.pos.clone(),r=this.yaw;if(this.atk===`sweep`)!this.hitDone&&this.stateT>.08&&(this.hitDone=!0,Q.enemyHit(),t.fx.slash({center:n.clone().add(new z(0,1.1,0)),yaw:r,roll:4,start:-110,sweep:220,radius:3.4,thick:.6,color:0xff3a4a,core:0xffd0d0,dur:.3,clock:`w`}),t.hitPlayer(this,e=>fd(e,n)<4.1&&Math.abs(ud(pd(n,e)-r))<1.85,{dmg:230*this.dmgScale,kind:`heavy`,push:6}),t.cam.shake(.06)),this.stateT>.5&&this.setState(`recover`);else if(this.atk===`thrust`){if(this.stateT<.28&&this.pos.addScaledVector(this.dashDir,18*e),!this.hitDone&&this.stateT>.05){let e=n.clone();t.hitPlayer(this,t=>{let n=t.clone().sub(e),r=n.dot(this.dashDir),i=n.clone().addScaledVector(this.dashDir,-r).length();return r>-.5&&r<2.6&&i<1.1},{dmg:260*this.dmgScale,kind:`heavy`,push:7})!==`none`&&(this.hitDone=!0)}this.stateT>.04&&this.stateT<.3&&Math.random()<.6&&t.fx.pa({pos:n.clone().add(new z(H(-.3,.3),.2,H(-.3,.3))),vel:new z(0,1,0),life:.5,size:.5,size1:1,color:0xd8c8c0,alpha:.4,alpha1:0,tex:G.smoke,clock:`w`}),this.stateT>.7&&this.setState(`recover`)}else{if(!this.hitDone&&this.stateT>.14){this.hitDone=!0;let e=n.clone().addScaledVector(this.facing(),2.4);Q.boom(),t.fx.ring(e.clone().setY(.08),.3,3.4,.45,0xff5a5a,{clock:`w`}),t.fx.burst(e.clone().setY(.2),16,5,0xc8b0a0,G.smoke,.5,.8,{clock:`w`,gravity:2}),t.cam.shake(.15),t.hitPlayer(this,t=>fd(t,e)<2.9,{dmg:300*this.dmgScale,kind:`knock`,push:6})}this.stateT>.6&&this.setState(`recover`)}}animate(e){this.phase+=e;let t=this.state,n=this.stateT,r=this.rp,i={...r.rest},a=10,o=Math.sin(this.phase*2)*2;if(i.torso=[6+o,0,0],t===`chase`){let e=Math.sin(this.phase*7);i={...i,legL:[-25*e,0,6],legR:[25*e,0,-6],kneeL:[20+15*Math.max(0,e),0,0],kneeR:[20+15*Math.max(0,-e),0,0],torso:[12,0,0]}}else if(t===`windup`||t===`attack`||t===`recover`){let e=this.atk,o=t===`windup`?Math.min(1,n/.5):1;if(e===`sweep`){let e={torso:[8,-70,0],shR:[-80,-40,-50],foreR:[-20,0,0],shL:[-60,-30,20],foreL:[-60,0,0],legL:[-30,0,10],kneeL:[30,0,0],legR:[20,0,-12],kneeR:[20,0,0],wpn:[-6,0,0]},s={torso:[10,80,0],shR:[-80,60,-50],foreR:[-10,0,0],shL:[-50,20,30],foreL:[-60,0,0],legL:[-30,0,10],kneeL:[30,0,0],legR:[20,0,-12],kneeR:[20,0,0],wpn:[-6,0,0]};i=t===`windup`?r.lerp(i,{...i,...e},o):t===`attack`?r.lerp({...i,...e},{...i,...s},Math.min(1,n/.1)):{...i,...s},a=t===`attack`?30:8}else if(e===`thrust`){let e={torso:[0,-30,0],shR:[-50,0,-20],foreR:[-100,0,0],shL:[-70,30,20],foreL:[-50,0,0],legL:[-30,0,6],kneeL:[40,0,0],legR:[30,0,-6],kneeR:[30,0,0],wpn:[-6,0,0],hips:[0,0,0]},n={torso:[20,10,0],shR:[-95,0,-5],foreR:[0,0,0],shL:[-85,20,10],foreL:[-20,0,0],legL:[-55,0,6],kneeL:[50,0,0],legR:[40,0,-6],kneeR:[10,0,0],wpn:[-6,0,0]};i=t===`windup`?r.lerp(i,{...i,...e},o):{...i,...n},a=t===`attack`?25:8}else{let e={torso:[-20,0,0],head:[-10,0,0],shR:[-170,0,-15],foreR:[-20,0,0],shL:[-170,0,15],foreL:[-20,0,0],wpn:[-6,0,0],legL:[-10,0,6],kneeL:[10,0,0],legR:[10,0,-6]},n={torso:[45,0,0],head:[-20,0,0],shR:[-60,0,-10],foreR:[0,0,0],shL:[-60,0,10],foreL:[-10,0,0],wpn:[-6,0,0],legL:[-50,0,6],kneeL:[60,0,0],legR:[30,0,-6],kneeR:[20,0,0]};i=t===`windup`?r.lerp(i,{...i,...e},o):{...i,...n},a=t===`attack`?30:6}}else t===`hit`||t===`stun`?(i={...i,torso:[-20,0,10],head:[-20,0,0],shR:[-10,0,-30],shL:[-10,0,30]},t===`stun`&&(i={...i,torso:[35,0,5],head:[30,0,0],legL:[-60,0,6],kneeL:[100,0,0],legR:[0,0,-6],kneeR:[90,0,0],shR:[10,0,-20],foreR:[-20,0,0]})):t===`dead`&&(i={...i,torso:[50,0,0],head:[40,0,0],legL:[-80,0,6],kneeL:[110,0,0],legR:[-80,0,-6],kneeR:[110,0,0],shR:[20,0,-40],shL:[20,0,40]},a=4);r.apply(i,a,e),this.body.position.y=t===`stun`?-.35:t===`dead`?-Math.min(.6,this.deathT):0,this.shield>0&&Math.random()<.12&&this.world.fx.p({pos:this.center.add(new z(H(-.6,.6),H(-.8,.8),H(-.6,.6))),vel:new z(0,.6,0),life:.6,size:.08,size1:0,color:0xff7a8a,alpha:.9,alpha1:0,tex:G.rune,clock:`w`})}},C_=U(2304580),w_=U(3620970),T_=U(9083584),E_=U(0x9fe4ff),D_=U(3811410),O_=U(8228789);function k_(e,t=3){let n=new Bd;e(n);let r=Tu(n.build(!1),yu({vertexColors:!0,emissiveBoost:2.4}),t,658456);return r.castShadow=!0,r}function A_(e,t,n,r,i){let a=new R().setFromUnitVectors(new z(0,1,0),i.clone().normalize()),o=[{c:t.clone(),rx:r*.6,rz:r*.6},{c:t.clone().add(new z(0,n*.45,0).applyQuaternion(a)),rx:r,rz:r},{c:t.clone().add(new z(0,n,0).applyQuaternion(a)),rx:.002,rz:.002}];o.forEach(e=>{e.color=E_,e.params=[.55,0,0,1]}),e.loft(o,{segs:6,capStart:!0,capEnd:!0})}var j_=class extends c_{rp=new g_;atk=`sweep`;phase2=!1;roaring=0;hitDone=0;t=0;leapFrom=new z;leapTo=new z;dashDir=new z;dashN=0;pillarPts=[];waveR=0;waveHit=!1;lastAtk=null;eyes=[];aura=0;intro=0;constructor(e,t=26e3){super(),this.isBoss=!0,this.displayName=`霜铠鬼神 · 氷牙`,this.pos.copy(e),this.height=3.6,this.radius=1.15,this.mass=20,this.speed=2.6,this.shieldMax=this.shield=2600,this.spawnDur=1.6,this.attackCd=2,this.build(),this.setup(t)}build(){let e=this.rp,t=e.add(`hips`,new Bn);t.position.y=1.72,this.body.add(t),t.add(k_(e=>{for(let t=0;t<7;t++){let n=t/7*nd,r=new R().setFromEuler(new Sn(.22,n,0));e.color(t%2?C_:w_).params2({0:.4}),e.superellipsoid(new z(Math.sin(n)*.42,-.32,Math.cos(n)*.36),[.22,.34,.04],5,{quat:r})}e.color(D_),e.loft([{c:W(0,-.1,0),rx:.45,rz:.38},{c:W(0,.12,0),rx:.42,rz:.36}],{segs:18,capStart:!0,capEnd:!0}),e.color(T_).params2({0:.6}),e.loft([{c:W(0,0,0),rx:.47,rz:.4},{c:W(0,.06,0),rx:.47,rz:.4}],{segs:18,capStart:!0,capEnd:!0})}));let n=e.add(`torso`,new Bn);n.position.y=.12,t.add(n),n.add(k_(e=>{let t=[{c:W(0,.05,0),rx:.42,rz:.34},{c:W(0,.4,.04),rx:.56,rz:.42},{c:W(0,.8,.03),rx:.62,rz:.44},{c:W(0,1.05,0),rx:.5,rz:.36},{c:W(0,1.15,0),rx:.26,rz:.22}];t.forEach((e,t)=>e.color=t===1?w_:C_),e.params2({0:.5}),e.loft(t,{segs:22,capStart:!0,capEnd:!0}),e.color(E_).params({0:.9}),e.superellipsoid(W(0,.72,.45),[.12,.12,.03],2.2),e.params({0:0});for(let t=0;t<6;t++){let t=H(-1,1);A_(e,W(t*.35,.7+H(0,.35),-.32),H(.35,.7),H(.06,.1),new z(t*.5,.8,-.8))}}));let r=e.add(`head`,new Bn);r.position.y=1.18,n.add(r),r.add(k_(e=>{e.color(O_),e.ellipsoid(W(0,.22,.04),[.22,.25,.22],{segs:14,rings:10}),e.color(C_).params2({0:.6}),e.ellipsoid(W(0,.32,0),[.28,.24,.29],{segs:18,rings:10,vRange:[.45,1]});let t=[{c:W(0,.3,-.02),rx:.29,rz:.3},{c:W(0,.12,-.08),rx:.42,rz:.4}];t.forEach(e=>e.color=w_),e.loft(t,{segs:20,thickness:.02,arc:[Math.PI*.5,Math.PI*1.5]}),e.color(U(1711928)).params2({0:.3}),e.superellipsoid(W(0,.16,.2),[.2,.15,.07],3),e.color(U(0xeaf6ff));for(let t of[1,-1])e.tube([W(t*.08,.06,.25),W(t*.09,-.06,.24)],[.025,.002],{segs:5});for(let t of[1,-1]){let n=[W(t*.18,.42,.08),W(t*.34,.62,.05),W(t*.4,.88,-.05),W(t*.36,1.05,-.12)];e.color(E_).params({0:.55}),e.tube(n,[.07,.055,.035,.004],{segs:8}),e.params({0:0})}e.color(U(0xe8c37a)).params2({0:.8}),e.superellipsoid(W(0,.5,.26),[.08,.1,.02],3)}));for(let e of[1,-1]){let t=new pi(new Ca(.035,8,6),new ti({color:new B(0x9ff0ff).multiplyScalar(3)}));t.position.set(e*.08,.2,.27),t.scale.set(1.6,.6,.6),r.add(t),this.eyes.push(t)}for(let t of[1,-1]){let r=t>0?`L`:`R`,i=e.add(`sh`+r,new Bn);i.position.set(t*.66,.92,0),n.add(i),i.add(k_(e=>{e.color(O_),e.ellipsoid(W(0,0,0),[.17,.17,.17],{segs:12,rings:8}),e.color(D_),e.tube([W(0,0,0),W(0,-.66,0)],[.16,.14],{segs:12}),e.color(w_).params2({0:.5});let n=new R().setFromEuler(new Sn(0,0,t*.35));e.superellipsoid(W(t*.12,.06,0),[.32,.1,.32],4,{quat:n}),e.color(C_),e.superellipsoid(W(t*.18,-.16,0),[.08,.3,.3],5,{quat:n}),e.color(T_),e.superellipsoid(W(t*.22,.08,0),[.25,.04,.26],4,{quat:n});for(let n=0;n<3;n++)A_(e,W(t*(.15+n*.07),.12,-.12+n*.12),H(.3,.55),.06,new z(t*.5,1,H(-.3,.3)))}));let a=e.add(`fore`+r,new Bn);if(a.position.set(0,-.68,0),i.add(a),a.add(k_(e=>{e.color(O_),e.ellipsoid(W(0,0,0),[.14,.14,.14],{segs:10,rings:6}),e.color(C_).params2({0:.6}),e.loft([{c:W(0,-.05,0),rx:.17,rz:.17},{c:W(0,-.45,0),rx:.19,rz:.19},{c:W(0,-.58,0),rx:.15,rz:.15}],{segs:12,capStart:!0,capEnd:!0}),e.color(O_),e.ellipsoid(W(0,-.7,.02),[.13,.14,.12],{segs:10,rings:8})})),t<0){let t=e.add(`sword`,new Bn);t.position.set(0,-.7,.02),a.add(t),t.add(k_(e=>{e.color(U(1710632)),e.tube([W(0,.35,0),W(0,-.38,0)],.055,{segs:8}),e.color(T_).params2({0:.7}),e.loft([{c:W(0,-.4,0),rx:.3,rz:.1,front:W(0,0,1)},{c:W(0,-.46,0),rx:.3,rz:.1,front:W(0,0,1)}],{segs:10,capStart:!0,capEnd:!0});let t=[];for(let e=0;e<=16;e++){let n=e/16,r=.14*(1-n**2.5)+.01;t.push({c:W(0,-.48-n*2.5,.1*n*n),rx:.035*(1-n*.5),rz:r*(1+(e%3==1?.18:0)),front:W(0,0,1),color:e=>Math.cos(e)>.3?U(0xe8f8ff):E_,params:[.5,0,0,1]})}e.params2({0:.9}),e.loft(t,{segs:6,capStart:!0,capEnd:!0})},2.4))}}for(let n of[1,-1]){let r=n>0?`L`:`R`,i=e.add(`leg`+r,new Bn);i.position.set(n*.26,-.05,0),t.add(i),i.add(k_(e=>{e.color(D_),e.tube([W(0,0,0),W(0,-.8,0)],[.2,.16],{segs:12}),e.color(w_).params2({0:.5}),e.superellipsoid(W(0,-.4,.12),[.18,.3,.08],4)}));let a=e.add(`knee`+r,new Bn);a.position.set(0,-.84,0),i.add(a),a.add(k_(e=>{e.color(C_).params2({0:.6}),e.ellipsoid(W(0,0,.06),[.16,.16,.16],{segs:10,rings:8}),e.loft([{c:W(0,-.05,0),rx:.16,rz:.17},{c:W(0,-.6,0),rx:.14,rz:.15},{c:W(0,-.78,0),rx:.15,rz:.15}],{segs:12,capStart:!0,capEnd:!0}),e.color(w_),e.superellipsoid(W(0,-.83,.1),[.17,.07,.3],4),A_(e,W(0,-.1,.16),.3,.05,new z(0,.6,1))}))}e.rest={hips:[0,0,0],torso:[8,0,0],head:[-6,0,0],shL:[-10,0,18],foreL:[-30,0,0],shR:[-24,0,-16],foreR:[-30,0,0],sword:[-40,0,0],legL:[-8,0,8],kneeL:[12,0,0],legR:[10,0,-8],kneeR:[12,0,0]}}takeHit(e,t,n){if(this.roaring>0)return`immune`;let r=super.takeHit(e,t,n);return r===`hit`&&!this.phase2&&this.hp<this.maxHp*.5&&this.enterPhase2(),r}enterPhase2(){this.phase2=!0,this.roaring=2.4,this.frozen=0,this.stunned=0,this.setState(`idle`),this.shield=this.shieldMax,this.speed=3.2,Q.roar();let e=this.world;e.hooks.banner?.(`氷牙 · 怒`,`PHASE II`),e.cam.shake(.4),e.fx.ring(this.pos.clone().setY(.1),1,14,1,0x9fe4ff,{clock:`w`}),e.fx.crystalBurst(this.pos,30,6,2,1.6,`w`),e.hitPlayer(this,e=>fd(e,this.pos)<6,{dmg:80,kind:`knock`,push:12}),e.hooks.onBossPhase?.(2);for(let e of this.eyes)e.material.color.set(new B(0xff6a9a).multiplyScalar(3))}think(e){if(this.world,this.t+=e,this.roaring>0){this.roaring-=e,this.faceTarget(e,2);return}let t=this.distToTarget();switch(this.state){case`idle`:case`chase`:case`strafe`:this.faceTarget(e,2.5),this.attackCd<=0?this.pickAttack(t):t>4.5?(this.state!==`chase`&&this.setState(`chase`),this.moveToward(this.target.pos,this.speed,e)):this.state!==`idle`&&this.setState(`idle`);break;case`windup`:this.windup(e);break;case`attack`:this.attack(e);break;case`recover`:this.stateT>(this.phase2?.7:1)&&(this.attackCd=this.phase2?H(.5,1.1):H(1,1.8),this.setState(`idle`))}}pickAttack(e){let t=[];e<6.5&&t.push(`sweep`,`sweep`,`wave`),e>4&&t.push(`leap`),this.phase2?(t.push(`pillars`,`charge`),e<8&&t.push(`breath`)):t.push(`wave`);let n=t[Math.floor(Math.random()*t.length)];n===this.lastAtk&&t.length>1&&(n=t[(t.indexOf(n)+1)%t.length]),this.atk=n,this.lastAtk=n,this.hitDone=0,this.setState(`windup`),Q.enemyWind();let r=this.world,i=this.target.pos.clone();switch(n){case`sweep`:r.fx.telegraph(this.pos,{radius:6.2,yaw:this.yaw,halfAngle:2,dur:1.05});break;case`leap`:this.leapFrom.copy(this.pos),this.leapTo.copy(i),r.fx.telegraph(i,{radius:4.2,dur:1.55});break;case`wave`:r.fx.telegraph(this.pos,{radius:3,dur:.85,color:0x9fe4ff});break;case`pillars`:this.pillarPts=[i.clone()];for(let e=0;e<5;e++)this.pillarPts.push(i.clone().add(new z(H(-5,5),0,H(-5,5))));this.pillarPts.forEach((e,t)=>r.fx.telegraph(e,{radius:1.9,dur:1+t*.12,color:0x9fe4ff}));break;case`charge`:this.dashN=0,this.faceTargetNow(),r.fx.telegraph(this.pos,{radius:1,yaw:this.yaw,rect:{width:2.8,length:10},dur:.75});break;case`breath`:r.fx.telegraph(this.pos,{radius:9,yaw:this.yaw,halfAngle:.62,dur:2.3,color:8378623})}}faceTargetNow(){this.yaw=pd(this.pos,this.target.pos)}windup(e){let t={sweep:1.05,leap:.55,wave:.85,pillars:1,charge:this.dashN===0?.75:.45,breath:1};this.atk===`sweep`&&this.stateT<.5&&this.faceTarget(e,2),this.atk===`breath`&&this.stateT<.4&&this.faceTarget(e,2),this.stateT>=t[this.atk]&&this.setState(`attack`)}attack(e){let t=this.world,n=this.pos.clone(),r=this.stateT;switch(this.atk){case`sweep`:!this.hitDone&&r>.1&&(this.hitDone=1,Q.enemyHit(),Q.swing(!0),t.fx.slash({center:n.clone().add(new z(0,1.6,0)),yaw:this.yaw,roll:6,start:-120,sweep:240,radius:5.4,thick:1,color:8378623,core:0xffffff,dur:.38,clock:`w`}),t.hitPlayer(this,e=>fd(e,n)<6.5&&Math.abs(ud(pd(n,e)-this.yaw))<2.1,{dmg:380,kind:`heavy`,push:9}),t.cam.shake(.18)),r>.6&&this.setState(`recover`);break;case`leap`:if(r<1){let e=+r;this.pos.lerpVectors(this.leapFrom,this.leapTo,e),this.air=Math.sin(e*Math.PI)*5}else this.hitDone||(this.hitDone=1,this.air=0,this.pos.copy(this.leapTo),Q.boom(!0),t.fx.ring(this.leapTo.clone().setY(.1),.5,6,.6,0x9fe4ff,{clock:`w`}),t.fx.crystalBurst(this.leapTo,14,3.6,1.6,1.4,`w`),t.fx.burst(this.leapTo.clone().setY(.3),20,6,0xd8e8ff,G.smoke,.7,.9,{clock:`w`,gravity:1}),t.cam.shake(.35),t.hitPlayer(this,e=>fd(e,this.leapTo)<4.3,{dmg:450,kind:`knock`,push:10}));r>1.9&&this.setState(`recover`);break;case`wave`:{this.hitDone||(this.hitDone=1,this.waveR=1.5,this.waveHit=!1,Q.boom(!0),t.fx.ring(n.clone().setY(.12),1.5,15,1.35,0x9fe4ff,{clock:`w`,soft:.25}),t.fx.ring(n.clone().setY(.6),1.5,15,1.35,0xffffff,{clock:`w`,soft:.15,alpha:.6}),t.cam.shake(.25));let e=this.waveR;this.waveR=1.5+13.5*(1-(1-Math.min(1,r/1.35))**3),this.waveHit||t.hitPlayer(this,t=>{let r=fd(t,n);return r>=e-.5&&r<=this.waveR+.3},{dmg:260,kind:`knock`,push:8})!==`none`&&(this.waveHit=!0);for(let e=0;e<4;e++){let e=H(0,nd);t.fx.p({pos:new z(n.x+Math.cos(e)*this.waveR,.2,n.z+Math.sin(e)*this.waveR),vel:new z(0,H(1,3),0),life:.4,size:.18,size1:0,color:0xbfefff,alpha:1,alpha1:0,tex:G.shard,clock:`w`})}r>1.4&&this.setState(`recover`);break}case`pillars`:this.pillarPts.forEach((e,n)=>{let i=n*.12;this.hitDone<=n&&r>=i&&(this.hitDone=n+1,Q.ice(),t.fx.crystalBurst(e,9,1.4,2.8,1.3,`w`),t.fx.flare(e.clone().setY(1),2.6,0x9fe4ff,.3,`w`),t.hitPlayer(this,t=>fd(t,e)<2,{dmg:300,kind:`launch`,push:2}))}),r>1.2&&this.setState(`recover`);break;case`charge`:r<.4?(r<e*1.5&&this.dashDir.copy(this.facing()),this.pos.addScaledVector(this.dashDir,25*e),Math.random()<.7&&t.fx.pa({pos:n.clone().add(new z(H(-.6,.6),.3,H(-.6,.6))),vel:new z(0,1,0),life:.6,size:.8,size1:1.6,color:0xd8e8ff,alpha:.4,alpha1:0,tex:G.smoke,clock:`w`}),this.hitDone||t.hitPlayer(this,e=>fd(e,this.pos)<2,{dmg:280,kind:`heavy`,push:9})!==`none`&&(this.hitDone=1)):r>.55&&(this.dashN++,this.dashN<3?(this.hitDone=0,this.faceTargetNow(),t.fx.telegraph(this.pos,{radius:1,yaw:this.yaw,rect:{width:2.8,length:10},dur:.45}),this.setState(`windup`)):this.setState(`recover`));break;case`breath`:{let e=this.center.add(new z(0,1.1,0)).addScaledVector(this.facing(),.6);for(let n=0;n<6;n++){let n=this.facing().applyAxisAngle(new z(0,1,0),H(-.55,.55));n.y=H(-.35,-.1),t.fx.p({pos:e,vel:n.multiplyScalar(H(9,14)),life:.75,size:.35,size1:1.4,color:0xdff6ff,color1:6273279,alpha:.7,alpha1:0,tex:G.smoke,clock:`w`,drag:.8})}Math.floor(r/.2)>this.hitDone-1&&r<1.3&&(this.hitDone++,t.hitPlayer(this,e=>fd(e,n)<9&&Math.abs(ud(pd(n,e)-this.yaw))<.65,{dmg:75,kind:`light`,push:2,element:`ice`})),r>1.6&&this.setState(`recover`);break}}}animate(e){this.t+=0;let t=this.state,n=this.stateT,r=this.rp,i={...r.rest},a=8,o=Math.sin(performance.now()*.0018)*2;if(i.torso=[8+o,0,0],this.roaring>0||t===`spawn`)i={...i,torso:[-18,0,0],head:[-25,0,0],shL:[-30,0,60],foreL:[-60,0,0],shR:[-30,0,-60],foreR:[-60,0,0],sword:[-20,0,0]},a=6;else if(t===`chase`){let e=Math.sin(this.stateT*5);i={...i,legL:[-22*e,0,8],legR:[22*e,0,-8],kneeL:[15+15*Math.max(0,e),0,0],kneeR:[15+15*Math.max(0,-e),0,0],torso:[12,-6*e,0]}}else if(t===`windup`||t===`attack`||t===`recover`){let e=this.atk,o=t===`windup`?Math.min(1,n/.6):1,s={},c={};e===`sweep`?(s={torso:[10,-65,0],shR:[-70,-50,-60],foreR:[-20,0,0],sword:[-10,0,0],shL:[-40,0,40],legL:[-25,0,12],kneeL:[30,0,0],legR:[20,0,-14],kneeR:[25,0,0]},c={torso:[12,75,0],shR:[-75,70,-60],foreR:[-10,0,0],sword:[-10,0,0],shL:[-20,0,50],legL:[-25,0,12],kneeL:[30,0,0],legR:[20,0,-14],kneeR:[25,0,0]}):e===`leap`?(s={torso:[30,0,0],legL:[-50,0,10],kneeL:[80,0,0],legR:[-50,0,-10],kneeR:[80,0,0],shR:[-170,0,-10],foreR:[-30,0,0],sword:[-10,0,0],shL:[-160,0,20]},c=t===`attack`&&n<1?{torso:[-10,0,0],shR:[-180,0,-10],foreR:[-20,0,0],sword:[-10,0,0],shL:[-170,0,20],legL:[-40,0,10],kneeL:[60,0,0],legR:[10,0,-10],kneeR:[40,0,0]}:{torso:[40,0,0],head:[-20,0,0],shR:[-60,0,-10],foreR:[-5,0,0],sword:[-5,0,0],shL:[-60,0,20],legL:[-55,0,10],kneeL:[80,0,0],legR:[30,0,-10],kneeR:[30,0,0]}):e===`wave`?(s={torso:[-10,0,0],legR:[-60,0,-10],kneeR:[70,0,0],shL:[-20,0,60],shR:[-20,0,-50]},c={torso:[25,0,0],legR:[-10,0,-14],kneeR:[20,0,0],legL:[-20,0,12],kneeL:[40,0,0],shL:[-30,0,50],shR:[-50,0,-40],sword:[-10,0,0]}):e===`pillars`?(s={torso:[-12,0,0],head:[-20,0,0],shR:[-175,0,-5],foreR:[-5,0,0],sword:[0,0,0],shL:[-60,0,40]},c={torso:[30,0,0],head:[-10,0,0],shR:[-40,0,-5],foreR:[0,0,0],sword:[-5,0,0],shL:[-30,0,30],legL:[-30,0,10],kneeL:[40,0,0]}):e===`charge`?(s={torso:[35,-20,0],shR:[10,0,-40],foreR:[-20,0,0],sword:[-80,0,0],shL:[-60,0,30],legL:[-40,0,10],kneeL:[50,0,0],legR:[30,0,-10],kneeR:[20,0,0]},c={torso:[40,10,0],shR:[-80,30,-30],foreR:[0,0,0],sword:[0,0,0],shL:[-40,0,40],legL:[-50,0,10],kneeL:[40,0,0],legR:[40,0,-10],kneeR:[10,0,0]}):(s={torso:[-20,0,0],head:[-30,0,0],shL:[-30,0,50],shR:[-30,0,-50]},c={torso:[20,0,0],head:[10,0,0],shL:[-50,0,40],shR:[-50,0,-40],legL:[-20,0,10],kneeL:[30,0,0]}),i=t===`windup`?r.lerp(i,{...i,...s},o):t===`attack`?r.lerp({...i,...s},{...i,...c},Math.min(1,n/.12)):r.lerp({...i,...c},i,Math.min(1,n/.8)),a=t===`attack`?22:7}else t===`stun`?(i={...i,torso:[40,0,6],head:[30,0,0],legL:[-70,0,10],kneeL:[110,0,0],legR:[-10,0,-10],kneeR:[100,0,0],shR:[10,0,-30],foreR:[-40,0,0],sword:[-60,0,0],shL:[0,0,30]},a=5):t===`dead`&&(i={...i,torso:[55,0,10],head:[40,0,0],legL:[-90,0,10],kneeL:[120,0,0],legR:[-90,0,-10],kneeR:[120,0,0],shR:[30,0,-40],shL:[30,0,40]},a=2);r.apply(i,a,e),this.body.position.y=t===`stun`?-.55:t===`dead`?-Math.min(1,this.deathT*.8):0,Math.random()<(this.phase2?.5:.25)&&t!==`dead`&&this.world.fx.p({pos:this.pos.clone().add(new z(H(-1,1),H(.2,3.2),H(-1,1))),vel:new z(0,H(.5,1.5),0),life:1,size:H(.06,.14),size1:0,color:this.phase2?0xff8ab8:0x9fe4ff,alpha:.9,alpha1:0,tex:G.snow,clock:`w`})}},M_=null;function N_(){if(M_)return M_;let e=new Bd,t=U(0xe9e2f2),n=U(0xfffaff),r=U(5917306),i=[[-.42,.04],[-.3,.11],[-.1,.15],[.12,.14],[.3,.12],[.42,.09],[.5,.06]].map(([e,r])=>({c:W(0,.42+(e>.35?(e-.35)*.6:0),e),rx:r,rz:r*.9,front:W(0,1,0),color:e=>Math.cos(e)<-.3?n:t}));e.loft(i,{segs:12,capStart:!0,capEnd:!0}),e.color(t),e.ellipsoid(W(0,.56,.6),[.11,.1,.14],{segs:12,rings:8}),e.color(r),e.ellipsoid(W(0,.55,.74),[.03,.025,.02],{segs:8,rings:4});for(let n of[1,-1]){e.color(t),e.tube([W(n*.06,.63,.56),W(n*.09,.74,.52)],[.035,.005],{segs:6}),e.color(U(4259792)).params({0:1}),e.ellipsoid(W(n*.055,.59,.7),[.022,.014,.01],{segs:8,rings:4}),e.params({0:0}),e.color(t);for(let t of[.25,-.25])e.tube([W(n*.08,.38,t),W(n*.1,.15,t+.04),W(n*.1,.02,t+.07)],[.045,.035,.03],{segs:6})}e.color(U(3856576)).params({0:.4});for(let t=0;t<3;t++)e.superellipsoid(W(0,.56,-.15+t*.18),[.155,.02,.03],3);e.params({0:0});let a=e.build(!1);e=new Bd,e.color(U(0xdff8ff)).params2({0:.9}).params({0:.25});let o=[];for(let e=0;e<=8;e++){let t=e/8,n=t*2;o.push({c:W(0,Math.sin(n)*.28,-Math.cos(n)*.28+.28),rx:.008,rz:.06*(1-t*.9)+.004,front:W(1,0,0)})}e.loft(o,{segs:4,capStart:!0,capEnd:!0});let s=e.build(!1);e=new Bd,e.color(t);let c=[W(0,0,0),W(0,.12,-.25),W(0,.35,-.42),W(0,.62,-.38)];return e.tube(c,[.07,.08,.06,.004],{segs:8}),e.color(U(3856576)).params({0:.5}),e.ellipsoid(W(0,.6,-.39),[.03,.06,.03],{segs:8,rings:6}),M_={body:a,blade:s,tail:e.build(!1)}}var P_=class extends c_{rig=new Bn;blades=[];tail;phase=H(0,10);dashDir=new z;hit=!1;orbit=Math.random()<.5?1:-1;constructor(e,t=380){super(),this.displayName=`镰鼬`,this.pos.copy(e),this.height=.9,this.radius=.4,this.speed=5.2,this.mass=.6;let n=N_(),r=yu({vertexColors:!0,emissiveBoost:2}),i=Tu(n.body,r,2.2,2234934);this.rig.add(i);for(let e of[1,-1]){let t=Tu(n.blade,r,1.6,1714746);t.position.set(e*.17,.42,.32),t.rotation.z=e*.25,this.rig.add(t),this.blades.push(t)}this.tail=Tu(n.tail,r,2,2234934),this.tail.position.set(0,.45,-.42),this.rig.add(this.tail),this.body.add(this.rig),this.root.traverse(e=>e.castShadow=!0),this.setup(t)}think(e){let t=this.target,n=this.distToTarget();switch(this.state){case`idle`:case`chase`:case`strafe`:{let r=pd(t.pos,this.pos)+this.orbit*e*1.4,i=new z(t.pos.x+Math.sin(r)*4.5,0,t.pos.z+Math.cos(r)*4.5);this.moveToward(i,this.speed,e),this.yaw=pd(this.pos,i),this.state!==`strafe`&&this.setState(`strafe`),this.attackCd<=0&&n<7&&this.world.requestToken(this)&&(this.setState(`windup`),this.yaw=pd(this.pos,t.pos),Q.enemyWind(),this.world.fx.telegraph(this.pos,{radius:1,yaw:this.yaw,rect:{width:1.4,length:Math.min(9,n+3)},dur:.55}));break}case`windup`:this.stateT>=.55&&(this.setState(`attack`),this.dashDir.copy(this.facing()),this.hit=!1);break;case`attack`:this.pos.addScaledVector(this.dashDir,22*e),Math.random()<.9&&this.world.fx.pa({pos:this.pos.clone().add(new z(H(-.3,.3),H(.2,.8),H(-.3,.3))),vel:this.dashDir.clone().multiplyScalar(-2),life:.4,size:.4,size1:.9,color:0xc8fff0,alpha:.35,alpha1:0,tex:G.smoke,clock:`w`}),this.hit||this.world.hitPlayer(this,e=>e.distanceTo(this.pos)<1.1,{dmg:120*this.dmgScale,push:4})!==`none`&&(this.hit=!0),this.stateT>.38&&this.setState(`recover`);break;case`recover`:this.stateT>.6&&(this.releaseToken(),this.attackCd=H(2.2,3.5),this.orbit*=-1,this.setState(`idle`))}}animate(e){this.phase+=e;let t=this.state,n=t===`strafe`||t===`chase`||t===`attack`?Math.abs(Math.sin(this.phase*14))*.08:Math.sin(this.phase*3)*.02;this.rig.position.y=n,this.rig.rotation.x=cd(this.rig.rotation.x,t===`windup`?-.25:t===`attack`?.2:0,10,e),this.rig.rotation.z=t===`attack`?this.stateT*30:cd(this.rig.rotation.z%(Math.PI*2),0,10,e),this.tail.rotation.x=Math.sin(this.phase*6)*.25,this.tail.rotation.y=Math.sin(this.phase*4)*.3,this.blades.forEach((e,n)=>e.rotation.x=t===`windup`?-.8:t===`attack`?.6:Math.sin(this.phase*8+n)*.2),(t===`air`||t===`down`)&&(this.rig.rotation.z=Math.PI*.5),t===`dead`&&(this.rig.rotation.z=Math.min(Math.PI,this.deathT*6))}},F_={rin:{id:`rin`,name:`凛`,title:`霜月之刃`,en:`RIN · FROSTMOON BLADE`,tags:[`近战`,`冰`,`高速连段`],color:`#8fdcff`,stats:[[`攻击`,.86],[`速度`,.95],[`控制`,.55],[`射程`,.25]],skills:[{key:`J / 左键`,name:`霜月连斩`,desc:`五段太刀连击，第四段回旋，第五段挑空。命中积累「霜痕」。`},{key:`长按`,name:`居合 · 霜华`,desc:`纳刀蓄势，松开穿身斩。在闪光时机松开为完美居合，冻结敌人并延迟霜爆。`},{key:`E`,name:`瞬华`,desc:`在至多五名敌人间瞬移斩击，纳刀后一齐爆斩并冻结。消耗霜痕增伤。`},{key:`Q`,name:`月蚀 · 千重霜`,desc:`满月领域内千重斩击，终以巨型月牙斩冻结全场。`},{key:`Shift`,name:`闪步 · 燕返`,desc:`闪避时机精准触发凝时，此时攻击释放二段反击「燕返」。`},{key:`入场`,name:`飞燕`,desc:`突进至敌前上挑。连携时追加冰晶爆破。`}]},ruri:{id:`ruri`,name:`琉璃`,title:`观星司`,en:`RURI · STARGAZER`,tags:[`远程`,`星`,`控场`],color:`#b89cff`,stats:[[`攻击`,.78],[`速度`,.7],[`控制`,.95],[`射程`,.95]],skills:[{key:`J / 左键`,name:`星弹`,desc:`三枚星核依次发射追踪星弹，可边移动边施放；第四段星环震爆。`},{key:`长按`,name:`天河炮`,desc:`三段蓄力贯穿光束。「星辉」满盈时瞬间满蓄。`},{key:`E`,name:`引星阵`,desc:`投出引力奇点聚拢敌人后坍缩。被天河炮贯穿时升级为「星爆」。`},{key:`Q`,name:`星陨 · 天球仪`,desc:`展开天球仪，召唤流星雨，终以星辉光柱贯穿大地。`},{key:`Shift`,name:`星步`,desc:`短距瞬移，原地留下延时引爆的星标。`},{key:`入场`,name:`落星`,desc:`自天落下星辰冲击。连携时聚拢敌人并强化。`}]}},I_=[{id:1,name:`夜樱神社`,en:`SAKURA SHRINE · NIGHT`,par:110,tutorial:!0,bg:`linear-gradient(135deg, #2a1d54, #7a3a78 60%, #f2a0c0)`,zones:[{waves:[[[`shiki`,4]],[[`shiki`,3],[`lantern`,2]],[[`shiki`,5],[`lantern`,1]]]}]},{id:2,name:`竹林雾谷`,en:`BAMBOO MIST VALLEY`,par:160,bg:`linear-gradient(135deg, #173a2a, #4f8a5a 60%, #e8f0c0)`,zones:[{waves:[[[`shiki`,3],[`weasel`,2]],[[`shiki`,3],[`lantern`,2],[`weasel`,1]]]},{waves:[[[`puppet`,1],[`shiki`,2]],[[`lantern`,2],[`weasel`,2],[`shiki`,2]]]}]},{id:3,name:`雪山祭坛`,en:`FROST ALTAR`,boss:!0,par:200,bg:`linear-gradient(135deg, #0e1a3a, #2f5a8a 55%, #a0f0e0)`,zones:[{waves:[[[`boss`,1]]]}]}],L_=`seisou-emaki-ranks`;function R_(){try{return JSON.parse(localStorage.getItem(L_)||`{}`)}catch{return{}}}function z_(e,t){try{let n=R_(),r=[`S`,`A`,`B`,`C`];(!n[e]||r.indexOf(t)<r.indexOf(n[e]))&&(n[e]=t),localStorage.setItem(L_,JSON.stringify(n))}catch{}}var B_=(e,t=``,n=``)=>{let r=document.createElement(e);return t&&(r.className=t),n&&(r.innerHTML=n),r},V_=class{world;root=B_(`div`,`hud`);meP=B_(`div`,`portrait`);meName=B_(`span`,`nm`);meTitle=B_(`span`,`lv`);hpCur=B_(`i`,`cur`);hpLag=B_(`i`,`lag`);hpBar=B_(`div`,`hpbar`);hpNum=B_(`div`,`hp-num`);gauge=B_(`div`,`gauge`);bench=B_(`div`,`bench`);benchP=B_(`div`,`portrait`);benchHp=B_(`i`,`cur`);benchLbl=B_(`div`,`qtel`);obj=B_(`div`,`obj`);objSt=B_(`div`,`st`);objOb=B_(`div`,`ob`);boss=B_(`div`,`bossbar hidden`);bossCur=B_(`i`,`cur`);bossLag=B_(`i`,`lag`);bossSh=B_(`i`);bossPh=B_(`div`,`ph`);bossName=B_(`div`,`bn`);combo=B_(`div`,`combo`);comboN=B_(`div`,`n`);comboT=B_(`i`);timer=B_(`div`,`timer`);skE=B_(`div`,`sk`);skQ=B_(`div`,`sk big`);skJ=B_(`div`,`sk`);skD=B_(`div`,`sk`);spNum=B_(`div`,`sp-num`);guide=B_(`div`,`guide hidden`);lastCombo=0;gaugeKind=``;bossRef=null;objective=``;portraits={};constructor(e,t,n){this.world=e;let r=B_(`div`,`me`),i=B_(`div`),a=B_(`div`,`nmrow`);a.append(this.meName,this.meTitle),this.hpBar.append(this.hpLag,this.hpCur),i.append(a,this.hpBar,this.hpNum,this.gauge),r.append(this.meP,i);let o=B_(`div`),s=B_(`div`,`hpbar`);s.append(this.benchHp);let c=B_(`span`,`key`,`TAB`),l=B_(`div`);l.style.display=`flex`,l.style.gap=`8px`,l.style.alignItems=`center`,l.append(c,this.benchLbl),o.append(l,s),this.bench.append(this.benchP,o),this.objSt.textContent=n,this.obj.append(this.objSt,this.objOb);let u=B_(`div`,`bar`);u.append(this.bossLag,this.bossCur);let d=B_(`div`,`sh`);d.append(this.bossSh),this.boss.append(this.bossName,u,d,this.bossPh);let f=B_(`div`,`t`);f.append(this.comboT),this.combo.append(this.comboN,B_(`div`,`l`,`HITS`),f),this.skJ.innerHTML=`<span class="ic">斩</span><span class="key">J / LMB</span>`,this.skD.innerHTML=`<span class="ic">闪</span><span class="key">SHIFT</span>`,this.skE.innerHTML=`<div class="cd"></div><span class="ic">技</span><span class="cdn"></span><span class="key">E</span>`,this.skQ.innerHTML=`<div class="ring"></div><span class="ic">奥</span><span class="key">Q</span>`;let p=B_(`div`,`skills-hud`);p.append(this.skD,this.skJ,this.skE,this.skQ),this.root.append(r,this.bench,this.obj,this.boss,this.combo,this.timer,p,this.spNum,this.guide),t.appendChild(this.root)}setPortraits(e){this.portraits=e}setGuide(e){e?(this.guide.classList.remove(`hidden`),this.guide.textContent=e):this.guide.classList.add(`hidden`)}showBoss(e){this.bossRef=e,this.boss.classList.toggle(`hidden`,!e),this.obj.classList.toggle(`hidden`,!!e),e&&(this.bossName.textContent=e.displayName)}bannerQ=[];bannerBusy=!1;banner(e,t=``,n=2.2){this.bannerQ.push({text:e,sub:t,dur:n}),this.bannerBusy||this.nextBanner()}nextBanner(){let e=this.bannerQ.shift();if(!e){this.bannerBusy=!1;return}this.bannerBusy=!0;let t=B_(`div`,`banner`,`<div class="b1">${e.text}</div>${e.sub?`<div class="b2">${e.sub}</div>`:``}<div class="line"></div>`);this.root.appendChild(t);let n=this.bannerQ.length?Math.min(e.dur,1.3):e.dur;setTimeout(()=>t.classList.add(`out`),n*1e3),setTimeout(()=>{t.remove(),this.nextBanner()},n*1e3+380)}toast(e){let t=B_(`div`,`toast`,e);this.root.appendChild(t),setTimeout(()=>t.remove(),1450)}update(){let e=this.world,t=e.team,n=t.active;this.meP.style.backgroundImage=`url(${this.portraits[n.kind]??``})`,this.meP.style.borderColor=`#`+n.theme.getHexString(),this.meName.textContent=n.displayName,this.meTitle.textContent=n.title;let r=Math.max(0,n.hp/n.maxHp);this.hpCur.style.width=r*100+`%`,this.hpLag.style.width=r*100+`%`,this.hpBar.classList.toggle(`low`,r<.3),this.hpNum.textContent=`${Math.ceil(n.hp)} / ${n.maxHp}`,this.updateGauge(n);let i=t.bench;if(i){this.bench.classList.remove(`hidden`),this.benchP.style.backgroundImage=`url(${this.portraits[i.kind]??``})`,this.benchHp.style.width=Math.max(0,i.hp/i.maxHp)*100+`%`;let e=t.qte>0&&i.alive;this.bench.classList.toggle(`qte`,e),this.bench.classList.toggle(`cd`,t.swapCd>0||!i.alive),this.benchLbl.textContent=i.alive?e?`连携!`:t.swapCd>0?t.swapCd.toFixed(1)+`s`:i.displayName:`无法战斗`}else this.bench.classList.add(`hidden`);this.objOb.textContent=this.objective;let a=this.bossRef;if(a){let e=Math.max(0,a.hp/a.maxHp);this.bossCur.style.width=e*100+`%`,this.bossLag.style.width=e*100+`%`,this.bossSh.style.width=a.shieldMax?a.shield/a.shieldMax*100+`%`:`0%`,this.bossPh.textContent=a.stunned>0?`— 破盾 · 失衡 —`:a.phase2?`PHASE II`:`PHASE I`}let o=e.combo;this.combo.style.opacity=o>1?`1`:`0`,o!==this.lastCombo&&o>0&&(this.comboN.textContent=String(o),this.combo.classList.remove(`bump`),this.combo.offsetWidth,this.combo.classList.add(`bump`)),this.lastCombo=o,this.comboT.style.width=Math.max(0,e.comboTimer/3.2)*100+`%`;let s=e.elapsed;this.timer.innerHTML=`<span class="lb">TIME</span>${String(Math.floor(s/60)).padStart(2,`0`)}:${String(Math.floor(s%60)).padStart(2,`0`)}`;let c=n.skillCd/n.skillCdMax;this.skE.querySelector(`.cd`).style.setProperty(`--p`,c*100+`%`),this.skE.querySelector(`.cdn`).textContent=n.skillCd>0?n.skillCd.toFixed(1):``,this.skE.classList.toggle(`ready`,n.skillCd<=0);let l=t.sp/t.spMax;this.skQ.querySelector(`.ring`).style.setProperty(`--p`,l*100+`%`),this.skQ.classList.toggle(`ready`,l>=1),this.spNum.textContent=`SP ${Math.floor(t.sp)} / ${t.spMax}`}updateGauge(e){if(this.gaugeKind!==e.kind){if(this.gaugeKind=e.kind,this.gauge.innerHTML=``,e.kind===`rin`){for(let e=0;e<5;e++)this.gauge.appendChild(B_(`div`,`pip`));this.gauge.appendChild(B_(`span`,`glbl`,`霜痕`))}else{let e=B_(`div`,`sbar`);e.appendChild(B_(`i`)),this.gauge.append(e,B_(`span`,`glbl`,`星辉`))}}if(e.kind===`rin`){let t=e.frost;this.gauge.querySelectorAll(`.pip`).forEach((e,n)=>e.classList.toggle(`on`,n<t))}else{let t=e.starlight,n=this.gauge.querySelector(`.sbar`);n.firstChild.style.width=t+`%`,n.classList.toggle(`full`,t>=100)}}drawEnemyBars(e,t,n){let r=e.canvas.width,i=e.canvas.height,a=new z;for(let o of this.world.enemies){if(!o.alive||o.isBoss||o.state===`spawn`||(a.set(o.pos.x,o.pos.y+o.air+o.height+.35,o.pos.z).project(t),a.z>1||Math.abs(a.x)>1.1||Math.abs(a.y)>1.1))continue;let s=(a.x*.5+.5)*r,c=(-a.y*.5+.5)*i,l=(o.elite?110:64)*n,u=(o.elite?7:5)*n;e.globalAlpha=.95,e.fillStyle=`rgba(0,0,0,0.55)`,e.fillRect(s-l/2-n,c-n,l+2*n,u+2*n),e.fillStyle=o.frozen>0?`#9fe4ff`:`#ff5a6a`,e.fillRect(s-l/2,c,l*(o.hp/o.maxHp),u),o.shieldMax>0&&(e.fillStyle=`rgba(0,0,0,0.5)`,e.fillRect(s-l/2,c+u+2*n,l,3*n),e.fillStyle=`#dff6ff`,e.fillRect(s-l/2,c+u+2*n,l*o.shield/o.shieldMax,3*n)),o.elite&&(e.font=`700 ${12*n}px 'PingFang SC', sans-serif`,e.textAlign=`center`,e.fillStyle=`#ffe3a6`,e.fillText(o.displayName,s,c-8*n))}e.globalAlpha=1}dispose(){this.root.remove()}},H_=`
uniform float uTime;
uniform float uA;
uniform vec3 uColor;
varying vec2 vUv;
float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  float y = vUv.y;
  float fade = (1.0 - smoothstep(0.0, 1.0, y)) * smoothstep(0.0, 0.04, y);
  // talisman strips
  float u = vUv.x * 90.0;
  float cell = floor(u);
  float strip = step(0.25, fract(u)) * step(fract(u), 0.75);
  float glyph = step(0.55, h(vec2(cell, floor(y * 14.0 - uTime * 0.6))));
  float scan = 0.5 + 0.5 * sin(y * 30.0 - uTime * 4.0);
  float a = fade * (0.18 + 0.35 * strip * glyph + 0.15 * scan) * uA;
  float edge = smoothstep(0.02, 0.0, y) * uA;
  vec3 c = uColor * (1.0 + glyph * strip * 0.8) + vec3(1.0) * edge;
  gl_FragColor = vec4(c * (a + edge) * 1.5, a + edge);
}`,U_=class{mesh;mat;target=0;constructor(e,t=0xff5a7a){this.mat=new Na({uniforms:{uTime:{value:0},uA:{value:0},uColor:{value:new B(t)}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:H_,transparent:!0,depthWrite:!1,blending:2,side:2}),this.mesh=new pi(new ua(1,1,1,96,1,!0).translate(0,.5,0),this.mat),this.mesh.visible=!1,this.mesh.renderOrder=8,e.add(this.mesh)}raise(e,t){this.mesh.position.copy(e),this.mesh.scale.set(t,5,t),this.mesh.visible=!0,this.target=1}lower(){this.target=0}update(e){this.mat.uniforms.uTime.value+=e;let t=this.mat.uniforms.uA.value;this.mat.uniforms.uA.value=t+(this.target-t)*Math.min(1,e*3),this.target===0&&t<.01&&(this.mesh.visible=!1)}},W_=class{battle;input;t=0;held=[];nextAtk=0;nextDodge=0;log=[];constructor(e,t){this.battle=e,this.input=t}tap(e,t=.03){this.input.press(e),this.held.push({a:e,until:this.t+t})}update(e){this.t+=e;for(let e=this.held.length-1;e>=0;e--)this.t>=this.held[e].until&&(this.input.release(this.held[e].a),this.held.splice(e,1));let t=this.battle,n=t.world,r=n.team.active,i=this.input;if(!this.input.enabled||t.phase===`done`||t.phase===`victory`){i.virtual.active=!1;return}let a=n.cam.forward(new z),o=new z(-a.z,0,a.x),s=(e,t)=>{let n=new z(e.x-r.pos.x,0,e.z-r.pos.z),s=n.length();return s<t?(i.virtual.active=!1,s):(n.normalize(),i.virtual.active=!0,i.virtual.x=n.dot(o),i.virtual.y=n.dot(a),s)};if(t.phase===`explore`||t.phase===`intro`){s(t.zoneDef().center,.5);return}let c=n.nearestEnemy(r.pos,60);if(!c){i.virtual.active=!1;return}let l=r.kind===`ruri`,u=l?6:1.8+c.radius,d=fd(r.pos,c.pos),f=n.enemies.find(e=>e.alive&&(e.state===`windup`||e.state===`attack`)&&fd(e.pos,r.pos)<(e.isBoss?7:3.5));f&&this.t>this.nextDodge&&f.state===`windup`&&f.stateT>(e=>e.isBoss?{sweep:1.05,leap:1.5,wave:.92,pillars:.95,charge:e.dashN?.45:.75,breath:1}[e.atk]??1:e.elite?e.atk===`slam`?1.1:.95:e.displayName===`镰鼬`?.55:.6)(f)-.16?(this.nextDodge=this.t+1.2,i.virtual.active=!0,i.virtual.x=1,i.virtual.y=-.3,this.tap(`dodge`)):(d>u+.6?s(c.pos,u):i.virtual.active=!1,(r.state!==`action`||r.action?.def.name!==`ult`)&&(n.team.sp>=100?this.tap(`ult`):r.skillCd<=0&&d<10?this.tap(`skill`):n.team.qte>0&&n.team.swapCd<=0?this.tap(`swap`):this.t>this.nextAtk&&d<u+1.5&&(Math.random()<.12?(this.tap(`attack`,l?1:.95),this.nextAtk=this.t+1.2):(this.tap(`attack`),this.nextAtk=this.t+.16))))}},G_=(e,t,n=``)=>{let r=document.createElement(e);return r.className=t,n&&(r.innerHTML=n),r},K_=class{input;onPause;portraits;root=G_(`div`,`touch-ui`);layer=G_(`div`,`touch-layer`);joyBase=G_(`div`,`joy-base`);joyKnob=G_(`div`,`joy-knob`);btn={};joyId=null;joyOrigin={x:0,y:0};lookId=null;lookLast={x:0,y:0};R=58;lastQte=!1;lastUltReady=!1;constructor(e,t,n,r){this.input=e,this.onPause=n,this.portraits=r,this.joyBase.appendChild(this.joyKnob),this.root.append(this.layer,this.joyBase);let a=(e,t,n,r=``)=>{let i=G_(`div`,`tbtn tbtn-${e} ${r}`,n);return this.root.appendChild(i),this.btn[e]=i,t&&this.bindButton(i,t),i};a(`attack`,`attack`,`<span class="ic">斩</span><span class="lb">长按蓄力</span>`),a(`dodge`,`dodge`,`<span class="ic">闪</span>`),a(`skill`,`skill`,`<div class="cd"></div><span class="ic">技</span><span class="cdn"></span>`),a(`ult`,`ult`,`<div class="ring"></div><span class="ic">奥</span>`),a(`swap`,`swap`,`<div class="pt"></div><span class="ic">换</span>`),a(`pause`,null,`<span>Ⅱ</span>`).addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),i(`light`),this.onPause()}),this.layer.addEventListener(`pointerdown`,this.onDown),window.addEventListener(`pointermove`,this.onMove,{passive:!1}),window.addEventListener(`pointerup`,this.onUp),window.addEventListener(`pointercancel`,this.onUp),t.appendChild(this.root)}bindButton(e,t){let n=null;e.addEventListener(`pointerdown`,r=>{if(r.preventDefault(),r.stopPropagation(),n===null){n=r.pointerId;try{e.setPointerCapture(r.pointerId)}catch{}e.classList.add(`down`),i(t===`ult`?`medium`:`light`),this.input.press(t)}});let r=r=>{n===r.pointerId&&(n=null,e.classList.remove(`down`),this.input.release(t))};e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r),e.addEventListener(`lostpointercapture`,r)}onDown=e=>{e.preventDefault();let t=window.innerWidth;if(e.clientX<t*.45&&this.joyId===null){this.joyId=e.pointerId;let n=this.R;this.joyOrigin.x=Math.max(n+12,Math.min(e.clientX,t*.45)),this.joyOrigin.y=Math.max(n+12,Math.min(e.clientY,window.innerHeight-n-12)),this.joyBase.style.left=this.joyOrigin.x+`px`,this.joyBase.style.top=this.joyOrigin.y+`px`,this.joyBase.classList.add(`on`),this.updateJoy(e.clientX,e.clientY)}else this.lookId===null&&(this.lookId=e.pointerId,this.lookLast.x=e.clientX,this.lookLast.y=e.clientY)};onMove=e=>{e.pointerId===this.joyId?(e.preventDefault(),this.updateJoy(e.clientX,e.clientY)):e.pointerId===this.lookId&&(e.preventDefault(),this.input.touchLook(e.clientX-this.lookLast.x,e.clientY-this.lookLast.y),this.lookLast.x=e.clientX,this.lookLast.y=e.clientY)};onUp=e=>{e.pointerId===this.joyId&&(this.joyId=null,this.joyBase.classList.remove(`on`),this.joyKnob.style.transform=`translate(-50%, -50%)`,this.input.virtual.active=!1,this.input.virtual.x=this.input.virtual.y=0),e.pointerId===this.lookId&&(this.lookId=null)};updateJoy(e,t){let n=e-this.joyOrigin.x,r=t-this.joyOrigin.y,i=Math.hypot(n,r),a=this.R;i>a&&(n=n/i*a,r=r/i*a),this.joyKnob.style.transform=`translate(calc(-50% + ${n}px), calc(-50% + ${r}px))`;let o=Math.min(1,i/a),s=this.input.virtual;if(o<.12){s.active=!1,s.x=s.y=0;return}s.active=!0;let c=Math.min(1,(o-.12)/.5);s.x=n/Math.max(i,1)*c,s.y=-r/Math.max(i,1)*c}update(e){let t=e.team,n=t.active,r=n.skillCd/n.skillCdMax,a=this.btn.skill;a.querySelector(`.cd`).style.setProperty(`--p`,r*100+`%`),a.querySelector(`.cdn`).textContent=n.skillCd>0?n.skillCd.toFixed(1):``,a.classList.toggle(`ready`,n.skillCd<=0);let o=t.sp/t.spMax,s=this.btn.ult;s.querySelector(`.ring`).style.setProperty(`--p`,o*100+`%`);let c=o>=1;s.classList.toggle(`ready`,c),c&&!this.lastUltReady&&i(`success`),this.lastUltReady=c;let l=t.bench,u=this.btn.swap;if(l){u.classList.remove(`hidden`),u.querySelector(`.pt`).style.backgroundImage=`url(${this.portraits[l.kind]??``})`;let e=t.qte>0&&l.alive;u.classList.toggle(`qte`,e),u.classList.toggle(`dim`,t.swapCd>0||!l.alive),e&&!this.lastQte&&i(`medium`),this.lastQte=e}else u.classList.add(`hidden`);this.btn.attack.classList.toggle(`charging`,n.attackHolding&&n.attackHeld>.3)}setVisible(e){this.root.classList.toggle(`hidden`,!e),e||this.releaseAll()}releaseAll(){for(let e of[`attack`,`dodge`,`skill`,`ult`,`swap`])this.input.release(e);for(let e of Object.values(this.btn))e.classList.remove(`down`);this.joyId=this.lookId=null,this.joyBase.classList.remove(`on`),this.input.virtual.active=!1}dispose(){this.releaseAll(),window.removeEventListener(`pointermove`,this.onMove),window.removeEventListener(`pointerup`,this.onUp),window.removeEventListener(`pointercancel`,this.onUp),this.root.remove()}},q_={koto:`mel`,flute:`mel`,bell:`mel`,pad:`pad`,bass:`bass`,odaiko:`drums`,taiko:`drums`,shime:`drums`,kane:`perc`,shaker:`perc`},J_=[0,1,5,7,8],Y_=[0,2,5,7,9],X_=[0,3,7],Z_=[0,4,7],Q_=[0,5,7],$_=[0,7,12],e1=[0,2,7],t1=[0,4,7,11],$=(e,t)=>({r:e,t}),n1=[-2,-1,-1,-1,0,1,1,1,2,3,-3];function r1(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var i1=class{key;scale;bars;ev;r;constructor(e,t,n,r){this.key=e,this.scale=t,this.bars=n,this.ev=Array.from({length:n*16},()=>[]),this.r=r1(r)}add(e,t,n,r,i,a=0,o){let s=e*16+t,c=Math.floor(s),l=this.ev.length;this.ev[(c%l+l)%l].push({i:n,m:r,v:i,d:a,o:s-c,c:o})}note(e){let t=this.scale.length,n=Math.floor(e/t);return this.key+12*n+this.scale[e-n*t]}tones(e,t){let n=t+(((this.key+e.r)%12+12)%12-t%12+12)%12;return e.t.map(e=>n+e)}drums(e,t,n,r){for(let i=0;i<16&&i<n.length;i++){let a=n[i]===`X`?1:n[i]===`x`?.7:n[i]===`o`?.4:0;a&&this.add(e,i,t,0,r*a*(.92+this.r()*.16))}}bassLine(e,t,n,r,i,a){let o=this.tones(t,n)[0];for(let t=0;t<16&&t<r.length;t++){let n=r[t],s=n.toUpperCase(),c=s===`R`?o:s===`F`?o+7:s===`O`?o+12:-1;c<0||this.add(e,t,`bass`,c,i*(n===s?1:.6)*(t%4==0?1:.85),a)}}arp(e,t,n,r,i,a,o){let s=this.tones(t,n),c=[...s,...s.map(e=>e+12)];for(let t=0;t<r.length;t++){let n=t*i;if(n>=16)break;r[t]<0||this.add(e,n,`koto`,c[r[t]%c.length],a*(n%4==0?1:.78)*(.9+this.r()*.2),o)}}padBar(e,t,n,r,i=1){this.add(e,0,`pad`,0,r,16*i,this.tones(t,n))}strum(e,t,n,r,i=.12){n.forEach((n,a)=>this.add(e,t+a*i,`koto`,n,r*(1-a*.04),0))}pcs(e){return new Set(e.t.map(t=>((this.key+e.r+t)%12+12)%12))}snap(e,t,n,r){let i=this.pcs(t);for(let t of[0,1,-1,2,-2]){let a=e+t;if(a>=n&&a<=r&&i.has(this.note(a)%12))return a}return e}endOn(e,t,n,r){let i=e[e.length-1];if(!i)return;let a=this.scale.length,o=i.deg,s=99;for(let e=n;e<=r;e++)((e-t)%a+a)%a===0&&Math.abs(e-i.deg)<s&&(s=Math.abs(e-i.deg),o=e);i.deg=o}gen(e,t,n,r,i,a){let o=[],s=i;return e.forEach((e,i)=>{t[Math.floor(this.r()*t.length)].forEach(([t,a],c)=>{if(i>0||c>0){let e=n1[Math.floor(this.r()*n1.length)];e===0&&this.r()<.6&&(e=this.r()<.5?-1:1),s+=e,s<n&&(s=n+Math.min(2,n-s)),s>r&&(s=r-Math.min(2,s-r))}t%8==0&&(s=this.snap(s,e,n,r)),o.push({bar:i,step:t,deg:s,len:a})})}),a!==void 0&&this.endOn(o,a,n,r),o}vary(e,t,n,r,i,a){let o=e.map((a,o)=>{let s=a.deg;return o<e.length-1&&this.r()<t&&(s+=this.r()<.5?-1:1),s=Math.max(r,Math.min(i,s)),a.step%8==0&&(s=this.snap(s,n[a.bar]??n[0],r,i)),{...a,deg:s}});return a!==void 0&&this.endOn(o,a,r,i),o}render(e,t,n,r,i=0,a=0){for(let o of e){let e=this.note(o.deg)+a,s=r*(o.step%8==0?1:o.step%4==0?.86:.74)*(.9+this.r()*.2),c=o.step+this.r()*.04;n===`flute`?this.add(t+o.bar,c,`flute`,e,s,Math.max(.8,o.len-.35)):(i>0&&o.len>=2&&this.r()<i&&this.add(t+o.bar,o.step-.28,`koto`,this.note(o.deg-1)+a,s*.45,0),this.add(t+o.bar,c,`koto`,e,s,0))}}done(e,t={}){return{bpm:e,ev:this.ev,loop:!0,swing:0,intensity:!1,tail:0,padBright:1,...t}}};function a1(){let e=new i1(62,J_,16,101),t=[$(0,X_),$(8,Z_),$(5,X_),$(7,Q_),$(0,X_),$(1,t1),$(5,X_),$(7,$_)],n=[...t,...t];for(let t=0;t<16;t++)e.padBar(t,n[t],50,.11),e.add(t,0,`bass`,e.tones(n[t],38)[0],.3,0),t%2==1&&e.add(t,12,`bell`,e.note(10+Math.floor(e.r()*4)),.045,0),t%4==0&&e.add(t,0,`odaiko`,0,t===0?.45:.3),t%4==2&&e.add(t,8,`kane`,0,.025);let r=e.gen(n.slice(0,4),[[[0,4],[6,2],[8,8]],[[0,6],[8,8]],[[2,2],[4,4],[10,6]],[[0,12]],[[0,2],[2,2],[4,8],[12,4]]],3,10,5);return e.render(r,0,`koto`,.34,.2),e.render(e.vary(r,.4,n.slice(4,8),3,10,5),4,`koto`,.34,.2),e.render(e.gen(n.slice(8,16),[[[0,8],[8,8]],[[0,12],[12,4]],[[0,16]],[[4,4],[8,8]],[[0,6],[6,2],[8,8]]],2,8,5,0),8,`flute`,.17),e.render(e.vary(r,.6,n.slice(12,16),3,10,5),12,`koto`,.22,.3),e.done(70,{padBright:.9})}function o1(){let e=new i1(67,Y_,16,202),t=[$(0,e1),$(9,X_),$(5,Z_),$(7,Q_),$(0,e1),$(2,X_),$(5,Z_),$(7,Z_)],n=[...t,...t];for(let t=0;t<16;t++)e.padBar(t,n[t],55,.06),e.arp(t,n[t],55,[0,1,2,3,4,3,2,1],2,.14,3),e.bassLine(t,n[t],43,t%4==3?`R...R.F.R.r.O.F.`:`R...R.F.R...O.F.`,.4,2),e.drums(t,`shime`,t%4==3?`....x.....x.x.xx`:`....x.......x...`,.3),e.drums(t,`shaker`,`..x...x...x...x.`,.08),t%4==0&&e.add(t,0,`taiko`,0,.4),t%2==1&&e.add(t,6,`kane`,0,.05);let r=[[[0,2],[2,2],[4,4],[10,2],[12,4]],[[0,3],[3,3],[6,2],[8,4],[12,2],[14,2]],[[0,4],[4,2],[6,2],[8,8]],[[2,2],[4,2],[6,2],[8,2],[10,6]]],i=e.gen(n.slice(0,4),r,3,9,5);e.render(i,0,`koto`,.32,.15),e.render(e.vary(i,.35,n.slice(4,8),3,9,5),4,`koto`,.32,.15),e.render(e.gen(n.slice(8,12),r,5,10,7),8,`koto`,.32,.15),e.render(e.vary(i,.5,n.slice(12,16),3,9,5),12,`koto`,.32,.15);for(let t of[8,12])e.add(t,0,`bell`,e.note(12),.05,0);return e.done(100,{swing:.06})}function s1(){let e=new i1(64,J_,16,303),t=[$(5,X_),$(1,Z_),$(0,$_),$(0,Q_),$(5,X_),$(1,Z_),$(10,X_),$(0,$_),$(1,Z_),$(3,Z_),$(5,X_),$(5,X_),$(10,X_),$(1,Z_),$(0,Q_),$(0,$_)];for(let n=0;n<16;n++)e.padBar(n,t[n],52,.07),e.arp(n,t[n],52,[0,1,2,1,3,1,2,1],2,.12,3),e.bassLine(n,t[n],40,n%4==3?`R.R.R.F.R.O.F.R.`:`R.R.R.F.R.r.O.F.`,.42,1.5),e.drums(n,`odaiko`,`X.......X.......`,.7),e.drums(n,`taiko`,n%8==7?`x.x.x.x.xxxxXXXX`:`...x..x....x.xx.`,n%8==7?.5:.45),e.drums(n,`shime`,`x.o.x.o.x.o.xoo.`,.2),e.drums(n,`shaker`,`..x...x...x...x.`,.09),e.drums(n,`kane`,`....x.......x...`,.05),n%4==0&&e.add(n,0,`bell`,e.note(11+n/4%3),.05,0);let n=[[[0,3],[3,1],[4,4],[8,2],[10,2],[12,4]],[[0,4],[4,2],[6,2],[8,8]],[[0,2],[2,2],[4,2],[6,2],[8,4],[12,2],[14,2]],[[0,6],[6,2],[8,4],[12,4]],[[0,8],[10,2],[12,2],[14,2]]],r=e.gen(t.slice(0,4),n,2,9,5);e.render(r,0,`koto`,.38,.18),e.render(e.vary(r,.35,t.slice(4,8),2,9,5),4,`koto`,.38,.18);let i=e.gen(t.slice(8,12),n,4,10,7);return e.render(i,8,`koto`,.38,.18),e.render(i,8,`koto`,.18,0,-12),e.render(e.vary(r,.5,t.slice(12,16),2,9,5),12,`koto`,.38,.22),e.done(128,{intensity:!0})}function c1(){let e=new i1(62,Y_,16,404),t=[$(0,e1),$(9,X_),$(5,Z_),$(7,Q_),$(0,e1),$(2,X_),$(5,Z_),$(7,Z_),$(9,X_),$(5,Z_),$(0,Z_),$(7,Q_),$(9,X_),$(5,Z_),$(2,X_),$(7,Q_)];for(let n=0;n<16;n++){e.padBar(n,t[n],50,.07),e.arp(n,t[n],62,[0,2,1,3,2,4,3,1],2,.11,2),e.bassLine(n,t[n],38,n%4==3?`R.....R.F...F.O.`:`R.....R.F.....O.`,.4,3),e.drums(n,`taiko`,n%4==3?`X.....x...x.x.xx`:`X.....x...x.....`,.48),e.drums(n,`shime`,`....x.......x.x.`,.24),n%4==0&&e.add(n,0,`odaiko`,0,.6),e.drums(n,`shaker`,`x.o.x.o.x.o.x.o.`,.06);for(let t=0;t<2;t++)e.add(n,Math.floor(e.r()*16),`bell`,e.note(10+Math.floor(e.r()*5)),.03,0)}let n=[[[0,6],[6,2],[8,8]],[[0,4],[4,4],[8,4],[12,4]],[[0,12],[12,4]],[[2,6],[8,4],[12,4]],[[0,8],[8,6]]],r=e.gen(t.slice(0,4),n,3,9,5);return e.render(r,0,`flute`,.22),e.render(e.vary(r,.4,t.slice(4,8),3,9,5),4,`flute`,.22),e.render(e.gen(t.slice(8,12),n,5,10,7),8,`flute`,.22),e.render(e.vary(r,.5,t.slice(12,16),3,9,5),12,`flute`,.22),e.done(120,{intensity:!0,swing:.08,padBright:1.3})}function l1(){let e=new i1(61,J_,16,505),t=[$(0,X_),$(8,Z_),$(5,X_),$(7,$_),$(0,X_),$(1,Z_),$(8,Z_),$(7,Q_),$(5,X_),$(1,Z_),$(0,X_),$(0,X_),$(8,Z_),$(10,Z_),$(1,Z_),$(7,$_)];for(let n=0;n<16;n++){e.padBar(n,t[n],49,.09),e.arp(n,t[n],61,[0,1,2,3,4,3,2,1,0,1,2,3,4,5,4,2],1,.12,1.5),e.bassLine(n,t[n],37,`R.RR.R.RF.FR.ROR`,.42,1),e.drums(n,`odaiko`,`X.....X...X.X...`,.8);let r=n%8==7?`X.x.X.x.XxXxXXXX`:n%4==3?`....X.......XxXX`:`....X.......X...`;e.drums(n,`taiko`,r,.55),e.drums(n,`shime`,`xoxoxoxoxoxoxxox`,.15),e.drums(n,`shaker`,`xoxoxoxoxoxoxoxo`,.05),e.drums(n,`kane`,`..x...x...x...x.`,.04)}let n=e.gen(t.slice(0,8),[[[0,8],[8,8]],[[0,12],[12,4]],[[0,4],[4,4],[8,8]]],5,11,7,5);e.render(n,0,`flute`,.17);let r=e.gen(t.slice(8,12),[[[0,3],[3,3],[6,2],[8,3],[11,3],[14,2]],[[0,2],[2,2],[4,4],[8,2],[10,2],[12,4]],[[0,6],[6,2],[8,6],[14,2]]],5,11,7);e.render(r,8,`koto`,.36,.1),e.render(r,8,`koto`,.2,0,-12);let i=e.vary(r,.4,t.slice(12,16),5,11,5);return e.render(i,12,`koto`,.36,.1),e.render(i,12,`koto`,.2,0,-12),e.done(150,{intensity:!0,padBright:.8})}function u1(){let e=new i1(62,Y_,3,606);return e.strum(0,0,[50,57,62,69,74],.3),e.add(0,0,`odaiko`,0,.7),e.add(0,0,`taiko`,0,.4),[74,76,79,81,83,86].forEach((t,n)=>e.add(0,4+n*2,`koto`,t,.3,0)),e.drums(0,`shime`,`............xxXX`,.3),e.strum(1,0,[50,57,62,69,74,76,81,86],.3),e.add(1,0,`odaiko`,0,.8),e.add(1,0,`bell`,86,.07,0),e.add(1,2,`bell`,93,.05,0),e.add(1,0,`flute`,81,.2,14),e.add(1,0,`pad`,0,.1,24,[50,57,64,69]),e.add(1,6,`taiko`,0,.4),e.add(1,8,`taiko`,0,.55),e.add(1,12,`koto`,86,.25,0),e.done(120,{loop:!1,tail:3.5})}function d1(){let e=new i1(62,J_,3,707);return[10,9,8,7,6,5,4,3].forEach((t,n)=>e.add(0,n*2,`koto`,e.note(t),.32-n*.015,0)),e.add(1,0,`odaiko`,0,.5),e.add(1,0,`pad`,0,.1,24,[50,57,62,65]),e.add(1,0,`flute`,62,.16,14),e.add(1,0,`koto`,50,.3,0),e.add(1,8,`koto`,63,.18,0),e.add(2,0,`koto`,62,.22,0),e.add(2,0,`koto`,50,.25,0),e.add(2,2,`bell`,74,.035,0),e.done(76,{loop:!1,tail:3.5})}var f1={title:a1,select:o1,stage1:s1,stage2:c1,boss:l1,victory:u1,defeat:d1},p1=new Map;function m1(e){let t=p1.get(e);if(!t){let n=f1[e];if(!n)return null;t=n(),p1.set(e,t)}return t}var h1=.15,g1=25,_1=1,v1=[`mel`,`pad`,`bass`,`drums`,`perc`],y1={mel:1,pad:1,bass:.9,drums:.9,perc:1},b1={mel:.35,pad:.3,bass:.05,drums:.1,perc:.15};function x1(e,t){for(let n of t.ev)for(let t of n)t.i===`koto`?rg(e,t.m):t.i===`bass`&&ig(e,t.m)}var S1=class{c;name;pat;out;layers={};nodes=[];step=0;next;sd;finished=!1;killAt=1/0;constructor(e,t,n,r,i,a){this.c=e,this.name=t,this.pat=n;let o=e.currentTime;this.sd=60/n.bpm/4,this.out=e.createGain(),this.out.gain.setValueAtTime(0,o),this.out.gain.linearRampToValueAtTime(1,o+(n.loop?_1:.05)),this.out.connect(r),this.nodes.push(this.out);for(let t of v1){let r=e.createGain();if(r.gain.value=y1[t]*(t===`drums`&&n.intensity?a:1),r.connect(this.out),this.layers[t]=r,this.nodes.push(r),i&&b1[t]>0){let n=e.createGain();n.gain.value=b1[t],r.connect(n),n.connect(i),this.nodes.push(n)}}this.next=o+.08}setIntensity(e){if(!this.pat.intensity)return;let t=this.layers.drums.gain,n=this.c.currentTime;t.cancelScheduledValues(n),t.setTargetAtTime(y1.drums*e,n,.35)}fadeOut(e){let t=this.c.currentTime,n=this.out.gain;n.cancelScheduledValues(t),n.setValueAtTime(n.value,t),n.linearRampToValueAtTime(0,t+e),this.killAt=Math.min(this.killAt,t+e+.05)}tick(e){if(!this.finished){if(this.next<e-.2){let t=Math.ceil((e+.05-this.next)/this.sd);this.step+=t,this.next+=t*this.sd,this.pat.loop&&(this.step%=this.pat.ev.length)}for(;this.next<e+h1;){if(this.step>=this.pat.ev.length){if(this.pat.loop)this.step=0;else{this.finished=!0,this.killAt=Math.min(this.killAt,this.next+this.pat.tail);return}}let e=this.step%2==1?this.pat.swing*this.sd:0;for(let t of this.pat.ev[this.step])this.fire(t,this.next+e+t.o*this.sd);this.step++,this.next+=this.sd}}}fire(e,t){let n=this.c,r=this.layers[q_[e.i]],i=e.d>0?e.d*this.sd:void 0;switch(e.i){case`koto`:ag(n,r,t,e.m,e.v,i);break;case`bass`:og(n,r,t,e.m,e.v,i);break;case`flute`:sg(n,r,t,e.m,e.v,i??this.sd*4);break;case`pad`:e.c&&cg(n,r,t,e.c,e.v,i??this.sd*16,this.pat.padBright);break;case`bell`:lg(n,r,t,e.m,e.v);break;case`odaiko`:case`taiko`:case`shime`:dg(n,r,t,e.i,e.v);break;case`kane`:fg(n,r,t,e.v);break;case`shaker`:pg(n,r,t,e.v)}}dispose(){for(let e of this.nodes)e.disconnect()}},C1=null,w1=[],T1=`none`,E1=1,D1=null,O1=!1;function k1(){let e=Rh();if(!e)return;let t=e.currentTime;if(e.state===`running`){C1?.tick(t);for(let e of w1)e.tick(t)}w1=w1.filter(e=>t<e.killAt||(e.dispose(),!1)),C1&&t>=C1.killAt&&(C1.dispose(),C1=null),!C1&&w1.length===0&&D1!==null&&(clearInterval(D1),D1=null)}function A1(){D1===null&&(D1=setInterval(k1,g1))}function j1(e){let t=Rh(),n=zh();if(t&&n&&(!C1||C1.name!==e||C1.finished)){if(C1&&=(C1.fadeOut(_1),w1.push(C1),null),e!==`none`){let r=m1(e);r&&(x1(t,r),C1=new S1(t,e,r,n,Vh(),E1),C1.tick(t.currentTime))}A1()}}var M1={play(e){T1=e,Rh()?j1(e):O1||(O1=!0,Wh(()=>{O1=!1,j1(T1)}))},stop(){M1.play(`none`)},setIntensity(e){E1=Math.max(0,Math.min(1,e)),C1?.setIntensity(E1)},get track(){return T1}},N1={rin:e=>new Qg(e),ruri:e=>new s_(e)},P1=class{engine;input;opts;world;scene;camera;light;env;script;hud;barrier;phase=`intro`;phaseT=0;zone=0;wave=0;paused=!1;overlay=null;tutorial=null;lockHint;boss=null;onExit=()=>{};uiRoot;keyHandler;totalHp=0;auto=null;touch=null;constructor(e,t,i,a){this.engine=e,this.input=t,this.opts=i,Ou.reset(),this.script=I_.find(e=>e.id===i.stage)??I_[0];let o=document.getElementById(`fx2d`);if(this.world=new Rg(t,o,e.post),this.scene=this.world.scene,this.camera=this.world.camera,this.light=new td(this.scene,r.shadowMap,16),this.env=Sh(this.script.id,{scene:this.scene,fx:this.world.fx}),this.light.apply(this.env.lighting,this.scene),this.env.shadowExtent){let e=this.light.light.shadow.camera;e.left=e.bottom=-this.env.shadowExtent,e.right=e.top=this.env.shadowExtent,e.updateProjectionMatrix()}this.applyGrade(),this.world.walk=(e,t)=>this.env.walk(e,t),this.world.colliders=this.env.colliders,this.world.groundAt=(e,t)=>this.env.groundAt(e,t),this.barrier=new U_(this.scene,this.script.boss?9428223:0xff5a7a);let s=[i.lead,...i.members.filter(e=>e!==i.lead)].filter(e=>N1[e]).map(e=>{let t=N1[e](this.world);return this.scene.add(t.root),t});new zg(this.world,s),this.totalHp=s.reduce((e,t)=>e+t.maxHp,0);let c=this.world.team.active;c.pos.copy(this.env.playerStart),c.yaw=this.env.playerYaw;for(let e of s)e.pos.copy(c.pos);this.world.cam.snap(c.pos.clone().add(new z(0,1.15,0)),c.yaw+Math.PI),this.uiRoot=document.getElementById(`ui`),this.hud=new V_(this.world,this.uiRoot,this.script.name),this.hud.setPortraits(a),n&&(this.touch=new K_(t,this.uiRoot,()=>this.togglePause(),a)),this.lockHint=document.createElement(`div`),this.lockHint.className=`lock-hint hidden`,this.lockHint.textContent=`点击画面锁定鼠标视角 · 方向键也可旋转镜头`,this.uiRoot.appendChild(this.lockHint),this.world.hooks={banner:(e,t)=>this.hud.banner(e,t,1.6),toast:e=>this.hud.toast(e),onTeamWiped:()=>this.defeat(),onPlayerDown:e=>this.hud.toast(e.displayName+` 无法战斗`),onBossPhase:()=>this.bossPhase2()},this.keyHandler=e=>{if(e.code===`Escape`||e.code===`KeyP`){if(this.phase===`victory`||this.phase===`defeat`||this.phase===`done`)return;this.togglePause()}},window.addEventListener(`keydown`,this.keyHandler),this.engine.canvas.addEventListener(`click`,this.onCanvasClick),this.hud.banner(this.script.name,this.env.subtitle||this.script.en,2.4),this.input.enabled=!0,M1.play(this.script.id===3?`title`:this.script.id===2?`stage2`:`stage1`),M1.setIntensity(.3),this.script.tutorial&&this.showTutorial(),window.__dbg=this.debugApi(),new URLSearchParams(location.search).get(`autoplay`)&&(this.auto=new W_(this,t))}envZone(){return Math.min(this.zone,this.env.zones.length-1)}zoneDef(){return this.env.zones[this.envZone()]}later(e,t){this.sched.push({at:this.clock+e/1e3,fn:t})}sched=[];clock=0;camProbe=new z;onCanvasClick=()=>{!this.paused&&this.phase!==`done`&&this.input.requestLock()};applyGrade(){let e=this.engine.post.u,t=this.env.grade??{};e.uSat.value=t.sat??1.12,e.uContrast.value=t.contrast??1.04,e.uVignette.value=t.vignette??.35,e.uTint.value.set(t.tint??0xffffff),e.uLift.value.set(t.lift??0);let n=this.env.bloom??{};this.engine.post.bloom.strength=n.strength??.5,this.engine.post.bloom.radius=n.radius??.45,this.engine.post.bloom.threshold=n.threshold??1,e.uExposure.value=1,e.uFade.value=0}showTutorial(){let e=document.createElement(`div`);e.className=`tutorial`,e.innerHTML=n?`<div><b>左手</b>任意处按住拖动移动　<b>右手</b>空白处滑动转视角</div>
      <div><b>斩</b>攻击（长按蓄力）　<b>闪</b>闪避　<b>技</b>技能　<b>奥</b>必杀　<b>换</b>换人</div>
      <div style="opacity:.7">地面红色预警出现时，卡准时机闪避触发「凝时」</div>`:`<div><b>WASD</b>移动　<b>鼠标 / 方向键</b>视角</div>
      <div><b>J / 左键</b>攻击（长按蓄力）　<b>SHIFT / 空格</b>闪避</div>
      <div><b>E</b>技能　<b>Q</b>必杀（SP满）　<b>TAB</b>换人　<b>ESC</b>暂停</div>
      <div style="opacity:.7">敌人攻击前地面出现红色预警 · 卡准时机闪避触发「凝时」</div>`,this.uiRoot.appendChild(e),this.tutorial=e}spawnWave(){let e=this.script.zones[this.zone].waves,t=e[this.wave],n=this.env.spawnPoints(this.envZone()).slice(),r=this.world.team.active.pos;n.sort((e,t)=>fd(t,r)-fd(e,r));let i=0;for(let[e,r]of t)for(let t=0;t<r;t++){let t=n[i%n.length].clone();i>=n.length&&t.add(new z(H(-1,1),0,H(-1,1))),i++,this.spawn(e,t)}let a=e.length;this.hud.banner(`第 ${this.wave+1} / ${a} 波`,`WAVE `+(this.wave+1),1.2),this.hud.objective=`击破所有敌人　${this.wave+1}/${a}`,M1.setIntensity(1)}spawn(e,t){let n,r=1+(this.script.id-1)*.15;switch(e){case`lantern`:n=new m_(t,Math.round(480*r));break;case`puppet`:n=new S_(t);break;case`weasel`:n=new P_(t,Math.round(380*r));break;case`boss`:n=this.boss=new j_(t);break;default:n=new d_(t,Math.round(620*r))}n.dmgScale=r;let i=this.world.team.active.pos;return n.yaw=Math.atan2(i.x-t.x,i.z-t.z),this.world.addEnemy(n),n}enterZone(){let e=this.zoneDef();this.phase=`fight`,this.phaseT=0,this.wave=0,this.world.barrierOn=!0,this.world.arenaCenter.copy(e.center),this.world.arenaRadius=e.radius,this.barrier.raise(e.center,e.radius),Q.barrier(),this.hud.setGuide(null),this.script.boss?this.bossIntro():this.spawnWave()}bossIntro(){let e=this.zoneDef().center.clone().add(new z(0,0,4)),t=this.spawn(`boss`,e);this.input.enabled=!1,this.world.cam.startCine({pos:e.clone().add(new z(2.5,2.2,-7)),look:e.clone().add(new z(0,2.6,0)),fov:42,blend:2.5,dur:3.4}),M1.play(`boss`),this.later(1300,()=>{Q.roar(),this.world.cam.shake(.3),this.hud.banner(`霜铠鬼神 · 氷牙`,`FROST-ARMORED ONI · HYOUGA`,2.2)}),this.later(3400,()=>{this.input.enabled=!0,this.hud.showBoss(t),this.hud.objective=`击败 霜铠鬼神`})}bossPhase2(){let e=this.env.spawnPoints(this.envZone());for(let t=0;t<2;t++)this.spawn(`lantern`,e[t*3%e.length].clone())}zoneCleared(){this.world.barrierOn=!1,this.barrier.lower(),M1.setIntensity(.3),this.zone++,this.zone>=this.script.zones.length?this.victory():(this.phase=`explore`,this.phaseT=0,this.hud.banner(`区域净化`,`AREA CLEARED`,1.4),this.hud.objective=`前往下一区域`,this.hud.setGuide(`▲ 继续前进`))}victory(){this.phase=`victory`,this.phaseT=0,Ou.addSlowmo(1.4,.25),this.hud.banner(`战斗胜利`,`VICTORY`,2),this.hud.showBoss(null),Q.victory(),M1.play(`victory`),this.input.enabled=!1,this.input.exitLock()}defeat(){this.phase!==`defeat`&&this.phase!==`done`&&(this.phase=`defeat`,this.phaseT=0,this.input.enabled=!1,this.input.exitLock(),Ou.addSlowmo(1.5,.3),M1.play(`defeat`))}rank(){let e=this.world,t=0,n=this.script.par;t+=e.elapsed<=n?2:+(e.elapsed<=n*1.5);let r=e.dmgTaken/this.totalHp;return t+=r<.15?2:+(r<.4),t+=e.maxCombo>=50?2:+(e.maxCombo>=25),t>=5?`S`:t>=3?`A`:t>=1?`B`:`C`}showResult(e){this.phase=`done`;let t=this.world,n=e?this.rank():``;e&&z_(this.script.id,n);let r=document.createElement(`div`);r.className=`overlay`;let i=t.elapsed,a=`${String(Math.floor(i/60)).padStart(2,`0`)}:${String(Math.floor(i%60)).padStart(2,`0`)}`,o=e&&this.script.id<3;r.innerHTML=`
      <div class="result">
        <div class="rank ${e?``:`fail`}">${e?n:`败北`}</div>
        <div>
          <div class="h">${e?`战斗胜利`:`战斗失败`}</div>
          <div class="sub">${this.script.name} · ${e?`MISSION COMPLETE`:`MISSION FAILED`}</div>
          <div class="row" style="animation-delay:.1s"><span>用时</span><b>${a}</b></div>
          <div class="row" style="animation-delay:.18s"><span>最高连击</span><b>${t.maxCombo}</b></div>
          <div class="row" style="animation-delay:.26s"><span>承受伤害</span><b>${Math.round(t.dmgTaken)}</b></div>
          <div class="row" style="animation-delay:.34s"><span>击破</span><b>${t.kills}</b></div>
          <div class="btns">
            ${o?`<button class="btn" data-a="next">下一关<span class="sub">NEXT</span></button>`:``}
            <button class="btn ${o?`ghost`:``}" data-a="retry">再次挑战<span class="sub">RETRY</span></button>
            <button class="btn ghost" data-a="select">返回编队<span class="sub">SQUAD</span></button>
          </div>
        </div>
      </div>`,r.querySelectorAll(`button`).forEach(e=>e.addEventListener(`click`,()=>{Q.ui(`ok`),this.onExit(e.dataset.a)})),this.uiRoot.appendChild(r),this.overlay=r}togglePause(){if(this.paused=!this.paused,Ou.paused=this.paused,this.touch?.setVisible(!this.paused),this.paused){this.input.exitLock(),Q.ui(`back`);let e=document.createElement(`div`);e.className=`overlay`,e.innerHTML=`
        <div class="pause-box">
          <div class="h">暂停</div>
          <button class="btn" data-a="resume">继续战斗<span class="sub">RESUME</span></button>
          <button class="btn ghost" data-a="retry">重新开始<span class="sub">RESTART</span></button>
          <button class="btn ghost" data-a="select">返回编队<span class="sub">SQUAD</span></button>
          <div class="controls">${n?`
            <b>左侧拖动</b><span>虚拟摇杆移动</span>
            <b>右侧滑动</b><span>旋转视角</span>
            <b>斩</b><span>攻击 · 长按蓄力</span>
            <b>闪</b><span>闪避（时机精准触发凝时）</span>
            <b>技 / 奥</b><span>技能 / 必杀（SP 100）</span>
            <b>换</b><span>切换角色（闪光时为连携入场）</span>
          </div>`:`
            <b>WASD</b><span>移动</span>
            <b>鼠标 / 方向键</b><span>旋转视角（点击画面锁定鼠标）</span>
            <b>J / 左键</b><span>攻击 · 长按蓄力</span>
            <b>SHIFT / 空格 / 右键</b><span>闪避（时机精准触发凝时）</span>
            <b>E</b><span>技能</span>
            <b>Q</b><span>必杀（SP 100）</span>
            <b>TAB / F</b><span>切换角色（头像闪光时为连携入场）</span>
          </div>`}
        </div>`,e.querySelectorAll(`button`).forEach(e=>e.addEventListener(`click`,()=>{let t=e.dataset.a;Q.ui(`ok`),t===`resume`?this.togglePause():this.onExit(t)})),this.uiRoot.appendChild(e),this.overlay=e}else this.overlay?.remove(),this.overlay=null,Q.ui(`ok`)}update(e,t){if(this.paused){this.input.endFrame(0);return}if(this.input.pollPad(),this.auto?.update(t),this.clock+=t,this.sched.length){let e=this.sched.filter(e=>e.at<=this.clock);this.sched=this.sched.filter(e=>e.at>this.clock);for(let t of e)t.fn()}let r=this.world;r.update(t*Ou.world,t),this.env.update(t*Ou.world,r.elapsed,this.camera),this.camProbe.copy(this.camera.position),this.env.walk(this.camProbe,.3);let i=Math.hypot(this.camProbe.x-this.camera.position.x,this.camProbe.z-this.camera.position.z),a=i>1.5?Math.max(.65,1-(i-1.5)*.15):1;r.cam.zoom+=(a-r.cam.zoom)*Math.min(1,t*4),this.barrier.update(t),this.light.follow(r.team.active.pos),this.phaseT+=t;let o=r.team.active;switch(this.phase){case`intro`:this.phaseT>1.2&&(this.phase=`explore`,this.phaseT=0);break;case`explore`:{let e=this.zoneDef();fd(o.pos,e.center)<e.radius-1.2?this.enterZone():this.phaseT>1.5&&this.hud.setGuide(`▲ 前往战斗区域`);break}case`fight`:if(r.enemies.filter(e=>e.alive).length===0&&this.phaseT>1.2){this.wave++;let e=this.script.zones[this.zone].waves;this.wave>=e.length?this.zoneCleared():(this.phase=`between`,this.phaseT=0)}break;case`between`:this.phaseT>1&&(this.phase=`fight`,this.phaseT=0,this.spawnWave(),this.tutorial&&this.wave>=1&&(this.tutorial.remove(),this.tutorial=null));break;case`victory`:if(this.phaseT>1.5&&this.phaseT-t<=1.5){o.state===`action`&&o.endAction(),o.state=`free`;let e=o.facing();r.cam.startCine({pos:o.pos.clone().addScaledVector(e,2.6).add(new z(Math.cos(o.yaw)*.7,1.35,-Math.sin(o.yaw)*.7)),look:o.pos.clone().add(new z(0,1.2,0)),fov:36,blend:3,dur:99})}this.phaseT>1.5&&o.anim.clip?.name!==`win`&&o.anim.play(`win`,{fade:.2}),this.phaseT>4.6&&this.showResult(!0);break;case`defeat`:this.phaseT>2.2&&this.showResult(!1)}if(this.hud.update(),this.touch){this.touch.update(r);let e=this.input.enabled&&!this.paused&&(this.phase===`fight`||this.phase===`explore`||this.phase===`between`||this.phase===`intro`);this.touch.setVisible(e)}this.lockHint.classList.toggle(`hidden`,n||this.input.locked||this.world.elapsed<2||this.world.elapsed>12||matchMedia(`(pointer: coarse)`).matches),this.input.endFrame(t)}afterRender(e){let t=this.world;t.nums.draw(this.camera,e),this.hud.drawEnemyBars(t.nums.g,this.camera,t.nums.dpr)}dispose(){this.sched=[],window.removeEventListener(`keydown`,this.keyHandler),this.engine.canvas.removeEventListener(`click`,this.onCanvasClick),this.hud.dispose(),this.touch?.dispose(),this.overlay?.remove(),this.tutorial?.remove(),this.lockHint.remove(),this.env.dispose?.(),this.world.dispose(),Ou.reset(),this.input.enabled=!0,this.input.virtual.active=!1,this.engine.post.u.uWitch.value=0,this.engine.post.u.uExposure.value=1,this.engine.post.u.uInvert.value=0}debugApi(){return{world:this.world,battle:this,time:Ou,spawn:(e=`shiki`,t=1,n=5)=>{let r=this.world.team.active.pos;for(let i=0;i<t;i++){let a=i/t*Math.PI*2;this.spawn(e,new z(r.x+Math.sin(a)*n,0,r.z+Math.cos(a)*n))}},killAll:()=>this.world.enemies.forEach(e=>e.alive&&e.takeHit({dmg:1e7},null)),tap:(e,t=1)=>{this.input.press(e),this.engine.step(1),this.input.release(e),this.engine.step(t)},holdFrames:(e,t)=>{this.input.press(e),this.engine.step(t),this.input.release(e),this.engine.step(1)},move:(e,t)=>{this.input.virtual.active=e!==0||t!==0,this.input.virtual.x=e,this.input.virtual.y=t},warp:(e,t)=>this.world.team.active.pos.set(e,0,t),sp:(e=100)=>this.world.team.sp=e,god:()=>this.world.team.members.forEach(e=>e.maxHp=e.hp=1e7),cam:(e,t=.25,n=4.7)=>{this.world.cam.yaw=e,this.world.cam.pitch=t,this.world.cam.dist=n}}}},F1=class{el;constructor(e,t){this.el=document.createElement(`div`),this.el.className=`title-screen fade-in`,this.el.innerHTML=`
      <div class="logo">
        <div class="cn">星霜绘卷</div>
        <div class="en">SEISOU · EMAKI</div>
        <div class="tag">东方幻想 · 动作演示</div>
      </div>
      <div class="press">${n?`轻触屏幕开始`:`点击 / 按任意键开始`}</div>
      <div class="title-foot">全部模型、场景、特效与音乐均为程序化生成 · Three.js</div>`,e.appendChild(this.el);let r=!1,i=()=>{r||(r=!0,window.removeEventListener(`keydown`,i),Q.ui(`start`),t())};this.el.addEventListener(`click`,i),window.addEventListener(`keydown`,i)}dispose(){this.el.remove()}},I1=class{portraits;onLead;onGo;el;lead;focus;stage;keyH;constructor(e,t,n,r,i){this.portraits=t,this.onLead=r,this.onGo=i,this.lead=n.lead,this.focus=n.lead,this.stage=n.stage,this.el=document.createElement(`div`),this.el.className=`select-screen`,e.appendChild(this.el),this.render(),this.keyH=e=>{e.code===`Enter`||e.code===`Space`?(e.preventDefault(),this.go()):e.code===`ArrowLeft`||e.code===`KeyA`?this.pickStage(Math.max(1,this.stage-1)):e.code===`ArrowRight`||e.code===`KeyD`?this.pickStage(Math.min(3,this.stage+1)):(e.code===`ArrowUp`||e.code===`ArrowDown`||e.code===`KeyW`||e.code===`KeyS`||e.code===`Tab`)&&(e.preventDefault(),this.pickChar(this.lead===`rin`?`ruri`:`rin`))},window.addEventListener(`keydown`,this.keyH)}pickChar(e){e!==this.lead&&(this.lead=e,this.focus=e,Q.ui(`move`),this.onLead(e),this.render())}pickStage(e){e!==this.stage&&(this.stage=e,Q.ui(`move`),this.render())}go(){Q.ui(`start`),this.onGo({lead:this.lead,stage:this.stage})}render(){let e=R_(),t=F_[this.focus],n=[`rin`,`ruri`];this.el.innerHTML=`
      <div class="sel-head"><div class="h1">出击编队</div><div class="h2">SQUAD · STAGE SELECT</div></div>
      <div class="squad">
        ${n.map((e,t)=>`
          <div class="card ${e===this.lead?`active`:``}" data-c="${e}" style="animation-delay:${.05+t*.07}s">
            <img src="${this.portraits[e]??``}" alt="">
            <div><div class="nm">${F_[e].name}</div><div class="tt">${F_[e].title}</div></div>
            ${e===this.lead?`<div class="badge">首发</div>`:`<div class="badge" style="background:rgba(255,255,255,.18);color:#fff">支援</div>`}
          </div>`).join(``)}
      </div>
      <div class="hint">点击角色设为首发 · 战斗中 TAB 切换<br>← → 选择关卡 · ENTER 出击</div>
      <div class="info" key="${t.id}">
        <div class="nm" style="color:${t.color}">${t.name}</div>
        <div class="tt">${t.title}　<span class="latin" style="opacity:.6;font-size:10px">${t.en}</span></div>
        <div class="tags">${t.tags.map(e=>`<span class="tag">${e}</span>`).join(``)}</div>
        <div class="stats">${t.stats.map(([e,t])=>`<span>${e}</span><div class="bar"><i style="width:${t*100}%"></i></div>`).join(``)}</div>
        <div class="skills">${t.skills.map(e=>`<div class="skill"><div class="k">${e.key}</div><div><div class="sn">${e.name}</div><div class="sd">${e.desc}</div></div></div>`).join(``)}</div>
      </div>
      <div class="stages">
        ${I_.map((t,n)=>`
          <div class="stage-card ${t.id===this.stage?`active`:``}" data-s="${t.id}" style="--bg:${t.bg};animation-delay:${.1+n*.07}s">
            <div class="no">0${t.id}</div>
            <div class="sn">${t.name}</div>
            <div class="ss">${t.en}</div>
            <div class="rk">最佳评价<b>${e[t.id]??`—`}</b></div>
            ${t.boss?`<div class="boss">BOSS</div>`:``}
          </div>`).join(``)}
        <button class="btn go">出 击<span class="sub">SORTIE</span></button>
      </div>`,this.el.querySelectorAll(`.card`).forEach(e=>e.addEventListener(`click`,()=>this.pickChar(e.dataset.c))),this.el.querySelectorAll(`.card`).forEach(e=>e.addEventListener(`mouseenter`,()=>{let t=e.dataset.c;t!==this.focus&&(this.focus=t,this.render())})),this.el.querySelectorAll(`.stage-card`).forEach(e=>e.addEventListener(`click`,()=>this.pickStage(Number(e.dataset.s)))),this.el.querySelector(`.go`).addEventListener(`click`,()=>this.go())}dispose(){window.removeEventListener(`keydown`,this.keyH),this.el.remove()}};function L1(e,t,n,r=256,i=.72,a=!1){let o=new Yn;o.add(t.root),t.root.updateMatrixWorld(!0),t.springs.reset();for(let e=0;e<30;e++)t.springs.update(1/60);let s=new z;t.rig.b(`head`).getWorldPosition(s),s.y+=.07;let c=new go(24,1,.05,20);c.position.set(s.x+i/.72*.18,s.y+.02,s.z+i),c.lookAt(s.x,s.y-.02,s.z);let l={dir:gu.uLightDir.value.clone(),col:gu.uLightColor.value.clone(),amb:gu.uAmbientAmt.value,sh:gu.uShadowAmt.value};gu.uLightDir.value.set(.3,.6,.75).normalize(),gu.uLightColor.value.set(1,.98,.96),gu.uAmbientAmt.value=.3,gu.uShadowAmt.value=0;let u=new ln(r,r,{samples:4});u.texture.colorSpace=Je;let d=e.getRenderTarget();e.setRenderTarget(u),e.setClearColor(0,0),e.clear(),e.render(o,c);let f=new Uint8Array(r*r*4);e.readRenderTargetPixels(u,0,0,r,r,f),e.setRenderTarget(d),gu.uLightDir.value.copy(l.dir),gu.uLightColor.value.copy(l.col),gu.uAmbientAmt.value=l.amb,gu.uShadowAmt.value=l.sh,u.dispose(),o.remove(t.root);let p=document.createElement(`canvas`);p.width=p.height=r;let m=p.getContext(`2d`);if(n){let e=m.createLinearGradient(0,0,r,r),[t,i]=n.split(`,`);e.addColorStop(0,t),e.addColorStop(1,i??t),m.fillStyle=e,m.fillRect(0,0,r,r)}let h=m.createImageData(r,r);for(let e=0;e<r;e++){let t=(r-1-e)*r*4;h.data.set(f.subarray(t,t+r*4),e*r*4)}let g=document.createElement(`canvas`);return g.width=g.height=r,g.getContext(`2d`).putImageData(h,0,0),m.drawImage(g,0,0),a?p:p.toDataURL(`image/png`)}var R1=class{engine;input;ui=document.getElementById(`ui`);portraits={};showcase=null;battle=null;title=null;select=null;lead=`rin`;stage=1;curtain;constructor(e,t){this.engine=e,this.input=t,this.curtain=document.createElement(`div`),this.curtain.className=`curtain`,document.getElementById(`app`).appendChild(this.curtain),window.__app=this}async start(e){let t=document.createElement(`div`);t.className=`loading`,t.innerHTML=`<div class="t">绘卷展开中</div><div class="bar"><i></i></div>`,this.ui.appendChild(t),await new Promise(e=>setTimeout(e,30)),this.portraits.rin=L1(this.engine.renderer,Cf(),`#2a3a6a,#7fb8e8`),this.portraits.ruri=L1(this.engine.renderer,Yf(),`#3a2a6a,#d8b8ff`),this.showcase=new Pg(this.engine),t.remove(),console.log(`[ready] app start ${Math.round(performance.now())} ms`),e?(this.lead=e.lead,this.startBattle(e.stage)):this.toTitle()}fade(e){this.curtain.classList.add(`on`),setTimeout(()=>{e(),setTimeout(()=>this.curtain.classList.remove(`on`),60)},360)}toTitle(){this.engine.setScreen(this.showcase),this.showcase.mode=`title`,this.resetPost(),M1.play(`title`),this.title=new F1(this.ui,()=>{this.title?.dispose(),this.title=null,this.toSelect()})}toSelect(){this.disposeBattle(),this.engine.setScreen(this.showcase),this.resetPost(),this.showcase.mode=`select`,this.showcase.setLead(this.lead,!1),M1.play(`select`),this.select=new I1(this.ui,this.portraits,{lead:this.lead,stage:this.stage},e=>{this.lead=e,this.showcase.setLead(e)},e=>{this.lead=e.lead,this.stage=e.stage,this.select?.dispose(),this.select=null,this.fade(()=>this.startBattle(e.stage))})}startBattle(e){this.disposeBattle(),this.stage=e;let t=this.lead===`rin`?`ruri`:`rin`,n=new P1(this.engine,this.input,{stage:e,lead:this.lead,members:[this.lead,t]},this.portraits);n.onExit=e=>this.fade(()=>this.onBattleExit(e)),window.__battle=n,this.battle=n,this.engine.setScreen(n)}onBattleExit(e){e===`retry`?this.startBattle(this.stage):e===`next`?this.startBattle(Math.min(3,this.stage+1)):this.toSelect()}disposeBattle(){if(this.battle){let e=this.battle;this.battle=null,this.engine.screen===e?this.engine.setScreen(this.showcase):e.dispose()}Ou.reset()}resetPost(){let e=this.engine.post.u;e.uSat.value=1.1,e.uContrast.value=1.04,e.uVignette.value=.45,e.uTint.value.set(0xffffff),e.uLift.value.set(0),e.uWitch.value=0,e.uExposure.value=1,e.uRadial.value=0,e.uCA.value=0,e.uFlash.value=0,this.engine.post.bloom.strength=.7,this.engine.post.bloom.radius=.5,this.engine.post.bloom.threshold=1;let t=document.getElementById(`fx2d`);t.getContext(`2d`).clearRect(0,0,t.width,t.height)}};async function z1(e){let t=1024,n=document.createElement(`canvas`);n.width=n.height=t;let r=n.getContext(`2d`),i=r.createLinearGradient(0,0,0,t);i.addColorStop(0,`#120c34`),i.addColorStop(.55,`#3a2470`),i.addColorStop(1,`#b0508c`),r.fillStyle=i,r.fillRect(0,0,t,t);for(let e=0;e<90;e++){let e=Math.random()*t,n=Math.random()*t*.6,i=Math.random()*2.4+.6;r.fillStyle=`rgba(255,255,255,${.35+Math.random()*.6})`,r.beginPath(),r.arc(e,n,i,0,Math.PI*2),r.fill()}let a=t*.66,o=t*.34,s=t*.26,c=r.createRadialGradient(a,o,s*.8,a,o,s*1.9);c.addColorStop(0,`rgba(200,220,255,0.55)`),c.addColorStop(1,`rgba(200,220,255,0)`),r.fillStyle=c,r.fillRect(0,0,t,t);let l=r.createRadialGradient(a-s*.3,o-s*.3,s*.1,a,o,s);l.addColorStop(0,`#ffffff`),l.addColorStop(1,`#cfe0ff`),r.fillStyle=l,r.beginPath(),r.arc(a,o,s,0,Math.PI*2),r.fill();for(let e=0;e<26;e++){let e=Math.random()*t,n=Math.random()*t,i=10+Math.random()*16;r.save(),r.translate(e,n),r.rotate(Math.random()*6),r.fillStyle=`rgba(255,${180+Math.random()*40},${210+Math.random()*30},0.85)`,r.beginPath(),r.ellipse(0,0,i*.55,i,0,0,Math.PI*2),r.fill(),r.restore()}let u=L1(e.renderer,Cf(),null,t,.95,!0);r.drawImage(u,-20.48,t*.06),r.strokeStyle=`rgba(200,240,255,0.9)`,r.lineCap=`round`,r.shadowColor=`#8fdcff`,r.shadowBlur=40,r.lineWidth=18,r.beginPath(),r.moveTo(t*.05,t*.98),r.quadraticCurveTo(t*.55,t*.7,t*1.02,t*.78),r.stroke(),r.shadowBlur=0;let d=document.createElement(`img`);d.src=n.toDataURL(`image/png`),d.style.cssText=`position:fixed;inset:0;margin:auto;width:min(90vw,90vh);border-radius:22%;z-index:99`,document.body.appendChild(d)}function B1(){let e=window,t=e=>new Promise(t=>setTimeout(t,e)),n=(e,t,n,r,i)=>t.dispatchEvent(new PointerEvent(e,{clientX:n,clientY:r,pointerId:i,bubbles:!0,cancelable:!0,pointerType:`touch`}));(async()=>{for(;!e.__battle?.touch;)await t(200);await t(2500);let r=e.__battle.world,i=r.team.active,a=setInterval(()=>r.enemies.forEach(e=>e.attackCd=99),100),o=document.querySelector(`.touch-layer`),s=window.innerHeight,c=window.innerWidth,l=i.pos.z;n(`pointerdown`,o,c*.2,s*.65,1),n(`pointermove`,window,c*.2,s*.65-60,1),await t(1200);let u=i.pos.z-l;n(`pointerup`,window,c*.2,s*.65-60,1);let d=r.cam.yaw;n(`pointerdown`,o,c*.6,s*.4,2),n(`pointermove`,window,c*.6+80,s*.4,2),await t(100),n(`pointerup`,window,c*.6+80,s*.4,2);let f=r.cam.yaw-d,p=document.querySelector(`.tbtn-attack`);n(`pointerdown`,p,c-60,s-60,3),await t(80),n(`pointerup`,p,c-60,s-60,3),await t(60);let m=i.action?.def.name??`none`;await t(800),n(`pointerdown`,p,c-60,s-60,4),await t(900);let h=`${i.action?.def.name??`none`}/${i.state}/held=${i.attackHeld.toFixed(2)}`;n(`pointerup`,p,c-60,s-60,4),await t(60);let g=i.action?.def.name??`none`;clearInterval(a),console.log(`[touchtest] moved=${u.toFixed(2)} turned=${f.toFixed(2)} attack=${m} hold=${h} release=${g}`)})()}var V1=document.getElementById(`gl`),H1=new ku(V1),U1=new ju(V1);window.__engine=H1,window.__input=U1;var W1=new URLSearchParams(location.search),G1=W1.get(`viewer`),K1=W1.get(`stage`),q1=W1.get(`play`),J1=()=>Mg();if(window.addEventListener(`pointerdown`,J1,{once:!0}),window.addEventListener(`touchend`,J1,{once:!0}),window.addEventListener(`keydown`,J1,{once:!0}),window.addEventListener(`keydown`,e=>{e.code===`KeyM`&&Yh()}),document.addEventListener(`gesturestart`,e=>e.preventDefault()),document.addEventListener(`dblclick`,e=>e.preventDefault()),W1.has(`icon`))z1(H1);else if(K1!==null)wh(H1,Number(K1)||1);else if(G1!==null){let e={rin:[Cf,Wf],ruri:[Yf,lp]},[t,n]=e[G1]??e.rin,r=new jd(H1,t);H1.setScreen(r),Md(r,n)}else{let e=new R1(H1,U1),t=W1.get(`lead`)||`rin`;e.start(q1?{stage:Number(q1)||1,lead:t}:void 0)}H1.start(),W1.has(`touchtest`)&&B1(),W1.has(`fpslog`)&&setInterval(()=>console.log(`[fps] ${H1.fps.toFixed(1)} dpr=${H1.pixelRatio} size=${H1.renderer.domElement.width}x${H1.renderer.domElement.height}`),4e3);