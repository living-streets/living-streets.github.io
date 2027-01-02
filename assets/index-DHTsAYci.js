(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var xr=[500,1500,4e3];async function sc(e){for(let t of xr)try{return await e()}catch(e){console.warn(`Trying a download again`,e),await new Promise(e=>setTimeout(e,t))}return e()}function mu(e){return sc(async()=>(await i(e)).json())}async function hu(e){let t=await function(e){return sc(async()=>(await i(e)).arrayBuffer())}(e),[n,r]=new Uint8Array(t,0,2);return n!==31||r!==139?t:new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()}async function i(e){let t=await fetch(e);if(!t.ok)throw Error(`Could not load ${e}: ${t.status}`);return t}var a={drive:{KeyW:1,ArrowUp:1,KeyS:-1,ArrowDown:-1},steer:{KeyA:-1,ArrowLeft:-1,KeyD:1,ArrowRight:1}},o=52,s=8,c=1.6,l=130,u=.15,d=.4,f=.8,p=1.9,m=class{lookX=0;lookY=0;held=new Set;stick;knob;stickInput={drive:0,steer:0};stickPointer=null;lookPointer=null;last={x:0,y:0};home={x:0,y:0};middle={x:0,y:0};constructor(e,t,n,r,i){this.stick=r,this.knob=i,addEventListener(`keydown`,e=>{e.code.startsWith(`Arrow`)&&e.preventDefault(),this.held.add(e.code)}),addEventListener(`keyup`,e=>this.held.delete(e.code)),addEventListener(`blur`,()=>this.held.clear());for(let e of[t,n]){e.addEventListener(`pointerdown`,this.grabStick),e.addEventListener(`pointermove`,this.moveStick);for(let t of[`pointerup`,`pointercancel`])e.addEventListener(t,this.releaseStick)}e.addEventListener(`pointerdown`,this.grabLook),e.addEventListener(`pointermove`,this.moveLook);for(let t of[`pointerup`,`pointercancel`])e.addEventListener(t,this.releaseLook)}read(e){if(this.lookPointer===null){let t=Math.min(1,e*3);this.lookX-=this.lookX*t,this.lookY-=this.lookY*t}let t=e=>Object.entries(a[e]).reduce((e,[t,n])=>e+(this.held.has(t)?n:0),0),n=e=>Math.max(-1,Math.min(1,e));return{run:this.held.has(`ShiftLeft`)||this.held.has(`ShiftRight`)||this.stickInput.run,drive:n(t(`drive`)+this.stickInput.drive),steer:n(t(`steer`)+this.stickInput.steer)}}grabStick=e=>{if(this.stickPointer!==null||e.pointerType===`mouse`)return;this.stickPointer=e.pointerId,e.currentTarget.setPointerCapture(e.pointerId);let t=this.stick.getBoundingClientRect();this.home={x:t.left+t.width/2,y:t.top+t.height/2};let n=e.clientX-this.home.x,r=e.clientY-this.home.y,i=r<0&&r>-52&&Math.abs(n)<o/2;this.middle=i?{...this.home}:{x:e.clientX,y:e.clientY},this.moveStick(e)};moveStick=e=>{if(e.pointerId!==this.stickPointer)return;let t=e.clientX-this.middle.x,n=e.clientY-this.middle.y,r=Math.hypot(t,n);r>o&&(this.middle.x+=t*(1-o/r),this.middle.y+=n*(1-o/r),t*=o/r,n*=o/r),this.stick.style.translate=`${this.middle.x-this.home.x}px ${this.middle.y-this.home.y}px`,this.knob.style.transform=`translate(${t}px, ${n}px)`,this.stickInput=function(e,t){let n=Math.min(1,Math.hypot(e,t));if(n<u)return{steer:0,drive:0};let r=Math.atan2(e,t)*180/Math.PI,i=Math.abs(r);if(i>l)return{steer:e,drive:-n,run:n>f};let a=Math.sign(r)*Math.min(1,Math.max(0,i-s)/57)**c,o=n*Math.max(d,Math.cos(i*Math.PI/180));return{steer:a,drive:o,run:o>f}}(t/o,-n/o)};releaseStick=e=>{e.pointerId===this.stickPointer&&(this.stickPointer=null,this.stickInput={drive:0,steer:0},this.stick.style.translate=``,this.knob.style.transform=``)};grabLook=e=>{this.lookPointer===null&&(this.lookPointer=e.pointerId,this.last={x:e.clientX,y:e.clientY})};releaseLook=e=>{e.pointerId===this.lookPointer&&(this.lookPointer=null)};moveLook=e=>{e.pointerId===this.lookPointer&&(this.lookX=Math.max(-1.9,Math.min(p,this.lookX+(this.last.x-e.clientX)*.005)),this.lookY=Math.max(-.5,Math.min(.7,this.lookY+(e.clientY-this.last.y)*.004)),this.last={x:e.clientX,y:e.clientY})}},h=1e3,g=1001,_=1002,v=1003,y=1004,b=1005,x=1006,S=1007,C=1008,w=1009,T=1010,E=1011,D=1012,O=1013,k=1014,A=1015,j=1016,ee=1017,M=1018,te=1020,N=35902,ne=35899,re=1021,ie=1022,ae=1023,oe=1026,se=1027,P=1028,ce=1029,le=1030,ue=1031,de=1033,fe=33776,pe=33777,me=33778,he=33779,ge=35840,_e=35841,ve=35842,ye=35843,be=36196,xe=37492,Se=37496,Ce=37488,we=37489,Te=37490,Ee=37491,et=37808,tt=37809,nt=37810,rt=37811,it=37812,at=37813,ot=37814,st=37815,ct=37816,lt=37817,ut=37818,F=37819,dt=37820,ft=37821,pt=36492,I=36494,mt=36495,L=36283,ht=36284,gt=36285,_t=36286,vt=2300,yt=2301,bt=2302,xt=2303,St=2400,Ct=2401,wt=2402,Tt=3200,Et=`srgb`,en=`srgb-linear`,tn=`linear`,nn=`srgb`,rn=7680,an=35044,on=35048,sn=2e3;function cn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var ln={};function un(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function dn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=dn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=dn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function fn(...e){let t=e.join(` `);t in ln||(ln[t]=!0,R(...e))}var pn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},mn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},hn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),gn=1234567,_n=Math.PI/180,vn=180/Math.PI;function yn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(hn[e&255]+hn[e>>8&255]+hn[e>>16&255]+hn[e>>24&255]+`-`+hn[t&255]+hn[t>>8&255]+`-`+hn[t>>16&15|64]+hn[t>>24&255]+`-`+hn[n&63|128]+hn[n>>8&255]+`-`+hn[n>>16&255]+hn[n>>24&255]+hn[r&255]+hn[r>>8&255]+hn[r>>16&255]+hn[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function bn(e,t){return(e%t+t)%t}function xn(e,t,n){return(1-n)*e+n*t}function Sn(e){return 2**Math.floor(Math.log2(e))}function Cn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function wn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Tn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var En={DEG2RAD:_n,RAD2DEG:vn,generateUUID:yn,clamp:B,euclideanModulo:bn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:xn,damp:function(e,t,n,r){return xn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(bn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(gn=e);let t=gn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*_n},radToDeg:function(e){return e*vn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:Sn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:Tn,denormalize:wn},V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},er=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tr.copy(this).projectOnVector(e),this.sub(tr)}reflect(e){return this.sub(tr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tr=new H,nr=new er,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return fn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(rr.makeScale(e,t)),this}rotate(e){return fn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(rr.makeRotation(-e)),this}translate(e,t){return fn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(rr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rr=new U,ir=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ar=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),or=function(){let e={enabled:!0,workingColorSpace:en,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=sr(e.r),e.g=sr(e.g),e.b=sr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=cr(e.r),e.g=cr(e.g),e.b=cr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?tn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[en]:{primaries:t,whitePoint:r,transfer:tn,toXYZ:ir,fromXYZ:ar,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:t,whitePoint:r,transfer:nn,toXYZ:ir,fromXYZ:ar,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),e}();function sr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function cr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var lr,ur=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lr===void 0&&(lr=cn(`canvas`)),lr.width=e.width,lr.height=e.height;let t=lr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=cn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=sr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(sr(t[e]/255)*255):t[e]=sr(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},dr=0,fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dr++}),this.uuid=yn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(pr(r[t].image)):e.push(pr(r[t]))}else e=pr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function pr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ur.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var mr=0,hr=new H,gr=class e extends mn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=g,i=g,a=x,o=C,s=ae,c=w,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mr++}),this.uuid=yn(),this.name=``,this.source=new fr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hr).x}get height(){return this.source.getSize(hr).y}get depth(){return this.source.getSize(hr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case h:e.x-=Math.floor(e.x);break;case g:e.x=e.x<0?0:1;break;case _:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case h:e.y-=Math.floor(e.y);break;case g:e.y=e.y<0?0:1;break;case _:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gr.DEFAULT_IMAGE=null,gr.DEFAULT_MAPPING=300,gr.DEFAULT_ANISOTROPY=1;var _r=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=B(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vr=class extends mn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:x,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _r(0,0,e,t),this.scissorTest=!1,this.viewport=new _r(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new gr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:x,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new fr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},yr=class extends vr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},br=class extends gr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=v,this.minFilter=v,this.wrapR=g,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends gr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=v,this.minFilter=v,this.wrapR=g,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},W=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Sr.setFromMatrixColumn(e,0).length(),i=1/Sr.setFromMatrixColumn(e,1).length(),a=1/Sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wr,e,Tr)}lookAt(e,t,n){let r=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Er.crossVectors(n,ti),Er.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Er.crossVectors(n,ti)),Er.normalize(),ei.crossVectors(ti,Er),r[0]=Er.x,r[4]=ei.x,r[8]=ti.x,r[1]=Er.y,r[5]=ei.y,r[9]=ti.y,r[2]=Er.z,r[6]=ei.z,r[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],N=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*N,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*N,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*N,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*N,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Sr.set(r[0],r[1],r[2]).length(),o=Sr.set(r[4],r[5],r[6]).length(),s=Sr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Cr.copy(this);let c=1/a,l=1/o,u=1/s;return Cr.elements[0]*=c,Cr.elements[1]*=c,Cr.elements[2]*=c,Cr.elements[4]*=l,Cr.elements[5]*=l,Cr.elements[6]*=l,Cr.elements[8]*=u,Cr.elements[9]*=u,Cr.elements[10]*=u,t.setFromRotationMatrix(Cr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=sn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=sn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Sr=new H,Cr=new W,wr=new H(0,0,0),Tr=new H(1,1,1),Er=new H,ei=new H,ti=new H,ni=new W,ri=new er,ii=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ni.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ni,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ri.setFromEuler(this),this.setFromQuaternion(ri,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER=`XYZ`;var ai=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},oi=0,si=new H,ci=new er,li=new W,ui=new H,di=new H,fi=new H,pi=new er,mi=new H(1,0,0),hi=new H(0,1,0),gi=new H(0,0,1),_i={type:`added`},vi={type:`removed`},yi={type:`childadded`,child:null},bi={type:`childremoved`,child:null},xi=!0,Si=!0,Ci=class e extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oi++}),this.uuid=yn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new ii,r=new er,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new W},normalMatrix:{value:new U}}),this.matrix=new W,this.matrixWorld=new W,this.matrixAutoUpdate=xi,this.matrixWorldAutoUpdate=Si,this.matrixWorldNeedsUpdate=!1,this.layers=new ai,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ci.setFromAxisAngle(e,t),this.quaternion.multiply(ci),this}rotateOnWorldAxis(e,t){return ci.setFromAxisAngle(e,t),this.quaternion.premultiply(ci),this}rotateX(e){return this.rotateOnAxis(mi,e)}rotateY(e){return this.rotateOnAxis(hi,e)}rotateZ(e){return this.rotateOnAxis(gi,e)}translateOnAxis(e,t){return si.copy(e).applyQuaternion(this.quaternion),this.position.add(si.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mi,e)}translateY(e){return this.translateOnAxis(hi,e)}translateZ(e){return this.translateOnAxis(gi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ui.copy(e):ui.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),di.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(di,ui,this.up):li.lookAt(ui,di,this.up),this.quaternion.setFromRotationMatrix(li),r&&(li.extractRotation(r.matrixWorld),ci.setFromRotationMatrix(li),this.quaternion.premultiply(ci.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_i),yi.child=e,this.dispatchEvent(yi),yi.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vi),bi.child=e,this.dispatchEvent(bi),bi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_i),yi.child=e,this.dispatchEvent(yi),yi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(di,e,fi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(di,pi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),xi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){fn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),xi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Si}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){fn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Si=e}};Ci.DEFAULT_UP=new H(0,1,0);var wi=class extends Ci{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ti={type:`move`},Ei=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ti)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ea={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ta={h:0,s:0,l:0},na={h:0,s:0,l:0};function ra(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,or.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=or.workingColorSpace){return this.r=e,this.g=t,this.b=n,or.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=or.workingColorSpace){if(e=bn(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ra(i,r,e+1/3),this.g=ra(i,r,e),this.b=ra(i,r,e-1/3)}return or.colorSpaceToWorking(this,r),this}setStyle(e,t=Et){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=ea[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return or.workingToColorSpace(ia.copy(this),e),Math.round(B(ia.r*255,0,255))*65536+Math.round(B(ia.g*255,0,255))*256+Math.round(B(ia.b*255,0,255))}getHexString(e=Et){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=or.workingColorSpace){or.workingToColorSpace(ia.copy(this),t);let n=ia.r,r=ia.g,i=ia.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=or.workingColorSpace){return or.workingToColorSpace(ia.copy(this),t),e.r=ia.r,e.g=ia.g,e.b=ia.b,e}getStyle(e=Et){or.workingToColorSpace(ia.copy(this),e);let t=ia.r,n=ia.g,r=ia.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ta),this.setHSL(ta.h+e,ta.s+t,ta.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ta),e.getHSL(na),ta.s===0&&(ta.h=na.h),na.s===0&&(na.h=ta.h);let n=xn(ta.h,na.h,t),r=xn(ta.s,na.s,t),i=xn(ta.l,na.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ia=new G;G.NAMES=ea;var aa=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new G(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},oa=class extends Ci{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},sa=new H,ca=new H,la=new H,ua=new H,da=new H,fa=new H,pa=new H,ma=new H,ha=new H,ga=new H,_a=new _r,va=new _r,ya=new _r,ba=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),sa.subVectors(e,t),r.cross(sa);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){sa.subVectors(r,t),ca.subVectors(n,t),la.subVectors(e,t);let a=sa.dot(sa),o=sa.dot(ca),s=sa.dot(la),c=ca.dot(ca),l=ca.dot(la),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ua)!==null&&ua.x>=0&&ua.y>=0&&ua.x+ua.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ua)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ua.x),s.addScaledVector(a,ua.y),s.addScaledVector(o,ua.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return _a.setScalar(0),va.setScalar(0),ya.setScalar(0),_a.fromBufferAttribute(e,t),va.fromBufferAttribute(e,n),ya.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(_a,i.x),a.addScaledVector(va,i.y),a.addScaledVector(ya,i.z),a}static isFrontFacing(e,t,n,r){return sa.subVectors(n,t),ca.subVectors(e,t),sa.cross(ca).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sa.subVectors(this.c,this.b),ca.subVectors(this.a,this.b),sa.cross(ca).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;da.subVectors(r,n),fa.subVectors(i,n),ma.subVectors(e,n);let s=da.dot(ma),c=fa.dot(ma);if(s<=0&&c<=0)return t.copy(n);ha.subVectors(e,r);let l=da.dot(ha),u=fa.dot(ha);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(da,a);ga.subVectors(e,i);let f=da.dot(ga),p=fa.dot(ga);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(fa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return pa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(pa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(da,a).addScaledVector(fa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xa=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ca.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ca.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ca.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ca):Ca.fromBufferAttribute(r,t),Ca.applyMatrix4(e.matrixWorld),this.expandByPoint(Ca);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),wa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),wa.copy(e.boundingBox)),wa.applyMatrix4(e.matrixWorld),this.union(wa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,Ca),Ca.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(io),ao.subVectors(this.max,io),Ta.subVectors(e.a,io),Ea.subVectors(e.b,io),eo.subVectors(e.c,io),!lo(co,Ta,Ea,eo,ao)))return!1;to.subVectors(Ea,Ta),no.subVectors(eo,Ea),ro.subVectors(Ta,eo);let t=[0,-to.z,to.y,0,-no.z,no.y,0,-ro.z,ro.y,to.z,0,-to.x,no.z,0,-no.x,ro.z,0,-ro.x,-to.y,to.x,0,-no.y,no.x,0,-ro.y,ro.x,0];return lo(t,Ta,Ea,eo,ao)?(oo.crossVectors(to,no),t=[oo.x,oo.y,oo.z],lo(t,Ta,Ea,eo,ao)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ca).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ca).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Sa=[new H,new H,new H,new H,new H,new H,new H,new H],Ca=new H,wa=new xa,Ta=new H,Ea=new H,eo=new H,to=new H,no=new H,ro=new H,io=new H,ao=new H,oo=new H,so=new H,co=[1,0,0,0,1,0,0,0,1];function lo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){so.fromArray(e,a);let o=i.x*Math.abs(so.x)+i.y*Math.abs(so.y)+i.z*Math.abs(so.z),s=t.dot(so),c=n.dot(so),l=r.dot(so);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var uo=new H,fo=new V,po=0,mo=class extends mn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:po++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=an,this.updateRanges=[],this.gpuType=A,this.version=0,this._normalizationScale=e===void 0?void 0:Cn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.applyMatrix3(e),this.setXY(t,fo.x,fo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix3(e),this.setXYZ(t,uo.x,uo.y,uo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix4(e),this.setXYZ(t,uo.x,uo.y,uo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)uo.fromBufferAttribute(this,t),uo.applyNormalMatrix(e),this.setXYZ(t,uo.x,uo.y,uo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)uo.fromBufferAttribute(this,t),uo.transformDirection(e),this.setXYZ(t,uo.x,uo.y,uo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?wn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Tn(e,this.array):Math.round(e*t)}},ho=class extends mo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},go=class extends mo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},K=class extends mo{constructor(e,t,n){super(new Float32Array(e),t,n)}},_o=new xa,vo=new H,yo=new H,bo=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?_o.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vo.subVectors(e,this.center);let t=vo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(vo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vo.copy(e.center).add(yo)),this.expandByPoint(vo.copy(e.center).sub(yo)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xo=0,So=new W,Co=new Ci,wo=new H,To=new xa,Eo=new xa,es=new H,ts=new H,ns=new H,rs=class e extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xo++}),this.uuid=yn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?go:ho)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return So.makeRotationFromQuaternion(e),this.applyMatrix4(So),this}rotateX(e){return So.makeRotationX(e),this.applyMatrix4(So),this}rotateY(e){return So.makeRotationY(e),this.applyMatrix4(So),this}rotateZ(e){return So.makeRotationZ(e),this.applyMatrix4(So),this}translate(e,t,n){return So.makeTranslation(e,t,n),this.applyMatrix4(So),this}scale(e,t,n){return So.makeScale(e,t,n),this.applyMatrix4(So),this}lookAt(e){return Co.lookAt(e),Co.updateMatrix(),this.applyMatrix4(Co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wo).negate(),this.translate(wo.x,wo.y,wo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new K(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];To.setFromBufferAttribute(n),this.morphTargetsRelative?(ts.addVectors(this.boundingBox.min,To.min),ns.addVectors(this.boundingBox.max,To.max),this.boundingBox.expandByPoint(ts),this.boundingBox.expandByPoint(ns)):(this.boundingBox.expandByPoint(To.min),this.boundingBox.expandByPoint(To.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(To.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Eo.setFromBufferAttribute(n),this.morphTargetsRelative?(ts.addVectors(To.min,Eo.min),ns.addVectors(To.max,Eo.max),To.expandByPoint(ts),To.expandByPoint(ns)):(To.expandByPoint(Eo.min),To.expandByPoint(Eo.max))}To.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)es.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(es));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)es.fromBufferAttribute(a,t),o&&(wo.fromBufferAttribute(e,t),es.add(wo)),r=Math.max(r,n.distanceToSquared(es))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new mo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new mo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)es.fromBufferAttribute(e,t),es.normalize(),e.setXYZ(t,es.x,es.y,es.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new mo(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},is=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=an,this.updateRanges=[],this.version=0,this.uuid=yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=as(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=as(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function as(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=yn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var os=new H,ss=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Cn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)os.fromBufferAttribute(this,t),os.applyMatrix4(e),this.setXYZ(t,os.x,os.y,os.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)os.fromBufferAttribute(this,t),os.applyNormalMatrix(e),this.setXYZ(t,os.x,os.y,os.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)os.fromBufferAttribute(this,t),os.transformDirection(e),this.setXYZ(t,os.x,os.y,os.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){un(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new mo(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){un(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?wn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Tn(e,this.data.array):Math.round(e*t)}},cs=new H,ls=new H,us=new U,ds=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=cs.subVectors(n,t).cross(ls.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(cs),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||us.getNormalMatrix(e),r=this.coplanarPoint(cs).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fs=0,ps=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fs++}),this.uuid=yn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rn,this.stencilZFail=rn,this.stencilZPass=rn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ds().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ms=class extends ps{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hs,gs=new H,_s=new H,vs=new H,ys=new V,bs=new V,xs=new W,Ss=new H,Cs=new H,ws=new H,Ts=new V,Es=new V,ec=new V,tc=class extends Ci{constructor(e=new ms){if(super(),this.isSprite=!0,this.type=`Sprite`,hs===void 0){hs=new rs;let e=new is(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);hs.setIndex([0,1,2,0,2,3]),hs.setAttribute(`position`,new ss(e,3,0,!1)),hs.setAttribute(`uv`,new ss(e,2,3,!1))}this.geometry=hs,this.material=e,this.center=new V(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&z(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),_s.setFromMatrixScale(this.matrixWorld),xs.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_s.multiplyScalar(-vs.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;nc(Ss.set(-.5,-.5,0),vs,a,_s,r,i),nc(Cs.set(.5,-.5,0),vs,a,_s,r,i),nc(ws.set(.5,.5,0),vs,a,_s,r,i),Ts.set(0,0),Es.set(1,0),ec.set(1,1);let o=e.ray.intersectTriangle(Ss,Cs,ws,!1,gs);if(o===null&&(nc(Cs.set(-.5,.5,0),vs,a,_s,r,i),Es.set(0,1),(o=e.ray.intersectTriangle(Ss,ws,Cs,!1,gs))===null))return;let s=e.ray.origin.distanceTo(gs);s<e.near||s>e.far||t.push({distance:s,point:gs.clone(),uv:ba.getInterpolation(gs,Ss,Cs,ws,Ts,Es,ec,new V),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function nc(e,t,n,r,i,a){ys.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?bs.copy(ys):(bs.x=a*ys.x-i*ys.y,bs.y=i*ys.x+a*ys.y),e.copy(t),e.x+=bs.x,e.y+=bs.y,e.applyMatrix4(xs)}var rc=new H,ic=new H,ac=new H,oc=new H,t=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rc.copy(this.origin).addScaledVector(this.direction,t),rc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ic.copy(e).add(t).multiplyScalar(.5),ac.copy(t).sub(e).normalize(),oc.copy(this.origin).sub(ic);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ac),o=oc.dot(this.direction),s=-oc.dot(ac),c=oc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ic).addScaledVector(ac,d),f}intersectSphere(e,t){if(e.radius<0)return null;rc.subVectors(e.center,this.origin);let n=rc.dot(this.direction),r=rc.dot(rc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,rc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,N=C/w,ne=1/w,re=T-te*D,ie=E-N*D,ae=O-te*A,oe=k-N*A,se=j-te*M,P=ee-N*M,ce=se*oe-P*ae,le=re*P-ie*se,ue=ae*ie-oe*re;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=ne*(ce*D+le*A+ue*M);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cc=class extends ps{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},lc=new W,uc=new t,dc=new bo,fc=new H,pc=new H,mc=new H,hc=new H,gc=new H,_c=new H,vc=new H,yc=new V,bc=new V,xc=new V,Sc=new _r,Cc=new _r,wc=new H,Tc=new H,q=class extends Ci{constructor(e=new rs,t=new cc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Cc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Sc.fromBufferAttribute(a[e],t),o?Cc.addScaledVector(Sc,r):Cc.addScaledVector(Sc.sub(n),r))}n.add(Cc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dc.copy(n.boundingSphere),dc.applyMatrix4(i),uc.copy(e.ray).recast(e.near),dc.containsPoint(uc.origin)===!1&&(uc.intersectSphere(dc,fc)===null||uc.origin.distanceToSquared(fc)>(e.far-e.near)**2)||(lc.copy(i).invert(),uc.copy(e.ray).applyMatrix4(lc),(n.boundingBox===null||uc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,uc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Ec(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Ec(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Ec(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Ec(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ec(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,pc),e.getVertexAttribute(`position`,c,mc),e.getVertexAttribute(`position`,l,hc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Tc.copy(s),Tc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Tc);return c<n.near||c>n.far?null:{distance:c,point:Tc.clone(),object:e}}(e,t,n,r,pc,mc,hc,wc);if(u){let t=new H;ba.getBarycoord(wc,pc,mc,hc,t),i&&(e.getVertexAttribute(`uv`,s,yc),e.getVertexAttribute(`uv`,c,bc),e.getVertexAttribute(`uv`,l,xc),u.uv=new V().addScaledVector(yc,t.x).addScaledVector(bc,t.y).addScaledVector(xc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,yc),e.getVertexAttribute(`uv1`,c,bc),e.getVertexAttribute(`uv1`,l,xc),u.uv1=new V().addScaledVector(yc,t.x).addScaledVector(bc,t.y).addScaledVector(xc,t.z)),o&&(e.getVertexAttribute(`normal`,s,gc),e.getVertexAttribute(`normal`,c,_c),e.getVertexAttribute(`normal`,l,vc),u.normal=new H().addScaledVector(gc,t.x).addScaledVector(_c,t.y).addScaledVector(vc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new H,materialIndex:0};ba.getNormal(pc,mc,hc,n.normal),u.face=n,u.barycoord=t}return u}var el=class extends gr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=v,l=v,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tl=class extends mo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},nl=new W,rl=new W,il=[],al=new xa,ol=new W,sl=new q,cl=new bo,ll=class extends q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ol)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nl),al.copy(e.boundingBox).applyMatrix4(nl),this.boundingBox.union(al)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nl),cl.copy(e.boundingSphere).applyMatrix4(nl),this.boundingSphere.union(cl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(sl.geometry=this.geometry,sl.material=this.material,sl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cl.copy(this.boundingSphere),cl.applyMatrix4(n),e.ray.intersectsSphere(cl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,nl),rl.multiplyMatrices(n,nl),sl.matrixWorld=rl,sl.raycast(e,il);for(let e=0,n=il.length;e<n;e++){let n=il[e];n.instanceId=i,n.object=this,t.push(n)}il.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new tl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new el(new Float32Array(r*this.count),r,this.count,P,A));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ul=new bo,dl=new V(.5,.5),fl=new H,pl=class{constructor(e=new ds,t=new ds,n=new ds,r=new ds,i=new ds,a=new ds){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=sn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ul.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ul.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ul)}intersectsSprite(e){return ul.center.set(0,0,0),ul.radius=.7071067811865476+dl.distanceTo(e.center),ul.applyMatrix4(e.matrixWorld),this.intersectsSphere(ul)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(fl.x=r.normal.x>0?e.max.x:e.min.x,fl.y=r.normal.y>0?e.max.y:e.min.y,fl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ml=new W,hl=class e{constructor(){this.coordinateSystem=sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ml.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new pl),n[e].setFromProjectionMatrix(ml,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new pl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},gl=class extends ps{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_l=new H,vl=new H,yl=new W,bl=new t,xl=new bo,Sl=new H,Cl=new H,wl=class extends Ci{constructor(e=new rs,t=new gl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)_l.fromBufferAttribute(t,e-1),vl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=_l.distanceTo(vl);e.setAttribute(`lineDistance`,new K(n,1))}else R(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(r),xl.radius+=i,e.ray.intersectsSphere(xl)===!1)return;yl.copy(r).invert(),bl.copy(e.ray).applyMatrix4(yl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Tl(this,e,bl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Tl(this,e,bl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Tl(this,e,bl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Tl(this,e,bl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Tl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(_l.fromBufferAttribute(s,i),vl.fromBufferAttribute(s,a),n.distanceSqToSegment(_l,vl,Sl,Cl)>r)return;Sl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Sl);if(!(c<t.near||c>t.far))return{distance:c,point:Cl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var El=new H,eu=new H,tu=class extends wl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)El.fromBufferAttribute(t,e),eu.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+El.distanceTo(eu);e.setAttribute(`lineDistance`,new K(n,1))}else R(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},nu=class extends gr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ru=class extends gr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},iu=class extends gr{constructor(e,t,n=k,r,i,a,o=v,s=v,c,l=oe,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},au=class extends iu{constructor(e,t=k,n=301,r,i,a=v,o=v,s,c=oe){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ou=class extends gr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},su=class e extends rs{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},cu=class e extends rs{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`normal`,new K(o,3)),this.setAttribute(`uv`,new K(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},lu=class e extends rs{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},uu=class e extends lu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},du=class e extends rs{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new K(i,3)),this.setAttribute(`normal`,new K(i.slice(),3)),this.setAttribute(`uv`,new K(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},fu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new V:new H);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new W;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(B(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(B(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},pu=class extends fu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends pu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var gu=new H,_u=new H,vu=new r,yu=new r,bu=new r,xu=class extends fu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(_u.subVectors(n[0],n[1]).add(n[0]),s=_u);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(gu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=gu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),vu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),yu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),bu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(vu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),yu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),bu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(vu.calc(o),yu.calc(o),bu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Su(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Cu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function wu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var Tu=class extends fu{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(wu(e,n.x,r.x,i.x,a.x),wu(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Eu=class extends fu{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(wu(e,n.x,r.x,i.x,a.x),wu(e,n.y,r.y,i.y,a.y),wu(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ed=class extends fu{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},td=class extends fu{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nd=class extends fu{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(Cu(e,n.x,r.x,i.x),Cu(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rd=class extends fu{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2;return t.set(Cu(e,n.x,r.x,i.x),Cu(e,n.y,r.y,i.y),Cu(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},id=class extends fu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(Su(a,o.x,s.x,c.x,l.x),Su(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},ad=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:xu,CubicBezierCurve:Tu,CubicBezierCurve3:Eu,EllipseCurve:pu,LineCurve:ed,LineCurve3:td,QuadraticBezierCurve:nd,QuadraticBezierCurve3:rd,SplineCurve:id}),od=class extends fu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ad[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ad[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},sd=class extends od{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ed(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new nd(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Tu(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new id([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new pu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},cd=class extends sd{constructor(e){super(e),this.uuid=yn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new sd().fromJSON(n))}return this}};function ld(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ud(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ud(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(xd(o))}i.sort(_d);for(let e=0;e<i.length;e++)n=vd(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return fd(a,o,n,s,c,l,0),o}function ud(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=of(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=of(i/r|0,e[i],e[i+1],a);return a&&Ed(a,a.next)&&(sf(a),a=a.next),a}function dd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Ed(n,n.next)||Td(n.prev,n,n.next)===0)){if(sf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function fd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=bd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?md(e,r,i,a):pd(e))t.push(c.i,e.i,l.i),sf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=hd(dd(e),t),fd(e,t,n,r,i,a,2)):o===2&&gd(e,t,n,r,i,a):fd(dd(e),t,n,r,i,a,1);break}}}function pd(e){let t=e.prev,n=e.next;if(Td(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&Cd(r,o,i,s,a,c,p.x,p.y)&&Td(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function md(e,t,n,r){let i=e.prev,a=e.next;if(Td(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=bd(f,p,t,n,r),_=bd(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Cd(o,l,s,u,c,d,v.x,v.y)&&Td(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Cd(o,l,s,u,c,d,y.x,y.y)&&Td(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Cd(o,l,s,u,c,d,v.x,v.y)&&Td(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Cd(o,l,s,u,c,d,y.x,y.y)&&Td(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function hd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ed(r,i)&&ef(r,n,n.next,i)&&rf(r,i)&&rf(i,r)&&(t.push(r.i,n.i,i.i),sf(n),sf(n.next),n=e=i),n=n.next}while(n!==e);return dd(n)}function gd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&wd(o,e)){let s=af(o,e);o=dd(o,o.next),s=dd(s,s.next),fd(o,t,n,r,i,a,0),fd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function _d(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function vd(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ed(e,n))return n;do{if(Ed(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Sd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);rf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&yd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=af(n,e);return dd(r,r.next),dd(n,n.next)}function yd(e,t){return Td(e.prev,e,t.prev)<0&&Td(t.next,e,e.next)<0}function bd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function xd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Sd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Cd(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Sd(e,t,n,r,i,a,o,s)}function wd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ef(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(rf(e,t)&&rf(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(Td(e.prev,e,t.prev)||Td(e,t.prev,t))||Ed(e,t)&&Td(e.prev,e,e.next)>0&&Td(t.prev,t,t.next)>0)}function Td(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ed(e,t){return e.x===t.x&&e.y===t.y}function ef(e,t,n,r){let i=nf(Td(e,t,n)),a=nf(Td(e,t,r)),o=nf(Td(n,r,e)),s=nf(Td(n,r,t));return!!(i!==a&&o!==s||i===0&&tf(e,n,t)||a===0&&tf(e,r,t)||o===0&&tf(n,e,r)||s===0&&tf(n,t,r))}function tf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function nf(e){return e>0?1:e<0?-1:0}function rf(e,t){return Td(e.prev,e,e.next)<0?Td(e,t,e.next)>=0&&Td(e,e.prev,t)>=0:Td(e,t,e.prev)<0||Td(e,e.next,t)<0}function af(e,t){let n=cf(e.i,e.x,e.y),r=cf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function of(e,t,n,r){let i=cf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function sf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function cf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var lf=class{static triangulate(e,t,n=2){return ld(e,t,n)}},uf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];df(e),ff(n,e);let a=e.length;t.forEach(df);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ff(n,t[e]);let o=lf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function df(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ff(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var pf=class e extends rs{constructor(e=new cd([new V(.5,.5),new V(-.5,.5),new V(-.5,-.5),new V(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new K(r,3)),this.setAttribute(`uv`,new K(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?mf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new H,b=new H,x=new H}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;uf.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];uf.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||z(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new V(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new V(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,te=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),te=te.concat(M)}let N;if(p===0)N=uf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}N=uf.triangulateShape(e,t)}let ne=N.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ne;e++){let n=N[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ne;e++){let n=N[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ne;e++){let t=N[e];oe(t[2],t[1],t[0])}for(let e=0;e<ne;e++){let t=N[e];oe(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ie(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){P(e),P(t),P(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ce(o[0]),ce(o[1]),ce(o[2])}function se(e,t,i,a){P(e),P(t),P(a),P(t),P(i),P(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ce(s[0]),ce(s[1]),ce(s[3]),ce(s[1]),ce(s[2]),ce(s[3])}function P(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ce(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ad[i.type]().fromJSON(i)),new e(r,t.options)}},mf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new V(a,o),new V(s,c),new V(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new V(o,1-c),new V(l,1-d),new V(f,1-m),new V(h,1-_)]:[new V(s,1-c),new V(u,1-d),new V(p,1-m),new V(g,1-_)]}},hf=class e extends du{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},gf=class e extends rs{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},_f=class e extends rs{constructor(e=new cd([new V(0,.5),new V(-.5,-.5),new V(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new K(r,3)),this.setAttribute(`normal`,new K(i,3)),this.setAttribute(`uv`,new K(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;uf.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];uf.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=uf.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},vf=class e extends rs{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},yf=class e extends rs{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},bf=class e extends rs{constructor(e=new rd(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,s=new H,c=new V,l=new H,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ad[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function xf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Cf(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Cf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Sf(e){let t={};for(let n=0;n<e.length;n++){let r=xf(e[n]);for(let e in r)t[e]=r[e]}return t}function Cf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function wf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:or.workingColorSpace}var Tf={clone:xf,merge:Sf},Ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tp=class extends ps{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ef,this.fragmentShader=ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xf(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new _r().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new W().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},np=class extends tp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},rp=class extends ps{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ip=class extends rp{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new V(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new G(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new G(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new G(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return B(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return fn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){fn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ap=class extends ps{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},op=class extends ps{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Tt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sp=class extends ps{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function lp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var up=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},dp=class extends up{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:St,endingEnd:St}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ct:i=e,o=2*t-n;break;case wt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ct:a=e,s=2*n-t;break;case wt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},fp=class extends up{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},pp=class extends up{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},mp=class extends up{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=_p(n,t,g,y,r);i[p]=hp(x,o,_,b,m)}return i}};function hp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function gp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function _p(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=hp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=gp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var vp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=cp(t,this.TimeBufferType),this.values=cp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cp(e.times,Array),values:cp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),lp(e.settings)&&(n.settings={inTangents:cp(e.settings.inTangents,Array),outTangents:cp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new mp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case vt:t=this.InterpolantFactoryMethodDiscrete;break;case yt:t=this.InterpolantFactoryMethodLinear;break;case bt:t=this.InterpolantFactoryMethodSmooth;break;case xt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vt;case this.InterpolantFactoryMethodLinear:return yt;case this.InterpolantFactoryMethodSmooth:return bt;case this.InterpolantFactoryMethodBezier:return xt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;lp(this.settings)&&(yp(this.settings.inTangents,e),yp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;lp(this.settings)&&(bp(this.settings.inTangents,e),bp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===bt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,lp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function yp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function bp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}vp.prototype.ValueTypeName=``,vp.prototype.TimeBufferType=Float32Array,vp.prototype.ValueBufferType=Float32Array,vp.prototype.DefaultInterpolation=yt;var xp=class extends vp{constructor(e,t,n){super(e,t,n)}};xp.prototype.ValueTypeName=`bool`,xp.prototype.ValueBufferType=Array,xp.prototype.DefaultInterpolation=vt,xp.prototype.InterpolantFactoryMethodLinear=void 0,xp.prototype.InterpolantFactoryMethodSmooth=void 0;var Sp=class extends vp{constructor(e,t,n,r){super(e,t,n,r)}};Sp.prototype.ValueTypeName=`color`;var Cp=class extends vp{constructor(e,t,n,r){super(e,t,n,r)}};Cp.prototype.ValueTypeName=`number`;var wp=class extends up{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)er.slerpFlat(i,0,a,c-o,a,c,s);return i}},Tp=class extends vp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new wp(this.times,this.values,this.getValueSize(),e)}};Tp.prototype.ValueTypeName=`quaternion`,Tp.prototype.InterpolantFactoryMethodSmooth=void 0;var Ep=class extends vp{constructor(e,t,n){super(e,t,n)}};Ep.prototype.ValueTypeName=`string`,Ep.prototype.ValueBufferType=Array,Ep.prototype.DefaultInterpolation=vt,Ep.prototype.InterpolantFactoryMethodLinear=void 0,Ep.prototype.InterpolantFactoryMethodSmooth=void 0;var em=class extends vp{constructor(e,t,n,r){super(e,t,n,r)}};em.prototype.ValueTypeName=`vector`;var tm={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(nm(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!nm(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function nm(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var rm=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},im=class{constructor(e){this.manager=e===void 0?rm:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};im.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var am=new WeakMap,om=class extends im{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=tm.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=am.get(a);e===void 0&&(e=[],am.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=cn(`img`);function s(){l(),t&&t(this);let n=am.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}am.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),tm.remove(`image:${e}`);let n=am.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}am.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),tm.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},sm=class extends im{constructor(e){super(e)}load(e,t,n,r){let i=new gr,a=new om(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},cm=class extends Ci{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},lm=class extends cm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Ci.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},um=new W,dm=new H,fm=new H,pm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=w,this.map=null,this.mapPass=null,this.matrix=new W,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pl,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new _r(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;dm.setFromMatrixPosition(e.matrixWorld),t.position.copy(dm),fm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){um.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(um,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(um)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mm=new H,hm=new er,gm=new H,_m=class extends Ci{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new W,this.projectionMatrix=new W,this.projectionMatrixInverse=new W,this.coordinateSystem=sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mm,hm,gm),gm.x===1&&gm.y===1&&gm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mm,hm,gm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(mm,hm,gm),gm.x===1&&gm.y===1&&gm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mm,hm,gm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},vm=new H,ym=new V,bm=new V,xm=class extends _m{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_n*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vn*2*Math.atan(Math.tan(_n*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vm.x,vm.y).multiplyScalar(-e/vm.z),vm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vm.x,vm.y).multiplyScalar(-e/vm.z)}getViewSize(e,t){return this.getViewBounds(e,ym,bm),t.subVectors(bm,ym)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_n*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sm=class extends _m{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cm=class extends pm{constructor(){super(new Sm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wm=class extends cm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Ci.DEFAULT_UP),this.updateMatrix(),this.target=new Ci,this.shadow=new Cm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Tm=-90,Em=1,eh=class extends Ci{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xm(Tm,Em,e,t);r.layers=this.layers,this.add(r);let i=new xm(Tm,Em,e,t);i.layers=this.layers,this.add(i);let a=new xm(Tm,Em,e,t);a.layers=this.layers,this.add(a);let o=new xm(Tm,Em,e,t);o.layers=this.layers,this.add(o);let s=new xm(Tm,Em,e,t);s.layers=this.layers,this.add(s);let c=new xm(Tm,Em,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},th=class extends xm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},nh=RegExp(`[\\[\\]\\.:\\/]`,`g`),rh=`[^\\[\\]\\.:\\/]`,ih=`((?:WC+[\\/:])*)`.replace(`WC`,rh),ah=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,rh),oh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,rh),sh=RegExp(`^`+ih+`([^\\[\\]:\\/]+)?`+ah+oh+`$`),ch=[`material`,`materials`,`bones`,`map`],lh=[`__proto__`,`constructor`,`prototype`],uh=class{constructor(e,t,n){let r=n||dh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(nh,``)}static parseTrackName(e){let t=sh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ch.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(lh.includes(r)||lh.includes(n.objectIndex)||lh.includes(i)||lh.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dh.Composite=uh,dh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},dh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},dh.prototype.GetterByBindingType=[dh.prototype._getValue_direct,dh.prototype._getValue_array,dh.prototype._getValue_arrayElement,dh.prototype._getValue_toArray],dh.prototype.SetterByBindingTypeAndVersioning=[[dh.prototype._setValue_direct,dh.prototype._setValue_direct_setNeedsUpdate,dh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dh.prototype._setValue_array,dh.prototype._setValue_array_setNeedsUpdate,dh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dh.prototype._setValue_arrayElement,dh.prototype._setValue_arrayElement_setNeedsUpdate,dh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dh.prototype._setValue_fromArray,dh.prototype._setValue_fromArray_setNeedsUpdate,dh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var fh=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),ph=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&R(`DataUtils.toHalfFloat(): Value out of range.`),e=B(e,-65504,65504),fh.floatView[0]=e;let t=fh.uint32View[0],n=t>>23&511;return fh.baseTable[n]+((t&8388607)>>fh.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return fh.uint32View[0]=fh.mantissaTable[fh.offsetTable[t]+(e&1023)]+fh.exponentTable[t],fh.floatView[0]}(e)}};function mh(e,t,n,r){let i=function(e){switch(e){case w:case T:return{byteLength:1,components:1};case D:case E:case j:return{byteLength:2,components:1};case ee:case M:return{byteLength:2,components:4};case k:case O:case A:return{byteLength:4,components:1};case N:case ne:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case re:return e*t;case P:case ce:return e*t/i.components*i.byteLength;case le:case ue:return e*t*2/i.components*i.byteLength;case ie:return e*t*3/i.components*i.byteLength;case ae:case de:return e*t*4/i.components*i.byteLength;case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _e:case ye:return Math.max(e,16)*Math.max(t,8)/4;case ge:case ve:return Math.max(e,8)*Math.max(t,8)/2;case be:case xe:case Ce:case we:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Se:case Te:case Ee:case et:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case tt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case nt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case rt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case it:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case at:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ot:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case st:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ct:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case lt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ut:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case F:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case dt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ft:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case pt:case I:case mt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case L:case ht:return Math.ceil(e/4)*Math.ceil(t/4)*8;case gt:case _t:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function hh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function gh(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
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
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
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
}`},_h=class extends yr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new nu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new su(5,5,5),i=new tp({name:`CubemapFromEquirect`,uniforms:xf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new q(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=x),new eh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},vh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new eh(1,10,null),this._boxMesh=new q(new su(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function yh(e,t,n){return new _h(e,{minFilter:C,generateMipmaps:t,type:j,colorSpace:en,depthBuffer:n})}function bh(e,t,n){return new tp({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function xh(e){return bh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Sh(e){return bh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ch=256,wh=256,Th=512,Eh=class{constructor(e){this._cubeMapGenerator=new vh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Sn(6/i),16),Ch),o=Math.min(2*a,wh),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=yh(a,!1,!1),n.texture.minFilter=x);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=bh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Sn(n),wh),Th);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Y={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},eg={basic:{uniforms:Sf([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:Sf([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:Sf([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:Sf([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:Sf([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new G(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:Sf([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:Sf([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:Sf([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:Sf([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:Sf([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:Sf([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:Sf([Y.common,Y.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:Sf([Y.lights,Y.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};eg.physical={uniforms:Sf([eg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var tg={r:0,b:0,g:0},ng=new W,rg=new U;rg.set(-1,0,0,0,1,0,0,0,1);function ig(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Eh(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(tg,wf(e)),n.buffers.color.setClear(tg.r,tg.g,tg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new q(new su(1,1,1),new tp({name:`BackgroundCubeMaterial`,uniforms:xf(eg.backgroundCube.uniforms),vertexShader:eg.backgroundCube.vertexShader,fragmentShader:eg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(rg),l.material.toneMapped=or.getTransfer(i.colorSpace)!==nn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new q(new gf(2,2),new tp({name:`BackgroundMaterial`,uniforms:xf(eg.background.uniforms),vertexShader:eg.background.vertexShader,fragmentShader:eg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=or.getTransfer(i.colorSpace)!==nn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function ag(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function og(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function sg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function cg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ds,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var lg=256,ug=3,dg=20,fg=256,pg=16,mg=3,hg=new H,gg=new G,_g=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=hg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(gg));let h=new eh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lg,Sn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?lg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=yh(e,!1,!1),n=Math.log2(e)-ug;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fg}u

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
	`),this._integrationMaterial=bh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pg}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/pg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-mg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(fg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dg}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function vg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new _g(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new _g(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new _h(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function yg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&fn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function bg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?go:ho)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function xg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Sg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function Cg(e,t,n){let r=new WeakMap,i=new _r;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new br(h,p,m,u);g.type=A,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new V(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function wg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Tg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Eg(e,t,n,r,i,a){let o=new yr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new rs;u.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new K([0,2,0,0,2,0],2));let d=new np({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new q(u,d),p=new Sm(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new yr(t,n,{type:j,depthBuffer:!1,stencilBuffer:!1}),c=new yr(t,n,{type:j,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new iu(t,n),a===!0&&(l.format=se,l.type=te)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},or.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Tg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var e_=new gr,t_=new iu(1,1),n_=new au(1),r_=new br,i_=new e,a_=new nu,o_=[],s_=[],c_=new Float32Array(16),l_=new Float32Array(9),u_=new Float32Array(4);function d_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=o_[i];if(a===void 0&&(a=new Float32Array(i),o_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function f_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function p_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function m_(e,t){let n=s_[t];n===void 0&&(n=new Int32Array(t),s_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function h_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function g_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(f_(n,t))return;e.uniform2fv(this.addr,t),p_(n,t)}}function __(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(f_(n,t))return;e.uniform3fv(this.addr,t),p_(n,t)}}function v_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(f_(n,t))return;e.uniform4fv(this.addr,t),p_(n,t)}}function y_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(f_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),p_(n,t)}else{if(f_(n,r))return;u_.set(r),e.uniformMatrix2fv(this.addr,!1,u_),p_(n,r)}}function b_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(f_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),p_(n,t)}else{if(f_(n,r))return;l_.set(r),e.uniformMatrix3fv(this.addr,!1,l_),p_(n,r)}}function x_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(f_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),p_(n,t)}else{if(f_(n,r))return;c_.set(r),e.uniformMatrix4fv(this.addr,!1,c_),p_(n,r)}}function S_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function C_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(f_(n,t))return;e.uniform2iv(this.addr,t),p_(n,t)}}function w_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(f_(n,t))return;e.uniform3iv(this.addr,t),p_(n,t)}}function T_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(f_(n,t))return;e.uniform4iv(this.addr,t),p_(n,t)}}function E_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function e1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(f_(n,t))return;e.uniform2uiv(this.addr,t),p_(n,t)}}function t1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(f_(n,t))return;e.uniform3uiv(this.addr,t),p_(n,t)}}function n1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(f_(n,t))return;e.uniform4uiv(this.addr,t),p_(n,t)}}function r1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function i1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?r1(t_):e_,n.setTexture2D(t||a,i)}function a1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||i_,i)}function o1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?r1(n_):a_,n.setTextureCube(t||a,i)}function s1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||r_,i)}function c1(e,t){e.uniform1fv(this.addr,t)}function l1(e,t){let n=d_(t,this.size,2);e.uniform2fv(this.addr,n)}function u1(e,t){let n=d_(t,this.size,3);e.uniform3fv(this.addr,n)}function d1(e,t){let n=d_(t,this.size,4);e.uniform4fv(this.addr,n)}function f1(e,t){let n=d_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function p1(e,t){let n=d_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function m1(e,t){let n=d_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function h1(e,t){e.uniform1iv(this.addr,t)}function g1(e,t){e.uniform2iv(this.addr,t)}function _1(e,t){e.uniform3iv(this.addr,t)}function v1(e,t){e.uniform4iv(this.addr,t)}function y1(e,t){e.uniform1uiv(this.addr,t)}function b1(e,t){e.uniform2uiv(this.addr,t)}function x1(e,t){e.uniform3uiv(this.addr,t)}function S1(e,t){e.uniform4uiv(this.addr,t)}function C1(e,t,n){let r=this.cache,i=t.length,a=m_(n,i),o;f_(r,a)||(e.uniform1iv(this.addr,a),p_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?r1(t_):e_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function w1(e,t,n){let r=this.cache,i=t.length,a=m_(n,i);f_(r,a)||(e.uniform1iv(this.addr,a),p_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||i_,a[e])}function T1(e,t,n){let r=this.cache,i=t.length,a=m_(n,i),o;f_(r,a)||(e.uniform1iv(this.addr,a),p_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?r1(n_):a_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function E1(e,t,n){let r=this.cache,i=t.length,a=m_(n,i);f_(r,a)||(e.uniform1iv(this.addr,a),p_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||r_,a[e])}var e0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return h_;case 35664:return g_;case 35665:return __;case 35666:return v_;case 35674:return y_;case 35675:return b_;case 35676:return x_;case 5124:case 35670:return S_;case 35667:case 35671:return C_;case 35668:case 35672:return w_;case 35669:case 35673:return T_;case 5125:return E_;case 36294:return e1;case 36295:return t1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return i1;case 35679:case 36299:case 36307:return a1;case 35680:case 36300:case 36308:case 36293:return o1;case 36289:case 36303:case 36311:case 36292:return s1}}(t.type)}},t0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return c1;case 35664:return l1;case 35665:return u1;case 35666:return d1;case 35674:return f1;case 35675:return p1;case 35676:return m1;case 5124:case 35670:return h1;case 35667:case 35671:return g1;case 35668:case 35672:return _1;case 35669:case 35673:return v1;case 5125:return y1;case 36294:return b1;case 36295:return x1;case 36296:return S1;case 35678:case 36198:case 36298:case 36306:case 35682:return C1;case 35679:case 36299:case 36307:return w1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return E1}}(t.type)}},n0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},r0=/(\w+)(\])?(\[|\.)?/g;function i0(e,t){e.seq.push(t),e.map[t.id]=t}function a0(e,t,n){let r=e.name,i=r.length;for(r0.lastIndex=0;;){let a=r0.exec(r),o=r0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){i0(n,l===void 0?new e0(s,e,t):new t0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new n0(s),i0(n,e)),n=e}}}var o0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);a0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function s0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var c0=37297,l0=0,u0=new U;function d0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var f0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},p0=new H;function m0(e){return e!==``}function h0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function g0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _0=/^[ \t]*#include +<([\w\d./]+)>/gm;function v0(e){return e.replace(_0,y0)}function y0(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return v0(n)}var b0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function x0(e){return e.replace(b0,S0)}function S0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function C0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var w0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},T0={302:`ENVMAP_MODE_REFRACTION`},E0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ev(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return w0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:T0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:E0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(m0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(m0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(m0).join(`
`)).length>0&&(g+=`
`)):(h=[C0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(m0).join(`
`),g=[C0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=f0[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,function(e,t){let n=function(e){or._getMatrix(u0,or.workingColorSpace,e);let t=`mat3( ${u0.elements.map(e=>e.toFixed(4))} )`;switch(or.getTransfer(e)){case tn:return[t,`LinearTransferOETF`];case nn:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(or.getLuminanceCoefficients(p0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${p0.x.toFixed(4)}, ${p0.y.toFixed(4)}, ${p0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(m0).join(`
`)),o=v0(o),o=h0(o,n),o=g0(o,n),s=v0(s),s=h0(s,n),s=g0(s,n),o=x0(o),s=x0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=s0(i,i.VERTEX_SHADER,v),x=s0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=d0(i,b,`vertex`),n=d0(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new o0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,c0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=l0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var tv=0,nv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rv(e),t.set(e,n)),n}},rv=class{constructor(e){this.id=tv++,this.code=e,this.usedTimes=0}};function iv(e,t,n,r,i,a){let o=new ai,s=new nv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=eg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,N=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,P=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,st=!!i.gradientMap,ct=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,F=!!i.extensions,dt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:or.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ft.length-1:null,envMapSize:ie?ft[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:P,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:P&&i.normalMapType===1,normalMapTangentSpace:P&&i.normalMapType===0,packedNormalMap:P&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ct,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:P&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:ct&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(P||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(N||ct),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&P===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&or.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&or.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:F&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(F&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=eg[t];n=Tf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ev(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function av(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ov(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ov),r.length>1&&r.sort(t||sv),i.length>1&&i.sort(t||sv)}}}function lv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new cv,e.set(t,[i])):n>=r.length?(i=new cv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function uv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new G};break;case`SpotLight`:n={position:new H,direction:new H,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}var dv=0;function fv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function pv(e){let t=new uv,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new W,o=new W;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(fv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=dv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function mv(e){let t=new pv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function hv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new mv(e),t.set(n,[a])):r>=i.length?(a=new mv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_v=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,vv=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],yv=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],bv=new W,xv=new H,Sv=new H;function Cv(e,t,n){let r=new pl,i=new V,a=new V,o=new _r,s=new op,c=new sp,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new tp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:gv,fragmentShader:_v}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new rs;m.setAttribute(`position`,new mo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new q(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new yr(i.x,i.y,{format:le,type:j,minFilter:x,magFilter:x,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new iu(i.x,i.y,A),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=oe,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=v,d.map.depthTexture.magFilter=v}else l.isPointLight?(d.map=new _h(i.x),d.map.depthTexture=new au(i.x,k)):(d.map=new yr(i.x,i.y),d.map.depthTexture=new iu(i.x,i.y,k)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=oe,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=x,d.map.depthTexture.magFilter=x):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=v,d.map.depthTexture.magFilter=v);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),xv.setFromMatrixPosition(l.matrixWorld),e.position.copy(xv),Sv.copy(e.position),Sv.add(vv[t]),e.up.copy(yv[t]),e.lookAt(Sv),e.updateMatrixWorld(),n.makeTranslation(-xv.x,-xv.y,-xv.z),bv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(bv,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&y(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function y(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new yr(i.x,i.y,{format:le,type:j}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=b(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function wv(e,t){let n=new function(){let t=!1,n=new _r,r=null,i=new _r(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):P(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=pn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):P(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},N=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new _r().fromArray(N),ie=new _r().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),se(e.CULL_FACE),ue(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function P(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(P(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?P(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):P(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:P,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?P(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):P(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?se(e.SCISSOR_TEST):P(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function Tv(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new V,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,w=new FinalizationRegistry(e=>m.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):cn(`canvas`)}function D(e,t,n){let r=1,i=Te(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=E(n,a));let o=t?E(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?tn:or.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),w.register(e,t,t)}function N(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),w.unregister(t))}function ne(e){ie(e.target)}function re(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,ne),N(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&oe(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function ae(t){t.removeEventListener(`dispose`,re),N(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function oe(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let P=0;function ce(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function le(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=me(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=or.getPrimaries(or.workingColorSpace),r=o.colorSpace===``?null:or.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=we(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=M(o,h),C;if(pe(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=ee(o.format===se,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Te(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ue={[h]:e.REPEAT,[g]:e.CLAMP_TO_EDGE,[_]:e.MIRRORED_REPEAT},de={[v]:e.NEAREST,[y]:e.NEAREST_MIPMAP_NEAREST,[b]:e.NEAREST_MIPMAP_LINEAR,[x]:e.LINEAR,[S]:e.LINEAR_MIPMAP_NEAREST,[C]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&fn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=v,s=s!==1003&&s!==1006&&a.mipmaps.length>0?y:v),e.texParameteri(n,e.TEXTURE_WRAP_S,ue[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ue[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ue[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,de[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,de[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,fe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),te(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&oe(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=me(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=or.getPrimaries(or.workingColorSpace),r=o.colorSpace===``?null:or.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=we(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=j(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);pe(c,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,y=f.__version===void 0||l===!0,b=u.dataReady,x=M(o,r);if(o.isDepthTexture)h=ee(o.format===se,o.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,h,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=he(n.start,r.width,4),c=he(t.start,r.width,4);n.start<=i+1&&a===c&&he(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(v){if(b){if(o.layerUpdates.size>0){let r=mh(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,r.width,r.height,r.depth),b){if(o.layerUpdates.size>0){let t=mh(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,h,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Te(_[0]);n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(v){if(y){let t=Te(r);n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function _e(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Se(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?le(i.depthTexture,0):ce(i.depthTexture,0);let u=c.__webglTexture,d=Se(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ye(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(i.__webglFramebuffer[0],t,0):ye(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ve(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(i.maxSamples,e.samples)}function Ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(or.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function Te(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=ce,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=le,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&_e(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&be(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,re),te(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ce(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),pe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)_e(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else _e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),pe(c,a),_e(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),pe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)_e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else _e(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&be(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}m.clear(),d.clear()}}function Ev(e,t){return{convert:function(n,r=``){let i,a=or.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ty=`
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

}`,ny=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ou(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tp({vertexShader:ey,fragmentShader:ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new gf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ry=class extends mn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new ny,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new V,C=null,T=null,E=new xm;E.viewport=new _r;let D=new xm;D.viewport=new _r;let O=[E,D],A=new th,j=null,ee=null;function M(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}j=null,ee=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),T!==null){let e=T.camera;e.fov=T.fov,e.zoom=T.zoom,e.updateProjectionMatrix(),T=null}n.dispatchEvent({type:`sessionend`})}function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Ei,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Ei,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Ei,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?se:oe,a=_.stencil?te:k);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new yr(d.textureWidth,d.textureHeight,{format:ae,type:w,depthTexture:new iu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new yr(f.framebufferWidth,f.framebufferHeight,{format:ae,type:w,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),A.near=D.near=E.near=t,A.far=D.far=E.far=n,(j!==A.near||ee!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),j=A.near,ee=A.far),A.layers.mask=e.layers.mask|6,E.layers.mask=A.layers.mask&-5,D.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;re(A,i);for(let e=0;e<a.length;e++)re(a[e],i);A.projectionMatrix.copy(E.projectionMatrix),A.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&e.isPerspectiveCamera&&(T={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=vn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,A,i)},this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(A)},this.getCameraTexture=function(e){return g[e]};let ie=null,P=new hh;P.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=O[n];o===void 0&&(o=new xm,o.layers.enable(n),o.viewport=new _r,O[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ou,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},iy=new W,ay=new U;ay.set(-1,0,0,0,1,0,0,0,1);function oy(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ay),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,wf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function sy(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var cy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ly=null,uy=class{constructor(e={}){let{canvas:t=function(){let e=cn(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=w}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([de,ue,ce]),_=new Set([w,k,D,te,ee,M]),v=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,T=null,E=[],O=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ne=!1,re=null,ie=null,ae=null,oe=null;this._outputColorSpace=Et;let se=0,P=0,fe=null,pe=-1,me=null,he=new _r,ge=new _r,_e=null,ve=new G(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new _r(0,0,be,xe),Ee=new _r(0,0,be,xe),et=!1,tt=new pl,nt=new hl,rt=!1,it=!1,at=new W,ot=new H,st=new _r,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return fe===null?Se:1}let F=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,I,mt,L,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,en,tn,nn,rn,an,on,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,pn,!1),t.addEventListener(`webglcontextrestored`,mn,!1),t.addEventListener(`webglcontextcreationerror`,hn,!1),F===null){let t=`webgl2`;if((F=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),z(`WebGLRenderer: `+e.message),e}function dn(){ft=new yg(F),ft.init(),an=new Ev(F,ft),pt=new sg(F,ft,e,an),I=new wv(F,ft),pt.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),ie=F.createFramebuffer(),ae=F.createFramebuffer(),oe=F.createFramebuffer(),mt=new Sg(F),L=new av,ht=new Tv(F,ft,I,L,pt,an,mt),gt=new vg(N),_t=new gh(F),on=new ag(F,_t),vt=new bg(F,_t,mt,on),yt=new wg(F,vt,_t,on,mt),tn=new Cg(F,pt,ht),wt=new cg(L),bt=new iv(N,gt,ft,pt,on,wt),xt=new oy(N,L),St=new lv,Ct=new hv(ft),en=new ig(N,gt,I,yt,p,s),Tt=new Cv(N,yt,pt),ln=new sy(F,mt,pt,I),nn=new og(F,ft,mt),rn=new xg(F,ft,mt),mt.programs=bt.programs,N.capabilities=pt,N.extensions=ft,N.properties=L,N.renderLists=St,N.shadowMap=Tt,N.state=I,N.info=mt}m!==1009&&(A=new Eg(m,t.width,t.height,o,r,i));let fn=new ry(N,F);function pn(e){e.preventDefault(),un(`WebGLRenderer: Context Lost.`),ne=!0}function mn(){un(`WebGLRenderer: Context Restored.`),ne=!1;let e=mt.autoReset,t=Tt.enabled,n=Tt.autoUpdate,r=Tt.needsUpdate,i=Tt.type;dn(),mt.autoReset=e,Tt.enabled=t,Tt.autoUpdate=n,Tt.needsUpdate=r,Tt.type=i}function hn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gn(e){let t=e.target;t.removeEventListener(`dispose`,gn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){bt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&bt.releaseShaderCache(e)})(e),L.remove(e)}(t)}function _n(e,t,n,r){re!==null&&e.isNodeMaterial&&re.setObject(r,e),rt===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,V(e,t,r),e.side=0,e.needsUpdate=!0,V(e,t,r),e.side=2):V(e,t,r)}this.xr=fn,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){fn.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}A.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),I.viewport(he.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),I.scissor(ge.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){I.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=h.has(t)}if(e){let e=fe.texture.type,t=_.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferuiv(F.COLOR,0,v)):(y[0]=i,y[1]=a,y[2]=o,y[3]=r,F.clearBufferiv(F.COLOR,0,y))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),re=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),A!==null&&A.dispose(),en.dispose(),St.dispose(),Ct.dispose(),ht.dispose(),L.dispose(),gt.dispose(),yt.dispose(),vt.dispose(),on.dispose(),ln.dispose(),bt.dispose(),fn.dispose(),fn.removeEventListener(`sessionstart`,yn),fn.removeEventListener(`sessionend`,B),bn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),ht.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=fe===null?N.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:or.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=gt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(h=N.toneMapping);let _=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,v=_===void 0?0:_.length,y=L.get(r),S=T.state.lights;if(rt===!0&&(it===!0||e!==me)){let t=e===me&&r.id===pe;wt.setState(r,e,t)}let C=!1,w=!1;r.version===y.__version?y.needsLights&&y.lightsStateVersion!==S.state.version||i.isBatchedMesh&&y.batching===!1||!i.isBatchedMesh&&y.batching===!0||i.isBatchedMesh&&y.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&y.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&y.instancing===!1||!i.isInstancedMesh&&y.instancing===!0||i.isSkinnedMesh&&y.skinning===!1||!i.isSkinnedMesh&&y.skinning===!0||i.isInstancedMesh&&y.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&y.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&y.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&y.instancingMorph===!1&&i.morphTexture!==null?C=!0:y.envMap===l?r.fog===!0&&y.fog!==a||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==wt.numPlanes||y.numIntersection!==wt.numIntersection)?C=!0:y.vertexAlphas===u&&y.vertexTangents===d&&y.morphTargets===f&&y.morphNormals===p&&y.morphColors===m&&y.morphTargetsCount===v&&y.numLightProbeGrids===En(T.state.lightProbeGridArray)?(y.outputColorSpace!==s||y.toneMapping!==h)&&(w=!0):C=!0:C=!0:(C=!0,y.__version=r.version);let E=y.currentProgram;(C===!0||w===!0)&&(E=w===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=V(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):V(r,t,i),re&&r.isNodeMaterial&&re.onUpdateProgram(r,E,y));let D=!1,O=!1,k=!1,A=E.getUniforms(),ee=y.uniforms;if(I.useProgram(E.program)&&(k=O=D=!0),r.id!==pe&&(pe=r.id,O=!0),D||me!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(F,`projectionMatrix`,e.projectionMatrix),A.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(F,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&A.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,k=O=!0)}if(y.needsLights&&(S.state.sunShadowMap.length>0&&A.setValue(F,`sunShadowMap`,S.state.sunShadowMap,ht),S.state.directionalShadowMap.length>0&&A.setValue(F,`directionalShadowMap`,S.state.directionalShadowMap,ht),S.state.spotShadowMap.length>0&&A.setValue(F,`spotShadowMap`,S.state.spotShadowMap,ht),S.state.pointShadowMap.length>0&&A.setValue(F,`pointShadowMap`,S.state.pointShadowMap,ht)),i.isSkinnedMesh){A.setOptional(F,i,`bindMatrix`),A.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(F,`boneTexture`,e.boneTexture,ht))}i.isBatchedMesh&&(A.setOptional(F,i,`batchingTexture`),A.setValue(F,`batchingTexture`,i._matricesTexture,ht),A.setOptional(F,i,`batchingIdTexture`),A.setValue(F,`batchingIdTexture`,i._indirectTexture,ht),A.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(F,`batchingColorTexture`,i._colorsTexture,ht));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&tn.update(i,n,E),(O||y.receiveShadow!==i.receiveShadow)&&(y.receiveShadow=i.receiveShadow,A.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(ee.envMapIntensity.value=t.environmentIntensity),ee.dfgLUT!==void 0&&(ee.dfgLUT.value=(ly===null&&(ly=new el(cy,16,16,le,j),ly.name=`DFG_LUT`,ly.minFilter=x,ly.magFilter=x,ly.wrapS=g,ly.wrapT=g,ly.generateMipmaps=!1,ly.needsUpdate=!0),ly)),O){if(A.setValue(F,`toneMappingExposure`,N.toneMappingExposure),y.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(ee,k),a&&r.fog===!0&&xt.refreshFogUniforms(ee,a),xt.refreshMaterialUniforms(ee,r,Se,xe,T.state.transmissionRenderTarget[e.id]),y.needsLights&&y.numLightProbeGrids>0){let e=b,t=0;for(let n of T.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;ee.probesSH.value=e.textures,ee.probesMin.value=e.min,ee.probesMax.value=e.max,ee.probesResolution.value=e.resolution,ee.probesIntensity.value=e.intensity}o0.upload(F,er(y),ee,ht)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(o0.upload(F,er(y),ee,ht),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(F,`center`,i.center),A.setValue(F,`modelViewMatrix`,i.modelViewMatrix),A.setValue(F,`normalMatrix`,i.normalMatrix),A.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,E),ln.bind(n,E)}}return E}(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=vt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;on.setup(i,r,s,n,c);let h,_=nn;if(c!==null&&(h=_t.get(c),(_=rn).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*ut()),_.setMode(F.LINES)):_.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*ut()),i.isLineSegments?_.setMode(F.LINES):i.isLineLoop?_.setMode(F.LINE_LOOP):_.setMode(F.LINE_STRIP)}else i.isPoints?_.setMode(F.POINTS):i.isSprite&&_.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))_.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?_t.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),_.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)_.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(f,m,t)}else _.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),re!==null&&re.renderStart(e,t,n),T=Ct.get(n),T.init(t),O.push(T),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),T.setupLights(),re!==null&&re.updateLights(T.state.lightsArray),it=this.localClippingEnabled,(rt=wt.init(this.clippingPlanes,it))===!0&&wt.setGlobalState(this.clippingPlanes,t),re!==null&&Tt.render(T.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_n(o,n,t,e),r.add(o)}else _n(i,n,t,e),r.add(i)}}),T=O.pop(),re!==null&&re.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vn=null;function yn(){bn.stop()}function B(){bn.start()}let bn=new hh;function xn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)T.pushLight(e),e.castShadow&&T.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=yt.update(e),a=e.material;a.visible&&S.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=yt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&S.push(e,i,c,n,st.z,s,t)}}else a.visible&&S.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xn(i[e],t,n,r)}function Sn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;T.setupLightsView(n),rt===!0&&wt.setGlobalState(N.clippingPlanes,n),r&&I.viewport(he.copy(r)),i.length>0&&wn(i,t,n),a.length>0&&wn(a,t,n),o.length>0&&wn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Cn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);T.state.transmissionRenderTarget[r.id]=new yr(1,1,{generateMipmaps:!0,type:e?j:w,minFilter:C,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:or.workingColorSpace})}let a=T.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ve),(ye=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),lt&&en.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),T.setupLightsView(r),rt===!0&&wt.setGlobalState(N.clippingPlanes,r),wn(e,n,r),ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(ve,ye),d!==void 0&&(r.viewport=d),N.toneMapping=u}function wn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tn(o,t,n,s,l,c)}}function Tn(e,t,n,r,i,a){re!==null&&i.isNodeMaterial&&re.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function En(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function V(e,t,n){t.isScene!==!0&&(t=ct);let r=L.get(e),i=T.state.lights,a=T.state.shadowsArray,o=i.state.version,s=bt.getParameters(e,i.state,a,t,n,T.state.lightProbeGridArray),c=bt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tr(e,s),d}else s.uniforms=bt.getUniforms(e),re!==null&&e.isNodeMaterial&&re.build(e,n,s),e.onBeforeCompile(s,N),d=bt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),tr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=En(T.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=o0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tr(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nr(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}bn.setAnimationLoop(function(e){vn&&vn(e)}),typeof self<`u`&&bn.setContext(self),this.setAnimationLoop=function(e){vn=e,fn.setAnimationLoop(e),e===null?bn.stop():bn.start()},fn.addEventListener(`sessionstart`,yn),fn.addEventListener(`sessionend`,B),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;re!==null&&re.renderStart(e,t);let n=fn.enabled===!0&&fn.isPresenting===!0,r=A!==null&&(fe===null||n)&&A.begin(N,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),fn.enabled===!0&&fn.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(fn.cameraAutoUpdate===!0&&fn.updateCamera(t),t=fn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,fe),T=Ct.get(e,O.length),T.init(t),T.state.textureUnits=ht.getTextureUnits(),O.push(T),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,sn,t.reversedDepth),it=this.localClippingEnabled,rt=wt.init(this.clippingPlanes,it),S=St.get(e,E.length),S.init(),E.push(S),this.info.render.frame++,fn.enabled===!0&&fn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&xn(e,t,-1/0,N.sortObjects)}xn(e,t,0,N.sortObjects),S.finish(),re!==null&&re.updateLights(T.state.lightsArray),N.sortObjects===!0&&S.sort(Ce,we),(lt=fn.enabled===!1||fn.isPresenting===!1||fn.hasDepthSensing()===!1)&&en.addToRenderList(S,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&wt.beginShadows();let i=T.state.shadowsArray;if(Tt.render(i,e,t),rt===!0&&wt.endShadows(),(r&&A.hasRenderPass())===!1){let n=S.opaque,r=S.transmissive;if(T.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Cn(n,r,e,i[t]);lt&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Sn(S,e,n,n.viewport)}}else r.length>0&&Cn(n,r,e,t),lt&&en.render(e),Sn(S,e,t)}fe!==null&&P===0&&(ht.updateMultisampleRenderTarget(fe),ht.updateRenderTargetMipmap(fe)),r&&A.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),on.resetDefaultState(),pe=-1,me=null,O.pop(),O.length>0?(T=O[O.length-1],ht.setTextureUnits(T.state.textureUnits),rt===!0&&wt.setGlobalState(N.clippingPlanes,T.state.camera)):T=null,E.pop(),S=E.length>0?E[E.length-1]:null,re!==null&&re.renderEnd()},this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,se=t,P=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,I.viewport(he),I.scissor(ge),I.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)ht.setupRenderTarget(e);else if(o.__hasExternalTextures)ht.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ht.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ht.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).round(),ge.copy(Ee).multiplyScalar(Se).round(),_e=et;if(n!==0&&(r=ie),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(he),I.scissor(ge),I.setScissorTest(_e),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}pe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=nr(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=nr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,an.convert(u),an.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ht.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(ht.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ht.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(ht.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,ae),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&ht.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ht.setTextureCube(e,0):e.isData3DTexture?ht.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ht.setTexture2DArray(e,0):ht.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){se=0,P=0,fe=null,I.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=or._getDrawingBufferColorSpace(e),t.unpackColorSpace=or._getUnpackColorSpace()}},dy={land:`#f4f3ef`,sea:`#bcd6dc`,park:`#d5e2d0`,road:`#ded8ca`,bigRoad:`#d3ccba`,street:`#e2ddd0`,rail:`#8f9694`,building:`#dedacf`,scheme:`#2f8a57`,quiet:`#59636a`,ink:`#1d2326`,water:`#4f7a84`,pin:`#d2473a`},fy={land:`#76875c`,park:`#6c8052`,road:`#8b8d8c`,bigRoad:`#8b8d8c`,street:`#8b8d8c`,rail:`#77736c`,building:`#5f6168`,sea:`#8fb0b8`},py=35.5*Math.PI/180,my={x:-4700,z:-3300,across:19400},hy={x:270,z:60,across:1480},gy=21,_y=(e,t,n)=>e+(t-e)*n,vy=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},yy=(e,t,n)=>vy(Math.log(e/t)/Math.log(n/t));function by(e,{width:t,centre:n,middle:r}){let i=2*Math.min(t-n,r),[a,o]=[i/my.across,i/hy.across],s=a*(o/a)**e,c=(1/a-1/s)/(1/a-1/o);return{x:_y(my.x,hy.x,c),z:_y(my.z,hy.z,c),scale:s,turn:py}}function xy(e,{bay:t,plan:n,size:r},{x:i,z:a,scale:o,turn:s},c={}){let{width:l,height:u,centre:d,middle:f,dots:p}=r,m={...dy,...c},[h,g]=[Math.cos(s),Math.sin(s)],_=([e,t])=>{let[n,r]=[(e-i)*o,(t-a)*o];return[d+n*h-r*g,f+n*g+r*h]},v=t=>{for(let n=0;n<t.length;n+=2)e.lineTo(t[n],t[n+1])},y=(t,n)=>{e.fillStyle=n,e.beginPath();for(let n of t)e.moveTo(n[0],n[1]),v(n),e.closePath();e.fill(`evenodd`)},b=(t,n,r,i)=>{e.strokeStyle=n,e.lineWidth=Math.max(r/o,i),e.beginPath();for(let n of t)e.moveTo(n[0],n[1]),v(n);e.stroke()};e.setTransform(p,0,0,p,0,0),e.globalAlpha=1,e.fillStyle=m.land,e.fillRect(0,0,l,u);let[x,S]=_([0,0]);e.setTransform(p*o*h,p*o*g,-p*o*g,p*o*h,x*p,S*p),e.lineJoin=e.lineCap=`round`,y(t.park,m.park),y(t.sea,m.sea),b(t.river,m.sea,3,60);let C=yy(o,.07,.2);return e.globalAlpha=C,C>0&&b(t.small,m.street,1,8),e.globalAlpha=1,b(t.main,m.road,1,9),b(t.big,m.bigRoad,1.6,12),b(t.pier,m.bigRoad,1,9),b(t.rail,m.rail,1.2,3),e.globalAlpha=C,C>0&&y(n.buildings.map(e=>e.flat()),m.building),e.globalAlpha=1,e.setTransform(p,0,0,p,0,0),_}var Sy=28,Cy=14,wy=8,Ty=`700 15px 'Avenir Next', 'Segoe UI', Roboto, sans-serif`,Ey={above:[0,-1],below:[0,1],left:[-1,.35],right:[.2,-1]};function e2(e,{name:t,note:n,side:r},[i,a],o){e.font=Ty;let s=Math.max(e.measureText(t).width,n?e.measureText(n).width:0)+24,c=(n?2:1)*gy+10,[l,u]=Ey[r],d=i+l*(r===`left`?Cy+s/2:Sy);return{x:Math.min(o-s/2-wy,Math.max(s/2+wy,d)),y:a+u*(Sy+c/2),wide:s,tall:c}}var t2=[gy,42],n2=4.6,r2=.9,i2=1.6,a2=.6,o2=.8,s2=[.12,.34],c2=1,l2=(e,t,n)=>e+(t-e)*n,u2=class{done=!1;marks;picture;ground;camera;pen=new OffscreenCanvas(1,1).getContext(`2d`);seconds=0;constructor(e,t,n,r){this.marks=e,this.picture=t,this.ground=n,this.camera=r}overhead(e){let{size:t}=this.picture,{x:n,z:r,scale:i,turn:a}=by(1,t),o=new H(-Math.sin(a),0,-Math.cos(a)),s=e/i/(2*Math.tan(En.degToRad(this.camera.fov/2))),c=new H(Math.cos(a),0,-Math.sin(a)),l=new H(n,this.ground.height(n,r)+s,r).addScaledVector(o,(t.middle-e/2)/i).addScaledVector(c,(t.width/2-t.centre)/i),u=new W().lookAt(l,new H(l.x,0,l.z),o);return{at:l,turned:new er().setFromRotationMatrix(u)}}next(e,t,n){this.seconds+=e;let r=Math.min(1,Math.max(0,(this.seconds-r2)/n2));this.done=r===1;let i=this.overhead(n),a=vy(r),o=vy(r/a2),s=i.at.y-t.at.y+i2,c=s*(i2/s)**a,l=new H(0,0,1).applyQuaternion(t.turned).multiplyScalar(o2*(c-i2));return{at:new H(l2(i.at.x,t.at.x+l.x,o),t.at.y+c-i2,l2(i.at.z,t.at.z+l.z,o)),turned:i.turned.slerp(t.turned,a)}}mark(e,t){let n=1-vy((Math.max(0,this.seconds-r2)/n2-s2[0])/(s2[1]-s2[0]));if(this.marks.style.height=`${t}px`,this.marks.setAttribute(`opacity`,n.toFixed(2)),n===0){this.marks.replaceChildren();return}let r=([n,r])=>{let i=new H(n,this.ground.height(n,r)+c2,r).project(this.camera);return i.z<1?[(i.x+1)/2*e,(1-i.y)/2*t]:null},{plan:i,parts:a}=this.picture,o=i.changed.map(e=>e.map(r)).filter(e=>e.every(e=>e!==null)),s=a.flatMap(t=>{let n=r(t.at);return n?[this.sign(t,n,e)]:[]});this.marks.innerHTML=o.map(e=>`<polygon points="${e.join(` `)}"/>`).join(``)+s.join(``)}sign(e,[t,n],r){let i=e2(this.pen,e,[t,n],r),a=i.y-i.tall/2,o=e.note?`<text class="note-line" x="${i.x}" y="${a+t2[1]}">${e.note}</text>`:``;return`<path d="M${t} ${n}L${i.x} ${i.y}"/><rect x="${i.x-i.wide/2}" y="${a}" width="${i.wide}" height="${i.tall}" rx="14"/><text x="${i.x}" y="${a+t2[0]}">${e.name}</text>${o}`}end(){this.done=!0,this.marks.replaceChildren()}};function X(e){let t=document.getElementById(e);if(!t)throw Error(`Missing #${e}`);return t}function d2(e,t){e.addEventListener(`pointerup`,n=>{let{left:r,right:i,top:a,bottom:o}=e.getBoundingClientRect();n.button===0&&n.clientX>=r&&n.clientX<=i&&n.clientY>=a&&n.clientY<=o&&t()}),e.addEventListener(`click`,e=>{e.detail===0&&t()})}var f2=[[26,0],[-16,18],[-7,0],[-16,-18]];function p2(e,t,n){e.fillStyle=n,e.beginPath(),t.forEach(([t,n])=>e.lineTo(t,n)),e.fill()}function m2(e,t,n,r,i){e.fillStyle=i,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill()}function h2(e,[t,n],r,i,a){e.save(),e.translate(t,n),e.rotate(r),e.scale(i,i),e.beginPath(),f2.forEach(t=>e.lineTo(...t)),e.closePath(),e.lineJoin=`round`,e.lineWidth=11,e.strokeStyle=`white`,e.stroke(),e.fillStyle=a,e.fill(),e.restore()}var g2=1240,_2={paper:`#ebe8df`,building:`#d6d1c3`,changed:`#7fae8c`,tree:`#4f8560`,pin:`#1f5f5b`,here:`#d2473a`},v2=620,y2=17,b2=26,x2={size:.85,clear:34},S2=class{dialog=X(`places`);map=X(`map`);paper=document.createElement(`canvas`);drawn=!1;shown;size;scale;stops;simulation;plan;travel;constructor(e,t,n){this.simulation=e,this.plan=t,this.travel=n,this.shown=function(e){let t=(t,n)=>t(...e.map(({map:e})=>e[n]));return{left:t(Math.min,`left`),top:t(Math.min,`top`),right:t(Math.max,`right`),bottom:t(Math.max,`bottom`)}}(t.areas);let r=Math.max(this.shown.right-this.shown.left,this.shown.bottom-this.shown.top);this.size=r/v2,this.scale=g2/r,this.stops=t.areas.flatMap(e=>e.stops.map(({name:t,at:n,facing:r})=>({area:e,name:t,at:n,heading:r*Math.PI/180}))),d2(X(`open-places`),()=>this.open()),d2(X(`close-places`),()=>this.dialog.close()),addEventListener(`keydown`,e=>{e.code===`KeyM`&&!e.repeat&&document.body.classList.contains(`ready`)&&!document.querySelector(`dialog[open]`)&&this.open()}),this.map.addEventListener(`pointerup`,e=>this.pick(e));for(let e of t.areas)X(`place-list`).append(...this.list(e))}list(e){let t=document.createElement(`ol`);if(this.stops.forEach((n,r)=>{if(n.area!==e)return;let i=document.createElement(`button`);i.type=`button`;let a=document.createElement(`span`);a.textContent=`${r+1} `,i.append(a,n.name),d2(i,()=>this.goTo(n));let o=document.createElement(`li`);o.append(i),t.append(o)}),this.plan.areas.length===1)return[t];let n=document.createElement(`h2`);return n.textContent=e.heading,[n,t]}open(){this.drawn||=this.drawPaper(),this.draw(),this.dialog.showModal()}drawPaper(){let{buildings:e,changed:t,trees:n}=this.plan,r=function(e,t,n,r,i,a){e.width=(t.right-t.left)*n,e.height=(t.bottom-t.top)*n;let o=e.getContext(`2d`);o.fillStyle=i,o.fillRect(0,0,e.width,e.height),o.scale(n,n),o.translate(-t.left,-t.top);for(let e of r)p2(o,e,a);return o}(this.paper,this.shown,this.scale,e,_2.paper,_2.building);for(let e of t)p2(r,e,_2.changed);for(let[e,t,i]of n)m2(r,e,t,i,_2.tree);return this.map.width=this.paper.width,this.map.height=this.paper.height,!0}draw(){let e=this.map.getContext(`2d`),{size:t}=this;e.setTransform(1,0,0,1,0,0),e.drawImage(this.paper,0,0),e.scale(this.scale,this.scale),e.translate(-this.shown.left,-this.shown.top),h2(e,this.besidePins(),this.simulation.bike.heading,x2.size*t,_2.here),e.textAlign=`center`,e.textBaseline=`middle`,e.font=`600 ${21*t}px Avenir Next, Segoe UI, Roboto, sans-serif`,this.stops.forEach(({at:[n,r]},i)=>{m2(e,n,r,19*t,`white`),m2(e,n,r,y2*t,_2.pin),e.fillStyle=`white`,e.fillText(String(i+1),n,r+t)})}besidePins(){let{x:e,z:t,heading:n}=this.simulation.bike,r=x2.clear*this.size,i=this.stops.find(({at:n})=>Math.hypot(n[0]-e,n[1]-t)<r);return i?[i.at[0]+Math.cos(n)*r,i.at[1]+Math.sin(n)*r]:[e,t]}pick(e){let t=this.map.getBoundingClientRect(),{left:n,top:r,right:i,bottom:a}=this.shown,o=n+(e.clientX-t.left)/t.width*(i-n),s=r+(e.clientY-t.top)/t.height*(a-r),c=({at:e})=>Math.hypot(e[0]-o,e[1]-s),l=this.stops.reduce((e,t)=>c(t)<c(e)?t:e);this.goTo(c(l)<b2*this.size?l:this.nearestOnStreet([o,s]))}nearestOnStreet([e,t]){return this.plan.areas.flatMap(n=>n.landings.map(([r,i,a])=>({area:n,at:[r,i],heading:a,far:Math.hypot(e-r,t-i)}))).reduce((e,t)=>t.far<e.far?t:e)}goTo(e){this.dialog.close(),e.area.href?this.travel(e):this.simulation.jump(...e.at,e.heading)}};function C2(e){let t=e.map(e=>e[0]),n=e.map(e=>e[1]);return{minX:Math.min(...t),maxX:Math.max(...t),minZ:Math.min(...n),maxZ:Math.max(...n)}}function w2(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let[o,s]=n[i],[c,l]=n[a];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r}function T2(e,t,n,r){let i=r[0]-n[0],a=r[1]-n[1],o=Math.min(Math.max(((e-n[0])*i+(t-n[1])*a)/(i*i+a*a||1),0),1);return[n[0]+i*o,n[1]+a*o]}var E2=class{length;points;starts=[0];constructor(e){this.points=e;for(let t=1;t<e.length;t++)this.starts.push(this.starts[t-1]+Math.hypot(e[t][0]-e[t-1][0],e[t][1]-e[t-1][1]));this.length=this.starts[e.length-1]}at(e){let t=Math.min(Math.max(e,0),this.length),n=1;for(;n<this.points.length-1&&this.starts[n]<t;)n++;let[r,i]=this.points[n-1],[a,o]=this.points[n],s=(t-this.starts[n-1])/(this.starts[n]-this.starts[n-1]);return{x:r+(a-r)*s,z:i+(o-i)*s,heading:Math.atan2(o-i,a-r)}}smooth(e,t){let n=this.at(e-t),r=this.at(e+t),i=r.x===n.x&&r.z===n.z?this.at(e).heading:Math.atan2(r.z-n.z,r.x-n.x);return{x:(r.x+n.x)/2,z:(r.z+n.z)/2,heading:i}}},e4=3.6,t4={walk:{steady:5/e4,fast:12/e4,eye:1.62,stride:.7,sway:.015,footsteps:!0,wheels:0,nose:0,footpathOnly:!1},buggy:{steady:5/e4,fast:9/e4,eye:1.62,stride:.7,sway:.013,footsteps:!0,wheels:.35,nose:.95,footpathOnly:!0},scooter:{steady:8/e4,fast:12/e4,eye:1.1,stride:1.7,sway:.03,footsteps:!0,wheels:.8,nose:0,footpathOnly:!0},wheelchair:{steady:5/e4,fast:8/e4,eye:1.2,stride:1.3,sway:.008,footsteps:!1,wheels:.5,nose:0,footpathOnly:!0}},n4=e=>t4[e===`bike`?`walk`:e],r4=e=>e===`bike`||e!==null&&Object.hasOwn(t4,e),i4=4,a4=.12,o4=3.6,s4={level:.035,pitch:320},c4={voices:4,heard:70,near:5,tyres:.55,engine:.12},l4={level:.05,heard:110,near:12,low:620,high:1250,sweep:4},u4={level:.09,rolling:1500},d4=7,f4={level:.05,pitch:4200,seconds:.012},p4={level:.22,pitch:420,seconds:.09},m4=-.05,h4=400,g4=class{context=new AudioContext;out;tyre;cars;siren;hiss;constructor(){let{context:e}=this;this.hiss=function(e){let t=e.createBuffer(1,i4*e.sampleRate,e.sampleRate),n=t.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;return t}(e),this.out=new GainNode(e,{gain:o4}),this.out.connect(new DynamicsCompressorNode(e,{threshold:-12})).connect(e.destination);let t=new GainNode(e,{gain:s4.level});this.loop(`lowpass`,s4.pitch).connect(t).connect(this.out),this.tyre=new GainNode(e,{gain:0}),this.loop(`bandpass`,u4.rolling).connect(this.tyre).connect(this.out),this.cars=Array.from({length:c4.voices},()=>this.car()),this.siren=this.wail()}glide(e,t){e.setTargetAtTime(t,this.context.currentTime,a4)}tap({level:e,pitch:t,seconds:n},r=0){let i=this.context.currentTime+r,a=new AudioBufferSourceNode(this.context,{buffer:this.hiss}),o=new GainNode(this.context,{gain:0});o.gain.setValueAtTime(e,i),o.gain.exponentialRampToValueAtTime(1e-4,i+n),a.connect(new BiquadFilterNode(this.context,{type:`bandpass`,frequency:t*(.9+Math.random()*.2)})).connect(o).connect(this.out),a.start(i,Math.random()*3,n)}loop(e,t){let n=new AudioBufferSourceNode(this.context,{buffer:this.hiss,loop:!0}),r=new BiquadFilterNode(this.context,{type:e,frequency:t,Q:.6});return n.connect(r),n.start(0,Math.random()*i4),r}wail(){let{context:e}=this,t=new GainNode(e,{gain:0}),n=new StereoPannerNode(e),r=(l4.low+l4.high)/2,i=new OscillatorNode(e,{type:`triangle`,frequency:r}),a=new OscillatorNode(e,{type:`triangle`,frequency:1/l4.sweep});return a.connect(new GainNode(e,{gain:l4.high-r})).connect(i.frequency),i.connect(new BiquadFilterNode(e,{type:`lowpass`,frequency:1800})).connect(t).connect(n).connect(this.out),i.start(),a.start(),{level:t,side:n}}car(){let{context:e}=this,t=new GainNode(e,{gain:0}),n=new StereoPannerNode(e);t.connect(n).connect(this.out);let r=this.loop(`bandpass`,700);r.connect(new GainNode(e,{gain:c4.tyres})).connect(t);let i=new OscillatorNode(e,{type:`sawtooth`,frequency:40});return i.connect(new BiquadFilterNode(e,{type:`lowpass`,frequency:170})).connect(new GainNode(e,{gain:c4.engine})).connect(t),i.start(),{level:t,tyres:r,engine:i,side:n}}},_4=class{mixer=null;playing=!1;doubtful=!1;simulation;last={travelled:0,speed:0,at:0};untilStep=0;untilClick=0;constructor(e,t){this.simulation=e,d2(t,()=>{this.playing=!this.playing,this.playOnSilent(),t.setAttribute(`aria-pressed`,String(this.playing)),this.follow()}),document.addEventListener(`visibilitychange`,()=>{this.doubtful=this.playing,this.follow(),document.hidden||setTimeout(()=>this.nudge(),h4)}),document.addEventListener(`pointerup`,()=>this.renew(),{capture:!0})}get levels(){return this.mixer&&{running:this.mixer.context.state===`running`,cars:this.mixer.cars.reduce((e,t)=>e+t.level.gain.value,0),siren:this.mixer.siren.level.gain.value,tyre:this.mixer.tyre.gain.value}}update(){let{bike:e}=this.simulation,t=performance.now()/1e3,[n,r]=[Math.abs(e.travelled-this.last.travelled),t-this.last.at],i=(Math.abs(e.speed)-Math.abs(this.last.speed))/Math.max(r,.001)<m4;if(this.last={travelled:e.travelled,speed:e.speed,at:t},!this.playing||!this.mixer)return;this.hearCars(this.mixer),this.hearSiren(this.mixer);let a=e.onFoot<.5,{wheels:o,footsteps:s,stride:c}=n4(e.way);this.mixer.glide(this.mixer.tyre.gain,(a?1:o)*u4.level*Math.min(1,Math.abs(e.speed)/7)*Math.sqrt(e.roughness)),a&&i&&this.click(this.mixer,n,r),!a&&s&&this.walk(this.mixer,n,c)}playOnSilent(){let{audioSession:e}=navigator;e&&(e.type=this.playing?`playback`:`auto`)}nudge(){this.doubtful&&this.playing&&this.mixer&&!document.hidden&&this.mixer.context.suspend().then(()=>this.follow())}renew(){this.doubtful&&this.playing&&this.mixer&&(this.doubtful=!1,this.mixer.context.close(),this.mixer=new g4,this.follow())}follow(){this.playing&&!this.mixer&&(this.mixer=new g4),this.mixer&&(this.playing&&!document.hidden?this.mixer.context.resume():this.mixer.context.suspend())}hearCars(e){let{bike:t,street:n}=this.simulation,r=e=>Math.hypot(e.x-t.x,e.z-t.z),i=[...n.vehicles].sort((e,t)=>r(e)-r(t));e.cars.forEach((n,a)=>{let o=i[a],s=o?r(o):1/0;if(s>c4.heard)return e.glide(n.level.gain,0);let c=Math.abs(o.speed),l=1-s/c4.heard;e.glide(n.level.gain,c4.near/Math.max(c4.near,s)*l*(.25+.75*Math.min(1,c/8))),e.glide(n.tyres.frequency,350+c*70),e.glide(n.engine.frequency,32+c%4*6),e.glide(n.side.pan,Math.sin(Math.atan2(o.z-t.z,o.x-t.x)-t.heading)*.8)})}hearSiren(e){let{bike:t,street:n}=this.simulation,r=e=>Math.hypot(e.x-t.x,e.z-t.z),[i]=n.vehicles.filter(e=>e.kind===`ambulance`&&e.distance>0).sort((e,t)=>r(e)-r(t)),a=i?r(i):1/0;if(a>l4.heard)return e.glide(e.siren.level.gain,0);e.glide(e.siren.level.gain,l4.level*(l4.near/Math.max(l4.near,a))*(1-a/l4.heard)),e.glide(e.siren.side.pan,Math.sin(Math.atan2(i.z-t.z,i.x-t.x)-t.heading)*.8)}click(e,t,n){for(;this.untilClick<t;this.untilClick+=1/d4)e.tap(f4,this.untilClick/t*Math.min(n,.1));this.untilClick-=t}walk(e,t,n){this.untilStep-=t,this.untilStep>0||(this.untilStep=n,e.tap({...p4,level:p4.level*(.8+Math.random()*.4)}))}},v4=class{dialog=X(`ways`);open=X(`open-ways`);choices=[...document.querySelectorAll(`#ways [data-way]`)];simulation;onChoice;shown=null;constructor(e,t){this.simulation=e,this.onChoice=t,d2(this.open,()=>this.dialog.showModal()),d2(X(`close-ways`),()=>this.dialog.close());for(let e of this.choices){let t=e.dataset.way??null;if(!r4(t))throw Error(`No such way to get around: ${t}`);d2(e,()=>this.choose(t))}this.update()}update(){let{bike:e,dismount:t}=this.simulation,n=e.way===`bike`&&t?`walk`:e.way;n!==this.shown&&this.show(n)}choose(e){this.simulation.setWay(e),this.onChoice(),this.dialog.close()}show(e){this.shown=e;for(let t of this.choices){let n=t.dataset.way===e;t.setAttribute(`aria-pressed`,String(n)),n&&this.open.replaceChildren(...[...t.childNodes].map(e=>e.cloneNode(!0)))}}},y4={near:0,far:70,side:8},b4=3.5,x4=6,S4=8,C4=class{simulation;sound;speed=X(`speed`);walk=X(`walk`);hint=X(`hint`);buttons={before:X(`before`),after:X(`after`)};same=X(`same`);changed;noticeEnds=0;turned=X(`turned`);turnedEnds=0;turns=0;ways;wasOffBike=!1;keepOff=X(`keep-off`);keepOffEnds=0;lastWay=`bike`;walkNoteEnds=0;start;constructor(e,{site:t},n,r){this.simulation=e,this.changed=t.changed,this.start={x:e.bike.x,z:e.bike.z};for(let e of[`before`,`after`])d2(this.buttons[e],()=>this.choose(e));addEventListener(`keydown`,t=>{t.code===`KeyB`&&!t.repeat&&this.choose(e.mode===`before`?`after`:`before`)});let i=X(`about`);d2(X(`open-about`),()=>i.showModal()),d2(X(`close-about`),()=>i.close()),new S2(e,n,r),this.ways=new v4(e,()=>this.wasOffBike=!1),setTimeout(()=>document.body.classList.add(`settled`),S4*1e3),this.sound=new _4(e,X(`sound`)),this.show(e.mode)}choose(e){let t=e!==this.simulation.mode;this.show(e),t&&(this.noticeEnds=this.changeInView()?0:performance.now()+b4*1e3)}changeInView(){let{x:e,z:t,heading:n}=this.simulation.bike,[r,i]=[Math.cos(n),Math.sin(n)];for(let n=y4.near;n<=y4.far;n+=5)for(let a of[-y4.side,-y4.side/2,0,y4.side/2,y4.side])if(this.changed.some(o=>w2(e+r*n-i*a,t+i*n+r*a,o)))return!0;return!1}show(e){this.simulation.setMode(e),document.body.dataset.mode=e;for(let t of[`before`,`after`])this.buttons[t].setAttribute(`aria-pressed`,String(t===e))}update(){this.sound.update();let{bike:e,dismount:t}=this.simulation;this.speed.textContent=String(Math.round(Math.abs(e.speed)*e4));let n=t&&e.way===`bike`;this.ways.update(),n&&!this.wasOffBike&&(this.walkNoteEnds=performance.now()+x4*1e3),this.wasOffBike=n,this.same.hidden=performance.now()>this.noticeEnds,this.simulation.turnRound.count>this.turns&&(this.turns=this.simulation.turnRound.count,this.noticeEnds=0,this.turnedEnds=performance.now()+b4*1e3),this.turned.hidden=!this.same.hidden||performance.now()>this.turnedEnds,this.walk.hidden=!n||performance.now()>this.walkNoteEnds||!this.same.hidden||!this.turned.hidden,e.way!==this.lastWay&&(this.keepOffEnds=this.simulation.footpathOnly?performance.now()+x4*1e3:0),this.lastWay=e.way,this.keepOff.hidden=performance.now()>this.keepOffEnds||!this.same.hidden||!this.turned.hidden,Math.hypot(e.x-this.start.x,e.z-this.start.z)>6&&(this.hint.hidden=!0)}},w4=2,T4=600,E4=40;function e3(e,{areas:[t]}){return!t.parts||t.href||!(`transferControlToOffscreen`in HTMLCanvasElement.prototype)||matchMedia(`(prefers-reduced-motion: reduce)`).matches?!1:e.has(`opening`)||[...e.keys()].every(e=>e===`log`)}var t3=class e{skipped=!1;settled;worker;wake=()=>{};picture;constructor(e){this.picture=e;let t=X(`bay`).transferControlToOffscreen();this.worker=new Worker(new URL(new URL(`bay-worker-DIemELC3.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),this.settled=new Promise(e=>{this.worker.onmessage=()=>e(),this.worker.onerror=()=>e()}),this.worker.postMessage({...e,canvas:t},[t])}static async open(t){X(`bay`).hidden=!1,X(`loading`).classList.add(`zooming`),document.body.classList.add(`visiting`),X(`loading-name`).innerHTML=`Living Streets<br>Dún Laoghaire`,X(`loading-tip`).textContent=`See the streets before and after.`;let n=await mu(`data/bay.json`);return new e({bay:n,plan:t,parts:t.areas.flatMap(e=>e.parts??[]),size:function(){let[e,t,n]=[innerWidth,innerHeight,X(`say`)],r=e>t;return{width:e,height:t,dots:Math.min(devicePixelRatio,w4),centre:r?(n.offsetWidth-E4+e)/2:e/2,middle:r?(t-document.querySelector(`footer`).offsetHeight)/2:(t-n.offsetHeight+E4)/2}}()})}offerSkip(){X(`skip`).hidden=!1,document.body.classList.add(`flying`),addEventListener(`pointerdown`,this.skip),addEventListener(`keydown`,this.skip)}shown(){return Promise.race([this.settled,new Promise(e=>{this.wake=e})])}lift(){return X(`loading`).classList.add(`lifting`),new Promise(e=>setTimeout(e,this.skipped?0:T4))}finish(){this.worker.terminate(),X(`bay`).remove(),X(`loading`).classList.remove(`lifting`,`zooming`),X(`skip`).hidden=!0,document.body.classList.remove(`flying`,`visiting`),removeEventListener(`pointerdown`,this.skip),removeEventListener(`keydown`,this.skip)}skip=()=>{this.skipped=!0,this.wake()}},n3={building:`#dedacf`,today:`#8f9694`,changed:`#7fae8c`,tree:`#4f8560`,rider:`#d2473a`},r3=.84,i3=260,a3=2,o3=42,s3=40,c3={box:56,size:.85};function l3(){X(`loading-tip`).textContent=`Another part of the same scheme.`}var u3=class{now=X(`plan-now`);next=X(`plan-next`);wipe=X(`wipe`);rider=X(`rider`);bar=X(`bar`);stretch=X(`stretch`);plan;area;share=0;fit=()=>this.draw();constructor(e,t){this.plan=e,this.area=t,addEventListener(`resize`,this.fit),this.draw()}show(e){this.area=e,this.share=0,X(`loading-name`).textContent=e.name,X(`loading`).setAttribute(`aria-label`,`Loading ${e.name}`),l3(),document.body.classList.remove(`ready`),this.draw()}progress(e){this.share=Math.max(this.share,e),this.place()}finish(){removeEventListener(`resize`,this.fit);for(let e of[this.now,this.next,this.rider])e.width=e.height=0}view(){let{from:e,to:t}=this.area.opening,[n,r]=[innerWidth,innerHeight-X(`say`).offsetHeight],[i,a]=[t[0]-e[0],t[1]-e[1]],o=Math.abs(i)>Math.abs(a),s=Math.min(r3*(o?n:r)/Math.max(Math.abs(i),Math.abs(a)),(o?r:n)/i3),c=([i,a])=>[n/2+(i-(e[0]+t[0])/2)*s,r/2+(a-(e[1]+t[1])/2)*s];return{scale:s,level:o,back:(o?i:a)<0,heading:Math.atan2(a,i),from:c(e),to:c(t),origin:c([0,0]),onScreen:c}}draw(){let{scale:e,heading:t,origin:n,level:r,back:i}=this.view(),a=Math.min(devicePixelRatio,a3),o=t=>{t.width=innerWidth*a,t.height=innerHeight*a;let r=t.getContext(`2d`,{willReadFrequently:!0});return r.setTransform(e*a,0,0,e*a,n[0]*a,n[1]*a),r},[s,c]=[o(this.now),o(this.next)];for(let e of this.plan.buildings)p2(s,e,n3.building);for(let e of this.plan.changed)p2(s,e,n3.today),p2(c,e,n3.changed);for(let[e,t,n]of this.plan.trees)m2(c,e,t,n,n3.tree);this.rider.width=this.rider.height=c3.box*a;let l=this.rider.getContext(`2d`);l.scale(a,a),h2(l,[c3.box/2,c3.box/2],t,c3.size,n3.rider),this.measure(),this.wipe.dataset.way=r?i?`left`:`right`:i?`up`:`down`;let{classList:u}=X(`loading`);u.add(`placing`),this.place(),this.now.getBoundingClientRect(),u.remove(`placing`)}measure(){let{carFree:e}=this.area;if(this.stretch.hidden=!e,!e)return;let{onScreen:t}=this.view(),[[n,r],[i]]=[t(e.from),t(e.to)],a=X(`stretch-label`);a.textContent=e.label,Object.assign(this.stretch.style,{left:`${n}px`,width:`${i-n}px`,top:`${r-o3-this.stretch.offsetHeight/2}px`}),this.stretch.classList.toggle(`short`,i-n<a.offsetWidth+s3)}place(){let{from:e,to:t,level:n,back:r}=this.view(),[i,a]=[0,1].map(n=>e[n]+(t[n]-e[n])*this.share),[o,s]=n?[i,innerWidth]:[a,innerHeight],c=r?o:o-s,l=e=>n?`translateX(${e}px)`:`translateY(${e}px)`;this.wipe.style.transform=l(c),this.next.style.transform=l(-c),this.rider.style.transform=`translate(${i-c3.box/2}px, ${a-c3.box/2}px)`,this.bar.style.transform=`scaleX(${this.share})`,X(`loading`).setAttribute(`aria-valuenow`,String(Math.round(this.share*100)))}},d3={car:2.1,van:2.6,bus:5.4,tram:21.5,ambulance:3},f3={car:.95,van:.95,bus:1.25,tram:1.2,ambulance:1},p3=3,m3=new Set([`asphalt`,`bay`,`friction`,void 0]),h3=1.6,g3=14,_3=1.75,v3=.6,y3=1,b3=4,x3=1.55,S3=1.5,C3=1.3,w3=d3.ambulance;function T3(e,t,n){let r=Array.from({length:Math.ceil(e.length)+1},(r,i)=>{let{x:a,z:o}=e.at(i);return m3.has(n(a,o))?t:p3}),i=r.map((e,t)=>Math.min(e,r[t-w3]??e,r[t+w3]??e));for(let e=i.length-2;e>=0;e--)i[e]=Math.min(i[e],Math.sqrt(i[e+1]**2+2*h3));return i}function E3(e,t=-d3[e.kind],n=d3[e.kind]){let r=Math.ceil(n-t);return Array.from({length:r+1},(i,a)=>e.route.at(e.distance+t+(n-t)*a/r))}var e6=e=>E3(e,w3,w3+g3);function t6({x:e,z:t},n,r){for(let i of r){let[r,a]=[Math.cos(i.heading),Math.sin(i.heading)],[o,s]=[e-i.x,t-i.z],c=o*r+s*a;if(c<-4||c>w3+g3)continue;let l=s*r-o*a,u=Math.sin(n-i.heading);if(Math.abs(u)<v3){if(Math.abs(l)<_3)return{by:i,stop:!1}}else if(Math.abs(l)>=_3&&Math.abs(l)<2.65&&l*u<0)return{by:i,stop:!0}}return null}function n6(e,t){let[n,r]=[e.x-t.x,e.z-t.z],i=n*Math.cos(t.heading)+r*Math.sin(t.heading),a=r*Math.cos(t.heading)-n*Math.sin(t.heading);return Math.abs(i)<w3&&Math.abs(a)<C3}var r6=t4.walk.fast,i6=25/e4,a6=2.2,o6=5,s6=.35,c6=.45,l6=.43,u6=4,d6=.3,f6=.95,p6=1.8,m6=.28,h6=.5,g6=3.5,_6=2.2,v6=.8,y6=.15,b6=.6,x6=.3,S6=14,C6=30,w6=class{x;z;y=0;heading;speed=0;steer=0;lean=0;way=`bike`;onFoot=0;travelled=0;roughness=1;holdHeading=0;constructor(e,t,n){this.x=e,this.z=t,this.heading=n}update(e,t,n,r,i,a){let o=this.stepOff(e,i),{steady:s,fast:c}=n4(this.way),l=t.run&&!o?c:s;this.updateSpeed(e,t.drive,i?l:i6);let u=i6*(1-h6*Math.abs(this.steer));!i&&this.speed>u&&(this.speed=Math.max(u,this.speed-g6*e)),this.steer+=(t.steer-this.steer)*Math.min(1,e*7);let d=Math.abs(this.speed),f=this.steer*p6/(1+d*m6);this.heading+=f*e,this.lean+=(Math.min(x6,f*d*.06)-this.lean)*Math.min(1,e*6),this.holdHeading=Math.max(0,this.holdHeading-e);let p={x:this.x,z:this.z};this.x+=Math.cos(this.heading)*this.speed*e,this.z+=Math.sin(this.heading)*this.speed*e,this.travelled+=this.speed*e;let m={x:this.x,z:this.z};if(this.collide(n,e),!n.free(this.x,this.z,.43)&&n.free(p.x,p.z,.43)){let e=[m,{x:m.x,z:p.z},{x:p.x,z:m.z}].find(e=>n.free(e.x,e.z,.43))??p;this.x=e.x,this.z=e.z}let h=Math.hypot(this.x-p.x,this.z-p.z)/e;this.speed=Math.min(this.speed,h+a6*e*2),this.followGround(e,r,a)}followGround(e,t,n){let r=t.height(this.x,this.z)+n;this.y+=(r-this.y)*Math.min(1,e*S6)}stepOff(e,t){let n=this.onFoot!==Number(t);return n&&(!t||this.speed<r6+.1)&&(this.onFoot=Math.max(0,Math.min(1,this.onFoot+(t?1:-1)*e/b6))),n}settle(e,t=c6){for(let n=0;n<C6;n+=.25)for(let r=0;r<16;r++){let i=this.heading+r/16*Math.PI*2,a=this.x+Math.cos(i)*n,o=this.z+Math.sin(i)*n;if(e.free(a,o,t)&&T6(a,o,e)){this.x=a,this.z=o;return}}throw Error(`No clear ground near ${this.x.toFixed(1)}, ${this.z.toFixed(1)}`)}updateSpeed(e,t,n){t>0?this.speed+=a6*t*e:this.speed=t<0?Math.max(0,this.speed+o6*t*e):Math.max(0,this.speed-s6*e),this.speed>n&&(this.speed=Math.max(n,this.speed-10*e))}collide(e,t){let n=null;for(let t=0;t<u6;t++){let t=e.push(this.x,this.z,c6);if(!t)break;n=t,this.x=n.x,this.z=n.z}n&&this.scrub(n.nx,n.nz,t);let r=this.feelAhead(e)??n;r&&this.speed>0&&this.holdHeading===0&&this.turnAlong(r.nx,r.nz,t)}feelAhead(e){let t=this.onFoot===1?n4(this.way).nose:f6;if(!t)return null;let n=this.x+Math.cos(this.heading)*t,r=this.z+Math.sin(this.heading)*t;return e.free(n,r,.01)?e.push(n,r,d6):null}meet(e,t,n){this.scrub(e,t,n),this.speed>0&&this.holdHeading===0&&this.turnAlong(e,t,n)}turnAlong(e,t,n){let r=-(Math.cos(this.heading)*e+Math.sin(this.heading)*t)>v6&&Math.abs(this.steer)>y6?this.steer:Math.cos(this.heading)*t-Math.sin(this.heading)*e;this.heading+=(r>=0?1:-1)*n*_6}scrub(e,t,n){let r=-(Math.cos(this.heading)*e+Math.sin(this.heading)*t);r>0&&(this.speed*=Math.exp(-14*r**4*n))}};function T6(e,t,n){return Array.from({length:16},(e,t)=>t/8*Math.PI).some(r=>[1,2,3,4,5,6].every(i=>n.free(e+Math.cos(r)*i*.5,t+Math.sin(r)*i*.5,l6)))}var E6=new Set([`asphalt`,`bay`,`cycle`,`friction`,`setts`]),eb=.35,tb=24,nb=1.6,rb=.65,ib=1,ab=Math.ceil(tb/eb),ob=.96,sb=6,cb=24,lb=.72,ub=.1,db=1.5,fb=1.4,pb=2.4,mb=.6,hb=.8,gb={seconds:.7,metres:.3},_b=[{seconds:2.5,metres:.3},{seconds:8,metres:3}],vb=.3,yb=.15,bb=.5,xb=12,Sb=class{crossing=null;wait=0;moved={x:0,z:0,ago:0};watches=_b.map(e=>({...e,x:0,z:0,ago:0}));keep(e,t,n,r,i,a){this.wait=Math.max(0,this.wait-e),i(t.x,t.z)?(!this.crossing&&this.wait===0&&(this.crossing=wb(t,n,i,a),this.wait=ub,this.moved={x:n.x,z:n.z,ago:0}),this.crossing?this.guide(e,t,r,this.crossing,n,a):function(e,t,n,r,i,a){let[o,s]=[0,0];for(let e=0;e<xb;e++){let t=e/xb*Math.PI*2;i(n.x+Math.cos(t)*bb,n.z+Math.sin(t)*bb)&&(o-=Math.cos(t),s-=Math.sin(t))}let c=Math.hypot(o,s)||1;o/=c,s/=c;let l=(t.x-n.x)*o+(t.z-n.z)*s,u={x:t.x-o*l,z:t.z-s*l};Object.assign(t,!i(u.x,u.z)&&a.free(u.x,u.z,.43)?u:n),Math.abs(r)<=yb&&t.meet(o,s,e)}(e,t,n,r,i,a)):this.crossing=null}unblock(e,t,n,r,i){this.crossing&&n&&(this.moved.ago+=e,Math.hypot(t.x-this.moved.x,t.z-this.moved.z)>gb.metres&&(this.moved={x:t.x,z:t.z,ago:0}),this.moved.ago<gb.seconds||(this.moved.ago=0,this.crossing=Tb(t,r,i)??this.crossing))}hemmedIn(e,t,n){let r=!1;for(let i of this.watches)Math.hypot(t.x-i.x,t.z-i.z)>i.metres&&Object.assign(i,{x:t.x,z:t.z,ago:0}),n&&(i.ago+=e),r||=i.ago>i.seconds;if(r)for(let e of this.watches)e.ago=0;return r}guide(e,t,n,r,i,a){let{from:[o,s],along:[c,l],length:u}=r,d=(t.x-o)*c+(t.z-s)*l,f=(t.z-s)*c-(t.x-o)*l;if(d>u||d<0){let n=d<0?0:u;{let r={x:o+c*n,z:s+l*n},u=fb*e,d=Math.hypot(r.x-i.x,r.z-i.z),f=Math.min(1,u/(d||u)),p={x:i.x+(r.x-i.x)*f,z:i.z+(r.z-i.z)*f};Object.assign(t,a.free(p.x,p.z,.43)?p:r)}}else if(Math.abs(f)>db){let e=Math.sign(f)*db,n={x:o+c*d-l*e,z:s+l*d+c*e};Object.assign(t,a.free(n.x,n.z,.43)?n:i)}let p=d+(!r.turning&&Math.cos(t.heading)*c+Math.sin(t.heading)*l<0?-.8:hb),m=Cb(t.heading,Math.atan2(s+l*p-t.z,o+c*p-t.x));t.holdHeading=Math.max(t.holdHeading,e*2),Math.abs(m)<vb&&(r.turning=!1);let h=!r.turning&&Math.abs(n)>yb?mb:0,g=Math.abs(m)-h;g>0&&(t.heading+=Math.sign(m)*Math.min(g,pb*e))}},Cb=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e));function wb(e,{x:t,z:n},r,i){let a=null;for(let o=-6;o<=sb;o++){let s=o/sb*ob,[c,l]=[Math.cos(e.heading+s),Math.sin(e.heading+s)];for(let e=1;e<(a?.steps??ab);e++){let[o,u]=[t+c*e*eb,n+l*e*eb],d=[o+c*eb,u+l*eb],f=e>1&&!r(o,u)&&!r(...d)&&i.free(...d,.43);if(!i.free(o,u,f||e*eb<ib?.43:rb))break;if(f){if(e*eb<nb)break;a={turn:s,steps:e};break}}}if(!a||Math.abs(a.turn)>lb)return null;let o=e.heading+a.turn;return{from:[t,n],along:[Math.cos(o),Math.sin(o)],length:(a.steps+1)*eb,turning:!1}}function Tb({x:e,z:t},n,r){let i=null;for(let a=0;a<cb;a++){let o=a/cb*Math.PI*2,s=[Math.cos(o),Math.sin(o)];for(let a=eb*2;a<(i?.length??tb);a+=eb){let[o,c]=[e+s[0]*a,t+s[1]*a];if(!r.free(o,c,.43))break;if(!n(o,c)){i={from:[e,t],along:s,length:a,turning:!0};break}}}return i}var Eb=class{grid;constructor(e){this.grid=e}height(e,t){let{x0:n,z0:r,step:i,nx:a,nz:o,heights:s}=this.grid,c=Math.min(Math.max((e-n)/i,0),a-1.001),l=Math.min(Math.max((t-r)/i,0),o-1.001),u=Math.floor(c),d=Math.floor(l),f=c-u,p=l-d,m=d*a+u,h=s[m],g=s[m+1],_=s[m+a],v=s[m+a+1];return f+p<=1?h+(g-h)*f+(_-h)*p:v+(_-v)*(1-f)+(g-v)*(1-p)}},e8=1,t8=10;function n8(e){return Array.from({length:Math.floor(e.length/e8)+1},(t,n)=>({...e.at(n*e8),distance:n*e8}))}var r8=(e,t,n)=>(e.x-t.x)**2+(e.z-t.z)**2<n*n,i8=Math.PI/4,a8=3;function o8({merges:e},t){let n=e.find(e=>e.other===t.route);if(!n)return null;let r=t.distance-n.theirs;return r>-15&&r<n.length+a8?n.from+r:null}function s8(e,t,n){if(!e.shared)return 1/0;let{from:r,to:i,rivals:a}=e.shared,o=r-e.distance-n(e);return e.distance-n(e)>i||o>t8?e.claims=!1:e.claims||=!t.some(e=>e.claims&&a.has(e.route)),!e.claims&&o<=t8&&e.distance-n(e)<=i?Math.max(o,0):1/0}var c8=[`car`,`car`,`van`,`car`],l8=2.2,u8=.28,d8=.4,f8=1.5,p8=.02,m8=4,h8=.62,g8={every:8,from:3},_8={every:12,from:6},v8={child:{ahead:0,right:.48},dog:{ahead:.55,right:.5}},y8=.35,b8=4.5,x8=1.05,S8=.9,C8=1.5,w8=1.75,T8=.1,E8=40;function Z(e){return e=Math.imul(e^0x5bd1e995,0x9e3779b1)>>>0,e=Math.imul(e^e>>>15,0x85ebca6b)>>>0,()=>(e=e*1664525+0x3c6ef35f>>>0)/4294967296}var ex=(e,t)=>t.route===e.route?t.distance:o8(e,t),tx=e=>d3[e.kind];function nx(e,t=[]){let n=Z(11),r=t.flatMap(e=>e.path?[{...e,path:e.path,vehicles:0,kinds:[`ambulance`]}]:[]),i=[...e,...r].map(e=>({...e,kinds:e.kinds??c8,route:new E2(e.path)})),a=function(e){let t=e.map(({route:e})=>n8(e)),n=new Map;return e.forEach((r,i)=>e.forEach((e,a)=>{if(i===a)return;let o=r.halfWidth+e.halfWidth+.2,s=t[i].filter(e=>t[a].some(t=>r8(e,t,o)));if(!s.length)return;let c=n.get(r.route)??{from:1/0,to:0,rivals:new Set};c.from=Math.min(c.from,s[0].distance),c.to=Math.max(c.to,s[s.length-1].distance),c.rivals.add(e.route),n.set(r.route,c)})),n}(i.filter(e=>e.givesWay).map(({route:e,kinds:t})=>({route:e,halfWidth:Math.max(...t.map(e=>f3[e]))}))),o=function(e){let t=e.map(({route:e})=>n8(e));return new Map(e.map((n,r)=>[n.route,e.flatMap((e,i)=>{if(r===i||n.givesWay&&e.givesWay)return[];let a=n.halfWidth+e.halfWidth+.2,o=(e,t)=>r8(e,t,a)&&Math.cos(e.heading-t.heading)>Math.cos(i8),s=t[r].filter(e=>t[i].some(t=>o(e,t))),c=t[i].filter(e=>t[r].some(t=>o(t,e)));return s.length?[{other:e.route,from:s[0].distance,theirs:c[0].distance,length:s[s.length-1].distance-s[0].distance}]:[]})]))}(i.map(e=>({...e,halfWidth:Math.max(...e.kinds.map(e=>f3[e]))}))),s=i.flatMap(({route:e,kinds:t,vehicles:r,speed:i})=>Array.from({length:r},(s,c)=>{let l=(c+.35)/r*e.length,u=t[c%t.length];return{route:e,distance:l,kind:u,speed:i,cruise:i,tint:n(),shared:a.get(e),merges:o.get(e)??[],...e.smooth(l,d3[u]*.6)}}));for(let e of s)s8(e,s,tx)===0&&fx(e,s);return{vehicles:s,calls:function(e,t){return e.map(e=>({wait:e.first,every:e.every,vehicle:{...t(e),distance:0,x:0,z:0,heading:0,speed:e.speed,cruise:e.speed,kind:`ambulance`,tint:0}}))}(t,({name:e,along:t})=>{let n=i.find(n=>n.name===(t??e));if(!n)throw Error(`No route for the ambulance on ${t??e}`);return{route:n.route,shared:a.get(n.route),merges:o.get(n.route)??[]}})}}function rx(e,{strolling:t,standing:n}){let r=Z(29),i=[],a=0;e.forEach(e=>{a+=e.share*t;let n=new E2(e.path);for(;i.length<Math.round(a);){let t=i.length%4==1?i[i.length-1]:void 0,a=t?.route===n?t:void 0,o=a?.distance??r()*n.length,s=a?.direction??(r()<.5?1:-1),c=a?a.offset-Math.sign(a.offset||1)*h8:(r()*2-1)*e.width,l=(e,t)=>i.length%e===t,u=r(),d=l(g8.every,g8.from)?`lead`:l(_8.every,_8.from)?`dog`:u<.25?`carry`:u>.8?`pocket`:`walk`;i.push({kind:`adult`,route:n,distance:o,direction:s,offset:d===`lead`||d===`dog`?c*.4:c,pace:a?.pace??1.1+r()*.5,settled:!1,aside:0,clip:d,walked:0,clock:0,waited:0,look:r(),x:0,z:0,heading:0})}}),i.forEach(e=>{ix(e),e.heading=sx(e)});for(let e of i.filter(e=>e.clip===`lead`||e.clip===`dog`)){let[t,n]=e.clip===`dog`?[`dog`,`walk`]:[`child`,`led`],r={...e,kind:t,clip:n,leader:e};ax(r,e),i.push(r)}let o=new E2([[0,0],[1,0]]);for(let[e,t,a,s]of n)i.push({kind:`adult`,route:o,distance:0,direction:1,offset:0,pace:0,settled:!0,aside:0,clip:s,walked:0,clock:0,waited:0,look:r(),x:e,z:t,heading:a*Math.PI/180});return i}function ix(e){let t=e.route.at(e.distance),n=e.offset+e.aside;e.x=t.x-Math.sin(t.heading)*n,e.z=t.z+Math.cos(t.heading)*n}function ax(e,t){let{ahead:n,right:r}=v8[e.kind===`dog`?`dog`:`child`],{heading:i,walked:a,waited:o,direction:s}=t;Object.assign(e,{heading:i,walked:a,waited:o,direction:s,x:t.x+Math.cos(i)*n-Math.sin(i)*r,z:t.z+Math.sin(i)*n+Math.cos(i)*r})}function ox(e,t,n,r,i){let{heading:a}=e.route.at(e.distance),o=i??t,[s,c]=i?[w8,C8]:[x8,S8],l=s+(e.clip===`lead`||e.clip===`dog`?y8:0),u=o.x-e.x,d=o.z-e.z,f=(u*Math.cos(a)+d*Math.sin(a))*e.direction,p=d*Math.cos(a)-u*Math.sin(a),m=0;if((i||f>-.8&&f<b8)&&Math.abs(p)<l){m=e.aside-(p>=0?1:-1)*(l-Math.abs(p));let t=m-e.aside,r=n.fromMiddle(e.x,e.z),i=n.fromMiddle(e.x-Math.sin(a)*t,e.z+Math.cos(a)*t);r.distance<=r.reach&&i.distance>i.reach&&(m=e.aside+(p>=0?1:-1)*(l+Math.abs(p)))}e.aside+=Math.max(-c*r,Math.min(c*r,m-e.aside))}var sx=e=>e.route.at(e.distance).heading+(e.direction>0?0:Math.PI);function cx(e,t,n){let r=Math.atan2(Math.sin(t-e.heading),Math.cos(t-e.heading));e.heading+=Math.max(-4*n,Math.min(m8*n,r))}function lx(e){if(e.kind!==`tram`)return[{x:e.x,z:e.z,heading:e.heading,half:d3[e.kind]}];let t=d3.tram/5;return Array.from({length:5},(n,r)=>e.distance+(r*2+1-5)*t).filter(n=>n>t&&n<e.route.length-t).map(n=>({...e.route.smooth(n,t*.8),half:t}))}function ux(e,t,n=d8){let r=d3[e.kind],i=1/0;for(let a=r;a<r+12;a+=.8){let o=e.route.at(e.distance+a);if(t.some(t=>Math.hypot(t.x-o.x,t.z-o.z)<f3[e.kind]+n)){i=a-r;break}}return i}function dx(e,t){if(e.distance<=0||t.distance<=0||e.shared?.rivals.has(t.route)||e.kind!==`ambulance`&&t.kind!==`ambulance`||Math.hypot(e.x-t.x,e.z-t.z)>E8)return 1/0;let n=f3[t.kind];if(e.kind===`ambulance`)return ux(e,E3(t),n+T8);let r=ux(e,e6(t),n+d8);return Math.min(ux(e,E3(t),n+d8),r>0?r:1/0)}function fx(e,t){let n=t.flatMap(t=>{let n=ex(e,t);return t===e||n===null?[]:[n-Math.max(9,d3[e.kind]+d3[t.kind]+l8)]}),r=e.shared?-d3[e.kind]-l8-.1:0;e.distance=Math.min(r,...n),e.claims=!1}function px(e,t,n,r,i=[]){let a=i.filter(e=>e.kind===`ambulance`);for(let i of e){if(i.clock+=r,i.leader){ax(i,i.leader);continue}if(i.settled)continue;cx(i,sx(i),r);let e=t6(i,sx(i),a);if(e?.stop)continue;ox(i,t,n,r,e?.by);let o=t.x-i.x,s=t.z-i.z;if(o*Math.cos(i.heading)+s*Math.sin(i.heading)>0&&Math.hypot(o,s)<1.3){if(i.waited+=r,i.waited<f8){ix(i);continue}i.direction=i.direction>0?-1:1}i.waited=0,i.distance+=i.pace*i.direction*r,i.walked+=i.pace*r,(i.distance>i.route.length||i.distance<0)&&(i.direction=i.direction>0?-1:1,i.distance=Math.min(Math.max(i.distance,0),i.route.length)),ix(i)}}function mx(e,t,n,r){for(let t of n){let n=e.x-t.x,i=e.z-t.z;if(Math.hypot(n,i)>=.68)continue;let[a]=[p8,-.02].map(e=>Math.atan2(i,n)+e).map(e=>({x:t.x+Math.cos(e)*.68,z:t.z+Math.sin(e)*.68})).sort((e,t)=>r.fromMiddle(e.x,e.z).distance-r.fromMiddle(t.x,t.z).distance);return a}for(let n of t)for(let{x:t,z:r,heading:i,half:a}of lx(n)){let o=Math.cos(i),s=Math.sin(i),c=(e.x-t)*o+(e.z-r)*s,l=-(e.x-t)*s+(e.z-r)*o,u=a+d8,d=f3[n.kind]+d8;if(Math.abs(c)>=u||Math.abs(l)>=d)continue;let f=u-Math.abs(c)<d-Math.abs(l),p=f?Math.sign(c||1)*u:c,m=f?l:Math.sign(l||1)*d;return{x:t+p*o-m*s,z:r+p*s+m*o}}return null}var hx=.1,gx=(e,t,n,r)=>r.some(r=>r.settled&&Math.hypot(r.x-e,r.z-t)<u8+n);function _x(e,t){for(let n of t){let r=d3[n.kind];if(Math.hypot(n.x-e.x,n.z-e.z)>Math.max(7,r+3))continue;let i=Math.max(16,r*2+10);for(let e of t.filter(e=>(ex(n,e)??1/0)<=n.distance))e.distance-=i,e.speed=0,Object.assign(e,e.route.smooth(e.distance,d3[e.kind]*.6))}}var vx=4,yx={tree:[.18,.18],lamp:[.12,.12],"side-lamp":[.1,.1],"lamp-pole":[.14,.14],bench:[.79,.35],seat:[.35,.35],"low-table":[.57,.31],"picnic-table":[1.19,.79],bin:[.36,.36],"bike-stand":[.6,.35],bollard:[.12,.12],"post-box":[.25,.25],"parked-car":[2.1,.88],"parked-van":[2.6,1],"open-board":[.2,.24],"coffee-board":[.2,.24]},bx=e=>e.map((t,n)=>[t,e[(n+1)%e.length]]);function xx(e){if(e.kind===`flower-basket`)return null;let[t,n]=yx[e.kind],r=Math.cos(e.angle??0),i=Math.sin(e.angle??0);return[[-t,-n],[t,-n],[t,n],[-t,n]].map(([t,n])=>[e.x+t*r-n*i,e.z+t*i+n*r])}var Sx=class{ride;solids;edgeCells=new Map;solidCells=new Map;wholeCells=new Map;brokenCells;constructor(e,t){this.ride=e.ride;let n=t.surfaces.filter(e=>e.material===`planting`).map(e=>e.polygon);this.solids=[...[...e.items,...t.items].map(xx).filter(e=>e!==null),...n,...t.solids??[]];for(let e of this.ride.flatMap(bx))this.file(this.edgeCells,e,e);this.brokenCells=new Set(this.edgeCells.keys());for(let e of this.solids){for(let t of bx(e))this.file(this.edgeCells,t,t);this.file(this.solidCells,e,e)}}free(e,t,n){return!this.onStreet(e,t)||this.insideSolid(e,t)?!1:this.near(e,t).every(([r,i])=>{let[a,o]=T2(e,t,r,i);return Math.hypot(e-a,t-o)>=n})}push(e,t,n){let r=null;for(let[i,a]of this.near(e,t)){let[o,s]=T2(e,t,i,a),c=e-o,l=t-s,u=Math.hypot(c,l);u>=n||u===0||(e=o+c/u*n,t=s+l/u*n,r={x:e,z:t,nx:c/u,nz:l/u})}return r}onStreet(e,t){let n=Cx(e,t),r=this.wholeCells.get(n);if(r!==void 0)return r;let[i,...a]=this.ride,o=w2(e,t,i)&&!a.some(n=>w2(e,t,n));return this.brokenCells.has(n)||this.wholeCells.set(n,o),o}insideSolid(e,t){return(this.solidCells.get(Cx(e,t))??[]).some(n=>w2(e,t,n))}near(e,t){return this.edgeCells.get(Cx(e,t))??[]}file(e,t,n){let r=t.map(e=>e[0]),i=t.map(e=>e[1]);for(let t=Math.min(...r)-1;t<Math.max(...r)+1+vx;t+=vx)for(let r=Math.min(...i)-1;r<Math.max(...i)+1+vx;r+=vx){let i=Cx(t,r),a=e.get(i);a?a.includes(n)||a.push(n):e.set(i,[n])}}};function Cx(e,t){return Math.floor(e/vx)*4096+Math.floor(t/vx)}var wx=class{streets;constructor(e){this.streets=e}fromMiddle(e,t){let n={distance:1/0,reach:0};for(let{line:r,reach:i}of this.streets)for(let a=1;a<r.length;a++){let[o,s]=T2(e,t,r[a-1],r[a]),c=Math.hypot(e-o,t-s);c<n.distance&&(n={distance:c,reach:i})}return n}},Tx=.9,Ex=.25,e5=3.2,t5=1.4,n5=.35,r5=8,i5=Math.PI*2/24,a5=1.5,o5=4,s5=.8,c5=.8,l5=1,u5=1,d5=.4,f5=class{count=0;stalled=0;from={x:0,z:0};left=0;pulledBack=!1;open=null;tries=0;last={x:1/0,z:1/0,least:i5};update(e,t,n,r,i){if(r.free(t.x,t.z,.8)&&(this.open={x:t.x,z:t.z}),n.drive>=0)this.pulledBack=!1;else if(!this.pulledBack){if(t.speed>d5)return n;this.pulledBack=!0,this.stalled=0,this.left=_5(t,r)}if(this.pulledBack&&(n={drive:-n.drive,steer:0,run:n.run}),this.left===0){if(Math.hypot(t.x-this.from.x,t.z-this.from.z)>Ex&&(this.from={x:t.x,z:t.z},this.stalled=0),n.drive>0&&(this.stalled+=e),n.drive<=0||this.stalled<Tx||!i&&p5(t,t.heading,r,t5)>=t5)return n;this.stalled=0;let a=Math.hypot(t.x-this.last.x,t.z-this.last.z)<a5;this.tries=a?this.tries+1:1;let o=a?Math.min(Math.PI,this.last.least*o5):i5,s=g5(t,r,o);if(this.last={x:t.x,z:t.z,least:o},(this.tries>l5||s.far<u5&&!i)&&(i||(this.open?Object.assign(t,this.open):t.settle(r)),this.tries=0,s=g5(t,r,i5),this.last={x:t.x,z:t.z,least:Math.abs(s.turn)}),this.left=s.turn,this.left===0)return n;this.count++}let a=Math.sign(this.left)*Math.min(Math.abs(this.left),e5*e);return t.heading+=a,t.speed=0,t.steer=0,t.holdHeading=s5,this.left-=a,null}faceOut(e,t){this.cancel(),this.left=g5(e,t,0).turn,this.count++}cancel(){this.open=null,this.tries=0,this.stalled=0,this.left=0}};function p5(e,t,n,r){for(let i=n5;i<r;i+=n5)if(!n.free(e.x+Math.cos(t)*i,e.z+Math.sin(t)*i,.43))return i;return r}function m5(e,t,n){let r={turn:0,far:0};for(let i of n){let n=p5(e,e.heading+i,t,r5);if(n>=r5)return{turn:i,far:n};n>r.far&&(r={turn:i,far:n})}return r}var h5=Array.from({length:24},(e,t)=>Math.ceil((t+1)/2)*(t%2?-1:1)*i5),g5=(e,t,n)=>m5(e,t,h5.filter(e=>Math.abs(e)>=n-i5/2)),_5=(e,t)=>m5(e,t,h5.toReversed()).turn,v5=1/60,y5=.25,b5={asphalt:0,bay:0,footpath:.11,kerb:.11,granite:.08,setts:.08,friction:.08,planting:.3,grass:.05,cycle:.01,aggregate:.08},x5={setts:2.4,friction:1.9,granite:1.5,aggregate:1.6,footpath:1.4,cycle:.75},S5=8,C5=5,w5=new Set([`footpath`,`kerb`,`grass`]),T5=[[0,0],[.4,0],[-.4,0],[0,.4],[0,-.4]],E5=.45,e7=2,t7={free:()=>!0};function n7({scheme:e,extents:t},n,r){return e.surfaces.find((e,i)=>{let a=t[i];return n<a.minX||n>a.maxX||r<a.minZ||r>a.maxZ?!1:w2(n,r,e.polygon)&&!e.holes.some(e=>w2(n,r,e))})}var r7=class{ground;bike;turnRound=new f5;footways=new Sb;mode=`before`;streets;middle;owed=0;againstMover=!1;setDown={x:1/0,z:1/0};constructor(e){let{start:t}=e.place;this.bike=new w6(t.x,t.z,t.facing*Math.PI/180),this.ground=new Eb(e.site.ground),this.middle=new wx(e.site.streets);let n=t=>({scheme:t,extents:t.surfaces.map(e=>C2(e.polygon)),obstacles:new Sx(e.site,t),...nx(t.traffic,t.ambulances),walkers:rx(t.walks,e.place)});this.streets={before:n(e.schemes.before),after:n(e.schemes.after)};for(let e of Object.values(this.streets))for(let{vehicle:t}of e.calls)t.limits=T3(t.route,t.cruise,(t,n)=>n7(e,t,n)?.material);this.bike.y=this.ground.height(this.bike.x,this.bike.z)}get street(){return this.streets[this.mode]}get dismount(){let{x:e,z:t,onFoot:n,way:r}=this.bike;if(r!==`bike`)return!0;let{dismount:i,crossings:a}=this.street.scheme,o=n=>w2(e,t,n);if(i.some(o))return!0;if(a.some(o))return!1;let s=([n,r])=>this.onPath(e+n,t+r);return n>0?T5.some(s):T5.every(s)}get footpathOnly(){return this.bike.way!==`bike`&&n4(this.bike.way).footpathOnly}onRoad=(e,t)=>((e,t)=>!t&&e!==void 0&&E6.has(e))(this.surfaceAt(e,t)?.material,this.street.scheme.dismount.some(n=>w2(e,t,n)));footing={free:(e,t,n)=>this.street.obstacles.free(e,t,n)&&!gx(e,t,n,this.street.walkers)&&!(this.footpathOnly&&!this.footways.crossing&&this.onRoad(e,t))};settle(){this.turnRound.cancel(),this.footways.crossing=null,this.bike.settle(this.footing)}onPath(e,t){let n=this.surfaceAt(e,t);return n!==void 0&&w5.has(n.material)}setWay(e){Object.assign(this.bike,{way:e,speed:0,steer:0,lean:0,onFoot:0}),this.footways.crossing=null,this.footpathOnly&&this.onRoad(this.bike.x,this.bike.z)&&(this.settle(),this.bike.y=this.ground.height(this.bike.x,this.bike.z)),this.bike.onFoot=Number(this.dismount)}setMode(e){if(e===this.mode)return;this.mode=e;let t=this.ground.height(this.bike.x,this.bike.z);this.settle(),this.bike.y+=this.ground.height(this.bike.x,this.bike.z)-t,this.bike.onFoot=0,this.bike.onFoot=Number(this.dismount),_x(this.bike,this.street.vehicles)}clearOfVehicles={free:(e,t,n)=>this.footing.free(e,t,n)&&!function(e,t){return t.some(t=>Math.hypot(t.x-e.x,t.z-e.z)<d3[t.kind]+2&&lx(t).some(({x:n,z:r,heading:i,half:a})=>{let o=(e.x-n)*Math.cos(i)+(e.z-r)*Math.sin(i),s=(e.z-r)*Math.cos(i)-(e.x-n)*Math.sin(i);return Math.abs(o)<a+d8-hx&&Math.abs(s)<f3[t.kind]+d8-hx}))}({x:e,z:t},this.street.vehicles)};clearAt([e,t]){return this.street.obstacles.free(e,t,l6)}jump(e,t,n){let{bike:r}=this;Object.assign(r,{x:e,z:t,heading:n,speed:0,steer:0,lean:0,onFoot:0}),this.settle(),r.y=this.ground.height(r.x,r.z),r.onFoot=Number(this.dismount),_x(r,this.street.vehicles)}surfaceAt(e,t){return n7(this.street,e,t)}advance(e,t){for(this.owed=Math.min(this.owed+e,y5);this.owed>=v5;)this.owed-=v5,this.tick(v5,t)}depth(e){let t=mx(e,this.street.vehicles,this.street.walkers,this.middle);return t?Math.hypot(t.x-e.x,t.z-e.z):0}sendAmbulances(e){for(let{calls:t}of Object.values(this.streets))for(let n of t)n.wait-=e;let{calls:t,vehicles:n}=this.street;(function(e,t,n){for(let r of e){let{vehicle:e}=r,i=t.indexOf(e);i<0&&r.wait<=0?(n(e),e.speed=e.cruise,t.push(e)):i>=0&&e.distance>e.route.length&&(t.splice(i,1),r.wait=r.every)}})(t,n,e=>fx(e,n));for(let{vehicle:r}of t){if(!n.includes(r))continue;let t=this.surfaceAt(r.x,r.z),i=t?b5[t.material]:0;r.lift=(r.lift??0)+(i-(r.lift??0))*Math.min(1,e*C5)}}tick(e,t){let{obstacles:n,vehicles:r,walkers:i}=this.street,a=this.surfaceAt(this.bike.x,this.bike.z),o=a?b5[a.material]:0,s={x:this.bike.x,z:this.bike.z},c=(a&&x5[a.material])??1;this.bike.roughness+=(c-this.bike.roughness)*Math.min(1,e*S5);let l=this.footways.crossing?this.turnRound.update(e,this.bike,t,t7,!1):this.turnRound.update(e,this.bike,t,this.againstMover?this.clearOfVehicles:this.footing,this.againstMover);l?this.bike.update(e,l,n,this.ground,this.dismount,o):(this.bike.stepOff(e,this.dismount),this.bike.followGround(e,this.ground,o)),px(i,this.bike,this.middle,e,r),function(e,t,n,r){for(let i of e){let a=ux(i,[t,...n]);for(let t of e){let e=ex(i,t);if(t===i)continue;if(e===null){ex(t,i)===null&&(a=Math.min(a,dx(i,t)));continue}let n=e-i.distance;n>0&&(a=Math.min(a,n-d3[i.kind]-d3[t.kind]))}a=Math.min(a,s8(i,e,tx)),i.kind===`ambulance`&&n6(t,i)&&(a=0);let o=Math.min(i.cruise,i.limits?.[Math.max(0,Math.floor(i.distance))]??1/0,Math.max(0,(a-l8)*.9));i.speed+=Math.min(Math.max(o-i.speed,-7*r),1.8*r),i.distance+=i.speed*r,i.distance>i.route.length&&i.kind!==`ambulance`&&fx(i,e),Object.assign(i,i.route.smooth(i.distance,d3[i.kind]*.6))}}(r,this.bike,i,e),this.sendAmbulances(e);let u=r.filter(e=>e.kind===`ambulance`);Object.assign(this.bike,function(e,t,n,r){for(let i of t){if(i.speed>y3)continue;let t=Array.from({length:9},(e,t)=>i.route.at(i.distance+w3+b3*t/8)),a=t=>Math.hypot(e.x-t.x,e.z-t.z),o=t.reduce((e,t)=>a(t)<a(e)?t:e);if(a(o)>=x3)continue;let[s,c]=[Math.sin(o.heading),Math.cos(o.heading)],l=(e.z-o.z)*c-(e.x-o.x)*s,u=l<0?-1:1,d=[u,-u].find(t=>n(e.x-s*(t*x3-l),e.z+c*(t*x3-l)));if(!d)continue;let f={x:e.x-s*d*S3*r,z:e.z+c*d*S3*r};if(n(f.x,f.z))return f}return null}(this.bike,u,(e,t)=>this.clearAt([e,t]),e));let d=mx(this.bike,r,i,this.middle);if(this.againstMover=d!==null&&!gx(this.bike.x,this.bike.z,E5,i),d&&n.free(d.x,d.z,.43)?(this.bike.x=d.x,this.bike.z=d.z,this.bike.speed*=.85):d&&this.depth(s)<Math.hypot(d.x-this.bike.x,d.z-this.bike.z)&&Object.assign(this.bike,s),!this.footpathOnly)return;this.footways.keep(e,this.bike,s,t.steer,this.onRoad,n);let f=t.drive!==0;if(this.footways.unblock(e,this.bike,f,this.onRoad,this.clearOfVehicles),this.footways.hemmedIn(e,this.bike,f)){this.footways.crossing=null;let{x:e,z:t}=this.bike,n=Math.hypot(e-this.setDown.x,t-this.setDown.z)<e7;this.bike.settle(n?{free:(n,r,i)=>Math.hypot(n-e,r-t)>e7&&this.clearOfVehicles.free(n,r,i)}:this.clearOfVehicles,c5),this.setDown={x:this.bike.x,z:this.bike.z},this.bike.y=this.ground.height(this.bike.x,this.bike.z),this.turnRound.faceOut(this.bike,this.clearOfVehicles)}}},i7=`crowd`,a7={skin:0,top:1,bottom:2,hair:3,other:4,phone:5,bag:6,pack:7,scarf:8,hat:9};function o7(e,t){let n=new rs,r=new Uint16Array(e,t.position,t.vertices*4),i=new Float32Array(t.vertices*3);for(let e=0;e<i.length;e++){let n=e%3;i[e]=t.low[n]+r[(e-n)/3*4+n]*15259021896696422e-21*t.size[n]}return n.setAttribute(`position`,new mo(i,3)),n.setAttribute(`normal`,new mo(new Int8Array(e,t.normal,t.vertices*4),4,!0)),n.setAttribute(`uv`,new mo(new Uint16Array(e,t.uv,t.vertices*2),2,!0)),n.setAttribute(`bone`,new mo(new Uint8Array(e,t.bone,t.vertices*4),4)),n.setAttribute(`bind`,new mo(new Uint8Array(e,t.bind,t.vertices*4),4,!0)),n.setIndex(new mo(new Uint16Array(e,t.index,t.indices),1)),n}function s7(e,{bones:t,poses:n,clips:r,held:[i,a],strides:o},s){let c=s*r.length,l=new el(new Uint16Array(e,n,t*12*c),t*3,c,ae,j);return l.needsUpdate=!0,{poses:l,clips:r,strides:o,held:{bone:i,at:new H(...a)}}}async function c7(){let[e,t]=await Promise.all([mu(`${i7}/people.json`),hu(`${i7}/people.bin`)]),n=new sm,r=async e=>{let t=await sc(()=>n.loadAsync(`${i7}/${e}.webp`));return t.flipY=!1,t.anisotropy=4,t},i=new Map(Object.entries(e.rigs).map(([n,r])=>[n,s7(t,r,e.frames)]));return{figures:await Promise.all(e.figures.map(async({name:e,kind:n,rig:a,levels:o,colours:s,gains:c,skin:l})=>{let[u,d]=await Promise.all([r(e),r(`${e}-dye`)]);u.colorSpace=Et;let f=i.get(a);if(!f)throw Error(`No moves for ${e}`);return{name:e,kind:n,near:o7(t,o.near),far:o7(t,o.far),moves:f,picture:u,dye:d,colours:s,gains:c,skin:l}})),frames:e.frames}}function l7(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`);if(!r)throw Error(`This browser cannot draw 2D canvases`);return r}var u7=([e,t,n],r=1)=>`rgb(${e*r|0},${t*r|0},${n*r|0})`;function d7(e,t,n){let{width:r,height:i}=e.canvas,a=e.getImageData(0,0,r,i);for(let e=0;e<a.data.length;e+=4){let r=(n()-.5)*t;for(let t=0;t<3;t++)a.data[e+t]+=r}e.putImageData(a,0,0)}function f7(e,t,n,r,i,a,o){let s=Z(t*31+n),c=l7(e,e);c.fillStyle=u7(i),c.fillRect(0,0,e,e);let l=e/t,u=e/n,d=Math.max(1,e/256);for(let i=0;i<n;i++){let n=o&&i%2?l/2:0;for(let o=0;o<t;o++){c.fillStyle=u7(r,1-a/2+s()*a);let t=o*l+n;c.fillRect(t+d/2,i*u+d/2,l-d,u-d),t+l>e&&c.fillRect(t-e+d/2,i*u+d/2,l-d,u-d)}}return d7(c,16,s),c}function p7(e,t,n){let r=l7(e,e);return r.fillStyle=u7(t),r.fillRect(0,0,e,e),d7(r,n,Z(e+t[0])),r}var m7=e=>f7(512,10,30,e,[186,176,162],.3,!0),h7=e=>p7(256,e,12),g7={asphalt:()=>({image:p7(256,[98,99,101],34),metres:1.6}),bay:()=>({image:p7(256,[108,107,106],34),metres:1.6}),footpath:()=>({image:f7(512,4,6,[164,161,154],[124,121,116],.03,!0),metres:2.4,slabs:{across:4,down:6,variation:.2}}),kerb:()=>({image:f7(256,1,1,[172,170,165],[128,126,122],0,!1),metres:.9}),granite:()=>({image:f7(512,4,8,[178,168,150],[134,127,115],.03,!0),metres:2.4,slabs:{across:4,down:8,variation:.2}}),setts:()=>({image:f7(512,10,10,[96,97,99],[66,66,67],.22,!1),metres:1}),friction:()=>({image:p7(256,[168,142,104],40),metres:1.6}),planting:()=>({image:p7(256,[84,82,60],50),metres:1.2}),grass:()=>({image:p7(256,[104,118,78],44),metres:1.8}),cycle:()=>({image:p7(256,[150,84,74],26),metres:1.6}),aggregate:()=>({image:p7(256,[150,146,138],60),metres:1.4})};function _7(e,t){let n=new ru(e.canvas);return n.wrapS=n.wrapT=h,n.colorSpace=Et,n.anisotropy=t,n}var v7=matchMedia(`(pointer: coarse)`).matches;function y7(e){if(!v7)return e;let{width:t,height:n}=e.canvas,r=l7(Math.round(t/2),Math.round(n/2));return r.imageSmoothingQuality=`high`,r.drawImage(e.canvas,0,0,r.canvas.width,r.canvas.height),b7(e.canvas),r}function b7(e){e.width=e.height=0}var x7=new Float32Array;function S7(e,t,n,r=0){let i=new Set;t.traverse(t=>{if(t instanceof q){{let e=t.geometry;e.boundingSphere||e.computeBoundingSphere();for(let t of[...Object.values(e.attributes),e.index])!(t instanceof mo)||t instanceof tl||t.usage!==35044||t.onUpload(()=>{t.array=x7})}for(let a of[t.material].flat())for(let t of Object.values(a)){if(!(t instanceof ru)||n.has(t))continue;let a=t.image;Math.max(a.width,a.height)<=r||(e.initTexture(t),n.add(t),i.add(a))}}}),i.forEach(b7)}var Q=(e,t)=>e[Math.floor(t()*e.length)],C7=class{g;wall;density;constructor(e,t,n){this.g=e,this.wall=t,this.density=n}box(e,t,n,r,i){this.g.fillStyle=i,this.g.fillRect(e*this.density,(this.wall-t-r)*this.density,n*this.density,r*this.density)}fade(e,t,n,r){let i=this.g.createLinearGradient(0,(this.wall-e)*this.density,0,(this.wall-t)*this.density);return i.addColorStop(0,n),i.addColorStop(1,r),i}round(e,t,n,r){this.g.fillStyle=r,this.g.beginPath(),this.g.arc(e*this.density,(this.wall-t)*this.density,n*this.density,0,Math.PI*2),this.g.fill()}},w7=`Avenir Next, Segoe UI, Roboto, sans-serif`,T7=`Arial Rounded MT Bold, Avenir Next, Roboto, sans-serif`,E7=`Georgia, Noto Serif, serif`,e9=[[/penneys/i,{sign:`PENNEYS`,paint:[0,143,190],lettering:`#ffffff`,face:T7,weight:700}],[/shaws/i,{sign:`SHAWS`,tagline:`Almost Nationwide`,paint:[28,32,44],lettering:`#ffffff`,face:w7,weight:600}],[/grene/i,{sign:`SØSTRENE GRENE`,paint:[35,42,34],lettering:`#f6f1e7`,face:E7,weight:400}],[/oxfam/i,{sign:`Oxfam`,paint:[68,132,26],lettering:`#ffffff`,face:T7,weight:700}],[/vision ireland/i,{sign:`Vision Ireland`,paint:[20,34,74],lettering:`#f28c28`,face:w7,weight:700}],[/^ebs/i,{sign:`EBS`,paint:[200,32,36],lettering:`#ffffff`,face:w7,weight:800}],[/^cex/i,{sign:`CeX`,paint:[179,32,42],lettering:`#ffffff`,face:w7,weight:900}],[/regatta/i,{sign:`REGATTA`,tagline:`Great Outdoors`,paint:[24,24,26],lettering:`#ffffff`,face:w7,weight:800}],[/^3 store/i,{sign:`3`,tagline:`Three`,paint:[26,26,28],lettering:`#ffffff`,face:w7,weight:800}],[/cancer/i,{sign:`Irish Cancer Society`,paint:[75,42,123],lettering:`#ffffff`,face:w7,weight:600}],[/horan/i,{sign:`Horan's Health Store`,paint:[44,92,58],lettering:`#ffffff`,face:E7,weight:600}]],t9=(e=``)=>e9.find(([t])=>t.test(e))?.[1],n9=[`#a8524a`,`#cdb88a`,`#4f7a8c`,`#e6e0d2`,`#6f8a57`,`#3f4a5c`,`#b9875a`,`#a9a4a0`,`#7c5a78`,`#dcd0c0`],r9=[`#2f3440`,`#5b6470`,`#8d5a50`,`#d5cbb8`,`#6a7358`,`#b8a79a`,`#3c5468`,`#e4ded4`,`#77604e`,`#1f2225`],i9=[`#f2d8a8`,`#eed4ae`,`#e2d6b0`,`#edc698`],a9={apart:1.25,high:2.28,glow:.62},o9=[`#f1efe9`,`#dfe8ea`,`#cfe0d6`,`#e9dccb`,`#b9ccd6`];function s9({left:e,width:t},n,r){let i=Math.max(1,Math.floor((t-.3)/n));for(let n=0;n<i;n++)r(e+t*(n+.5)/i)}var c9={clothes:(e,t,n)=>{s9(t,1.9,t=>{e.box(t-.7,1.82,1.4,.025,`#6a645c`);for(let r=t-.66;r<t+.6;r+=.07)e.box(r,1.1+n()*.15,.06,.7,Q(r9,n))}),e.box(t.left,.55,t.width,.06,`#e2dccf`),s9(t,1.25,t=>function(e,t,n){let[r,i]=[Q(r9,n),Q(r9,n)],a=n()<.4;for(let n of[-.075,.075])e.box(t+n-.045,.6,.09,.8,a?`#cfc4b6`:i);a&&e.box(t-.16,1.02,.32,.42,i),e.box(t-.15,1.38,.3,.52,r);for(let n of[-1,1])e.box(t+n*.19-.04,1.32,.08,.54,r);e.box(t-.03,1.88,.06,.09,`#cfc4b6`),e.round(t,2.03,.085,`#cfc4b6`)}(e,t,n))},books:(e,t,n)=>{s9(t,1.3,t=>{e.box(t-.55,.6,1.1,1.75,`#7d6a55`);for(let r=.95;r<2.2;r+=.32)for(let i=t-.5;i<t+.45;i+=.05)n()<.9&&e.box(i,r,.045,.17+n()*.08,Q(n9,n))}),e.box(t.left,.55,t.width,.35,`#8f7a62`),s9(t,.42,t=>e.box(t-.1,.9,.2,.28,Q(n9,n)))},chemist:(e,t,n)=>{s9(t,1.5,t=>{e.box(t-.68,.6,1.36,1.6,`#eceeec`);for(let r=.75;r<2;r+=.36){e.box(t-.64,r-.03,1.28,.025,`#b9c0c0`);for(let i=t-.62;i<t+.55;i+=.11)n()<.8&&e.box(i,r,.085,.1+n()*.12,Q(o9,n))}e.box(t-.68,2.2,1.36,.14,`#4f8a74`)})},groceries:(e,t,n)=>{for(let r=.95;r<2.1;r+=.4){e.box(t.left,r-.04,t.width,.04,`#8c8a84`);for(let i=t.left+.05;i<t.left+t.width-.3;){let[t,a,o]=[Q(n9,n),.25+n()*.4,.13+n()*.17];for(let n=i;n<i+a;n+=.085)e.box(n,r,.075,o,t);i+=a+.05}}},homeware:(e,t,n)=>{s9(t,1.6,t=>{e.box(t-.6,.6,1.2,.42,Q(r9,n)),e.box(t-.6,1,1.2,.3,Q(r9,n));for(let r of[-.35,.05])e.box(t+r,.98,.28,.24,Q(n9,n));e.box(t+.62,.6,.02,1.2,`#4a4540`),e.box(t+.5,1.75,.26,.24,`#f3e2bd`),e.box(t-.45,1.6,.6,.45,`#e9e4d8`),e.box(t-.4,1.65,.5,.35,Q(n9,n))})},cafe:(e,t,n)=>{e.box(t.left,.55,t.width,.6,`#7a5f47`),e.box(t.left+t.width*.55,.6,t.width*.42,.75,`#4a3b30`),e.box(t.left+t.width*.55,1.33,t.width*.42,.05,`#c59b6a`),e.box(t.left+t.width*.6,1.62,t.width*.32,.6,`#33342f`);for(let r=0;r<5;r++)e.box(t.left+t.width*.62,1.7+r*.1,t.width*(.1+n()*.17),.02,`#c9c4b6`);s9(t,1.35,t=>{for(let n of[-.42,.42])e.box(t+n-.17,1,.34,.045,`#54402f`),e.box(t+n-.17,1.04,.035,.42,`#54402f`),e.box(t+n+.135,1.04,.035,.42,`#54402f`),e.box(t+n-.17,1.4,.34,.07,`#54402f`);e.box(t-.34,1.22,.68,.045,`#c59b6a`),e.round(t-.1,1.3,.04,`#f0ece2`),e.box(t-.006,2.2,.012,.42,`#2a2826`),e.round(t,2.15,.1,`#ffe6b4`)})},jewels:(e,t,n)=>{e.box(t.left,.55,t.width,1.05,`#2f3a48`);for(let[r,i]of[[.36,.72],[.36,1.12]])s9(t,r,t=>{e.box(t-.09,i,.18,.22,Q(o9,n)),e.round(t,i+.11,.035,n()<.5?`#d9b65c`:`#c7ced4`)});e.box(t.left,1.6,t.width,.04,`#d9cba4`)},office:(e,t)=>{e.box(t.left,.55,t.width,1.3,`#cdd4d6`),e.box(t.left,1.2,t.width,.08,`#8fa3ad`)}},l9=[[/jewel/i,`jewels`],[/caf|gourmet|italia|frèd|pizza|kyoto|darboven/i,`cafe`],[/pharmacy|health|optician|smiles|salon|barber|vetcare/i,`chemist`],[/book|press|discs|cex/i,`books`],[/casino|ebs/i,`office`],[/penneys|shaws|regatta|oxfam|vision ireland|amora|truly|b fab|cancer/i,`clothes`],[/home|carpet|glass|grene|hardware/i,`homeware`],[/mart|store|xl|zbój/i,`groceries`]],u9=[`clothes`,`homeware`,`groceries`,`office`],d9=({kind:e,name:t=``},n)=>e??l9.find(([e])=>e.test(t))?.[1]??Q(u9,n),f9=3.5,p9={bottom:2.75,top:3.35},m9=.28,h9=[[66,78,86],[92,106,90],[124,62,56],[58,72,108],[150,146,134],[84,78,72],[206,200,184],[70,104,104],[176,164,138],[48,50,54]],g9=[`#d9d4c6`,`#b5483f`,`#e8e4da`,`#3f5a78`,`#d8b85a`],_9=.55,v9=2.62,y9=1,b9=`#f0ece2`,x9=`#26292b`,S9=e=>t9(e.name)?.paint??Q(h9,Z(e.id*13));function C9(e,{sign:t,tagline:n,lettering:r,face:i,weight:a},o){let{g:s,density:c,wall:l}=e;s.fillStyle=r,s.textAlign=`center`,s.textBaseline=`middle`;let u=(e,t,n,r)=>{s.font=`${r} ${t*c}px ${i}`;let a=Math.min(1,(o-.8)*c/s.measureText(e).width);s.font=`${r} ${t*c*a}px ${i}`,s.fillText(e,o/2*c,(l-n)*c)},d=(p9.top+p9.bottom)/2;u(t,n?.38:.46,n?d+.08:d,a),n&&u(n,.13,p9.bottom+.11,500)}function w9(e,t,n){let r=S9(t);e.box(0,p9.bottom,n,p9.top-p9.bottom,u7(r)),e.box(.1,p9.bottom+.05,n-.2,.015,u7(r,1.25)),e.box(.1,p9.top-.07,n-.2,.015,u7(r,1.25));let i=t9(t.name);i?C9(e,i,n):t.name&&function(e,t,n,r,i){let{g:a,density:o,wall:s}=e,c=[`Georgia, serif`,`Avenir Next, Segoe UI, Roboto, sans-serif`,`Gill Sans, Trebuchet MS, Roboto, sans-serif`][i%3];a.fillStyle=n[0]+n[1]>260?x9:b9,a.textAlign=`center`,a.textBaseline=`middle`;let l=.36*o;a.font=`600 ${l}px ${c}`;let u=(r-1.2)*o;l*=Math.min(1,u/a.measureText(t).width),a.font=`600 ${l}px ${c}`,a.fillText(t,r/2*o,(s-(p9.top+p9.bottom)/2)*o)}(e,t.name,r,n,t.id)}var T9=[{colour:[158,104,84],brick:!0},{colour:[146,98,80],brick:!0},{colour:[172,132,106],brick:!0},{colour:[214,208,194],brick:!1},{colour:[196,198,196],brick:!1},{colour:[222,212,186],brick:!1},{colour:[184,194,196],brick:!1}],E9=`#eceae3`,eS=[`#d9d3c6`,`#c9c2b2`,`#e4e0d6`,`#a9a294`],tS=2.25,nS=new Map;function rS(e){let t=nS.get(e)??(e.brick?m7(e.colour):h7(e.colour));return nS.set(e,t),t}var iS=e=>Q(T9,Z(e.id*7));function aS(e,t,n,r){let i=e=>e*72,a=rS(t).canvas,o=e.createPattern(a,`repeat`);if(!o)throw Error(`Could not draw the wall finish`);let s=i(tS)/a.width;e.save(),e.scale(s,s),e.fillStyle=o,e.fillRect(0,0,i(n)/s,i(r)/s),e.restore()}function oS(e,t,n,r){let i=Z(t.id),a=iS(t),o=e=>e*72;aS(e,a,n,r),sS(e,o(n),o(r),i);let s=Math.max(t.levels??2,1),c=(r-f9-.5)/Math.max(s-1,1),l=Math.max(1,Math.round(n/2.4));for(let t=1;t<s;t++){let s=f9+.3+c*(t-1)+c*.12,u=Math.min(c*.68,1.8);for(let t=0;t<l;t++)cS(e,o((t+.5)/l*n-.52),o(r-s-u),o(1.04),o(u),a.brick,i)}{let i=Z(t.id*3+1),a=new C7(e,r,72),o=S9(t);a.box(0,0,n,f9,u7(o,.92)),function(e,t,n,r){let{left:i,width:a,top:o}=n;e.box(i,.1,a,o-.1,e.fade(.3,o,`#b8935f`,Q(i9,r))),e.box(i,.1,a,.5,`#6a5a4a`),c9[d9(t,r)](e,n,r),e.box(i,.1,a,o-.1,`rgba(255,190,110,0.1)`),s9(n,a9.apart,t=>function(e,t){for(let n of[1,.66,.36])e.round(t,a9.high,a9.glow*n,`rgba(255,228,160,0.24)`);e.box(t-.006,a9.high,.012,.5,`#2a2826`),e.box(t-.13,a9.high,.26,.09,`#33302c`),e.round(t,a9.high-.02,.06,`#fff3d0`)}(e,t))}(a,t,{left:m9,width:n-m9*2,top:v9},i),function(e,t,n){let{g:r,density:i,wall:a}=e,[o,s]=[m9,t-m9*2];e.box(o,.1,s,2.52,`rgba(58,60,62,0.14)`),e.box(o,1.5,s,1.12,e.fade(1.5,v9,`rgba(196,208,216,0)`,`rgba(206,212,214,0.2)`)),r.fillStyle=`rgba(210,220,226,0.09)`;for(let e=o+n();e<o+s-1;e+=1.6+n()*2){let t=[e,e+.5,e+.15,e-.35].map(e=>e*i),[n,o]=[(a-.55)*i,(a-v9)*i];r.beginPath(),r.moveTo(t[0],o),r.lineTo(t[1],o),r.lineTo(t[2],n),r.lineTo(t[3],n),r.fill()}}(a,n,i);let s=n-m9*2,c=Math.max(2,Math.round(s/1.7)),l=i()<.5?0:c-1,u=s/c,d=m9+l*u+(u-y9)/2;a.box(m9,0,s,_9,u7(o,.8));for(let e=0;e<c;e++){let t=m9+e*u;a.box(t+.12,.12,u-.24,.32,u7(o,.92)),a.box(t+.12,.43,u-.24,.015,u7(o,1.2)),i()<.4&&a.box(t+.2+i()*.4,.75+i()*.8,.3,.42,Q(g9,i))}for(let e=0;e<=c;e++)a.box(m9+e*u-.035,_9,.07,2.0700000000000003,u7(o,1.05));a.box(m9,2.12,s,.05,u7(o,1.05)),a.box(d-.09,0,1.18,v9,u7(o,.62)),a.box(d,.02,y9,2.08,u7(o,1.08)),a.box(d+.13,.3,.74,1.65,a.fade(.3,1.95,`#a8865c`,`#ecd2a2`)),a.box(d+.05,2.18,.9,.38,`#7f878d`),a.box(d+.05,.9,.035,.35,`#c9c5ba`),i()<.6&&a.box(d+.36,1.35,.28,.16,`#e9e5da`),w9(a,t,n)}}function sS(e,t,n,r){for(let i=0;i<t*n/3e4;i++){let[i,a,o]=[r()*t,r()*n,40+r()*110],s=e.createRadialGradient(i,a,0,i,a,o);s.addColorStop(0,`rgba(50,48,42,${.03+r()*.06})`),s.addColorStop(1,`rgba(50,48,42,0)`),e.fillStyle=s,e.fillRect(i-o,a-o,o*2,o*2)}let i=e.createLinearGradient(0,0,0,72);i.addColorStop(0,`rgba(40,40,36,0.28)`),i.addColorStop(1,`rgba(40,40,36,0)`),e.fillStyle=i,e.fillRect(0,0,t,72)}function cS(e,t,n,r,i,a,o){e.fillStyle=a?`rgba(92,58,48,0.85)`:`rgba(255,255,255,0.35)`,e.fillRect(t-7,n-14,r+14,14),e.fillStyle=`rgba(30,28,26,0.5)`,e.fillRect(t-2,n-2,r+4,i+2);let s=e.createLinearGradient(t,n,t+r*.4,n+i);if(s.addColorStop(0,`#9aa7b0`),s.addColorStop(.45,`#66727b`),s.addColorStop(1,`#454e55`),e.fillStyle=s,e.fillRect(t,n,r,i),o()<.7){let a=r*(.12+o()*.16);e.globalAlpha=.6,e.fillStyle=Q(eS,o),e.fillRect(t,n,a,i),e.fillRect(t+r-a,n,a,i),o()<.4&&e.fillRect(t,n,r,i*.35),e.globalAlpha=1}e.strokeStyle=E9,e.lineWidth=5,e.strokeRect(t+2.5,n+2.5,r-5,i-5),e.fillStyle=E9,e.fillRect(t,n+i/2-3,r,6),e.fillRect(t+r/2-1,n,2,i),e.fillStyle=`rgba(20,20,20,0.4)`,e.fillRect(t+5,n+5,r-10,5),e.fillRect(t+5,n+i/2+3,r-10,3),e.fillStyle=`#c4c0b5`,e.fillRect(t-8,n+i,r+16,8),e.fillStyle=`rgba(30,28,26,0.3)`,e.fillRect(t-6,n+i+8,r+12,4)}var lS=0xdfe3e6,uS=0xb7c0c8,dS={sky:0xe6ebf0,ground:0xa8a49c,ambient:2.25,sun:.8,fogNear:90,fogFar:380},fS=9409945,pS=3093559,mS=0x9a7850,hS=0xa9a69f,gS=0xa3a29d,_S=5001559,vS=[9146773,3095114,0xbfc1bf,2303530,7152676,5924722,4020856,5659728],yS=[8227680,7570007,9016426],bS=6971218,xS=[6714447,8027994,5596735,9078112],SS={width:5.5,height:7},CS=T9.length,wS=4,TS=wS,ES=[`#7a2f2c`,`#2f4a63`,`#33513f`,`#262829`,`#c9a13f`,`#5a3f5e`,`#e6e2d8`],eC={x:.55,width:.95,height:2.1},tC=[.85,4.1];function nC(e,t,n,r){let i=Z(n),a=new C7(e,SS.height,72),o=e=>e*72;aS(e,t,SS.width,SS.height),sS(e,o(SS.width),o(SS.height),i),a.box(0,0,SS.width,.35,t.brick?`#8d8980`:`rgba(70,70,68,0.45)`);let[s,c]=tC,l=(n,r,a,s)=>cS(e,o(n),o(SS.height-r-s),o(a),o(s),t.brick,i);if(r){l(2.3,s,.9,1.4),l(2.3,c,.9,1.4);return}let u=t.brick?`#d8d3c6`:`#eceae3`;a.box(eC.x-.16,0,eC.width+.32,eC.height+.75,u),a.box(eC.x,eC.height+.08,eC.width,.5,`#66727b`),a.box(eC.x,.12,eC.width,eC.height-.12,Q(ES,i));for(let[e,t,n]of[[.12,.35,.6],[.53,.35,.6],[.12,1.15,.75],[.53,1.15,.75]])a.box(eC.x+e,t,.3,n,`rgba(0,0,0,0.16)`),a.box(eC.x+e+.03,t+.03,.24,n-.06,`rgba(255,255,255,0.07)`);a.box(eC.x+.38,1.02,.2,.05,`#c8b98a`),a.box(eC.x-.16,0,eC.width+.32,.12,`#a5a29a`),l(2.75,s,1.45,1.75),l(eC.x-.02,c,1,1.6),l(2.98,c,1,1.6),a.box(5.28,0,.09,SS.height,`#3c4044`)}function rC(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new rs;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=iC(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=iC(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function iC(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?A:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new mo(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var aC=new Float64Array(1),oC=new Int32Array(aC.buffer);function sC(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),g=new Uint32Array(a),_=new Uint32Array(o),v=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)aC[0]=u[e+t],n^=oC[0]^oC[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){g[v]=t,r=v++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}_[e]=r}let y=g.subarray(0,v),b=new Map,x=e.clone();for(let t in e.attributes)x.setAttribute(t,cC(e.attributes[t],y,b));for(let t in e.morphAttributes)x.morphAttributes[t]=e.morphAttributes[t].map(e=>cC(e,y,b));return x.setIndex(v>65535?new go(_.buffer,1):new ho(_,1)),x}function cC(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}function lC(e,t){let n=e.index?e.toNonIndexed():e,{r,g:i,b:a}=new G(t),o=n.getAttribute(`position`).count,s=new Float32Array(o*3);for(let e=0;e<o;e++)s.set([r,i,a],e*3);return n.setAttribute(`color`,new mo(s,3)),n.deleteAttribute(`uv`),n}function uC(e,t,n,r,i,a,o){return lC(new su(e,t,n).translate(r,i+t/2,a),o)}function dC(e,t,n,r,i,a,o=10){return lC(new lu(e,e,t,o).translate(n,r+t/2,i),a)}function fC(e){return e.length?rC(e):new rs().setAttribute(`position`,new K([],3))}var pC=new ap({vertexColors:!0}),mC=new Ci;function hC(e,t,{x:n,y:r,z:i,turn:a=0,scale:o=1}){mC.position.set(n,r,i),mC.rotation.set(0,a,0),typeof o==`number`?mC.scale.setScalar(o):mC.scale.set(...o),mC.updateMatrix(),e.setMatrixAt(t,mC.matrix)}var gC=120;function _C(e){let t=new Map;for(let n of e){let e=`${Math.floor(n.x/gC)},${Math.floor(n.z/gC)}`;t.set(e,[...t.get(e)??[],n])}return[...t.values()]}function vC(e,t,n){let r=new ll(e,t,n.length);return n.forEach((e,t)=>hC(r,t,e)),r.computeBoundingSphere(),r}var yC=.62,bC=3.4,xC=.25,SC=5.5,CC=9,wC=.3,TC=.8,EC=2.6,ew=[_S,5659488,6117976,7034960],tw=[0xb9b2a6,0xa79a8d,0xc4bfb4,0xa58f82],nw=8215116,rw=0xa2694f,iw=e=>e.roof?Math.max(EC,e.height-TC):e.height;function aw(e,t,n){if(!e.roof)return[];let[r,i,a,o,s]=e.roof,c=Z(e.id),l=Math.min(o/2*yC,bC),u=function(e,t,n,r,i){let[a,o]=[e/2,t/2],s=o+xC,c=n/o*-.25,l=e=>[[-a,c,e*s],[a,c,e*s],[a,n,0],[-a,c,e*s],[a,n,0],[-a,n,0]],u=(e,t)=>{let n=new rs;return n.setAttribute(`position`,new K(e.flat(),3)),n.computeVertexNormals(),lC(n,t)};return[u([...l(1),...l(-1).reverse()],r),u([[-a,0,-o],[-a,0,o],[-a,n,0],[a,0,o],[a,0,-o],[a,n,0]],i),...[-1,1].map(e=>lC(new su(.1,wC,t).translate(e*(a-.05),-.15,0),i))]}(a,o,l,Q(ew,c),Q(tw,c));return n&&u.push(...function(e,t){let n=e>CC?Math.round(e/SC):1;return Array.from({length:n},(t,r)=>((r+1)/n-.5)*e-.35).flatMap(e=>[lC(new su(.6,1.9,1.1).translate(e,t+.15,0),nw),...[-.3,.3].map(n=>lC(new lu(.1,.12,.35,6).translate(e,t+1.25,n),rw))])}(a,l)),u.map(n=>n.rotateY(-s).translate(r,t+iw(e),i))}var ow=2048,sw=4,cw=7301988,lw=1,uw=.6,dw=.5;function fw(e,t,n=`fronts`){return e.flatMap(e=>(e[n]??[]).map(([n,r,i,a],o)=>{let s=Math.hypot(i-n,a-r),c=t.height((n+i)/2,(r+a)/2)+b5.footpath,l=new W().makeRotationY(-Math.atan2(a-r,i-n)).setPosition((n+i)/2,c,(r+a)/2);return{building:e,slot:`${e.id}-${o}`,front:[n,r,i,a],width:s,height:iw(e),foot:c,matrix:l}}))}function pw(){let e=l7(ow,ow),t=new ru(e.canvas);return t.colorSpace=Et,{context:e,texture:t,positions:[],uvs:[]}}function mw(e,t,n,r,i,a){let o=new Image;o.onload=()=>{e.context.drawImage(o,n,r,i,a),e.texture.needsUpdate=!0},o.onerror=()=>console.error(`Facade photo missing: public/photos/${t}`),o.src=`photos/${t}`}function hw(e,t){let n=new Map(t.filter(e=>e.photo).map(e=>[e.slot,e.photo])),r=[pw()],i=0,a=0,o=0;for(let t of[...e].sort((e,t)=>Number(!!e.building.use)-Number(!!t.building.use)||t.height-e.height)){let e=72*(v7?dw:t.building.use?uw:1),s=Math.min(Math.round(t.width*e),ow),c=Math.round(t.height*e);i+s>ow&&(i=0,a+=o+sw,o=0),a+c>ow&&(r.push(pw()),i=a=o=0);let l=r[r.length-1],{context:u}=l;u.save(),u.beginPath(),u.rect(i,a,s,c),u.clip(),u.translate(i,a),u.scale(s/(t.width*72),c/(t.height*72)),oS(u,t.building,t.width,t.height),u.restore();let d=n.get(t.slot);d&&mw(l,d,i,a,s,c);for(let[e,n]of[[-.5,1],[-.5,0],[.5,0],[-.5,1],[.5,0],[.5,1]]){let r=new H(e*t.width,n*t.height,.03).applyMatrix4(t.matrix);l.positions.push(r.x,r.y,r.z),l.uvs.push((i+(e+.5)*s)/ow,1-(a+(1-n)*c)/ow)}i+=s+sw,o=Math.max(o,c)}return r}function gw({width:e,building:t},n){let r=[n(.12,.26,p9.top+.06,9407363),n(.05,.1,p9.bottom,5591887)],i=new G().setRGB(...S9(t).map(e=>e/255),Et).getHex();r.push(lC(new su(e,.8,.1).translate(0,-.38,0),cw));for(let t of[-1,1]){let n=t*(e/2-m9/2);r.push(lC(new su(m9-.02,p9.bottom,.12).translate(n,p9.bottom/2,.08),i),lC(new su(m9-.02,.6,.2).translate(n,(p9.bottom+p9.top)/2,.12),i))}return r}function _w(e){let{width:t,height:n,matrix:r,building:i}=e,a=(e,n,r,i)=>lC(new su(t,e,n).translate(0,r,n/2),i),o=[a(.16,.14,n-.08,0xaaa69c)];return i.use!==`house`&&o.push(...gw(e,a)),[...o,...vw(e)].map(e=>e.applyMatrix4(r))}function vw({width:e,height:t,building:n}){return!n.roof&&e>4&&e<14&&(n.levels??0)>1?[lC(new pf(new cd([new V(0,0),new V(3.4,2.1),new V(6.8,0)]),{depth:e,bevelEnabled:!1}).rotateY(Math.PI/2).translate(-e/2,t,0),_S),lC(new su(.6,1.5,1.3).translate(e/2-.4,t+2.4,-3.4),8215116)]:[]}function yw(e,t,n=1){let r=e.index?e.toNonIndexed():e,[i,a]=[r.getAttribute(`position`),r.getAttribute(`normal`)],o=new G(t),s=new Float32Array(i.count*3),c=new Float32Array(i.count*2);for(let e=0;e<i.count;e++){let[t,r,l]=[i.getX(e),i.getY(e),i.getZ(e)],[u,d]=[Math.abs(a.getX(e)),Math.abs(a.getY(e))],[f,p]=d>.7?[t,l]:u>.7?[l,r]:[t,r];c.set([f/n,p/n],e*2),s.set([o.r,o.g,o.b],e*3)}return r.setAttribute(`uv`,new mo(c,2)),r.setAttribute(`color`,new mo(s,3)),r}var bw=class{byLook=new Map;add(e,t,...n){let r=this.byLook.get(e)??[];for(let e of n)r.push(e.applyMatrix4(t));this.byLook.set(e,r)}group(){let e=new wi;for(let[t,n]of this.byLook){let r=new q(rC(n),t);t.transparent&&(r.renderOrder=1),e.add(r)}return e}},xw=new su(1,1,1).toNonIndexed(),Sw=xw.getAttribute(`position`).array,Cw=xw.getAttribute(`normal`).array;function $(e,t,n,r,i,a,o,s=1){let c=new G(o),l=Sw.length/3,[u,d,f]=[new Float32Array(l*3),new Float32Array(l*2),new Float32Array(l*3)];for(let o=0,p=0;o<l;o++,p+=3){let[l,m,h]=[r+Sw[p]*e,i+(Sw[p+1]+.5)*t,a+(Sw[p+2]-.5)*n];u[p]=l,u[p+1]=m,u[p+2]=h,d[o*2]=(Cw[p]?h:l)/s,d[o*2+1]=(Cw[p+1]?h:m)/s,f[p]=c.r,f[p+1]=c.g,f[p+2]=c.b}let p=new rs;return p.setAttribute(`position`,new mo(u,3)),p.setAttribute(`normal`,new mo(Cw.slice(),3)),p.setAttribute(`uv`,new mo(d,2)),p.setAttribute(`color`,new mo(f,3)),p}var ww=(e,t,n,r,i,a=0xffffff)=>yw(new gf(e,t).translate(n,r+t/2,i),a);function Tw(e,t,n,r,i,a,o,s){return[$(n,t,r,i+n/2,a,o,s),$(n,t,r,i+e-n/2,a,o,s),$(e-n*2,n,r,i+e/2,a,o,s),$(e-n*2,n,r,i+e/2,a+t-n,o,s)]}var Ew=[3093568,5989488,9263696,0xd5cbb8,6976344,0xb8a79a,3953768,0xe4ded4,7823438,2040357,0x9b3b3b,0xc9a35a],eT=[0xa8524a,0xcdb88a,5208716,0xe6e0d2,7309911,4147804,0xb9875a,0xa9a4a0,8149624,0xdcd0c0],tT=[0xf1efe9,0xdfe8ea,0xcfe0d6,0xe9dccb,0xb9ccd6],[nT,rT,iT,aT,oT]=[0x9a9da0,0xa98a63,6112818,0xe9e7e1,2895667],sT=.1,cT=.45;function lT({from:e,to:t},n,r){let i=Math.max(1,Math.floor((t-e)/n));return Array.from({length:i},(n,a)=>r(e+(t-e)*(a+.5)/i)).flat()}var uT=({left:e,right:t})=>({from:e+cT,to:t-cT});function dT({wide:e,high:t,shelves:n,wood:r,colours:i,thing:[a,o]},s,c,l){let u=t/n,d=[$(e,t,.03,s,sT,c-.32,r),...[-1,1].map(n=>$(.04,t+.04,.35,s+n*e/2,sT,c,r))];for(let t=0;t<=n;t++)d.push($(e,.03,.34,s,sT+t*u,c,r));for(let t=0;t<n;t++)for(let n=s-e/2+a;n<s+e/2-a/2;){let[r,f,p]=[Q(i,l),1+Math.floor(l()*4),u*o*(.7+l()*.3)];for(let i=0;i<f&&n<s+e/2-a/2;i++,n+=a*1.12)d.push($(a,p,.2,n,.13+t*u,c-.05,r));l()<.2&&(n+=a)}return d}var fT={clothes:(e,t)=>{let{from:n,to:r,deep:i}=e,a=[...lT(uT(e),1.5,e=>dT({wide:1.4,high:2,shelves:5,wood:rT,colours:Ew,thing:[.26,.5]},e,-i+.4,t)),$(r-n,.09,.95,(n+r)/2,.42,-.12,0xcfc7b8),$(r-n,.36,.03,(n+r)/2,sT,-1.05,9406329)];for(let e=n+.2;e+1.3<r;e+=1.75){let[n,r]=[-1.3-t()*.7,1.55+t()*.15];a.push($(1.35,.025,.025,e+.65,r,n,nT),...[0,1.3].map(t=>$(.025,r-.1,.025,e+t,sT,n,nT)));let i=Q(Ew,t);for(let o=e+.06;o<e+1.25;o+=.05+t()*.025){t()<.22&&(i=Q(Ew,t));let e=.68+t()*.24;a.push($(.034,e,.42+t()*.08,o,r-.05-e,n+.23,i))}}return a},books:(e,t)=>[...lT(uT(e),1.35,n=>dT({wide:1.2,high:2,shelves:6,wood:rT,colours:eT,thing:[.05,.75]},n,-e.deep+.4,t)),...lT(e,1.5,e=>[$(1.1,.7,.6,e,sT,-.35,rT),...[-.4,-.15,.1,.35].map(n=>$(.18,.05+t()*.14,.24,e+n,.8,-.5,Q(eT,t)))])],chemist:(e,t)=>[...lT(uT(e),1.45,n=>dT({wide:1.3,high:1.9,shelves:5,wood:aT,colours:tT,thing:[.09,.6]},n,-e.deep+.4,t)),...lT(e,1.8,e=>dT({wide:1,high:.95,shelves:2,wood:aT,colours:[...tT,8367772],thing:[.11,.6]},e,-.4,t))],groceries:(e,t)=>[...lT(uT(e),1.45,n=>dT({wide:1.35,high:1.95,shelves:5,wood:0xc9c7c0,colours:eT,thing:[.1,.65]},n,-e.deep+.4,t)),...lT(e,1.45,e=>dT({wide:1.2,high:1.05,shelves:3,wood:0xc9c7c0,colours:eT,thing:[.1,.65]},e,-.45,t))],homeware:(e,t)=>[...lT(e,2.2,e=>[$(1.5,.35,.75,e,.2,-.75,Q(Ew,t)),$(1.5,.45,.2,e,.5,-1.35,Q(Ew,t)),...[-.45,.4].map(n=>$(.36,.34,.12,e+n,.56,-1.15,Q(eT,t))),$(.03,1.4,.03,e+.95,sT,-1.2,oT),$(.32,.28,.32,e+.95,1.45,-1.05,0xf3e2bd)]),...lT(uT(e),1.4,n=>dT({wide:1.1,high:1.8,shelves:4,wood:rT,colours:eT,thing:[.17,.6]},n,-e.deep+.4,t))],cafe:(e,t)=>{let{from:n,to:r,deep:i}=e,[a,o]=[(n+r)/2,r-n];return[$(o*.8,1,.5,a,sT,-i+.75,iT),$(o*.84,.05,.6,a,1.1,-i+.8,rT),$(o*.6,.7,.04,a,1.75,-i+.06,oT),$(.55,.4,.4,a+o*.2,1.15,-i+.7,nT),...lT({from:n,to:r},.35,e=>[$(.09,.1+t()*.14,.09,e,1.15,-i+.45,Q(tT,t))]),...lT(e,1.6,e=>[$(.65,.04,.6,e,.8,-.45,rT),$(.07,.7,.07,e,sT,-.72,oT),$(.08,.09,.08,e-.12,.84,-.68,aT),...[-1,1].flatMap(t=>[$(.36,.05,.38,e+t*.52,.52,-.56,iT),$(.04,.45,.38,e+t*.7,.57,-.56,iT),...[-.15,.15].flatMap(n=>[0,.34].map(r=>$(.035,.42,.035,e+t*.52+n,sT,-.56-r,iT)))])])]},jewels:(e,t)=>{let{from:n,to:r}=e,i=(n+r)/2;return[...[[.75,-.15],[1,-.45],[1.25,-.75]].map(([e,t])=>$(r-n,e-sT,.3,i,sT,t,3095112)),...[[.75,-.25],[1,-.55],[1.25,-.85]].flatMap(([n,r])=>lT(e,.34,e=>[$(.16,.17,.05,e,n,r,Q(tT,t)),$(.05,.05,.02,e,n+.07,r+.015,t()<.5?0xd9b65c:0xc7ced4)])),$(r-n,1.2,.04,i,1.35,-1.1,3819094)]},office:(e,t)=>{let{from:n,to:r,deep:i}=e;return[...lT(e,1.25,e=>[$(.62,.88,.02,e,1.15,-.3,Q(tT,t)),...Tw(.68,.94,.03,.03,e-.34,1.12,-.29,nT),$(.46,.12,.012,e,1.76,-.285,3498106),$(.4,.3,.012,e,1.32,-.285,Q(eT,t))]),$((r-n)*.7,1,.5,(n+r)/2,sT,-i+1,rT),...lT(e,1.6,e=>[$(.5,.32,.04,e,1.22,-i+.8,oT),$(.06,.14,.06,e,1.1,-i+.8,oT)])]}},pT={clothes:{wide:2,high:1.9,shelves:5,wood:rT,colours:Ew,thing:[.28,.5]},books:{wide:2,high:2,shelves:6,wood:rT,colours:eT,thing:[.05,.75]},chemist:{wide:2,high:1.9,shelves:5,wood:aT,colours:tT,thing:[.09,.6]},groceries:{wide:2,high:1.95,shelves:5,wood:0xc9c7c0,colours:eT,thing:[.1,.65]},homeware:{wide:2,high:1.8,shelves:4,wood:rT,colours:eT,thing:[.17,.6]}},mT=e=>[-.4,.4].flatMap(t=>[$(.5,.65,.03,t,1.25,-.31,oT),$(.42,.57,.01,t,1.29,-.295,Q(eT,e))]);function hT(e,{left:t,right:n},r){let i=pT[e];return[{wall:t,way:1},{wall:n,way:-1}].flatMap(({wall:e,way:t})=>(i?dT(i,0,0,r):mT(r)).map(n=>n.rotateY(t*Math.PI/2).translate(e+t*.36,0,-1.35)))}var gT=(e,t,n)=>[...fT[e](t,n),...hT(e,t,n)],_T=.5,vT=2.68,yT=2.16,bT={deep:2.6,height:2.85},xT={width:1,set:.55},ST=2.1,CT=9,wT=[0xc9b394,0xbfa98c,0xa9b3a0,0xc7b8a6,0xb58f72,0x9fabb0],TT=[2829100,9064246,0xb08a4e,4020816],ET={apart:1.5,high:2.2,back:-.75},eE=220;function tE(e,t){let n=t-m9*2,r=Math.max(n<ST?1:2,Math.round(n/1.7)),i=n/r,a=-n/2,o=Z(e.id*3+1)()<.5,s=r<2?-1:o?0:r-1;return{panes:r,wide:i,left:a,door:s,shown:{from:a+(s===0?i:0),to:-a-(s>0?i:0)}}}var nE=e=>d9(e,Z(e.id*7));function rE(e,t,n){let{high:r,back:i}=ET;return[$(.012,t-r,.012,e,r,i,2500650),yw(new uu(.17,.16,14,1,!0).translate(e,r+.08,i),n),yw(new cu(.165,14).rotateX(Math.PI/2).translate(e,r+.01,i),0xfff0d0)]}function iE(e,t,n,r,i,a){let o=new G().setRGB(...S9(r).map(e=>e/255),Et),s=e=>o.clone().multiplyScalar(e),{panes:c,wide:l,left:u,door:d}=tE(r,i),f=Math.min(xT.width,l-.08),p=(...r)=>e.add(n.joinery,t,...r);for(let e of[-1,1]){let t=e*(i/2-m9/2);p($(m9,p9.bottom,.22,t,0,.1,o),$(m9+.04,.28,.26,t,0,.13,s(.85)),$(m9+.03,.09,.26,t,p9.bottom-.16,.13,s(1.1)),$(m9-.12,1.9,.02,t,.45,.112,s(.8)),$(m9,p9.top-p9.bottom+.06,.32,t,p9.bottom-.02,.22,o))}p($(i,p9.top-p9.bottom,.2,0,p9.bottom,.18,o),$(i,.05,.24,0,p9.bottom-.05,.2,s(.8))),e.add(n.stone,t,$(i+.04,.07,.36,0,p9.top,.3,0xa39d90),$(i+.04,.05,.42,0,p9.top+.07,.36,9276035),$(i,.9,.12,0,-.85,.06,7828331),$(i,p9.top-vT+.1,.05,0,vT,-.12,5591371));for(let r=0;r<c;r++){let[i,a]=[u+r*l,u+(r+.5)*l];if(r===d){let[r,i]=[(l-f)/2,-xT.set];e.add(n.stone,t,yw(new gf(l,xT.set).rotateX(-Math.PI/2).translate(a,.03,i/2),7301989));for(let e of[-1,1])p($(r,vT,.06,a+e*(f/2+r/2),0,i,o),$(.05,vT,xT.set,a+e*(l/2-.025),0,0,s(.92)));p(...Tw(f,2.1,.12,.05,a-f/2,.04,i+.02,s(1.1)),$(f,.34,.05,a,.04,i+.018,s(1.05)),$(l,.08,.08,a,2.14,i+.03,o)),e.add(n.stone,t,$(.03,.5,.05,a+.38,.85,i+.08,0xc9c7c0),$(l,.05,xT.set+.1,a,vT,0,7828331)),e.add(n.glass,t,ww(f-.2,1.6600000000000001,a,.38,i),ww(f-.04,.42,a,2.24,i))}else p($(l,_T,.12,a,0,.02,s(.9)),...Tw(l-.2,.33999999999999997,.035,.03,i+.1,.1,.045,s(1.12)),$(l,.06,.2,a,_T,.06,s(1.08))),p(...Tw(l,2.12,.055,.1,i,.56,.01,o),$(l-.11,.05,.08,a,yT,0,o)),e.add(n.glass,t,ww(l-.1,1.56,a,.6,-.03),ww(l-.1,.44,a,2.21,-.03))}return function(e,t,n,r,i){let a=Z(r.id*5),[o,s,c]=[i-m9*2,bT.deep,bT.height],l=new G(Q(wT,a));e.add(n.tiles,t,yw(new gf(o,s).rotateX(-Math.PI/2).translate(0,.1,-s/2),0xb0a491,.6)),e.add(n.indoors,t,ww(o,c,0,0,-s,l),yw(new gf(o,s).rotateX(Math.PI/2).translate(0,c,-s/2),0xc4c1ba),...[-1,1].map(e=>yw(new gf(s,c).rotateY(-e*Math.PI/2).translate(e*o/2,c/2,-s/2),l.clone().multiplyScalar(.92))));for(let r=-o/2+.7;r<o/2-.3;r+=1.5)e.add(n.lights,t,$(.6,.03,.14,r,c-.05,-.9,0xffffff),$(.6,.03,.14,r,c-.05,-2,0xffffff));let{from:u,to:d}=tE(r,i).shown,f=Q(TT,a);for(let r=u+ET.apart/2;r<d-.2;r+=ET.apart)e.add(n.indoors,t,...rE(r,c,f));for(let r=u+ET.apart/2;r<d-.2;r+=ET.apart)e.add(n.lights,t,yw(new vf(.055,8,6).translate(r,ET.high-.02,ET.back),0xffffff));e.add(n.indoors,t,...gT(nE(r),{from:u,to:d,deep:s,left:-o/2,right:o/2},a))}(e,t,n,r,i),[function(e,t,n,r){let[i,a]=[Math.min(t-.3,CT),p9.top-p9.bottom],o=l7(Math.round(i*eE),Math.round(a*eE));return w9(new C7(o,p9.top,eE),e,i),function(e,t,n,r,i,a,o){return new q(new gf(e,t).translate(n,r+t/2,i).applyMatrix4(a),o)}(i,a,0,p9.bottom,.186,n,new rp({map:function(e,t){let n=new ru(e.canvas);return n.colorSpace=Et,n.anisotropy=t,n}(o,r),roughness:.42}))}(r,i,t,a)]}var aE=[0xd9b21f,0xf0efe9,0xc23b30,3104680],oE=2500650,sE={drop:.75,out:1.35,low:p9.bottom-.32},cE=7,lE=0xe9e2d0;function uE(e,t,{matrix:n,width:r},i){let a=Math.min(r-.5,cE),o=Math.round(a/.3),s=a/o,c=Math.atan2(sE.drop,sE.out),l=Math.hypot(sE.drop,sE.out);for(let r=0;r<o;r++){let o=(r+.5)*s-a/2,u=r%2?lE:i;e.add(t.room,n,yw(new su(s,.02,l).rotateX(c).translate(o,sE.low+sE.drop/2,.2+sE.out/2),u),$(s,.2,.015,o,sE.low-.18,.2+sE.out,u))}}function dE(e,t,n){let{building:r,width:i,matrix:a}=n,o=Z(r.id*19+3),s=new G().setRGB(...S9(r).map(e=>e/255),Et),c=o()<.5?-1:1;if(i>3.5&&o()<.55){let n=c*(i/2-.35);e.add(t.joinery,a,$(.04,.04,.85,n,p9.top+.86,.85,oE),$(.07,.62,.62,n,p9.top+.2,.8,s),$(.075,.5,.5,n,p9.top+.26,.74,lE))}o()<.6&&e.add(t.joinery,a,$(.26,.32,.1,-c*(i/2-.55),p9.top+.5,.1,aE[Math.floor(o()*aE.length)])),i>3.5&&(nE(r)===`cafe`||o()<.14)&&uE(e,t,n,s)}var fE=`
  attribute vec4 bone; attribute vec4 bind;
  attribute vec2 stance; attribute vec3 topDye; attribute vec3 bottomDye; attribute vec3 hairDye; attribute vec3 kitDye; attribute vec3 tone;
  uniform highp sampler2D poses;
  varying vec3 vTop; varying vec3 vBottom; varying vec3 vHair; varying vec3 vKit; varying vec3 vTone; varying float vZone;
  mat4 boneAt(float b) {
    int x = int(b + 0.5) * 3;
    int y = int(stance.x + 0.5);
    vec4 r0 = texelFetch(poses, ivec2(x, y), 0);
    vec4 r1 = texelFetch(poses, ivec2(x + 1, y), 0);
    vec4 r2 = texelFetch(poses, ivec2(x + 2, y), 0);
    return mat4(r0.x, r1.x, r2.x, 0.0, r0.y, r1.y, r2.y, 0.0, r0.z, r1.z, r2.z, 0.0, r0.w, r1.w, r2.w, 1.0);
  }`,pE=`mat4 posed = boneAt(bone.x) * bind.x + boneAt(bone.y) * bind.y + boneAt(bone.z) * bind.z;`,mE=`
  vec3 transformed = (posed * vec4(position, 1.0)).xyz;
  int kit = int(bone.w + 0.5) - ${a7.phone};
  if (kit >= 0 && ((int(stance.y + 0.5) >> kit) & 1) == 0) transformed = vec3(0.0);`,hE=`
  ${pE}
  vec3 objectNormal = mat3(posed) * normal;
  vTop = topDye; vBottom = bottomDye; vHair = hairDye; vKit = kitDye; vTone = tone; vZone = bone.w;`,gE=`
  vec3 cloth = diffuseColor.rgb;
  vec3 takes = texture2D(dyes, vMapUv).rgb;
  float bare = smoothstep(0.965, 0.99, dot(normalize(cloth + 1e-4), normalize(skin))) * smoothstep(0.02, 0.06, cloth.r) * (1.0 - max(takes.r, max(takes.g, takes.b)));
  vec3 dyed = cloth * mix(vec3(1.0), vTop / 0.4, takes.r) * mix(vec3(1.0), vBottom / 0.4, takes.g) * mix(vec3(1.0), vHair / 0.4, takes.b) * mix(vec3(1.0), vTone, bare);
  vec3 carried = vZone > ${a7.hat-.5} ? cloth * vKit / 0.1 : vZone > ${a7.bag-.5} ? cloth * vKit / 0.4 : cloth;
  diffuseColor.rgb = vZone > ${a7.phone-.5} ? carried : dyed;`,_E={alphaTest:.4,side:2};function vE({picture:e,dye:t,moves:n,skin:r}){let i=new ap({map:e,..._E});return i.onBeforeCompile=e=>{Object.assign(e.uniforms,{poses:{value:n.poses},dyes:{value:t},skin:{value:new H(...r)}}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${fE}`).replace(`#include <beginnormal_vertex>`,hE).replace(`#include <begin_vertex>`,mE),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform sampler2D dyes; uniform vec3 skin;
        varying vec3 vTop; varying vec3 vBottom; varying vec3 vHair; varying vec3 vKit; varying vec3 vTone; varying float vZone;`).replace(`#include <map_fragment>`,`#include <map_fragment>
${gE}`)},i}function yE({picture:e,moves:t}){let n=new op({map:e,..._E});return n.onBeforeCompile=e=>{e.uniforms.poses={value:t.poses},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${fE}`).replace(`#include <begin_vertex>`,`${pE}
${mE}`)},n}var bE=[2763567,7297604,3883080,8221800,2371658,5058615,3485740,0xa8875c,9146517,6171180,4413516,3099196,9385012,3960741,0xc4bda9,5666895,0xb8893a],xE=[2832978,4018800,2041912,5663365,2237222,7300435,4867128,5527130],SE=[1775122,2497300,3811355,5652522,7164980,8010268,9072456],CE=[0x9a968e,0xb5b1a8,8223089],wE=[0xb8322c,3108784,4165466,0xd8a23a,9063066,0xd9708a,4890792],TE=[8010286,3494510,6974576,0xa8875c,4872764,9056312,0xb8b4aa],EE=[6965808,2763824,9071173,3494510,8007468,4870712,0xb8ae98],eD={beagle:[],labrador:[3814964,9071170,0xc9ab78]},tD=[0xd2a48e,0xcb9a83,0xc49079,0xcf9f86,0xbd8a72,0xc6957e],nD=[0xa87a5c,9857612,0xb98a68,9068100],rD=.12,iD=.25,aD=.3,oD=[.4,.4,.4],sD=[`topDye`,`bottomDye`,`hairDye`,`kitDye`,`tone`],cD=e=>new G(e).toArray();function lD({name:e,kind:t,colours:n,gains:r,skin:i},a){let o=.9+a()*.25,s=(e,t,i=o)=>{let s=n[e];return!t.length||s&&a()<aD?s??oD:cD(Q(t,a)).map(t=>t*(r[e]??1)*i)},c=t===`dog`,l=eD[e]??[],u=i[0]<iD||c?[1,1,1]:cD(Q(a()<rD?nD:tD,a)).map((e,t)=>e/i[t]);return{topDye:c?s(`top`,l,1):e.endsWith(`headscarf`)?s(`top`,TE):s(`top`,t===`child`?wE:bE),bottomDye:s(`bottom`,xE),hairDye:s(`hair`,e.startsWith(`older`)?CE:e.endsWith(`headscarf`)?TE:SE,1),kitDye:cD(Q(EE,a)),tone:u}}var uD=new G(0xd8d0c4);function dD(e,{figures:t,frames:n}){let r=new wi,i=Z(33),a=new rp({color:uD,roughness:.4,envMapIntensity:.4,emissive:uD,emissiveIntensity:.07}),o=t.filter(e=>e.kind===`adult`),s=e.map(e=>({spot:e,kind:Math.floor(i()*o.length)}));return o.forEach((e,t)=>{let o=s.filter(e=>e.kind===t).map(e=>e.spot);if(!o.length)return;let[c,l]=function(e,t,n){let{near:r,moves:{poses:i}}=e,{topDye:a,bottomDye:o}=lD(e,n),s=new Map([[a7.top,a],[a7.bottom,o]]),c=i.image.data,l=(e,n,r)=>ph.fromHalfFloat(c[(t*i.image.width+e*3+n)*4+r]),{position:u,normal:d,uv:f,bone:p,bind:m}=r.attributes,h=r.index,g=[],_=[];for(let e=0;e<h.count;e+=3){let t=[h.getX(e),h.getX(e+1),h.getX(e+2)],n=p.getW(t[0]);n===a7.hair||n>=a7.phone||(n===a7.skin?_:g).push(...t)}return[g,_].map(e=>{let[t,n,r,i]=[[],[],[],[]];for(let a of e){for(let[e,r,i]of[[u,1,t],[d,0,n]])for(let t=0;t<3;t++){let n=0;for(let i=0;i<3;i++){let[o,s]=[p.getComponent(a,i),m.getComponent(a,i)];s&&(n+=s*(l(o,t,0)*e.getX(a)+l(o,t,1)*e.getY(a)+l(o,t,2)*e.getZ(a)+l(o,t,3)*r))}i.push(n)}r.push(f.getX(a),f.getY(a)),i.push(...s.get(p.getW(a))?.map(e=>e/.4)??[1,1,1])}let a=new rs;return a.setAttribute(`position`,new K(t,3)),a.setAttribute(`normal`,new K(n,3)),a.setAttribute(`uv`,new K(r,2)),a.setAttribute(`color`,new K(i,3)),a})}(e,e.moves.clips.indexOf(`stand`)*n,i),u=new rp({map:e.picture,vertexColors:!0,roughness:.9,envMapIntensity:.55});r.add(vC(c,u,o),vC(rC([l]),a,o))}),r}var fD=[[164,86,62],[150,78,60],[174,100,72],[140,84,68]].map(e=>({colour:e,brick:!0})),pD=[[222,219,210],[214,202,174],[138,158,184],[176,178,176],[226,221,208],[162,174,156],[204,176,158]].map(e=>({colour:e,brick:!1})),mD=.48,hD=[0xeeeae0,0xe6e0d2,0xdcd6c8],gD=[{width:1.04,apart:2.4,tallest:1.9,lights:1,arched:!1},{width:1.1,apart:2.7,tallest:2.1,lights:1,arched:!0},{width:2.5,apart:4.2,tallest:1.9,lights:3,arched:!1},{width:.95,apart:2,tallest:2.1,lights:1,arched:!1}],_D=[`parapet`,`pediment`,`curve`,`cornice`],vD=[`cornice`,`eaves`,`parapet`,`eaves`],yD=new Map;function bD({id:e}){let t=yD.get(e);if(t)return t;let n=Z(e*11+5),r=n()<mD,i={finish:Q(r?fD:pD,n),trim:Q(hD,n),window:Q(gD,n),top:Q(r?_D:vD,n),quoins:!r&&n()<.4};return yD.set(e,i),i}var xD=[[186,180,168],[170,166,158],[198,190,174]].map(e=>({colour:e,brick:!1})),SD=({id:e})=>Q(xD,Z(e)),CD=.13,wD=.32,TD=0xe9e6dc,ED=0xcfc9bc,eO=[0xcfc8b8,0xb9ae99,0xd9d6cc,0x9f9a8c],tO=2303530;function nO(e,t,n,r,i){let a=new cd([[-e/2,t],[e/2,t],[e/2,n],[-e/2,n]].map(([e,t])=>new V(e,t))),o=[];for(let{x:e,sill:t,width:n,height:i,arched:s}of r){let[r,c,l,u]=[e-n/2,e+n/2,t,t+i],d=new sd([[c,l],[r,l],[r,u]].map(([e,t])=>new V(e,t)));s?d.absellipse(e,u,n/2,n*wD,Math.PI,0,!0):d.lineTo(c,u),a.holes.push(d);for(let r of[-1,1])o.push(new gf(CD,i).rotateY(-r*Math.PI/2).translate(e+r*n/2,t+i/2,-.065));o.push(new gf(n,CD).rotateX(Math.PI/2).translate(e,u,-.065))}return[new _f(a),...o].map(e=>yw(e,0xffffff,i))}function rO(e,t,n,r,i){let{x:a,sill:o,width:s,height:c,lights:l,arched:u}=r;if(e.add(n.stone,t,$(s+.2,.09,.2,a,o-.09,.07,ED)),u&&e.add(n.room,t,ww(s,s*wD,a,o+c,-.15,tO)),l!==3)return iO(e,t,n,r,i);let[d,f]=[s*.26,s*.48];for(let r of[-1,1])iO(e,t,n,{x:a+r*(s-d)/2,sill:o,width:d,height:c},i+r);iO(e,t,n,{x:a,sill:o,width:f,height:c},i)}function iO(e,t,n,{x:r,sill:i,width:a,height:o},s){let c=Z(s),[l,u,d]=[r-a/2,o/2,-.1],f=[...Tw(a,o,.065,.09,l,i,d+.03,TD),...Tw(a-.13,u-.03,.045,.04,l+.065,i+u-.02,d,TD),...Tw(a-.13,u-.04,.045,.04,l+.065,i+.065,d-.045,TD),$(.022,u-.1,.03,r,i+u+.02,d,TD),$(.022,u-.12,.03,r,i+.1,d-.045,TD)];e.add(n.joinery,t,...f),e.add(n.room,t,ww(a,o,r,i,d-.5,tO));let p=Q(eO,c),[m,h]=[a*(.1+c()*.16),c()];if(h<.45)e.add(n.room,t,ww(a-.14,o*(.2+c()*.45),r,0,d-.1,p).translate(0,i+o*.55,0));else if(h<.85)for(let s of[-1,1])e.add(n.room,t,ww(m,o,r+s*(a/2-m/2),i,d-.12,p));e.add(n.glass,t,ww(a-.2,u-.08,r,i+u+.01,d-.015),ww(a-.2,u-.1,r,i+.09,d-.06))}var aO=.3,oO=.75,sO=.45,cO=.62,lO=2.25,uO=3487802;function dO(e,t,{width:n,height:r,matrix:i},{top:a,trim:o}){let s=function(e,t){let n=t/2,r=Math.min(n*.62,2.8);if(e===`pediment`)return[[-n,sO],[-r,sO],[0,sO+r*.62],[r,sO],[n,sO]];if(e===`curve`){let e=Array.from({length:15},(e,t)=>{let n=Math.PI*(1-t/14);return[Math.cos(n)*r,sO+Math.sin(n)*r*.52]});return[[-n,sO],...e,[n,sO]]}return[[-n,oO],[n,oO]]}(a,n),c=new cd([new V(n/2,-.02),new V(-n/2,-.02),...s.map(([e,t])=>new V(e,t))]);if(e.add(t.wall,i,yw(new pf(c,{depth:aO,bevelEnabled:!1}).translate(0,r,-.3),0xffffff,lO)),s.slice(1).forEach(([n,a],c)=>{let[l,u]=s[c],d=new su(Math.hypot(n-l,a-u)+.05,.12,.5).rotateZ(Math.atan2(a-u,n-l)).translate((l+n)/2,r+(u+a)/2+.05,-.13);e.add(t.stone,i,yw(d,o))}),a===`pediment`||a===`curve`){let n=Math.max(...s.map(([,e])=>e));e.add(t.stone,i,$(.3,.42,.34,0,r+n+.08,.04,o),yw(new lu(.34,.34,.06,28).rotateX(Math.PI/2).translate(0,r+n*.62,.02),o))}}function fO(e,t,n,r){let{width:i,height:a,matrix:o}=n;if(r.top===`eaves`)e.add(t.joinery,o,yw(new lu(.075,.075,i,10).rotateZ(Math.PI/2).translate(0,a+.02,.2),uO)),e.add(t.stone,o,$(i+.02,.2,.16,0,a-.22,.14,r.trim));else{if(e.add(t.stone,o,$(i+.04,.12,.42,0,a-.06,.3,r.trim),$(i+.02,.1,.28,0,a-.16,.18,r.trim),$(i,.09,.14,0,a-.5,.08,r.trim)),r.top===`cornice`){let n=Math.floor(i/cO);for(let s=0;s<n;s++)e.add(t.stone,o,$(.13,.26,.2,((s+.5)/n-.5)*i,a-.42,.2,r.trim))}dO(e,t,n,r)}}function pO(e,t,n,{x:r,sill:i,width:a,height:o,arched:s},c){let l=(e,t)=>{let[n,c,l]=[r-a/2-e,r+a/2+e,i+o+(s?0:e)];return t.moveTo(c,i-.02),t.lineTo(n,i-.02),t.lineTo(n,l),s?t.absellipse(r,l,a/2+e,a*wD+e,Math.PI,0,!0):t.lineTo(c,l),t.lineTo(c,i-.02),t},u=l(.15,new cd);u.holes.push(l(0,new sd)),e.add(t.stone,n,yw(new pf(u,{depth:.06,bevelEnabled:!1,curveSegments:10}),c)),s?e.add(t.stone,n,$(.18,.34,.12,r,i+o+a*wD-.06,.1,c)):e.add(t.stone,n,$(a+.56,.1,.24,r,i+o+.15+.12,.17,c),$(a+.36,.12,.12,r,i+o+.15,.08,c))}function mO(e,t,{width:n,height:r,matrix:i},a,o){for(let s=0;a+(s+1)*.36<r-.5;s++){let r=s%2?.5:.34;for(let c of[-1,1])e.add(t.stone,i,$(r,.32999999999999996,.05,c*(n/2-r/2),a+s*.36,.045,o))}}function hO(e,t,n){let r=Z(n),i=Float32Array.from({length:t*t},r),a=new Float32Array(e*e),o=t/e,s=Int32Array.from({length:e},(e,t)=>Math.floor(t*o)),c=Float32Array.from({length:e},(e,t)=>(e=>e*e*(3-2*e))(t*o%1));for(let n=0;n<e;n++){let[r,o,l]=[s[n]*t,(s[n]+1)%t*t,c[n]];for(let u=0;u<e;u++){let d=s[u],f=d+1===t?0:d+1,p=i[r+d]+(i[r+f]-i[r+d])*c[u],m=i[o+d]+(i[o+f]-i[o+d])*c[u];a[n*e+u]=p+(m-p)*l}}return a}function gO(e){let{data:t,width:n,height:r}=e.getImageData(0,0,e.canvas.width,e.canvas.height);return Float32Array.from({length:n*r},(e,n)=>t[n*4]/255)}function _O(e,t,n,r,i){e[t]=n,e[t+1]=r,e[t+2]=i,e[t+3]=255}function vO(e,t,n,r){let[i,a,o]=[l7(e,e),l7(e,e),l7(e,e)],s=[i,a,o].map(t=>t.createImageData(e,e)),c=new Float32Array(e*e);for(let t=0;t<e;t++)for(let n=0;n<e;n++){let i=t*e+n,a=r(i,n,t);c[i]=a.height,_O(s[0].data,i*4,a.colour[0],a.colour[1],a.colour[2]),_O(s[2].data,i*4,0,a.rough*255,0)}let l=t/e*2;for(let t=0;t<e;t++){let[n,r]=[(t+e-1)%e*e,(t+1)%e*e];for(let i=0;i<e;i++){let a=(c[t*e+(i+1)%e]-c[t*e+(i+e-1)%e])/l,o=(c[r+i]-c[n+i])/l,u=Math.hypot(a,o,1);_O(s[1].data,(t*e+i)*4,127.5-a/u*127.5,127.5+o/u*127.5,127.5+127.5/u)}}let[u,d,f]=[i,a,o].map((e,t)=>(e.putImageData(s[t],0,0),function(e,t){let n=new ru(e.canvas);return n.wrapS=n.wrapT=h,n.anisotropy=t,n}(y7(e),n)));return u.colorSpace=Et,{map:u,normalMap:d,roughnessMap:f}}var yO=1024;function bO(e){let t=new Map;return(n,r)=>{let i=t.get(n.join())??e(n,r);return t.set(n.join(),i),i}}var xO=bO(function(e,t){let n=Z(e[0]),[r,i,a]=[10,30,yO],[o,s]=[a/r,a/i],c=Array.from({length:r*i},()=>({light:.78+n()*.4,red:.94+n()*.12,out:n()*.0025})),[l,u]=[hO(a,256,11),hO(a,12,12)];return vO(a,2.25,t,(t,i,d)=>{let f=Math.floor(d/s),p=(i+(f%2?o/2:0))%a,m=Math.floor(p/o),h=Math.min(p-m*o,(m+1)*o-p,d-f*s,(f+1)*s-d)-2.4-l[t]*1.6;if(h<0)return{colour:[150,142,130].map(e=>e*(.8+l[t]*.3)),height:-.006+l[t]*.001,rough:.98};let{light:g,red:_,out:v}=c[f*r+m],y=g*(.82+l[t]*.22+u[t]*.16)+(n()-.5)*.08;return{colour:[e[0]*y*_,e[1]*y,e[2]*y],height:v+l[t]*.0016-Math.max(0,2-h)*.0012,rough:.92}})}),SO=bO(function(e,t){let n=Z(e[0]+e[2]),[r,i,a]=[hO(yO,380,13),hO(yO,40,14),hO(yO,6,15)];return vO(yO,2.25,t,t=>{let o=.9+r[t]*.08+(i[t]-.5)*.07+(a[t]-.5)*.1+(n()-.5)*.03;return{colour:e.map(e=>e*o),height:r[t]*.0012+i[t]*.003,rough:.9}})}),CO=bO(function(e,t){let n=Z(e[1]),r=(e,t)=>{let r=[0];for(;r[r.length-1]<yO-t;)r.push(r[r.length-1]+e+n()*(t-e));return[...r,yO]},i=r(48,92),a=i.slice(1).map(()=>r(70,190)),o=a.map(e=>e.map(()=>({light:.84+n()*.28,warm:.94+n()*.14,out:n()*.008}))),[s,c]=[hO(yO,200,21),hO(yO,30,22)];return vO(yO,2.25,t,(t,n,r)=>{let l=i.findIndex(e=>r<e)-1,u=a[l],d=u.findIndex(e=>n<e)-1;if(Math.min(n-u[d],u[d+1]-n,r-i[l],i[l+1]-r)-4-c[t]*6<0)return{colour:[158,152,140].map(e=>e*(.75+s[t]*.35)),height:-.008,rough:.98};let{light:f,warm:p,out:m}=o[l][d],h=f*(.78+s[t]*.3+c[t]*.16);return{colour:[e[0]*h*p,e[1]*h,e[2]*h/p],height:m+s[t]*.004+c[t]*.004,rough:.94}})}),wO=bO(function(e,t){let n=Z(e[2]),[r,i]=[2,6],[a,o]=[yO/r,yO/i],s=Array.from({length:r*i},()=>({light:.94+n()*.1,warm:.985+n()*.03})),[c,l]=[hO(yO,300,31),hO(yO,8,32)];return vO(yO,2.25,t,(t,n,i)=>{let u=Math.floor(i/o),d=(n+(u%2?a/2:0))%yO,f=Math.floor(d/a),p=Math.min(d-f*a,(f+1)*a-d,i-u*o,(u+1)*o-i),{light:m,warm:h}=s[u*r+f],g=m*(.88+c[t]*.08+l[t]*.12)*(p<2.5?.72:1);return{colour:[e[0]*g*h,e[1]*g,e[2]*g/h],height:p<4?-.004:c[t]*.001,rough:.88}})}),TO=`
  float speck(vec3 p) { uvec3 q = uvec3(ivec3(p)) * uvec3(1597334673u, 3812015801u, 2798796415u); return float((q.x ^ q.y ^ q.z) * 1597334673u) / 4294967295.0; }
  float patches(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(speck(i), speck(i + vec3(1, 0, 0)), f.x), mix(speck(i + vec3(0, 1, 0)), speck(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(speck(i + vec3(0, 0, 1)), speck(i + vec3(1, 0, 1)), f.x), mix(speck(i + vec3(0, 1, 1)), speck(i + vec3(1, 1, 1)), f.x), f.y), f.z);
  }
  float grime(vec3 p) { return patches(p * 0.35) * 0.45 + patches(p * 1.3) * 0.33 + patches(p * 5.0) * 0.22; }`;function EO(e,{strength:t,rubbed:n=0}){return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSpot;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSpot = (modelMatrix * vec4(position, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vSpot;
${TO}`).replace(`#include <map_fragment>`,`#include <map_fragment>
        float dirt = grime(vSpot);
        ${n?`if (patches(vSpot * 38.0) * 0.6 + dirt * 0.4 < ${n.toFixed(3)}) discard;`:``}
        diffuseColor.rgb *= 1.0 + (dirt - 0.5) * ${(t*2).toFixed(3)};`)},e.customProgramCacheKey=()=>`worn ${t} ${n}`,e}var ek=p9.top+.1,tk=1.35,nk=.7,rk=3487802,ik=0xffcf94,ak=.5,ok=8.6;function sk({building:e,width:t,height:n},{width:r,apart:i,tallest:a,lights:o,arched:s}){let c=Math.max(e.levels??2,n>ok?3:2),l=(n-ek-.6)/(c-1),u=Math.max(1,Math.round((t-.4)/i));return Array.from({length:(c-1)*u},(e,n)=>{let i=Math.floor(n/u);return{x:((n%u+.5)/u-.5)*(t-.4),sill:ek+.42+l*i+l*.06,width:Math.min(r,t-.8),height:Math.min(l*.6,a)-(s?.3:0),lights:o,arched:s}})}function ck(e,t){let{r:n,g:r,b:i}=new G(ik);return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
      totalEmissiveRadiance += diffuseColor.rgb * vec3(${[n,r,i].map(e=>(e*t).toFixed(3)).join(`, `)});`)},e}function lk(e,t=1){let n={roughness:.92,envMapIntensity:.42,color:new G().setScalar(t)},r={joinery:EO(new rp({vertexColors:!0,roughness:.42}),{strength:.1}),stone:EO(new rp({vertexColors:!0,...SO([236,232,224],e)}),{strength:.3}),room:new rp({vertexColors:!0,...n}),indoors:ck(new rp({vertexColors:!0,...n}),ak),tiles:ck(new rp({vertexColors:!0,...n,roughness:.35}),ak),lights:new rp({emissive:0xffe2b0,emissiveIntensity:3}),glass:new ip({color:0,roughness:.02,ior:1.6,transparent:!0,depthWrite:!1,blending:2,envMapIntensity:1})},i=new Map;return t=>{let n=t.stone?{rubble:CO,cut:wO}[t.stone]:t.brick?xO:SO,a=i.get(t)??EO(new rp({...n(t.colour,e)}),{strength:t.brick?.26:.16});return i.set(t,a),{...r,wall:a}}}function uk({building:e,width:t,matrix:n}){if(nE(e)!==`clothes`)return[];let r=Z(e.id+9),{from:i,to:a}=tE(e,t).shown,o=a-i-.6,s=(i+a)/2,c=Math.floor(o/tk),l=Math.atan2(-n.elements[2],n.elements[0])-Math.PI/2;return Array.from({length:c},(e,t)=>t).filter(()=>r()<nk).map(e=>{let t=new H(s+((e+.5)/c-.5)*o+(r()-.5)*.4,.5,-.55-r()*.2).applyMatrix4(n);return{x:t.x,y:t.y,z:t.z,turn:l+(r()-.5)*.8,scale:.97}})}function*dk(e,t,n){let r=new bw,i=lk(n);for(let t of e){let{building:e,width:a,height:o,matrix:s}=t,c=bD(e),l=i(c.finish),u=sk(t,c.window);r.add(l.wall,s,...nO(a,ek,o,u,tS)),u.forEach((t,n)=>{rO(r,s,l,t,e.id+n*17),pO(r,l,s,t,c.trim)}),c.quoins&&mO(r,l,t,ek,c.trim),fO(r,l,t,c),dE(r,l,t);let d=iE(r,s,l,e,a,n);r.add(l.joinery,s,yw(new lu(.045,.045,o-ek-.3,10).translate(a/2-.16,(o+ek)/2-.1,.07),rk),$(.2,.2,.16,a/2-.16,o-.42,.14,rk)),yield[...d,...vw(t).map(e=>new q(e.applyMatrix4(s),pC))]}yield[r.group(),dD(e.flatMap(uk),t)]}var fk=2.4,pk=2764596,mk=0xd5d1c6,hk=.2;function gk(e){let t=e.reduce((t,[n,r],i)=>{let[a,o]=e[(i+1)%e.length];return t+n*o-a*r},0)>0?[...e].reverse():e;return t.map((e,n)=>[e,t[(n+1)%t.length]])}function _k([[e,t],[n,r]],i){return{place:new W().makeRotationY(-Math.atan2(r-t,n-e)).setPosition((e+n)/2,i,(t+r)/2),width:Math.hypot(n-e,r-t)}}function vk(e,{height:t,storeys:n,window:r,rows:i}){if(e<fk)return[];let a=Math.max(1,Math.floor(e/r.apart)),o=t/n;return(i??Array.from({length:n},(e,t)=>({sill:t*o+r.sill,height:r.height}))).flatMap(t=>Array.from({length:a},(n,i)=>({x:((i+.5)/a-.5)*e,width:r.width,arched:r.arched,...t})))}function yk(e,t,n,{x:r,sill:i,width:a,height:o,arched:s},{window:c,frames:l,surround:u}){let d=Array.from({length:c.panes-1},(e,t)=>$(.05,o,.05,r+((t+1)/c.panes-.5)*a,i,-.07,l));e.add(n.joinery,t,...Tw(a,o,.08,.07,r-a/2,i,-.05,l),...d,$(a,.05,.05,r,i+o*.62,-.07,l)),e.add(n.stone,t,$(a+.16,.08,.18,r,i-.08,.06,mk)),u!==void 0&&e.add(n.stone,t,...Tw(a+hk*2,o+hk*2,hk,.07,r-a/2-hk,i-hk,.07,u)),e.add(n.room,t,ww(a,s?o+a*wD:o,r,i,-.12,pk)),e.add(n.glass,t,ww(a-.1,o-.1,r,i+.05,-.09))}function bk(e,t,n,r,i,a=()=>!0){let{place:o,width:s}=_k(n,r),c=vk(s,i).filter(a);e.add(t.wall,o,...nO(s,-1.2,i.height,c,tS));for(let n of c)yk(e,o,t,n,i);if(i.bands!==void 0){let n=i.height/i.storeys;for(let r=1;r<i.storeys;r++)e.add(t.stone,o,$(s,.22,.06,0,r*n-.1,.05,i.bands))}e.add(t.stone,o,$(s+.1,.16,.4,0,i.height,.08,i.coping))}function xk(e,t,n){return new q(new _f(new cd(e.map(([e,t])=>new V(e,-t)))).rotateX(-Math.PI/2).translate(0,t,0),n)}var Sk={colour:[122,121,115],brick:!1,stone:`rubble`},Ck=0x9a968b,wk=2304044,Tk=8.2,Ek=2.5,eA={width:4.6,apart:11,out:.35,above:.55},tA={side:8,height:32,belfry:{sill:21,width:2.4,height:5.6},buttress:1.3},nA={height:27,foot:4.1},rA={colour:[172,164,148],brick:!1,stone:`rubble`},iA=0xd8d0bd,aA=0xa8654c,oA=2896954,sA=5659490,cA=11.5,lA={from:-251.5,to:-210.5,x:118},uA=9,dA=4,fA={width:1.7,height:2.6,low:1.2,high:6.4},pA={x:113.5,z:-256.5,side:6.6,height:30,roof:7},mA={y:25.5,radius:1.35},hA={width:8,rise:2.2,out:.8},gA=([[e,t],[n,r]])=>Math.min(e,n)>lA.x&&Math.min(t,r)>lA.from&&Math.max(t,r)<lA.to;function _A(e,t,n,r,i,a){e.add(t.wall,n,...nO(r,-3,i,a,tS));for(let{x:r,sill:i,width:o,height:s}of a){e.add(t.room,n,ww(o,s+o*.4,r,i,-.3,oA)),e.add(t.stone,n,$(o+.5,.25,.3,r,i-.25,.2,iA));let a=new cd().absellipse(r,i+s,o/2+.38,o*.32+.38,0,Math.PI,!1);a.holes.push(new sd().absellipse(r,i+s,o/2,o*.32,0,Math.PI,!1)),e.add(t.joinery,n,yw(new _f(a).translate(0,0,.12),aA))}}var vA=(e,t=fA.width)=>[fA.low,fA.high].map(n=>({x:e,sill:n,width:t,height:fA.height,arched:!0}));function yA(e,t,n,r){let i=r(rA),a=Math.min(n.height(119,lA.from),n.height(119,lA.to));for(let n of gk(t)){if(gA(n))continue;let{place:t,width:r}=_k(n,a),o=Math.floor(r/4.5);_A(e,i,t,r,cA,Array.from({length:o},(e,t)=>((t+.5)/o-.5)*r).flatMap(e=>vA(e,1.5))),e.add(i.stone,t,$(r+.2,.5,.6,0,cA,.25,iA))}return function(e,t,n){let{place:r,width:i}=_k([[119.6,lA.to],[119.2,lA.from]],n),a=i/uA;_A(e,t,r,i,cA,Array.from({length:uA},(e,t)=>(t-dA)*a).filter((e,t)=>t!==dA).flatMap(e=>vA(e)));let o=r.clone().multiply(new W().makeTranslation(0,0,hA.out)),s=[-2,0,2].map(e=>({x:e,sill:fA.high,width:1.4,height:2.6,arched:!0}));_A(e,t,o,hA.width,12.3,[...s,{x:0,sill:.3,width:2.4,height:3.2,arched:!0}]),e.add(t.wall,o,...[-1,1].map(e=>$(.3,15.3,hA.out,e*(hA.width/2-.15),-3,-.01,0xffffff,tS)));let c=new cd([[-hA.width/2-.3,0],[hA.width/2+.3,0],[0,hA.rise]].map(([e,t])=>new V(e,t)));e.add(t.stone,o,yw(new pf(c,{depth:1.2,bevelEnabled:!1}).translate(0,12.6,-.9),iA),$(hA.width+.5,.35,1,0,12.25,.35,iA),$(hA.width-.4,.3,1.1,0,fA.high-.5,1,iA)),e.add(t.stone,r,$(i+.4,.5,.8,0,cA,.45,iA),$(i,.25,.3,0,5.4,.2,iA))}(e,i,a),function(e,t,n){let{x:r,z:i,side:a,height:o,roof:s}=pA,c=[[2,3],[9.5,3],[16.5,3.4]].map(([e,t])=>({x:0,sill:e,width:1.7,height:t,arched:!0}));for(let s=0;s<4;s++){let l=new W().makeRotationY(s*Math.PI/2).setPosition(r,n,i).multiply(new W().makeTranslation(0,0,a/2));_A(e,t,l,a,o,c),e.add(t.stone,l,...[8,15,22,o].map(e=>$(a+.5,.4,.6,0,e,.25,iA))),e.add(t.stone,l,yw(new cu(mA.radius+.25,28).translate(0,mA.y,.12),4868680),yw(new cu(mA.radius,28).translate(0,mA.y,.24),0xf3f0e6)),e.add(t.joinery,l,$(.14,1.05,.05,0,mA.y,.36,oA),yw(new su(.8,.16,.05).translate(-.4,mA.y+.05,.33),oA))}let l=new W().makeTranslation(r,n+o+.4,i);e.add(t.stone,l,yw(new uu((a/2+.3)*Math.SQRT2,s,4).rotateY(Math.PI/4).translate(0,s/2,0),sA))}(e,i,a),xk(t,a+cA+.2,new rp({color:sA,roughness:.9}))}var bA={colour:[150,84,64],brick:!0},xA={colour:[176,150,118],brick:!0},SA={colour:[226,223,214],brick:!1},CA={colour:[214,198,164],brick:!1},wA={colour:[150,152,152],brick:!1},TA={finish:SA,base:xA,low:1,storeys:6,balconies:!0},EA={749734841:{finish:SA,base:xA,low:2,storeys:7,balconies:!0},48803797:TA,59538642:TA,379388843:{finish:xA,base:wA,low:1,storeys:5,balconies:!1},48063965:{finish:wA,base:xA,low:1,storeys:6,balconies:!1},47912667:{finish:CA,base:xA,low:1,storeys:5,balconies:!0}},ej={58693064:CA,58693023:bA,58692977:bA,58693060:SA,58693019:bA,58692986:CA,58693076:bA,58693036:SA},tj=[0x9977d7,...[EA,ej].flatMap(e=>Object.keys(e).map(Number))],nj=3.4,rj=2.5,ij=4.5,aj=.12,oj=3752779,sj=0xe6e3da,cj=8226956;function lj(e,t,n,{x:r,y:i,w:a,h:o},s,c){e.add(t.joinery,n,ww(a+.24,o+.24,r,i-.12,aj,s)),e.add(t.tiles,n,ww(a,o,r,i,aj*2,oj)),e.add(t.joinery,n,c===`up`?$(.09,o,.05,r,i,aj*3,s):$(a,.09,.05,r,i+o/2,aj*3,s))}function uj(e,t,n,r,i,a){e.add(t,n,yw(new gf(r,a-i).translate(0,(i+a)/2,0),0xffffff,tS))}var dj=(e,t)=>{let n=Math.max(1,Math.floor(e/t));return Array.from({length:n},(t,r)=>((r+.5)/n-.5)*e)};function fj(e,t,n,r,i){let[a,o]=[i(n.finish),i(n.base)],s=t.height/n.storeys,c=s*n.low,l=Math.min(...t.polygon.map(([e,t])=>r.height(e,t)));for(let r of gk(t.polygon)){let{place:i,width:u}=_k(r,l);uj(e,o.wall,i,u,-3,c),uj(e,a.wall,i,u,c,t.height),e.add(a.stone,i,$(u+.3,.3,.5,0,t.height,.2,sj),$(u+.1,.25,.3,0,c-.1,.15,sj)),u<ij||dj(u,nj).forEach((t,r)=>{for(let o=0;o<n.storeys;o++){let c=o*s,l=n.balconies&&o>=n.low&&r%3==1;lj(e,a,i,l?{x:t,y:c+.15,w:2.4,h:s-.75}:{x:t,y:c+.9,w:1.5,h:s-1.6},o<n.low?cj:sj,`up`),l&&e.add(a.joinery,i,$(3,.2,1.5,t,c-.1,1.5,sj),$(3,1,.06,t,c+.1,1.5,cj))}})}return xk(t.polygon,l+t.height,a.stone)}var pj=([[e],[t]])=>e>112&&t>112;function mj(e,t,n,r,i){let a=i(n),{height:o,polygon:s}=t,c=Math.min(...s.map(([e,t])=>r.height(e,t))),l=o/3;for(let t of gk(s)){let{place:n,width:r}=_k(t,c);if(uj(e,a.wall,n,r,-3,o),e.add(a.stone,n,$(r+.1,.35,.55,0,o-.1,.25,sj)),r<ij)continue;let i=dj(r,rj),s=pj(t);if(i.forEach((t,r)=>{let i=s&&r===0;i&&e.add(a.joinery,n,ww(1.7,3,t,0,aj,sj),ww(1.1,2.5,t,0,aj*2,3099202));for(let r=+!!i;r<3;r++)lj(e,a,n,{x:t,y:r*l+.85,w:1.1,h:l*(r===2?.45:.6)},sj,`across`)}),s){e.add(a.stone,n,$(r,.22,.2,0,l-.1,.12,sj));for(let t of[-1,1]){let i=t*(r/2-.7);e.add(a.wall,n,$(1,1.9,2,i,o,-3,0xffffff,tS)),e.add(a.stone,n,$(1.15,.15,2.15,i,o+1.9,-2.92,sj),...[-.6,0,.6].map(e=>$(.24,.5,.24,i,o+2.05,-4+e,0xa8674c)))}}}return xk(s,c+o-.1,a.stone)}var hj=160;function gj(e,t,n,r,i){let{w:a,h:o}=t,s=l7(a*hj,Math.round(o*hj));new C7(s,o,hj).box(0,0,a,o,n.board),s.fillStyle=n.letters,s.font=`600 ${o*.52*hj}px Avenir Next, Segoe UI, Roboto, sans-serif`,s.textAlign=`center`,s.textBaseline=`middle`,s.fillText(e,s.canvas.width/2,s.canvas.height/2);let c=new ru(s.canvas);return c.colorSpace=Et,new q(new gf(a,o).translate(r.x,r.y,r.z).applyMatrix4(i),new rp({map:c,roughness:.5}))}var _j={colour:[152,84,62],brick:!0},vj={colour:[138,134,124],brick:!1,stone:`rubble`},yj={colour:[206,204,198],brick:!1},bj={height:13.6,storeys:4,bands:0xd9d5ca,frames:0xeeece6,coping:0xc9c5ba,window:{width:1.9,height:1.75,apart:3.1,sill:.95,panes:3}},xj={height:3.1,storeys:1,frames:6975347,coping:0x9b9a95,window:{width:2.3,height:1.7,apart:2.8,sill:.8,panes:3}},Sj={height:12.4,storeys:3,bands:0xb9b3a4,frames:0xeeece6,coping:0xb9b3a4,window:{width:1.15,height:2.35,apart:2.5,sill:1.05,panes:2,arched:!0}},Cj=[[-95,-31.3],[-71.4,-34.2],[-72.8,-45.6],[-96.4,-42.7]],wj=[[-117,-32.4],[-97.5,-34.9],[-95,-46],[-119,-49]],Tj=[-6.8,5.6],Ej={width:5.2,rise:4},eM=4.4,tM=4869716,nM={along:-99.5,width:5.2,height:3};function rM(e,t,n,r,i){let a=Ej.width/2,o=new cd([[-a,0],[a,0],[0,Ej.rise]].map(([e,t])=>new V(e,t))),s=Math.hypot(a,Ej.rise);e.add(t.wall,n,yw(new _f(o).translate(r,i,.12),0xffffff,2.25));for(let o of[-1,1]){let c=o*Math.atan2(Ej.rise,a);e.add(t.stone,n,yw(new su(s+.3,.2,.5).rotateZ(-c).translate(r+o*a/2,i+Ej.rise/2+.06,0),0xc4beb0)),e.add(t.stone,n,yw(new su(s,.08,5).rotateZ(-c).translate(r+o*a/2,i+Ej.rise/2,-2.6),tM))}e.add(t.stone,n,$(.16,.9,.16,r,i+Ej.rise,.1,0xc4beb0),yw(new yf(.5,.1,8,24).translate(r,i+1.5,.14),0xc4beb0)),e.add(t.room,n,yw(new cu(.48,24).translate(r,i+1.5,.13),2764596))}var iM={colour:[168,132,88],brick:!0},aM=[159.8,-6.1],oM=9.6,sM=6.2,cM={height:3.7,back:1.3,out:.35,sign:.6},lM={width:4.3,height:1.9,apart:3.1,below:1.5},uM=3.5,dM={width:.7,out:.3,above:.45},fM=[2965347,8010308,3422267,0xe4e0d4,3495499,0xc9c4b6],pM=0xb9b4a6,mM=0xe9e8e2,hM={deep:2.8,height:3.05},gM=[`clothes`,`books`,`homeware`,`chemist`,`clothes`,`groceries`,`cafe`],_M=[[172,-17],[238,-17],[238,-40],[172,-40]],vM={height:8.4,storeys:3,frames:mM,coping:9402970,window:{width:1.5,height:1.15,apart:2.6,sill:.95,panes:2}},yM={storeys:3,frames:mM,coping:9402970,window:{width:1.6,height:1.2,apart:9,sill:1.4,panes:2}},bM={beyond:-76,post:.9,floor:3.3},xM={w:11,h:.8};function SM(e,t,n,{sill:r,width:i,height:a}){e.add(t.joinery,n,...Tw(i,a,.09,.08,-i/2,r,-.06,mM),...[-.25,0,.25].map(e=>$(.06,a,.06,e*i,r,-.08,mM))),e.add(t.room,n,ww(i,a,0,r,-.14,3752522)),e.add(t.glass,n,ww(i-.1,a-.1,0,r+.05,-.1))}function CM(e,t,n,r,i,a){let{place:o,width:s}=_k(n,r);{let n=o,r=s;{let{height:i,back:o,sign:s}=cM,c=i-s;e.add(t.stone,n,$(r,.04,o+1,0,i-.04,0,0xd6d3c9),$(.55,i+.6,.55,-r/2,-.6,0,pM));let l=a.corner?o:0,u=r-l,d=n.clone().multiply(new W().makeTranslation(a.corner===`left`?l/2:-l/2,0,0));a.corner===`right`?e.add(t.room,d,ww(u,c,0,0,-o-.06,a.fascia)):function(e,t,n,r,i){let{deep:a,height:o}=hM,[s,c]=[yw(new gf(r,a).rotateX(-Math.PI/2).translate(0,.09,-a/2),0xb0a491,.6),0xc2bcae];e.add(t.tiles,n,s),e.add(t.room,n,ww(r,o,0,0,-a,c),yw(new gf(r,a).rotateX(Math.PI/2).translate(0,o,-a/2),0xc4c1ba),...[-1,1].map(e=>yw(new gf(a,o).rotateY(-e*Math.PI/2).translate(e*r/2,o/2,-a/2),0xa9a296)),...gT(i.kind,{from:-r/2+.4,to:r/2-.4,deep:a,left:-r/2,right:r/2},i.random)),e.add(t.lights,n,...[-.3,0,.3].flatMap(e=>[-.8,-2].map(t=>$(1,.04,.12,e*r,o-.06,t,0xffffff))))}(e,t,d.clone().multiply(new W().makeTranslation(0,0,-o-.04)),u,a),e.add(t.glass,d,ww(u,c,0,0,-o)),e.add(t.joinery,d,$(u,s,.2,0,c,-o+.15,a.fascia),$(u,.25,.12,0,0,-o+.06,3816768),$(u,.07,.1,0,2.4,-o+.05,3816768),...[-.25,0,.25].map(e=>$(.07,c,.1,e*u,0,-o+.05,3816768)))}}let c=i-r,l=o.clone().multiply(new W().makeTranslation(0,0,cM.out)),u=[];for(let e=c-lM.below-lM.height;s>uM&&e>cM.height+.8;e-=lM.apart)u.push({x:0,sill:e,width:Math.min(lM.width,s-1.3),height:lM.height});e.add(t.wall,l,...nO(s,cM.height,c,u,tS),$(dM.width,c-cM.height-1+dM.above,dM.out,-s/2,cM.height+1,dM.out,0xffffff,tS));for(let n of u)SM(e,t,l,n);e.add(t.stone,l,$(s,.14,.5,0,c,.06,9402970),$(dM.width+.12,.12,.5,-s/2,c+dM.above,dM.out+.06,9402970),$(s,.22,cM.out+.1,0,cM.height-.02,.02,8153676))}function wM(e,t,n,r,i){let{place:a,width:o}=_k(n,r),{post:s,floor:c}=bM,l=i-r,[u,d]=[o-s,l-1.6];e.add(t.joinery,a,$(s,l+.6,.9,-o/2,-.6,cM.out+.3,mM),$(o,1.6,.8,0,d,cM.out+.3,mM),...[-.25,0,.25].map(e=>$(.07,d,.08,e*u,0,.02,9409945)));for(let n=c;n<d;n+=c)e.add(t.stone,a,$(u,.3,.3,0,n,0,0xa9b3b3));e.add(t.room,a,ww(o,l+.6,0,-.6,-.5,5857375)),e.add(t.glass,a,ww(u,d,0,0,0))}var TM=([e,t])=>Math.hypot(e-aM[0],t-aM[1])<2.5,EM=([e,t])=>TM(e)?`left`:TM(t)?`right`:void 0,eN=([[e,t],[n,r]])=>t>-7&&r>-7||e<161&&n<161;function tN(e){let t=[];for(let[n,r]of e){let e=t[t.length-1],i=e&&Math.abs(Math.sin(Math.atan2(r[1]-n[1],r[0]-n[0])-Math.atan2(e[1][1]-e[0][1],e[1][0]-e[0][0])));e&&i<.03?e[1]=r:t.push([n,r])}return t}var nN={y:.8,radius:.5,squash:.78},rN=13,iN={middle:new H(0,nN.y-.08,0),reach:nN.radius,spread:.17,size:.21,sprays:28,greens:yS};function aN(e){let t=l7(256,256);t.fillStyle=e?`#000`:`#74746a`,t.fillRect(0,0,256,256);let n=Z(23);for(let r=0;r<300;r++){let i=n()*Math.PI*2,a=Math.sqrt(n())*112,o=150+r/300*90+n()*15;t.fillStyle=e?`#fff`:`rgb(${o},${o},${o*.9})`,t.save(),t.translate(128+Math.cos(i)*a,128+Math.sin(i)*a),t.rotate(n()*Math.PI*2),t.beginPath(),t.ellipse(0,0,12,6,0,0,Math.PI*2),t.fill(),t.restore()}let r=new ru(t.canvas);return e||(r.colorSpace=Et),r}function oN(e,t,n,r){let i=t.clone().sub(e),a=new lu(r,n,i.length(),7).translate(0,i.length()/2,0);return a.applyQuaternion(new er().setFromUnitVectors(new H(0,1,0),i.normalize())),lC(a.translate(e.x,e.y,e.z),bS)}function sN(e,t,{middle:n,reach:r,spread:i,size:a,sprays:o,greens:s}){let c=[],l=[],u=[],d=[],f=new Ci;e.forEach((e,p)=>{let m=new G(s[p%s.length]);for(let s=0;s<o;s++){let o=new H(t()-.5,t()-.5,t()-.5).normalize();f.position.copy(e).addScaledVector(o,i*Math.cbrt(t())),f.rotation.set(t()*6.3,t()*6.3,t()*6.3),f.updateMatrix();let s=f.position.clone().sub(n),p=Math.min(1,s.length()/r),h=s.normalize().lerp(o,.35).normalize(),g=.4+.45*p+.3*Math.max(0,h.y)+t()*.12;for(let[e,t]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let n=new H(e-.5,t-.5,0).multiplyScalar(a).applyMatrix4(f.matrix);c.push(n.x,n.y,n.z),l.push(h.x,h.y,h.z),u.push(e,t),d.push(m.r*g,m.g*g,m.b*g)}}});let p=new rs;return p.setAttribute(`position`,new K(c,3)),p.setAttribute(`normal`,new K(l,3)),p.setAttribute(`uv`,new K(u,2)),p.setAttribute(`color`,new K(d,3)),p}var cN=function(){let e=new ap({vertexColors:!0,map:aN(!1),alphaMap:aN(!0),alphaTest:.35,alphaToCoverage:!0,side:2});return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;`)},e}();function lN(e){let t=Z(5),n=function(e){return Array.from({length:rN},(t,n)=>{let r=1-2*(n+.5)/rN,i=Math.sqrt(1-r*r),a=nN.radius*(.55+e()*.18);return new H(Math.cos(n*2.4)*i*a,nN.y+r*a*nN.squash,Math.sin(n*2.4)*i*a)})}(t),r=sN(n,t,iN),i=function(e){let t=new H(.008,.5,.006),n=e.filter((e,t)=>t%2==0).map(e=>oN(t,e,.011,.004));return fC([oN(new H,t,.024,.016),...n])}(n);return _C(e).flatMap(e=>{let n=vC(r,cN,e);return e.forEach((e,r)=>n.setColorAt(r,new G().setScalar(.88+t()*.24))),[vC(i,pC,e),n]})}var uN=0xe9b51c,dN=0xa97b4d,fN=0xcdc8bd,pN=[8362574,7178821,9676890],mN={street:7,square:5.6},hN=.2,gN=.18,_N=.36,vN={height:.45,wall:.3},yN={deep:.5,slats:4};function bN(e,t,n,r,i){let a=new W().lookAt(e,t,new H(0,1,0)),o=e.clone().add(t).multiplyScalar(.5);return yw(new su(n,r,e.distanceTo(t)).applyMatrix4(a).translate(o.x,o.y,o.z),i)}function xN({x:[e,t],z:[n,r],posts:i,bays:a},o,s,c){let l=new bw,u=new W().makeTranslation(0,o,0),d=e=>mN.street+(e-n)/(r-n)*(mN.square-mN.street),f=(e,t,n=0)=>new H(e,d(t)-n,t),p=Array.from({length:a+1},(n,r)=>e+(t-e)*r/a);for(let e of p){for(let t of i)l.add(s,u,$(gN,d(t),gN,e,0,t+gN/2,uN));l.add(s,u,bN(f(e,n),f(e,r),hN,.32,uN))}for(let a of[n,...i,r])l.add(s,u,bN(f(e,a),f(t,a),hN,.26,uN));p.slice(1).forEach((e,t)=>{let i=(n+r)/2,[a,o]=t%2?[e,p[t]]:[p[t],e];l.add(s,u,bN(f(a,n),f(o,i),.1,.12,uN),bN(f(o,i),f(a,r),.1,.12,uN))});for(let i=n+.2;i<r;i+=_N)l.add(c,u,bN(f(e,i,-.2),f(t,i,-.2),.12,.05,dN));let m=Z(77),h=[];for(let a of p)for(let s of i){for(let e=.5;e<d(s)-.4;e+=.34)h.push({x:a+(m()-.5)*.2,y:o+e,z:s+(m()-.5)*.2,turn:m()*6,scale:.62+m()*.3});for(let i=0;i<46;i++){let[i,c]=[(m()+m()-1)*2.6,(m()+m()-1)*3];a+i<e||a+i>t||s+c<n||s+c>r||h.push({x:a+i,y:o+d(s+c)+.12,z:s+c,turn:m()*6,scale:[1.5,.7,1.5]})}}let g=sN([new H(0,0,0)],Z(5),{middle:new H(0,-.1,0),reach:.34,spread:.24,size:.22,sprays:18,greens:pN});return l.group().add(vC(g,cN,h))}function SN(e,{outline:t,seats:n},r,i,a){t.forEach((o,s)=>{let{place:c,width:l}=_k([o,t[(s+1)%t.length]],r);if(e.add(i,c,$(l+vN.wall*.7,vN.height+.4,vN.wall,0,-.4,vN.wall/2,fN)),n.includes(s))for(let t=0;t<yN.slats;t++){let n=yN.deep/yN.slats;e.add(a,c,$(l-.7,.05,n*.84,0,vN.height,vN.wall/2+.1-t*n,dN))}})}function CN({x:e,z:t},n,r,i){let a=new bw,o=new W().makeTranslation(e,n,t),s=(e,t,n,r)=>yw(new yf(e,n,8,32).rotateX(Math.PI/2).translate(0,t,0),r);a.add(r,o,yw(new lu(3.1,3.1,.03,40).translate(0,.015,0),0xb8483c),s(1.6,4.3,.09,0xf2f0ea),s(1.6,3.4,.04,0xf2f0ea));for(let e=0;e<6;e++){let[t,n]=[Math.cos(e*Math.PI/3)*1.5,Math.sin(e*Math.PI/3)*1.5];a.add(r,o,yw(new lu(.06,.06,4.3,10).translate(t,2.15,n),0xf2f0ea))}for(let e of[.7,1.7,2.7])a.add(i,o,yw(new lu(1.45,1.45,.1,32).translate(0,e,0),dN)),a.add(r,o,s(1.5,e+.55,.03,0xf2f0ea));let[c,l]=[new H(-1.2,1.75,.4),new H(-3,.25,1.1)];return a.add(r,o,bN(c,l,.55,.05,0xd9dcde)),a.group()}function wN({canopy:e,stage:t,beds:n,play:r},i){let a=new rp({vertexColors:!0,roughness:.45}),o=new rp({vertexColors:!0,roughness:.75}),s=new rp({vertexColors:!0,roughness:.88}),c=(e,t)=>i.height(e,t)+b5.granite,l=new bw;for(let e of n)SN(l,e,c(...e.outline[0]),s,o);return l.group().add(xN(e,c((e.x[0]+e.x[1])/2,e.posts[0]),a,o),function(e,t,n){return new q(yw(new pf(new cd(e.map(([e,t])=>new V(e,-t))),{depth:.45,bevelEnabled:!1}).rotateX(-Math.PI/2).translate(0,t,0),dN),n)}(t,c(...t[0]),o),CN(r,c(r.x,r.z),a,o))}var TN=690980331,EN=46606575,eP=0x9977d6,tP=58693066,nP=380142825,rP=[TN,EN,eP,tP,nP,...tj],iP={colour:[214,211,203],brick:!1},aP={colour:[140,88,68],brick:!0},oP={height:9.4,storeys:2,bands:9276036,frames:5988709,coping:7034182,window:{width:2.1,height:1.5,apart:5.2,sill:2,panes:3}},sP={colour:[206,194,168],brick:!1},cP={storeys:2,frames:0xe9e6dc,coping:0xa8a294,window:{width:1,height:1.6,apart:4.6,sill:.8,panes:2}},lP=.18,uP={x:-73,width:11,height:5.6},dP={height:.85,thick:.3,pier:1.25};function fP(e,t,n){let{width:r,height:i}=uP;e.add(t.room,n,ww(r,i,0,0,.04,5002070)),e.add(t.lights,n,...[-4,-2,0,2,4].map(e=>$(1.2,.05,.03,e,3.1,.08,0xffffff))),e.add(t.joinery,n,...Array.from({length:8},(e,t)=>$(.1,i,.18,(t/7-.5)*r,0,.22,4014919)),$(r,.12,.18,0,2.5,.22,4014919),$(r+.4,.2,.3,0,i,.28,4014919),$(r+1.6,.24,2.2,0,3.2,2.2,4014919)),e.add(t.glass,n,ww(r,i,0,0,.1))}function pP(e,t,n,r){n.slice(1).forEach((i,a)=>{let o=n[a],s=Math.max(1,Math.round(Math.hypot(i[0]-o[0],i[1]-o[1])/3)),c=e=>[o[0]+(i[0]-o[0])*e,o[1]+(i[1]-o[1])*e];for(let n=0;n<s;n++){let[i,a]=[c(n/s),c((n+1)/s)],{place:o,width:l}=_k([i,a],r.height(...i)+b5.footpath);e.add(t.wall,o,$(l+.05,dP.height+.5,dP.thick,0,-.5,dP.thick/2,0xffffff,2.25)),e.add(t.stone,o,$(l+.05,.09,dP.thick+.1,0,dP.height,dP.thick/2+.05,0xb5b0a4))}});for(let[i,a]of[n[0],n[n.length-1]]){let n=new W().makeTranslation(i,r.height(i,a),a);e.add(t.wall,n,$(.5,dP.pier+.5,.5,0,-.5,.25,0xffffff,2.25)),e.add(t.stone,n,$(.62,.12,.62,0,dP.pier,.31,0xb5b0a4))}}function*mP(e,t,n,r){let i=lk(n,r),a=t=>e.context.find(e=>e.id===t).polygon;yield function(e,t,n){let r=new wi,i=new bw,a=t.height(-100,-30),o=n(_j),s=gk(e);for(let e of s)bk(i,o,e,a,bj);let c=s.filter(([e,t])=>e[1]>-32&&t[1]>-32).reduce((e,t)=>Math.abs(e[1][0]-e[0][0])>Math.abs(t[1][0]-t[0][0])?e:t),l=n(yj);for(let e of gk(wj))bk(i,l,e,a+bj.height,xj);{let e=n(vj),t=gk(Cj);for(let n of t)bk(i,e,n,a,Sj);let{place:r,width:o}=_k(t.reduce((e,t)=>e[0][1]+e[1][1]>t[0][1]+t[1][1]?e:t),a),s=new cd([[.3,0],[-5.75,eM],[-11.8,0]].map(([e,t])=>new V(e,t)));i.add(e.stone,r,yw(new pf(s,{depth:o,bevelEnabled:!1}).rotateY(-Math.PI/2).translate(o/2,Sj.height+.1,0),tM));for(let t of Tj)rM(i,e,r,t,Sj.height);for(let t of[-o/2+.9,0,o/2-.9])i.add(e.wall,r,$(1.5,4.2,.9,t,Sj.height+2.2,-5.3,0xffffff,2.25)),i.add(e.stone,r,$(1.7,.2,1.1,t,Sj.height+6.4,-5.2,0xb9b3a4))}let u=new rp({color:5593179,roughness:.95});return r.add(function(e,t,n,r){let{place:i}=_k(n,r),[[a],[o]]=n,s=nM.along-(a+o)/2;return e.add(t.joinery,i,$(nM.width+1.6,.28,3.4,s,nM.height+.1,3.4,3099491),...[-1,1].map(e=>$(.14,nM.height+.1,.14,s+e*(nM.width/2+.4),0,3.1,9409945)),...[-2,-1,0,1,2].map(e=>$(.08,nM.height,.1,s+e*nM.width/4,0,.12,0xd8dbdc))),e.add(t.room,i,ww(nM.width,nM.height,s,0,.03,5659742)),e.add(t.glass,i,ww(nM.width,nM.height,s,0,.06)),gj(`St. Michael's Hospital`,{w:5.6,h:.62},{board:`#cfd3d3`,letters:`#1d4a6b`},{x:s,y:nM.height+.75,z:3.42},i)}(i,o,c,a),i.group(),xk(e,a+bj.height,u),xk(wj,a+bj.height+xj.height,u)),r}(a(TN),t,i),yield function(e,t,n){let r=new bw,i=n(iP),a=t.height(uP.x,47);for(let t of gk(e)){let{place:e}=_k(t,a),[[n,o],[s,c]]=t,l=Math.abs(o-48)<.2&&Math.abs(c-48)<.2&&Math.min(n,s)<uP.x&&Math.max(n,s)>uP.x,u=(n+s)/2;bk(r,i,t,a,oP,e=>!l||Math.abs(u-e.x-uP.x)>uP.width/2+1.4),l&&fP(r,i,e.multiply(new W().makeTranslation(u-uP.x,b5.granite,0)))}return r.group().add(xk(e,a+oP.height,new rp({color:6711402,roughness:.95})))}(a(EN),t,i);let o=e.landmarks;yield wN(o,t),yield function(e,t,n,r){let i=new bw;for(let{building:a,line:o}of e){let{height:e}=t.find(e=>e.id===a),s=r(sP),c=n.height(...o[0]),{place:l,width:u}=_k(o,c),d=new H(0,0,lP).transformDirection(l).multiplyScalar(lP);bk(i,s,o.map(([e,t])=>[e+d.x,t+d.z]),c,{...cP,height:e},t=>t.sill>e/2),i.add(s.wall,l,...[-1,1].map(t=>$(.04,e,lP,t*(u/2-.02),0,lP/2,0xffffff,2.25)))}return i.group()}(o.sideWalls,e.buildings,t,i);let s=new bw;for(let e of o.yardWalls)pP(s,i(aP),e,t);yield s.group(),yield function(e,t,n){let r=new bw,i=n(iM),a=Z(77),o=t.height(...aM)+b5.footpath,s=o+oM;for(let n of tN(gk(e))){let[[e,o],[c,l]]=n;if(!eN(n)){let a=Math.min(t.height(e,o),t.height(c,l));bk(r,i,n,a,{...yM,height:s-a});continue}let u=Math.max(1,Math.round(Math.hypot(c-e,l-o)/sM)),d=t=>[e+(c-e)*t,o+(l-o)*t];for(let e=0;e<u;e++){let n=[d(e/u),d((e+1)/u)],o=d((e+.5)/u),c=t.height(...o)+b5.footpath;o[1]<bM.beyond?wM(r,i,n,c,s):CM(r,i,n,c,s,{fascia:Q(fM,a),kind:Q(gM,a),random:a,corner:EM(n)})}}{let e=new W().makeTranslation(aM[0]+.45,o,aM[1]),t=cM.out+dM.out;r.add(i.wall,e,$(1.6,oM-cM.height+dM.above,1.6,0,cM.height,t,0xffffff,tS)),r.add(i.stone,e,$(1.5,cM.height+.6,1.5,0,-.6,t-.05,pM),$(1.75,.14,1.75,0,oM+dM.above,t+.08,9402970))}for(let e of gk(_M))bk(r,i,e,s,vM);let c=new rp({color:6711402,roughness:.95}),l=e=>gj(`Dún Laoghaire Shopping Centre`,xM,{board:`#e9e8e2`,letters:`#33373a`},{x:0,y:8.799999999999999,z:cM.out+dM.out+.08},_k(e,o).place);return r.group().add(xk(e,s,c),xk(_M,s+vM.height,c),l([[161,-6.1],[175,-6.05]]),l([[157.9,-34],[158.8,-20.5]]))}(a(eP),t,i),yield function(e,t,n,r){let i=new bw,a=r(Sk),o=n.height(...e[e.length-3]);return function(e,t,n,r){for(let i of gk(n)){let{place:n,width:a}=_k(i,r);e.add(t.wall,n,...nO(a,-2.5,Tk,[],tS)),e.add(t.stone,n,$(a+.1,.3,.45,0,Tk,.08,Ck));let o=Math.floor(a/eA.apart);for(let r=0;r<o;r++){let i=((r+.5)/o-.5)*a;e.add(t.wall,n,$(eA.width,Tk+eA.above+Ek,eA.out+.3,i,-2.5,eA.out,0xffffff,tS)),e.add(t.stone,n,$(eA.width+.1,.16,eA.out+.45,i,Tk+eA.above,eA.out+.06,Ck));for(let r of[-1,1])e.add(t.room,n,ww(.35,5.799999999999999,i+r*(eA.width/2+.3),1.6,.03,wk))}}}(i,a,e,o),function(e,t,n,r){let{belfry:i,height:a,buttress:o}=tA,s={x:0,sill:i.sill,width:i.width,height:i.height,arched:!0},c=[6,13].map(e=>({x:0,sill:e,width:.7,height:2.4,arched:!0}));for(let l of gk(n)){let{place:n,width:u}=_k(l,r);e.add(t.wall,n,...nO(u,-2.5,a,[s,...c],tS));for(let r of[s,...c])e.add(t.room,n,ww(r.width,r.height+r.width/2,r.x,r.sill,-.16,wk));e.add(t.stone,n,$(.22,i.height,.2,0,i.sill,-.02,Ck),...[12,19.6,a].map(e=>$(u+.4,.3,.5,0,e,.16,Ck)));for(let r of[-1,1])e.add(t.wall,n,$(o,21.5,.9,r*(u/2-o/2),-2.5,.7,0xffffff,tS),$(o*.8,a-19,.5,r*(u/2-o/2),19,.3,0xffffff,tS))}let[l,u]=[0,1].map(e=>n.reduce((t,n)=>t+n[e],0)/n.length),d=new W().makeTranslation(l,r+a,u),f=(e,t,n,r,i)=>yw(new uu(e,t,n).rotateY(Math.PI/n).translate(r,t/2,i),0xffffff,tS),p=tA.side/2-.7;e.add(t.wall,d,f(nA.foot,nA.height,8,0,0),...[[-1,-1],[-1,1],[1,-1],[1,1]].map(([e,t])=>f(.8,5,8,e*p,t*p))),e.add(t.stone,d,$(.14,2,.14,0,nA.height-.2,.07,Ck),$(.9,.14,.14,0,nA.height+.9,.07,Ck))}(i,a,t,n.height(...t[0])),i.group().add(xk(e,o+Tk,new rp({color:8223605,roughness:.95})))}(a(tP),a(nP),t,i),yield function(e,t,n){let r=new bw,i=new wi;for(let a of e)a.id in EA&&i.add(fj(r,a,EA[a.id],t,n)),a.id in ej&&i.add(mj(r,a,ej[a.id],t,n)),a.id===0x9977d7&&i.add(yA(r,a.polygon,t,n));return i.add(r.group())}(e.context,t,i)}var hP=(e,t)=>[],gP=3.2,_P=1.5,vP=.05,yP={u:.08,v:.1},bP=new G(_S),xP=new G(0xffffff),SP=[0xb9b2a6,0xa79a8d,0xc4bfb4,0xa58f82,0xb4b6b4],CP=()=>({positions:[],uvs:[],colours:[]});function wP({positions:e,uvs:t,colours:n},r){let i=new rs;return i.setAttribute(`position`,new K(e,3)),i.setAttribute(`uv`,new K(t,2)),i.setAttribute(`color`,new K(n,3)),i.computeVertexNormals(),new q(i,r)}function TP(e,t,n,r,i,a,o){e.positions.push(t,n,r),e.uvs.push(i,a),e.colours.push(o.r,o.g,o.b)}function EP(e){let t=e.polygon.map(([e,t])=>new V(e,t));return uf.isClockWise(t)?t.reverse():t}function eF(e,t,n,r,i,a,o,s=[]){let c=EP(e),l=iw(e),u=t+l,d=-o/i,f=Math.max(1,Math.round(l/i));c.forEach((e,r)=>{let l=c[(r+1)%c.length];if(function(e,t,n){let[r,i]=[(e.x+t.x)/2,(e.y+t.y)/2];return n.some(([e,t,n,a])=>{let[o,s]=[n-e,a-t],c=Math.max(0,Math.min(1,((r-e)*o+(i-t)*s)/(o*o+s*s)));return Math.hypot(e+o*c-r,t+s*c-i)<vP})}(e,l,s))return;let p=Math.max(1,Math.round(e.distanceTo(l)/i));for(let[r,i,s,c]of[[e,t-o,0,d],[e,u,0,f],[l,u,p,f],[e,t-o,0,d],[l,u,p,f],[l,t-o,p,d]])TP(n,r.x,i,r.y,s,c,a)});for(let[e,t,n]of uf.triangulateShape(c,[]))for(let i of[e,n,t])TP(r,c[i].x,u,c[i].y,0,0,bP)}function tF(e,t,n,r,i){let a=EP(e);a.forEach(({x:e,y:o},s)=>{let{x:c,y:l}=a[(s+1)%a.length];for(let[a,s,u]of[[e,t,o],[e,n,o],[c,n,l],[e,t,o],[c,n,l],[c,t,l]])TP(r,a,s,u,yP.u,yP.v,i)})}function nF(e,t){let n=e.polygon.map(e=>e[0]),r=e.polygon.map(e=>e[1]),i=(Math.min(...n)+Math.max(...n))/2,a=(Math.min(...r)+Math.max(...r))/2,o=new q(new uu(3.6,22,8),new ap({color:7829882}));return o.position.set(i,t.height(i,a)+e.height+11,a),o}function rF(e,t,n,r,i=[],a=iS){let o=new wi,s=CP(),c=[],l=new Map;for(let t of e){let e=t.use===`house`?iS(t):a(t),r=l.get(e)??CP();l.set(e,r);let o=n.height(...t.polygon[0]);eF(t,o,r,s,tS,xP,_P,i),c.push(...aw(t,o,!0))}for(let[e,t]of l)o.add(wP(t,new ap({map:_7(rS(e),r)})));let u=CP();for(let e of t){let t=new G(SP[e.id%SP.length]),r=e.polygon.map(([e,t])=>n.height(e,t)),i=Math.max(...r);tF(e,Math.min(...r)-_P,i,u,t),eF(e,i,u,s,gP,t,0),c.push(...aw(e,i,!1))}o.add(wP(u,new ap({vertexColors:!0,map:function(e){let t=l7(256,256),n=(e,n,r,i,a)=>{t.fillStyle=a,t.fillRect(e,n,r,i)};n(0,0,256,256,`#d6d2ca`),d7(t,14,Z(61)),n(0,0,256,3,`rgba(0,0,0,0.1)`),n(74,46,108,146,`rgba(0,0,0,0.16)`),n(78,52,100,136,`#eceae4`);for(let e of[84,131]){let r=t.createLinearGradient(0,58,0,182);r.addColorStop(0,`#9aa7b0`),r.addColorStop(.55,`#59646d`),r.addColorStop(1,`#454e56`),t.fillStyle=r,t.fillRect(e,58,41,124),n(e,96,41,5,`#eceae4`)}return n(68,188,120,9,`#efece5`),n(68,197,120,4,`rgba(0,0,0,0.2)`),_7(t,e)}(r)}))),o.add(wP(s,pC),new q(fC(c),pC));for(let e of t)e.spire&&o.add(nF(e,n));return o}var iF=`
  float chance(vec2 cell, float salt) {
    uvec2 q = uvec2(ivec2(cell)) * uvec2(1597334673u, 3812015801u) + uint(salt) * 2798796415u;
    return float((q.x ^ q.y ^ (q.x >> 15)) * 1597334673u) / 4294967295.0;
  }
  float spots(vec2 at, float size) {
    vec2 cell = floor(at / size);
    vec2 middle = (cell + 0.2 + 0.6 * vec2(chance(cell, 3.0), chance(cell, 4.0))) * size;
    float across = 0.008 + 0.014 * chance(cell, 5.0);
    return step(chance(cell, 6.0), 0.22) * (1.0 - smoothstep(across * 0.7, across, distance(at, middle)));
  }`;function aF(e,{across:t,down:n,metres:r,variation:i}){let a=e.onBeforeCompile,o=e.customProgramCacheKey();return e.onBeforeCompile=(o,s)=>{a.call(e,o,s),o.fragmentShader=o.fragmentShader.replace(`#include <common>`,`#include <common>
${iF}`).replace(`#include <map_fragment>`,`#include <map_fragment>
        vec2 laid = vec2(vMapUv.x, -vMapUv.y) * vec2(${t}.0, ${n}.0);
        float crowded = max(fwidth(laid.x), fwidth(laid.y));
        float course = floor(laid.y);
        vec2 slab = vec2(floor(laid.x + mod(course, 2.0) * 0.5), course);
        float odd = chance(slab, 1.0);
        float tone = (odd - 0.5) * ${i.toFixed(3)} - step(odd, 0.05) * 0.1 + step(0.97, odd) * 0.08;
        vec3 hue = mix(vec3(1.03, 1.0, 0.95), vec3(0.97, 1.0, 1.04), chance(slab, 2.0));
        float near = 1.0 - smoothstep(0.3, 1.2, crowded);
        diffuseColor.rgb *= mix(vec3(1.0), (1.0 + tone) * hue, near);
        diffuseColor.rgb *= 1.0 - 0.38 * near * spots(vMapUv * ${r.toFixed(2)}, 0.4);`)},e.customProgramCacheKey=()=>`${o} slabs ${t} ${n} ${i}`,e}var oF=.2,sF=.16,cF=12,lF=.012,uF={yellow:0xb79a45,white:0xc4c4c0,steel:9277844};function dF(e,t){return e.flatMap((n,r)=>{let i=e[(r+1)%e.length],a=t(n),o=t(i),s=a>=0?[n]:[];if(a>0!=o>0&&a!==o){let e=a/(a-o);s.push([n[0]+(i[0]-n[0])*e,n[1]+(i[1]-n[1])*e])}return s})}function fF(e,t){let{x0:n,z0:r,step:i}=t.grid,a=(e,t)=>Math.floor((e-t)/i),o=e.map(e=>e[0]),s=e.map(e=>e[1]),c=[];for(let t=a(Math.min(...o),n);t<=a(Math.max(...o),n);t++){let o=n+t*i,l=dF(dF(e,e=>e[0]-o),e=>o+i-e[0]);for(let e=a(Math.min(...s),r);e<=a(Math.max(...s),r);e++){let t=r+e*i,n=dF(dF(l,e=>e[1]-t),e=>t+i-e[1]),a=e=>e[0]-o+e[1]-t-i;c.push(dF(n,a),dF(n,e=>-a(e)))}}return c.filter(e=>e.length>2)}var pF=class{positions=[];uvs=[];vertex(e,t,n,r,i){this.positions.push(e,t,n),this.uvs.push(r,i)}geometry(){let e=new rs;return e.setAttribute(`position`,new K(this.positions,3)),e.setAttribute(`uv`,new K(this.uvs,2)),e.computeVertexNormals(),e}};function mF(e,t,n,r,i,a){let o=([e,t])=>new V(e,t),s=[t,...n].flat();for(let[c,l,u]of uf.triangulateShape(t.map(o),n.map(e=>e.map(o))))for(let t of fF([s[c],s[l],s[u]],r))for(let n=1;n<t.length-1;n++){let o=[t[0],t[n],t[n+1]],[s,c,l]=o,u=(c[1]-s[1])*(l[0]-s[0])-(c[0]-s[0])*(l[1]-s[1]);for(let[t,n]of u>0?o:[s,l,c])e.vertex(t,r.height(t,n)+i,n,t/a,n/a)}}function hF(e,t,n,r){t.forEach(([i,a],o)=>{let[s,c]=t[(o+1)%t.length],l=Math.ceil(Math.hypot(s-i,c-a)/n.grid.step);for(let t=0;t<l;t++){let o=e=>[i+(s-i)*e/l,a+(c-a)*e/l],[u,d]=o(t),[f,p]=o(t+1),m=n.height(u,d)+r,h=n.height(f,p)+r,g=[[u,m,d],[f,h,p],[f,h-oF-r,p],[u,m-oF-r,d]];for(let t of[0,1,2,0,2,3])e.vertex(g[t][0],g[t][1],g[t][2],0,0)}})}function gF(e,t){return e.polygonOffset=!0,e.polygonOffsetUnits=t,e}function*_F(e,t,n){let r=new pF,i=[...new Set(e.map(e=>e.material))];for(let[a,o]of i.entries()){let{look:i,metres:s}=n.surface(o),c=new pF,l=b5[o];for(let n of e.filter(e=>e.material===o))if(mF(c,n.polygon,n.holes,t,l,s),l>0)for(let e of[n.polygon,...n.holes])hF(r,e,t,l);yield new q(c.geometry(),gF(i,a*cF))}yield new q(r.geometry(),n.edge)}function vF(e,t,n){let r=new wi;for(let i of[`white`,`yellow`,`steel`]){let a=new pF;for(let n of e)n.colour===i&&mF(a,n.polygon,n.holes,t,lF,1);r.add(new q(a.geometry(),gF(n.paint(uF[i]),-4)))}return r}function yF([e,t,n,r],i,a){let[o,s]=[n-e,r-t],c=Math.max(0,Math.min(1,((i-e)*o+(a-t)*s)/(o*o+s*s)));return Math.hypot(i-e-o*c,a-t-s*c)}var bF=1.25,xF=.4,SF={height:.85,depth:.22},CF={width:.34,height:1.2},wF={width:1,height:.95,bars:7},TF=[0xa8a59c,0xc8c3b6,9857370,9276036],EF=0xb9b6ae,eI=[6254664,5596735,7109200],tI=6,nI=.55;function rI(e,t,n){return lC(new bf(new xu(e.map(e=>new H(...e))),24,t,8),n)}var iI=`steered`,aI=1776927,oI=2968163,sI=3955574,cI=0xd8472f,lI=3425884,uI=2435115,dI=.72;function fI(e,t,n){return lC(new bf(new xu(e.map(e=>new H(...e))),20,t,12),n)}var pI=(e,t,[n,r,i],a=aI)=>lC(new yf(e,t,8,40).rotateY(Math.PI/2).translate(n,r,i),a),mI=(e,t)=>e.map(([e,n,r])=>[e*t,n,r]),hI=e=>[-1,1].flatMap(e);function gI(e){let t=new q(fC(e),pC);return t.frustumCulled=!1,t}function _I(e,t,n=1){return e?[-1,1].map(r=>{let i=e(r);return i.scale.multiplyScalar(n),i.position.set(t[0]*r,t[1],t[2]),i}):[]}var vI=3812388,yI=.007,bI=new H(0,1,0),xI=class{mesh;ends=new Map;span=new Ci;constructor(e){this.mesh=new ll(new lu(yI,yI,1,5),new ap({color:vI}),e),this.mesh.frustumCulled=!1}start(){this.ends.clear()}hold(e,t,{poses:n,held:r},i,a){let{data:o,width:s}=n.image,c=(i*s+r.bone*3)*4,l=Array.from({length:12},(e,t)=>ph.fromHalfFloat(o[c+t])),u=r.at.clone().applyMatrix4(new W().set(...l,0,0,0,1)).applyMatrix4(a);this.ends.set(e,{...this.ends.get(e),[t===`dog`?`collar`:`hand`]:u})}finish(){this.mesh.count=0;for(let{hand:e,collar:t}of this.ends.values()){if(!e||!t)continue;let n=t.clone().sub(e);this.span.position.copy(e).addScaledVector(n,.5),this.span.scale.set(1,n.length(),1),this.span.quaternion.setFromUnitVectors(bI,n.normalize()),this.span.updateMatrix(),this.mesh.setMatrixAt(this.mesh.count++,this.span.matrix)}this.mesh.instanceMatrix.needsUpdate=!0}},SI=0xe6e4da,CI={length:.58,width:.24,depth:.07},wI={height:8.2,wiresAt:7,arm:1},TI=(e,t,n,r,i)=>lC(new lu(e,t,r-n,12).translate(0,(n+r)/2,0),i);function EI(e,t,n){let r=new rd(new H(0,e,0),new H(.05,e+n,0),new H(t,e+n,0)),i=[uC(CI.length,CI.depth,CI.width,0,0,0,fS),uC(CI.length*.7,.015,CI.width*.75,.04,-.015,0,SI)];return[lC(new bf(r,10,.03,6),fS),...i.map(r=>r.rotateZ(.08).translate(t+CI.length*.4,e+n-CI.depth/2,0))]}function eL(e){return[TI(.075,.08,0,1.1,fS),TI(.04,.06,1.1,e-.5,fS),...EI(e-.5,e*.13,.5)]}var tL=2369322,nL=5981748,rL=[0xc8324a,0xe06a8c,0xf2efe6,9063080,0xe8973a],iL=[6126149,7113292,5007932],aL={bracket:3.78,drop:.5,out:.5},oL={wide:.44,tall:.86,lean:.2},sL=`#efece2`,cL={"open-board":[`We are`,`OPEN`],"coffee-board":[`Fresh`,`COFFEE`]};function lL(){return fC([...[-1,1].flatMap(e=>{let t=[-1,1].map(e=>uC(.03,oL.tall,.035,0,0,e*oL.wide/2,8018492));return t.push(uC(.03,.04,oL.wide,0,oL.tall-.04,0,8018492),uC(.015,oL.tall-.16,oL.wide,0,.12,0,2040355)),t.map(t=>t.rotateZ(e*oL.lean).translate(e*Math.sin(oL.lean)*oL.tall,0,0))}),dC(.006,.01,0,.3,0,tL)])}function uL(e){let t=l7(220,360);t.fillStyle=`#25292a`,t.fillRect(0,0,220,360),t.textAlign=`center`,t.fillStyle=sL,t.font=`italic 44px Georgia, serif`,t.fillText(e[0],110,110),t.font=`bold 50px Georgia, serif`,t.fillText(e[1],110,180,200),t.strokeStyle=sL,t.lineWidth=3;for(let e of[40,215,320])t.beginPath(),t.moveTo(40,e),t.bezierCurveTo(80,e-12,140,e+12,180,e),t.stroke();let n=new ru(t.canvas);return n.colorSpace=Et,n.anisotropy=4,new ap({map:n})}var dL=()=>{let[e,t]=[oL.wide-.05,oL.tall-.18];return[1,-1].map(n=>new gf(e,t).translate(0,.13+t/2,.012).rotateY(n*Math.PI/2).rotateZ(n*oL.lean).translate(n*Math.sin(oL.lean)*oL.tall,0,0))};function fL(e,t){let n=n=>e.filter(e=>e.kind===n).map(t),r=[],i=n(`flower-basket`);if(i.length){let{iron:e,leaves:t}=function(){let e=Z(23),t=new H(0,aL.bracket-aL.drop,aL.out),n=lC(new vf(.2,12,6,0,Math.PI*2,Math.PI/2,Math.PI/2).translate(...t.toArray()),nL),r=[0,2.1,4.2].map(e=>lC(new bf(new td(t.clone().add(new H(Math.cos(e)*.19,0,Math.sin(e)*.19)),new H(0,aL.bracket,aL.out)),1,.005,4),tL)),i=Array.from({length:46},(n,r)=>{let[i,a]=[e()*6.3,e()],o=.17+.13*Math.sqrt(1-a*.8),s=t.clone().add(new H(Math.cos(i)*o,-.2+a*.42,Math.sin(i)*o));return lC(new hf(.022+e()*.016,0).translate(...s.toArray()),rL[r%rL.length])}),a=[[0,.1,0],[.14,.02,0],[-.13,.03,.06],[0,0,-.14],[.05,-.12,.17],[-.12,-.14,-.1]].map(([e,n,r])=>t.clone().add(new H(e,n,r)));return{iron:fC([uC(.03,.03,aL.out+.05,0,aL.bracket,aL.out/2,tL),uC(.05,.3,.02,0,aL.bracket-.24,.02,tL),n,...r,...i]),leaves:sN(a,e,{middle:t,reach:.34,spread:.13,size:.16,sprays:9,greens:iL})}}();r.push(vC(e,pC,i),vC(t,cN,i))}for(let e of Object.keys(cL)){let t=n(e);if(!t.length)continue;let i=uL(cL[e]);r.push(vC(lL(),pC,t),...dL().map(e=>vC(e,i,t)))}return r}var pL=(e,t,n,r)=>Array.from({length:r},(i,a)=>{let o=t/r;return uC(e,.05,o*.82,0,n,(a+.5)*o-t/2,mS)}),mL={bench:()=>[...pL(1.58,.5,.42,4),uC(.1,.42,.46,-.6,0,0,pS),uC(.1,.42,.46,.6,0,0,pS),uC(1.58,.1,.04,0,.62,-.28,mS),uC(1.58,.1,.04,0,.76,-.31,mS),uC(.05,.45,.05,-.6,.42,-.31,pS),uC(.05,.45,.05,.6,.42,-.31,pS)],seat:()=>[...pL(.62,.55,.42,4),uC(.5,.42,.08,0,0,0,pS),uC(.62,.1,.04,0,.62,-.28,mS),uC(.62,.1,.04,0,.76,-.31,mS),...[-.22,.22].map(e=>uC(.05,.46,.05,e,.41,-.33,pS))],"low-table":()=>[...pL(1.14,.58,.44,4),uC(.08,.44,.5,-.42,0,0,pS),uC(.08,.44,.5,.42,0,0,pS)],"picnic-table":()=>[...pL(2.2,.76,.72,5),...[-.62,.62].map(e=>uC(2.2,.05,.3,0,.43,e,mS)),...[-.75,.75].flatMap(e=>[uC(.08,.72,.6,e,0,0,pS),uC(.08,.06,1.4,e,.37,0,pS)])],bin:()=>[uC(.62,1.05,.62,0,0,0,pS),uC(.7,.08,.7,0,1.05,0,fS),uC(.4,.14,.64,0,.82,0,1316634)],"bike-stand":()=>[lC(new bf(new xu([[-.38,0],[-.38,.6],[-.28,.78],[.28,.78],[.38,.6],[.38,0]].map(([e,t])=>new H(e,t,0)),!1,`catmullrom`,.2),18,.025,6),fS)],bollard:()=>[dC(.12,.7,0,0,0,hS),dC(.09,.06,0,.7,0,hS)],"post-box":()=>[dC(.24,1.35,0,0,0,3103292,14),dC(.28,.1,0,1.35,0,3103292,14)],lamp:()=>eL(7),"side-lamp":()=>eL(4.5),"lamp-pole":function(){let{height:e,wiresAt:t}=wI;return[TI(.13,.135,0,1,2500650),TI(.115,.125,1,3.4,fS),TI(.085,.1,3.4,e-.6,fS),uC(.2,.34,.16,.1,t-1.4,0,fS),uC(.07,.07,.75,0,t,0,3816768),...[-.32,-.11,.11,.32].map(e=>uC(.06,.12,.06,0,t+.07,e,3816768)),...EI(e-.6,wI.arm,.6)]}},hL=[[.24,0],[-.24,0],[0,.24],[0,-.24]];function gL(e,t){let n=Z(17);return e.flatMap(({polygon:e})=>{let{minX:r,maxX:i,minZ:a,maxZ:o}=C2(e);return Array.from({length:Math.round((i-r)*(o-a)*5)},()=>{let e=r+n()*(i-r),s=a+n()*(o-a);return{x:e,z:s,y:t.height(e,s)+b5.planting-.04,turn:n()*6,scale:.7+n()*.7}}).filter(t=>hL.every(([n,r])=>w2(t.x+n,t.z+r,e)))})}function _L(){let e=l7(64,64),t=e.createRadialGradient(32,32,4,32,32,32);return t.addColorStop(0,`rgba(0,0,0,0.42)`),t.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=t,e.fillRect(0,0,64,64),new cc({map:new ru(e.canvas),transparent:!0,depthWrite:!1})}var vL=()=>new gf(1,1).rotateX(-Math.PI/2),yL={bench:[2,1],seat:[1.1,1.1],"low-table":[1.5,1],"picnic-table":[2.9,2.2],bin:[1.1,1.1],"post-box":[.9,.9],tree:[1.3,1.3],lamp:[.6,.6],"lamp-pole":[.7,.7],"bike-stand":[1.1,.5],bollard:[.6,.6],"open-board":[.8,.8],"coffee-board":[.8,.8]};function bL(e,t,n,r,i=lN){let a=new wi,o=e=>({x:e.x,z:e.z,y:n.height(e.x,e.z)+r(e.x,e.z),turn:-(e.angle??0)});for(let t of Object.keys(mL)){let n=e.filter(e=>e.kind===t).map(o);n.length&&a.add(vC(fC(mL[t]()),pC,n))}for(let t of fL(e,o))a.add(t);let s=e.filter(e=>e.kind===`tree`);s.length&&a.add(...i(s.map((e,t)=>({...o(e),turn:t*1.7,scale:(e.canopy??4.5)*1.15}))));let c=t.filter(e=>e.material===`planting`);if(c.length){let[e,t]=[function(){let e=new H(0,.02,0);return sN([new H(0,.1,0)],Z(9),{middle:e,reach:.24,spread:.17,size:.24,sprays:16,greens:xS})}(),function(){let e=Z(8);return fC(Array.from({length:7},(t,n)=>{let r=new uu(.016,.36+e()*.2,3).translate(0,.22,0);return r.rotateZ((e()-.5)*1.2).rotateX((e()-.5)*1.2),lC(r,xS[n%xS.length])}))}()];for(let r of _C(gL(c,n)))a.add(vC(e,cN,r),vC(t,pC,r.filter((e,t)=>t%2==0)))}let l=e.flatMap(e=>{let t=yL[e.kind],n=o(e);return t?[{...n,y:n.y+.02,scale:[t[0],1,t[1]]}]:[]});return l.length&&a.add(vC(vL(),_L(),l)),a}var xL=14,SL=8,CL={adult:.965,child:.715},wL=.72,TL={pack:.16,scarf:.12},EL={lead:`leadwait`,led:`ledwait`},eR=e=>1<<e-a7.phone,tR=eR(a7.hat);function nR(e,t,n){let r=e.clone();r.setAttribute(`stance`,new tl(new Float32Array(n*2),2).setUsage(on));for(let e of sD)r.setAttribute(e,new tl(new Float32Array(n*3),3).setUsage(on));let i=new ll(r,t,n);return i.frustumCulled=!1,i.count=0,i}function rR({kind:e,clip:t},n){let r=e===`dog`?wL:e===`child`?CL.child:t===`lead`?CL.adult:.93+n()*.08,i=e===`adult`?r*(.97+n()*.08):r;return new H(i,r,i)}var iR=class{group=new wi;ground;frames;people;meshes;shade;leads;body=new Ci;constructor(e,{figures:t,frames:n},r){this.ground=r,this.frames=n;let i=Z(71),a=function(e,t,n){let r=new Map([`adult`,`child`,`dog`].map(e=>[e,t.filter(t=>t.kind===e).map(e=>({f:e,at:n()})).sort((e,t)=>e.at-t.at).map(({f:e})=>e)])),i=new Map;return e.map(({kind:e})=>{let t=r.get(e);if(!t?.length)throw Error(`No figure for a ${e}`);let n=i.get(e)??0;return i.set(e,n+1),t[n%t.length]})}(e,t,i),o=new Map([...new Set(a)].map(e=>{let t=vE(e),n=a.filter(t=>t===e).length,r={near:nR(e.near,t,n),far:nR(e.far,t,n)};return r.near.customDepthMaterial=r.far.customDepthMaterial=yE(e),[e,r]}));this.people=e.map((e,t)=>{let n=a[t],r=e.clip===`carry`?eR(a7.bag):e.clip===`walk`&&i()<TL.pack?eR(a7.pack):0,s=e.kind===`adult`&&i()<TL.scarf?eR(a7.scarf):0;return{figure:n,meshes:o.get(n),size:rR(e,i),worn:tR|r|s,dyes:lD(n,i)}}),this.meshes=[...o.values()].flatMap(({near:e,far:t})=>[e,t]),this.shade=new ll(vL(),_L(),e.length),this.shade.frustumCulled=!1,this.leads=new xI(e.filter(e=>e.kind===`dog`).length),this.group.add(...this.meshes,this.shade,this.leads.mesh)}update(e,t,n){let{body:r}=this;for(let e of this.meshes)e.count=0;this.leads.start(),e.forEach((e,i)=>{let{figure:a,meshes:o,size:s,worn:c,dyes:l}=this.people[i],u=Math.hypot(e.x-n.x,e.z-n.z)<xL?o.near:o.far,d=u.count++,f=this.ground.height(e.x,e.z)+t(e.x,e.z);r.position.set(e.x,f,e.z),r.rotation.y=-e.heading,r.scale.copy(s),r.updateMatrix(),u.setMatrixAt(d,r.matrix);let p=this.rowOf(e,this.people[i]),{stance:m}=u.geometry.attributes;m.setXY(d,p,e.clip===`phone`?c|eR(a7.phone):c);for(let e of sD)u.geometry.attributes[e].setXYZ(d,...l[e]);(e.kind===`dog`||e.clip===`dog`)&&this.leads.hold(e.leader??e,e.kind,a.moves,p,r.matrix),r.position.y=f+.02,r.scale.setScalar(e.kind===`adult`?1:s.y),r.updateMatrix(),this.shade.setMatrixAt(i,r.matrix)});for(let e of this.meshes){e.instanceMatrix.needsUpdate=!0;for(let t of[`stance`,...sD])e.geometry.attributes[t].needsUpdate=!0}this.shade.instanceMatrix.needsUpdate=!0,this.leads.finish()}rowOf(e,{figure:t,size:n}){let{clips:r,strides:i}=t.moves,a=e.waited>0?EL[e.clip]??`stand`:e.clip,o=i[a],s=o?e.walked/(o*n.y):e.clock/SL;return r.indexOf(a)*this.frames+Math.floor((s+e.look)*this.frames)%this.frames}},aR=7,oR=9276036,sR=0xd8d2c2,cR=0x9c988f,lR=.03,uR=3.7,dR=2.2,fR=[[2.6,.45],[.95,.35],[.38,.2]],pR=[[17,.6],[7.3,.4]];function mR(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return(n-Math.floor(n))*2-1}var hR=(e,t,n)=>e.reduce((e,[r,i],a)=>e+i*function(e,t){let n=Math.floor(e),r=e-n;return mR(n,t)+(mR(n+1,t)-mR(n,t))*r*r*(3-2*r)}(t/r,n+a),0);function gR(e,t,n,{stride:r,sway:i,wheels:a}){let o=Math.min(1,Math.abs(t)/dR)*n*a;return{x:0,y:Math.sin(e/r*Math.PI*2)*i+hR(fR,e,10)*.018*o,z:0,pitch:hR(fR,e,20)*.01*o,yaw:0,roll:hR(fR,e,30)*.007*o,bars:0,rattle:hR(fR,e+.5,10)*.009*o}}var _R=2.4,vR=1.4,yR=.9,bR=.25,xR=3.3,SR=.88,CR=.0125,wR=.0165,TR=[.27,.017,.052],ER=.38,ez=.05,tz={wrist:.043,elbow:.068,rings:40,sides:28},nz=(e,t)=>e.map(([e,n,r])=>[e*t,n,r]);function rz(e,t,n){let[r,i]=[hO(512,t,51),hO(512,14,52)];return vO(512,.3,8,t=>{let a=.72+r[t]*.3+i[t]*.16;return{colour:e.map(e=>e*a),height:r[t]*n+i[t]*.0012,rough:.78+r[t]*.16}})}function iz({position:e,index:t,wrist:n,elbow:r},i,a){let o=new rs;o.setAttribute(`position`,new K(e,3)),o.setAttribute(`uv`,new K(e.flatMap((t,n)=>n%3?[]:[e[n]/.12,e[n+2]/.12]),2)),o.setIndex(t),o.computeVertexNormals();let[s,c]=[new H(...n),new H(...r)],l=new wi,u=new q(function(e,t){let n=new lu(1,1,1,tz.sides,tz.rings,!0),r=n.getAttribute(`position`),i=e.distanceTo(t);for(let e=0;e<r.count;e++){let t=r.getY(e)+.5,n=Math.atan2(r.getZ(e),r.getX(e)),a=Math.sin(t*34+Math.sin(n*2)*1.6)*.0028*(1.25-t)+Math.sin(t*13+n)*.0022,o=t<.05?.003:0,s=En.lerp(tz.wrist,tz.elbow,t)+a+o;r.setXYZ(e,Math.cos(n)*s,t*i,Math.sin(n)*s)}return n.applyQuaternion(new er().setFromUnitVectors(new H(0,1,0),t.clone().sub(e).normalize())),n.translate(e.x,e.y,e.z),n.computeVertexNormals(),n}(s.clone().lerp(c,.06),c.clone().lerp(s,-.5)),a);return l.add(new q(o,i),u),l}async function az(){let e=await mu(`${i7}/glove.json`),t=new rp({...rz([38,39,42],150,8e-4)}),n=new rp({...rz([58,84,70],240,3e-4),side:2});return r=>{let i=iz(e,t,n);return i.scale.x=r,i}}var oz=new H(.781,.519,.348).normalize(),sz=1.35,cz={colour:0xb9cadb,near:60,far:620},lz={reach:52,picture:4096,back:120},uz={sky:0xa9c6ec,ground:9274488,strength:2.6},dz=2.4,fz=`
  varying vec3 way; uniform vec3 sun;
  float speck(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float puffs(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(speck(i), speck(i + vec2(1, 0)), f.x), mix(speck(i + vec2(0, 1)), speck(i + vec2(1, 1)), f.x), f.y); }
  float cloud(vec2 p) { float total = 0.0, size = 0.5;
    for (int i = 0; i < 6; i++) { total += puffs(p) * size; p = mat2(1.6, 1.2, -1.2, 1.6) * p; size *= 0.5; } return total; }
  void main() {
    vec3 d = normalize(way);
    float up = max(d.y, 0.0);
    float near = max(dot(d, sun), 0.0);
    vec3 air = mix(vec3(0.60, 0.74, 0.88), vec3(0.10, 0.25, 0.60), 1.0 - pow(1.0 - up, 2.6));
    air += vec3(1.0, 0.82, 0.6) * (pow(near, 6.0) * 0.28 + pow(near, 90.0) * 0.9);
    vec2 at = d.xz / (up + 0.16) * 1.25 + vec2(3.1, 7.4);
    float body = cloud(at);
    float cover = smoothstep(0.53, 0.70, body) * smoothstep(0.02, 0.16, d.y);
    float lit = clamp(0.72 + (body - cloud(at + sun.xz * 0.16)) * 3.2, 0.42, 1.15);
    air = mix(air, mix(vec3(0.62, 0.68, 0.77), vec3(1.35, 1.29, 1.2), lit), cover * 0.94);
    gl_FragColor = vec4(d.y < -0.02 ? vec3(0.30, 0.29, 0.27) : air, 1.0);
  }`,pz=class{light=new wm(0xffedd2,5.2);constructor(e){e.shadowMap.enabled=!0,e.shadowMap.type=1;let{shadow:t}=this.light;this.light.castShadow=!0,t.mapSize.setScalar(lz.picture),t.camera=new Sm(-lz.reach,lz.reach,lz.reach,-lz.reach,1,lz.back*2),t.bias=-3e-4,t.normalBias=.025,t.radius=2}follow({x:e,z:t},n){let r=lz.reach*.7,i=[e+Math.cos(n)*r,t+Math.sin(n)*r].map(e=>Math.round(e/2)*2);this.light.target.position.set(i[0],0,i[1]),this.light.position.copy(this.light.target.position).addScaledVector(oz,lz.back),this.light.target.updateMatrixWorld()}},mz=ps.prototype.onBeforeCompile,hz=.14;function gz(e){let t=new Map;e.traverse(e=>{if(!(e instanceof q)||e.material instanceof tp)return;if(e.material instanceof cc){e.visible=!1;return}let n=e=>e instanceof ap?function(e,t){let n=t.get(e);if(n)return n;let{map:r,alphaMap:i,alphaTest:a,alphaToCoverage:o,side:s,transparent:c,depthWrite:l,vertexColors:u,polygonOffset:d,polygonOffsetUnits:f}=e,p=new rp({color:e.color,map:r,alphaMap:i,alphaTest:a,alphaToCoverage:o,side:s,transparent:c,depthWrite:l,vertexColors:u,polygonOffset:d,polygonOffsetUnits:f,roughness:.86});return e.onBeforeCompile===mz?EO(p,{strength:hz}):p.onBeforeCompile=e.onBeforeCompile,t.set(e,p),p}(e,t):e;e.material=Array.isArray(e.material)?e.material.map(n):n(e.material),e.receiveShadow=!0,e.castShadow=!e.material.transparent})}function _z(){return new aa(cz.colour,cz.near,cz.far)}function vz(e,t,[n,r]){let i=new lm(uz.sky,uz.ground,uz.strength);t.add(i);let a=new _g(e),{texture:o}=a.fromScene(t,0,.3,1e3,{position:new H(n,dz,r)});return a.dispose(),t.remove(i),o}var yz=1.12,bz=`varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,xz=`
  varying vec2 at; uniform highp sampler2D depth; uniform mat4 unproject; uniform mat4 project; uniform vec2 texel;
  // Each sample starts on the line between two pixels, so it is nudged off it: rounding there shows as stripes.
  vec3 spot(vec2 p) { p = (floor(p / texel + 0.25) + 0.5) * texel; vec4 v = unproject * vec4(vec3(p, texture2D(depth, p).r) * 2.0 - 1.0, 1.0); return v.xyz / v.w; }
  vec3 nearer(vec3 a, vec3 b) { return abs(a.z) < abs(b.z) ? a : b; }
  void main() {
    vec3 here = spot(at);
    if (here.z < -90.0) { gl_FragColor = vec4(1.0); return; }
    vec2 dx = vec2(texel.x, 0.0), dy = vec2(0.0, texel.y);
    vec3 facing = normalize(cross(nearer(spot(at + dx) - here, here - spot(at - dx)), nearer(spot(at + dy) - here, here - spot(at - dy))));
    float reach = min(${.75.toFixed(2)}, -here.z * 0.22);
    float spread = reach * project[1][1] * 0.5 / -here.z;
    // Sixteen turns, one for each pixel of a small square, which the last step averages away exactly.
    ivec2 cell = ivec2(gl_FragCoord.xy) % 4;
    float turn = float(cell.x * 4 + cell.y) / 16.0 * 6.2832;
    float hidden = 0.0;
    for (int i = 0; i < 16; i++) {
      float out_ = (float(i) + 0.5) / 16.0;
      float round_ = turn + float(i) * 2.39996;
      vec2 to = vec2(cos(round_) * project[0][0] / project[1][1], sin(round_)) * spread * out_;
      vec3 v = spot(at + to) - here;
      float far = dot(v, v);
      hidden += max(0.0, dot(v, facing) / sqrt(far + 1e-5) - 0.12) * smoothstep(reach * reach * 2.2, 0.0, far);
    }
    gl_FragColor = vec4(clamp(1.0 - hidden / 16.0 * 2.0 * ${1.15.toFixed(2)}, 0.0, 1.0), -here.z, 0.0, 1.0);
  }`,Sz=`
  varying vec2 at; uniform sampler2D picture; uniform sampler2D corners; uniform vec2 texel;

  uniform highp sampler2D depth; uniform mat4 unproject; uniform vec3 sun;
  const float THICK = 210.0;
  const float FURTHEST = 650.0;
  vec3 haze(vec3 colour, vec2 p) {
    vec4 v = unproject * vec4(vec3(p, texture2D(depth, p).r) * 2.0 - 1.0, 1.0);
    vec3 there = v.xyz / v.w;
    float far = length(there);
    if (far > FURTHEST) return colour;
    float air = 1.0 - exp(-max(far - 6.0, 0.0) / THICK);
    float towards = max(dot(there / far, sun), 0.0);
    vec3 glow = mix(vec3(0.60, 0.68, 0.80), vec3(1.35, 1.14, 0.88), pow(towards, 2.5));
    return mix(colour, glow, air * (0.05 + 0.27 * pow(towards, 3.0)));
  }

  vec3 grade(vec3 c) {
    c = clamp(c, 0.0, 1.0);
    c = mix(c, c * c * (3.0 - 2.0 * c), 0.22);
    float light = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = mix(vec3(light), c, 1.07);
    c *= mix(vec3(0.975, 0.997, 1.035), vec3(1.012, 1.002, 0.978), smoothstep(0.12, 0.75, light));
    return c;
  }
  void main() {
    vec3 colour = texture2D(picture, at).rgb;
    vec2 middle = texture2D(corners, at).rg;
    float total = 0.0, weight = 0.0;
    for (int x = -2; x < 2; x++) for (int y = -2; y < 2; y++) {
      vec2 each = texture2D(corners, at + vec2(x, y) * texel).rg;
      float w = 1.0 / (0.02 + abs(each.g - middle.g) / max(middle.g, 0.5) * 12.0);
      total += each.r * w; weight += w;
    }
    float light = dot(colour, vec3(0.2126, 0.7152, 0.0722));
    colour *= mix(total / weight, 1.0, smoothstep(0.5, 1.6, light) * 0.5);
    colour = haze(colour, at);
    vec2 edge = at - 0.5;
    colour *= 1.0 - dot(edge, edge) * 0.28;
    gl_FragColor = vec4(colour, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    gl_FragColor.rgb = grade(gl_FragColor.rgb);
  }`,Cz=class{renderer;picture=new yr(1,1,{type:j,samples:4,depthTexture:new iu(1,1,k)});corners=new yr(1,1,{type:j,depthBuffer:!1});screen=new q(new gf(2,2));flat=new Sm(-1,1,1,-1,0,1);find;last;constructor(e){this.renderer=e,e.toneMapping=4,e.toneMappingExposure=yz;let t={vertexShader:bz,depthTest:!1,depthWrite:!1};this.find=new tp({...t,fragmentShader:xz,toneMapped:!1,uniforms:{depth:{value:this.picture.depthTexture},unproject:{value:null},project:{value:null},texel:{value:new V}}}),this.last=new tp({...t,fragmentShader:Sz,uniforms:{picture:{value:this.picture.texture},corners:{value:this.corners.texture},texel:{value:new V},depth:{value:this.picture.depthTexture},unproject:{value:null},sun:{value:new H}}}),this.screen.frustumCulled=!1}resize(e,t){this.picture.setSize(e,t);let[n,r]=[Math.ceil(e/2),Math.ceil(t/2)];this.corners.setSize(n,r),this.find.uniforms.texel.value.set(1/e,1/t),this.last.uniforms.texel.value.set(1/n,1/r)}render(e,t){this.renderer.setRenderTarget(this.picture),t(),this.find.uniforms.unproject.value=e.projectionMatrixInverse,this.find.uniforms.project.value=e.projectionMatrix,this.last.uniforms.unproject.value=e.projectionMatrixInverse,this.last.uniforms.sun.value.copy(oz).transformDirection(e.matrixWorldInverse),this.draw(this.find,this.corners),this.draw(this.last,null)}draw(e,t){this.screen.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.screen,this.flat)}},wz=1024;function Tz(e,t){let{width:n,height:r}=e.canvas;for(let i of[-n,0,n])for(let n of[-r,0,r])e.save(),e.translate(i,n),t(e),e.restore()}function Ez(e,t,n){let[r,i,a]=[e()*t,e()*t,e()*6.3],o=Array.from({length:n},()=>(a+=(e()-.5)*1.1,r+=Math.cos(a)*14,i+=Math.sin(a)*14,[r,i,1.2+e()*3.4]));return e=>o.slice(1).forEach(([t,n,r],i)=>{e.lineWidth=r,e.beginPath(),e.moveTo(o[i][0],o[i][1]),e.lineTo(t,n),e.stroke()})}function eB(e,t,n,r,i=1){let a=n?2048:wz,o=Z(e[0]*3+n),s=l7(a,a);s.fillStyle=`#fff`,s.fillRect(0,0,a,a),s.strokeStyle=`#000`,s.lineCap=`round`;for(let e=0;e<n;e++)Tz(s,Ez(o,a,30+o()*70));let[c,l,u,d]=[gO(s),hO(a,Math.round(t*100),3),hO(a,Math.round(t*14),4),hO(a,9,5)];return vO(a,t,r,t=>{let n=l[t]**1.6,r=o(),a=(.84+(n*.5-.22+(r>.985?.5:0)+(u[t]-.5)*.16+(d[t]-.5)*.24)*i)*(.3+.7*c[t]);return{colour:[e[0]*a,e[1]*a,e[2]*a],height:n*.0035+c[t]*.006+r*6e-4,rough:.97-n*.16}})}function tB(e,t){let n=Z(e.across*31+e.down),[r,i]=[wz/e.across,wz/e.down],a=Array.from({length:e.across*e.down},()=>1+(n()-.5)*e.variation),o=a.map(()=>[(n()-.5)*.004,(n()-.5)*.004]),s=l7(wz,wz);s.fillStyle=`#fff`,s.fillRect(0,0,wz,wz);for(let t=0;t<e.marks*e.metres**2;t++){let[e,t,r,i]=[n()*wz,n()*wz,3+n()*7,110+n()*90];Tz(s,()=>{s.fillStyle=`rgba(${i},${i},${i},0.55)`,s.beginPath(),s.ellipse(e,t,r,r*(.6+n()*.4),0,0,7),s.fill()})}let[c,l,u]=[gO(s),hO(wz,300,6),hO(wz,14,7)],d=e.metres/wz;return vO(wz,e.metres,t,(t,s,f)=>{let p=Math.floor(f/i),m=(s+(e.bonded&&p%2?r/2:0))%wz,h=Math.floor(m/r),g=p*e.across+h,[_,v]=[m-h*r,f-p*i],y=Math.min(_,r-_,v,i-v)*d-e.joint/2,b=(n()-.5)*e.speckle;if(y<0)return{colour:e.colour.map(e=>e*(.36+l[t]*.16)),height:-.004+l[t]*.001,rough:1};let x=Math.max(0,1-y/.012),S=a[g]*(.95+u[t]*.1)*c[t]*(1-x*.16)+b+(l[t]-.5)*e.speckle,[C,w]=o[g];return{colour:e.colour.map(e=>e*S),height:-e.rounded*x**2+l[t]*8e-4+_/r*C+v/i*w,rough:.88-l[t]*.14}})}function nB(e,t,n,r,i){let a=Z(n),[o,s]=[hO(wz,n,8),hO(wz,n>>2,9)];return vO(wz,t,i,t=>{let n=.55+o[t]*.5+s[t]*.35+(a()-.5)*.12;return{colour:e.map(e=>e*n),height:(o[t]*.4+s[t])*r,rough:.96}})}var rB={joint:.006,bonded:!0,rounded:.002},iB={asphalt:{metres:6.4,wear:.34,make:(e,t)=>eB([84,84,85],e,11,t)},friction:{metres:3.2,wear:.14,make:(e,t)=>eB([158,138,112],e,0,t,.45)},cycle:{metres:3.2,wear:.2,make:(e,t)=>eB([140,80,70],e,0,t)},aggregate:{metres:3.2,wear:.14,make:(e,t)=>eB([160,155,146],e,0,t,.5)},footpath:{metres:2.4,wear:.36,make:(e,t)=>tB({...rB,colour:[150,146,138],metres:e,across:4,down:6,variation:.04,speckle:.12,marks:0},t),tones:{across:4,down:6,variation:.26}},kerb:{metres:.9,wear:.3,make:(e,t)=>tB({...rB,colour:[158,155,150],metres:e,across:1,down:1,variation:0,speckle:.26,marks:2},t)},granite:{metres:2.4,wear:.16,make:(e,t)=>tB({...rB,joint:.004,colour:[176,163,143],metres:e,across:4,down:8,variation:.04,speckle:.2,marks:0},t),tones:{across:4,down:8,variation:.24}},setts:{metres:1,wear:.24,make:(e,t)=>tB({colour:[84,85,88],metres:e,across:10,down:10,joint:.008,variation:.34,speckle:.22,marks:0,rounded:.006,bonded:!1},t)},planting:{metres:1.2,wear:.4,make:(e,t)=>nB([72,56,42],e,90,.02,t)},grass:{metres:1.8,wear:.4,make:(e,t)=>nB([88,108,58],e,200,.012,t)}},aB=new Map,oB=1.1;function sB(e,t){let n=e===`bay`?`asphalt`:e,{metres:r,wear:i,tones:a,make:o}=iB[n],s=aB.get(n)??o(r,t);aB.set(n,s);let c=EO(new rp({...s}),{strength:i});return a&&aF(c,{...a,metres:r}),e===`bay`&&c.color.setScalar(oB),{look:c,metres:r}}var cB=e=>EO(new rp({color:e,roughness:.75}),{strength:.3,rubbed:.33}),lB={patch:.004,seam:.006,cover:.007},uB=.045,dB=[[-52,.6,.7,.6],[-31,-.8,2.1,.5],[-12,.5,.6,.6],[9,-.9,1.7,.45],[28,.4,.8,.9],[131.5,63,.5,1.6],[133.8,88,.6,.6],[133,112,.45,2],[160,187,1.8,.5],[57,-1.4,1.5,.7],[66,.6,.5,.5],[73,-1,2.6,.45],[82.5,.2,.8,1.1],[91,-1.6,1.9,.4],[98,.4,.7,.55],[108,-.9,2.2,.8],[117,.5,.6,.6]],fB=[[-40,.2,.3,.3],[-20.5,4.4,.3,.22],[-6,-.4,.3,.3],[14,4.6,.38,.24],[22,.3,.3,.3],[41,-.5,.3,.3],[132,54,.3,.3],[133.5,78,.3,.3],[134,101,.3,.3],[324,485.5,.3,.3],[306,491,.3,.3],[322,376,.3,.3],[298,339,.3,.3],[152,185.5,.3,.3],[120,185.5,.3,.3],[60.5,-.7,.3,.3],[70,-4.1,.3,.22],[79,.1,.3,.3],[88.5,-4.4,.38,.24],[95.8,-.8,.3,.3],[103,4.6,.3,.22],[112.5,0,.3,.3],[84.6,5,.22,.22]],pB=(e,t,n,r)=>[[e-n,t-r],[e+n,t-r],[e+n,t+r],[e-n,t+r]];function mB(){let[e,t]=[256,Z(14)],n=l7(e,e);n.fillStyle=`#777`,n.fillRect(0,0,e,e),n.fillStyle=`#fff`;for(let e=0;e<8;e++)for(let t=0;t<8;t++)n.fillRect(18+t*28+e%2*5,20+e*28,17,11);n.strokeStyle=`#000`,n.lineWidth=7,n.strokeRect(9,9,e-18,e-18);let{data:r}=n.getImageData(0,0,e,e);return new rp({...vO(e,.6,8,e=>{let[n,i]=[r[e*4]/255,.7+t()*.25];return{colour:[66*i+n*34,62*i+n*32,58*i+n*30],height:n*.005,rough:.75-n*.25}}),metalness:.55})}function hB(e,t,n){let r=new wi,[i,a,o]=[new pF,new pF,new pF],{look:s,metres:c}=sB(`asphalt`,n);s.color.setScalar(.66);for(let[n,r,o,s]of dB){let l=pB(n,r,o,s);if(!l.some(([e,n])=>t(e,n)?.material!==`asphalt`)){mF(i,l,[],e,lB.patch,c);for(let t of[-1,1])mF(a,pB(n,r+t*s,o+uB/2,uB/2),[],e,lB.seam,1),mF(a,pB(n+t*o,r,uB/2,s),[],e,lB.seam,1)}}for(let[n,r,i,a]of fB){let s=t(n,r);if(s&&s.material!==`planting`){let[t,c]=[s.lift+lB.cover,pB(n,r,i,a)],l=[[0,0],[1,0],[1,1],[0,1]];for(let n of[0,2,1,0,3,2])o.vertex(c[n][0],e.height(...c[n])+t,c[n][1],l[n][0],l[n][1])}}let l=new rp({color:1315861,roughness:.95});for(let[e,t,n]of[[i,s,-8],[a,l,-12],[o,mB(),-16]])t.polygonOffset=!0,t.polygonOffsetUnits=n,r.add(new q(e.geometry(),t));return r}var gB={height:.44,radius:.021},_B=3,vB=2600,yB=.105,bB=[6257967,7309878,5205803,8819770,0x9c9a3c];function xB(e){let t=l7(256,256);t.fillStyle=e?`#000`:`#8d8d78`,t.fillRect(0,0,256,256);let n=Z(41);t.strokeStyle=e?`#fff`:`#6b5a44`,t.lineWidth=4,t.beginPath(),t.moveTo(128,254),t.quadraticCurveTo(116,140,134,30),t.stroke();for(let r=0;r<11;r++){let i=r/10,a=r%2?1:-1;t.save(),t.translate(126-Math.sin(i*3)*6,236-i*196),t.rotate(a*(1.15-i*.75)+(n()-.5)*.4);let[o,s,c]=[62+n()*20,17+n()*6,175+n()*60];t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-s*1.5,-o*.35,-s*.8,-o*.8,0,-o),t.bezierCurveTo(s*.8,-o*.8,s*1.5,-o*.35,0,0),t.fillStyle=e?`#fff`:`rgb(${c},${c},${c*.92})`,t.fill(),e||(t.strokeStyle=`rgba(60,60,40,0.35)`,t.lineWidth=1.6,t.beginPath(),t.moveTo(0,0),t.lineTo(0,-o),t.stroke()),t.restore()}let r=new ru(t.canvas);return e||(r.colorSpace=Et),r.anisotropy=4,r}function SB(e,t,n,r){let i=t.clone().sub(e),a=new lu(r,n,i.length(),n>.008?9:5,1,!0).translate(0,i.length()/2,0);return a.applyQuaternion(new er().setFromUnitVectors(new H(0,1,0),i.normalize())),a.translate(e.x,e.y,e.z)}function CB(e,t,n,r,i,a,o){let s=new H(a()-.5,a()-.35,a()-.5).multiplyScalar(.42),c=e.clone().addScaledVector(t,n*.5),l=c.clone().addScaledVector(t.clone().add(s).normalize(),n*.5);if(o.wood.push(SB(e,c,r,r*.84),SB(c,l,r*.84,r*.66)),i<3&&o.tips.push(c,l),!i)return;let u=a()*6.3,d=i>2?4:3;for(let e=0;e<d;e++){let s=u+e/d*6.28+(a()-.5)*.7,f=.42+a()*.42,p=new H(Math.cos(s),.12,Math.sin(s)),m=t.clone().multiplyScalar(Math.cos(f)).addScaledVector(p,Math.sin(f)).normalize();CB(e?c.clone().lerp(l,.35+a()*.65):l,m,n*(.66+a()*.16),r*.56,i-1,a,o)}}function wB({wood:e,tips:t}){let n=Math.max(...t.map(e=>Math.hypot(e.x,e.z))),r=(.5-yB*.5)/n,i=new W().makeTranslation(0,gB.height,0).scale(new H(r,r,r)).multiply(new W().makeTranslation(0,-gB.height,0));for(let t of e)t.applyMatrix4(i);for(let e of t)e.applyMatrix4(i)}function TB(e){let[t,n]=[function(){let e=new ip({vertexColors:!0,map:xB(!1),alphaMap:xB(!0),alphaTest:.42,alphaToCoverage:!0,side:2,roughness:.8,specularIntensity:.12});return e.onBeforeCompile=e=>{e.uniforms.sunWay={value:oz},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 sunWay;`).replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(normalize(vNormal) + (viewMatrix * vec4(sunWay, 0.0)).xyz * 0.75); vec3 nonPerturbedNormal = normal;`)},e}(),function(){let[e,t]=[256,Z(77)],[n,r]=[hO(e,64,21),hO(e,8,22)],i=vO(e,.5,4,e=>{let i=.55+n[e]*.45+r[e]*.3+(t()-.5)*.1;return{colour:[104*i,92*i,76*i],height:n[e]*.006,rough:.95}});for(let e of Object.values(i))e.repeat.set(2,1);return new rp({...i})}()];return Array.from({length:_B},(e,t)=>{let n=Z(300+t),r={wood:[],tips:[]},i=new H(.006,gB.height,-.004);return CB(i,new H(0,1,0),.24,gB.radius*.72,4,n,r),wB(r),r.wood.push(SB(new H(0,-.03,0),i,gB.radius,gB.radius*.78)),{wood:rC(r.wood),crown:function(e,t){let n=e.reduce((e,t)=>e.add(t),new H).divideScalar(e.length),r=Math.max(...e.map(e=>e.distanceTo(n))),[i,a,o,s]=[[],[],[],[]],c=new Ci;for(let l=0;l<vB;l++){let l=e[Math.floor(t()*e.length)];c.position.copy(l).add(new H(t()-.5,t()-.5,t()-.5).multiplyScalar(.1)),c.rotation.set(t()*6.3,t()*6.3,t()*6.3),c.updateMatrix();let u=c.position.clone().sub(n),d=new G(bB[Math.floor(t()**1.5*bB.length)]).multiplyScalar(.55+.5*Math.min(1,u.length()/r)+t()*.2),f=u.normalize(),p=yB*(.75+t()*.5);for(let[e,t]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let n=new H((e-.5)*p,(t-.1)*p,0).applyMatrix4(c.matrix);i.push(n.x,n.y,n.z),a.push(f.x,f.y,f.z),o.push(e,t),s.push(d.r,d.g,d.b)}}let l=new rs;return l.setAttribute(`position`,new K(i,3)),l.setAttribute(`normal`,new K(a,3)),l.setAttribute(`uv`,new K(o,2)),l.setAttribute(`color`,new K(s,3)),l}(r.tips,n)}}).flatMap(({wood:r,crown:i},a)=>_C(e.filter((e,t)=>t%_B===a)).flatMap(e=>[vC(r,n,e),vC(i,t,e)]))}var EB={hatchback:{top:[[-1.97,.93],[-1.9,.98],[-1.62,1.33],[-1.45,1.41],[-.8,1.47],[-.1,1.46],[.22,1.39],[1.02,.98],[1.4,.95],[1.8,.88],[2,.78]],belt:[[-1.97,.88],[-1.3,.98],[0,.93],[1,.89],[1.6,.85],[2,.71]],half:[[-1.97,.74],[-1.8,.84],[-1.3,.885],[0,.88],[1.3,.885],[1.72,.83],[2,.68]],edge:[[-1.97,.66],[-1.85,.66],[-1.5,.56],[-.8,.58],[.2,.58],[1.02,.7],[1.6,.7],[2,.56]],sill:.2,wheels:[-1.24,1.3],wheel:.325,panes:[[-1.4,-1.12],[-1.05,-.32],[-.22,.86]],windscreen:[.2,1],backGlass:[-1.88,-1.56],doors:[-1.08,-.27,.86],handles:[-.98,-.12],bulge:{nose:.13,tail:.08}},suv:{top:[[-2.05,1],[-2,1.06],[-1.78,1.48],[-1.62,1.57],[-.9,1.63],[0,1.62],[.3,1.55],[1.02,1.12],[1.4,1.07],[1.85,.99],[2.05,.86]],belt:[[-2.05,.95],[-1.4,1.1],[0,1.05],[1,1.02],[1.6,.96],[2.05,.8]],half:[[-2.05,.78],[-1.88,.87],[-1.4,.915],[0,.905],[1.35,.915],[1.8,.87],[2.05,.74]],edge:[[-2.05,.7],[-1.95,.7],[-1.65,.6],[-.8,.62],[.3,.62],[1.02,.74],[1.7,.75],[2.05,.62]],sill:.27,wheels:[-1.3,1.34],wheel:.355,panes:[[-1.62,-1.2],[-1.12,-.34],[-.24,.9]],windscreen:[.28,1],backGlass:[-1.98,-1.73],doors:[-1.15,-.29,.88],handles:[-1.04,-.14],bulge:{nose:.11,tail:.07}},saloon:{top:[[-2.12,.9],[-2.05,.98],[-1.7,1.04],[-1.5,1.06],[-.85,1.37],[-.45,1.43],[0,1.43],[.3,1.36],[1.08,.96],[1.5,.92],[1.95,.84],[2.12,.75]],belt:[[-2.12,.84],[-1.5,.95],[0,.91],[1,.87],[1.7,.81],[2.12,.68]],half:[[-2.12,.74],[-1.95,.84],[-1.4,.89],[0,.885],[1.4,.89],[1.85,.83],[2.12,.68]],edge:[[-2.12,.66],[-1.7,.72],[-1.5,.7],[-.85,.57],[.3,.57],[1.08,.7],[1.7,.7],[2.12,.56]],sill:.19,wheels:[-1.3,1.38],wheel:.33,panes:[[-1.22,-.98],[-.92,-.24],[-.14,.92]],windscreen:[.28,1.05],backGlass:[-1.46,-.84],doors:[-1,-.19,.92],handles:[-.88,-.02],bulge:{nose:.14,tail:.1}},van:{top:[[-2.58,1.93],[-2.5,1.98],[-2,2.02],[.4,2.02],[.85,1.94],[1.62,1.28],[1.85,1.18],[2.3,1.05],[2.52,.9]],belt:[[-2.58,1.1],[.6,1.08],[1.5,1.04],[2.1,.94],[2.52,.8]],half:[[-2.58,.88],[-2.45,.94],[-1.6,.965],[.8,.96],[1.9,.945],[2.3,.89],[2.52,.76]],edge:[[-2.58,.76],[-2.4,.8],[.4,.8],[.9,.78],[1.62,.82],[2.2,.78],[2.52,.64]],sill:.27,wheels:[-1.62,1.72],wheel:.335,panes:[[.36,1.46]],windscreen:[.86,1.6],backGlass:null,doors:[-1.05,.24,1.36],handles:[-.95,.4],bulge:{nose:.1,tail:.02}}};function eV(e,t){let n=e.length-1;if(t<=e[0][0])return e[0][1];if(t>=e[n][0])return e[n][1];let r=t=>(e[t+1][1]-e[t][1])/(e[t+1][0]-e[t][0]),i=e=>{if(e===0)return r(0);if(e===n)return r(n-1);let[t,i]=[r(e-1),r(e)];return t*i<=0?0:2*t*i/(t+i)},a=e.findIndex(e=>e[0]>=t)-1,o=e[a+1][0]-e[a][0],s=(t-e[a][0])/o;return e[a][1]*(1+2*s)*(1-s)**2+i(a)*o*s*(1-s)**2+e[a+1][1]*s*s*(3-2*s)+i(a+1)*o*s*s*(s-1)}var tV=.05,nV=({top:e})=>[e[0][0],e[e.length-1][0]],rV=(e,t)=>Math.min(eV(e.belt,t),eV(e.top,t)-.08),iV=(e,t)=>eV(e.top,t)-tV,aV=5.8,oV={x:2.9,y:2.05},sV={x:2.9,y:2.8},cV=5.699999999999999,lV={x:1,y:cV},uV={x:3,y:cV},dV={x:4.7,y:4.35,size:1.3},fV={y:5.4,paint:4.3,glass:4.7,dark:5.1,size:.3},pV=(e,t)=>[e/aV,1-t/aV],mV={wheel:[...pV(dV.x,dV.y),dV.size/aV],paint:pV(fV.paint,fV.y),glass:pV(fV.glass,fV.y),dark:pV(fV.dark,fV.y)};function hV(e,[t,n,r]){return e===`side`?pV(oV.x+t,oV.y-n):e===`top`?pV(sV.x+t,sV.y+r):e===`nose`?pV(lV.x+r,lV.y-n):pV(uV.x+r,uV.y-n)}var gV={colour:`#fff`,paint:1,rough:.3,metal:.25},_V={colour:`#151718`,paint:0,rough:.8,metal:0},vV={colour:`#1a2024`,paint:0,rough:.06,metal:0},yV={colour:`#17191a`,paint:0,rough:.75,metal:0},bV={colour:`#2a2d2f`,paint:0,rough:.7,metal:0},xV={colour:`#b9bdc0`,paint:0,rough:.2,metal:.8},SV={colour:`#a3a8ab`,paint:0,rough:.35,metal:.6},CV={colour:`#dfe4e6`,paint:0,rough:.1,metal:.2},wV={colour:`#4b5257`,paint:0,rough:.1,metal:.3},TV={colour:`#8d1518`,paint:0,rough:.12,metal:0},EV={colour:`#4e0c0f`,paint:0,rough:.12,metal:0},eH={colour:`#c9791c`,paint:0,rough:.2,metal:0},tH={colour:`#eceae3`,paint:0,rough:.5,metal:0},nH={colour:`#1d3f8f`,paint:0,rough:.5,metal:0},rH=class{colour;finish;flip=1;constructor(e){this.colour=l7(e,e),this.finish=l7(e,e)}at({x:e,y:t},n){this.flip=n;for(let r of[this.colour,this.finish]){let i=r.canvas.width/aV;r.setTransform(i,0,0,i*n,e*i,t*i),r.lineCap=r.lineJoin=`round`}}each(e,t){let n=e=>Math.round(e*255);this.colour.fillStyle=this.colour.strokeStyle=e.colour,this.finish.fillStyle=this.finish.strokeStyle=`rgb(${n(e.paint)} ${n(e.rough)} ${n(e.metal)})`,t(this.colour),t(this.finish)}shape(e,t,n=0){this.each(e,e=>{e.beginPath(),t.forEach(([t,n])=>e.lineTo(t,n)),e.closePath(),e.fill(),n&&(e.lineWidth=n,e.stroke())})}box(e,t,n,r,i,a=.02){let o=Math.min(a,r/2,i/2);this.shape(e,[[t+o,n+o],[t+r-o,n+o],[t+r-o,n+i-o],[t+o,n+i-o]],o*2)}line(e,t,n){this.each(e,e=>{e.beginPath(),t.forEach(([t,n])=>e.lineTo(t,n)),e.lineWidth=n,e.stroke()})}disc(e,t,n,r){this.each(e,e=>{e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill()})}shade(e,t,n,r,i,a){let o=this.colour.createLinearGradient(0,n,0,r);o.addColorStop(0,i),o.addColorStop(1,a),this.colour.fillStyle=o,this.colour.fillRect(e,Math.min(n,r),t,Math.abs(r-n))}plate(e){this.box(_V,-.27,e-.065,.54,.13,.01),this.box(tH,-.26,e-.055,.52,.11,.01);let t=this.flip===-1?.21:-.26;this.box(nH,t,e-.055,.05,.11,.005)}},iH={colour:`#e6d516`,paint:0,rough:.35,metal:0},aH={colour:`#0d6b3f`,paint:0,rough:.35,metal:0},oH={long:.55,high:.3,low:.6};function sH(e,t,n){let[r,i]=nV(n);if(t===`side`)for(let t=0;r+t*oH.long<i;t++)e.box(aH,r+t*oH.long,oH.low+t%2*oH.high,oH.long,oH.high,0);else for(let t=.2;t<1.7;t+=.6)for(let n of[1,-1])e.shape(aH,[[0,t+.55],[0,t+.85],[n,t+.3],[n,t]])}var cH=(e,t,n=14)=>Array.from({length:n+1},(r,i)=>e+(t-e)*i/n),lH={hatchback:5,suv:7,saloon:10,van:6};function uH(e,t,n,r=!1){let i=new rH(n);i.at({x:0,y:0},1),i.box(r?iH:gV,0,0,aV,aV,0),i.box(vV,fV.glass-.15,fV.y-.15,fV.size,fV.size,0),i.box({...yV,colour:`#101112`},fV.dark-.15,fV.y-.15,fV.size,fV.size,0);let a=(e,t,n,r,a)=>{for(let a of[i.colour,i.finish]){let i=a.canvas.width/aV;a.save(),a.setTransform(1,0,0,1,0,0),a.beginPath(),a.rect(e*i,t*i,n*i,r*i),a.clip()}a();for(let e of[i.colour,i.finish])e.restore()},o=1.9499999999999997;a(0,0,aV,o,()=>{i.at(oV,-1),r&&sH(i,`side`,e),function(e,t,n){let[r,i]=nV(t),[a,o]=[t.panes[0][0],t.panes[t.panes.length-1][1]],s=e=>rV(t,e)+.012,c=(e,n,r)=>[...cH(e,n).map(e=>[e,s(e)+r]),...cH(n,e).map(e=>[e,Math.max(s(e)+r,Math.max(s(e),iV(t,e)-.03)-r)])];if(e.shade(r,i-r,.55,.15,`rgba(0,0,0,0)`,`rgba(0,0,0,.34)`),n===`suv`||n===`van`){e.box(bV,r,0,i-r,t.sill+.12,0);for(let n of t.wheels)e.disc(bV,n,t.wheel,t.wheel+.115)}else e.box(bV,r,0,i-r,t.sill+.035,0);e.shape(_V,c(a-.05,o+.06,0),.012);for(let[n,r]of t.panes)e.shape(vV,c(n,r,.022));e.line(xV,cH(a-.05,o+.04).map(e=>[e,s(e)-.004]),.014);let l=t.sill+.1;for(let n of t.doors){let r=t.wheels.find(e=>Math.abs(n-e)<t.wheel+.13)===void 0?l:t.wheel+.42;e.line(_V,[[n,s(n)],[n,r+.12],[n+(n<0?.03:-.03),r]],.009)}e.line(_V,[[t.doors[0]+.33,l],[t.doors[t.doors.length-1]-.03,l]],.008);for(let n of t.handles)e.box(_V,n,rV(t,n)-.135,.19,.045,.02),e.box(gV,n+.01,rV(t,n)-.122,.17,.026,.012);let u=(n,a)=>{e.colour.strokeStyle=a,e.colour.lineWidth=.016,e.colour.beginPath();for(let a of cH(r+.25,i-.45))e.colour.lineTo(a,rV(t,a)-n);e.colour.stroke()};u(.2,`rgba(0,0,0,.14)`),u(.183,`rgba(255,255,255,.5)`);let d=rV(t,i-.12);e.shape(wV,[[i-.36,d+.02],[i+.1,d-.02],[i+.1,d-.15],[i-.12,d-.13]],.02),e.shape(CV,[[i-.24,d],[i+.1,d-.035],[i+.1,d-.1]],.01);let f=n===`van`?1.15:rV(t,r+.1)-.02,p=n===`van`?.72:f-.17;e.shape(TV,[[r-.1,f],[r+.2,f],[r+.1,p],[r-.1,p]],.02),e.box(eH,t.doors[t.doors.length-1]+.16,rV(t,.9)-.23,.07,.025,.01);for(let t of[r+.32,i-.32])e.line(_V,[[t,.52],[t+(t<0?-.6:.6),.52]],.007)}(i,e,t)}),a(0,o,aV,1.7,()=>{i.at(sV,1),function(e,t){let n=([n,r])=>{let i=(e,n)=>r=>[r,n*(eV(t.edge,r)-e)],a=(e,t)=>[...cH(n+t,r-t).map(i(e,1)),...cH(r-t,n+t).map(i(e,-1))];e.shape(_V,a(.035,0),.02),e.shape(vV,a(.075,.035),.02)};n(t.windscreen),t.backGlass&&n(t.backGlass);let[,r]=nV(t),i=t.windscreen[1];e.box(yV,i-.02,-.6,.06,1.2);for(let[t,n]of[[-.42,.5],[.1,.46]])e.line(yV,[[i,t],[i-.12,t+n]],.02);for(let n of[1,-1]){e.line(_V,cH(i+.05,r-.08).map(e=>[e,n*(eV(t.edge,e)-.04)]),.009);let a=t.backGlass?t.backGlass[1]:nV(t)[0]+.1;e.line(_V,cH(a,t.windscreen[0]).map(e=>[e,n*(eV(t.edge,e)-.05)]),.012)}}(i,e)}),a(0,3.6499999999999995,2,o,()=>{i.at(lV,-1),function(e,t){let[,n]=nV(t),r=rV(t,n),i=eV(t.half,n);e.shade(-1,2,.5,.15,`rgba(0,0,0,0)`,`rgba(0,0,0,.4)`),e.shape(yV,[[-.42,r-.03],[.42,r-.03],[.36,r-.16],[-.36,r-.16]],.02);for(let t of[.065,.1,.135])e.line(bV,[[-.37,r-t],[.37,r-t]],.012);e.line(xV,[[-.42,r-.025],[.42,r-.025]],.012),e.disc(xV,0,r-.08,.052),e.disc(wV,0,r-.08,.036),e.shape(yV,[[-.5,.36],[.5,.36],[.58,t.sill+.04],[-.58,t.sill+.04]],.03),e.line(bV,[[-.5,.3],[.5,.3]],.014);for(let t of[1,-1])e.shape(wV,[[t*.43,r-.05],[t*(i+.05),r+.02],[t*(i+.05),r-.15],[t*.47,r-.15]],.02),e.disc(CV,t*.53,r-.1,.038),e.disc(CV,t*.63,r-.095,.036),e.line(CV,[[t*.45,r-.052],[t*(i-.01),r-.008]],.014),e.shape(yV,[[t*.6,.42],[t*.7,.44],[t*.7,.32],[t*.62,.32]],.02);e.plate(.45)}(i,e)}),a(2,3.6499999999999995,2,o,()=>{i.at(uV,-1),r&&sH(i,`tail`,e),function(e,t,n){let[r]=nV(t),i=eV(t.half,r);if(e.shade(-1,2,.5,.15,`rgba(0,0,0,0)`,`rgba(0,0,0,.4)`),e.shape(bV,[[-i,t.sill-.05],[i,t.sill-.05],[i-.08,t.sill+.15],[.08-i,t.sill+.15]],.02),e.line(_V,[[-i,.52],[i,.52]],.01),n===`van`){e.line(_V,[[0,.52],[0,1.95]],.014),e.line(_V,[[-.76,.54],[-.74,1.88],[.74,1.88],[.76,.54]],.012),e.box(_V,.05,1.02,.05,.16);for(let t of[1,-1])e.box(TV,t>0?.8:-.92,.72,.12,.43),e.box(eH,t>0?.81:-.91,.92,.1,.09);e.plate(.62);return}let a=rV(t,r+.1)-.02;for(let t of[1,-1])e.shape(EV,[[t*.4,a-.01],[t*(i+.05),a],[t*(i+.05),a-.17],[t*.5,a-.14]],.02),e.line(TV,[[t*.43,a-.035],[t*i,a-.035]],.035),e.line(TV,[[t*.54,a-.115],[t*i,a-.13]],.03),e.box(CV,t>0?.5:-.58,a-.095,.08,.035,.01),e.box(TV,t>0?.5:-.64,.4,.14,.03,.01);e.line(xV,[[-.34,a-.03],[.34,a-.03]],.014),e.disc(xV,0,a-.03,.045),e.plate(a-.16)}(i,e,t)}),a(dV.x-.7,dV.y-.7,1.4,1.4,()=>{i.at(dV,1),function(e,t){let n=dV.size/2;e.disc(yV,0,0,n*1.02),e.disc({...bV,colour:`#33373a`},0,0,n*.62);for(let r=0;r<t;r++){let i=r/t*Math.PI*2+.3,a=(e,t)=>[Math.cos(i+e)*n*t,Math.sin(i+e)*n*t];e.shape(SV,[a(-.5,.2),a(-.13,.94),a(.13,.94),a(.5,.2)],.01)}let r=cH(0,Math.PI*2,48).map(e=>[Math.cos(e)*n*.94,Math.sin(e)*n*.94]);e.line(SV,r,.055),e.disc(SV,0,0,n*.24),e.disc(bV,0,0,n*.12)}(i,lH[t])});let s=new ru(i.colour.canvas);return s.colorSpace=Et,{map:s,finish:new ru(i.finish.canvas)}}var dH=34,fH=10,pH=.055,mH=[1,.92,.7,.36,0,-.36,-.7,-.92,-1],hH=[0,.45,.8,.96,1,.96,.8,.45,0],gH=.27,_H=20;function vH(e,t){let n=function(e,t){let n=e.wheel+pH,r=e.wheels.find(e=>Math.abs(t-e)<n);return r===void 0?e.sill:Math.max(e.sill,e.wheel+Math.sqrt(n**2-(t-r)**2))}(e,t),r=rV(e,t),i=iV(e,t),a=eV(e.half,t),o=Math.min(eV(e.edge,t),a),s=e=>a*(1-.05*Math.max(0,(.5-e)/.3)**2-.045*Math.max(0,(e-.62)/.4)**1.5),c=[0,.3,.55,.78,.94].map(e=>{let t=n+(r-n)*e;return[s(t),t]}),l=s(r)-.012,u=[0,.3,.6,.85,1].map(e=>[l+(o-l)*(e*.8+e*e*.2),r+(i-r)*e]);return[...c,...u]}function yH(e,t,n){let r=t>0?1:-1,i=vH(e,t),[a,o]=[i[0][1],eV(e.top,t)],s=i.map(([e,i])=>{let s=(i-a)/(o-a),c=n*Math.min(1,.55+s*1.5)*Math.min(1,(1-s)*3.2);return mH.map(n=>[t+r*c*(1-Math.abs(n)**2.6),i,n*e])}),[c,l]=i[i.length-1];return s.push(mH.map((e,n)=>[t,l+(o-l)*hH[n],e*c])),r<0?s:s.map(e=>[...e].reverse())}function bH({spots:e,chart:t,uv:n}){let r=[],i=[],a=e=>{r.push(...e),i.push(...n?n(e):hV(t,e))};for(let t=0;t<e.length-1;t++)for(let n=0;n<e[t].length-1;n++){let[r,i,o,s]=[e[t][n],e[t+1][n],e[t+1][n+1],e[t][n+1]];for(let e of[r,i,o,r,o,s])a(e)}let o=new rs;return o.setAttribute(`position`,new K(r,3)),o.setAttribute(`uv`,new K(i,2)),o}function xH(e){let t=sC(new rs().setAttribute(`position`,e.getAttribute(`position`).clone()),.001);t.computeVertexNormals();let n=t.toNonIndexed().getAttribute(`normal`);return e.setAttribute(`normal`,n),e}var SH=()=>mV.dark;function CH(e){let t=function(e){let[t,n]=nV(e),r=Array.from({length:35},(e,r)=>t+(n-t)*r/dH),i=e.wheel+pH,a=e.wheels.flatMap(e=>[e-i-.004,e+i+.004,...Array.from({length:11},(t,n)=>e+i*.9999*Math.sin(Math.PI/2*(2*n/fH-1)))]);return[...r.filter(t=>e.wheels.every(e=>Math.abs(t-e)>i+.03)),...a].sort((e,t)=>e-t)}(e),[n,r]=nV(e),i=n=>{let r=t.map(t=>vH(e,t).map(([e,r])=>[t,r,n*e]));return n>0?r:[...r].reverse()},a=n=>{let r=t.map(t=>{let[r,i]=vH(e,t)[0];return[[t,i,n*(r-gH)],[t,i,n*r]]});return n>0?r:[...r].reverse()},o=t.map(t=>{let n=Math.min(eV(e.edge,t),eV(e.half,t)),[r,i]=[iV(e,t),eV(e.top,t)];return mH.map((e,a)=>[t,r+(i-r)*hH[a],e*n])}),s=xH(fC([bH({spots:i(1),chart:`side`}),bH({spots:i(-1),chart:`side`}),bH({spots:o,chart:`top`}),bH({spots:yH(e,r,e.bulge.nose),chart:`nose`}),bH({spots:yH(e,n,e.bulge.tail),chart:`tail`})])),c=[n+.06,r-.06].map(t=>[[t,e.sill+.02,-.6],[t,e.sill+.02,.6]]),l=[bH({spots:a(1),chart:`side`,uv:SH}),bH({spots:a(-1),chart:`side`,uv:SH}),bH({spots:c,chart:`side`,uv:SH}),...e.wheels.flatMap(t=>[1,-1].flatMap(n=>function(e,t,n){let r=e.wheel,i=eV(e.half,t)-.035,a=[[r-.03,-.2],[r,-.17],[r,-.03],[r-.025,0],[r*.72,.004],[r*.7,-.03]],o=Array.from({length:21},(e,t)=>t/_H*Math.PI*2),s=(e,a)=>o.map(o=>[t-e*Math.cos(o)*n,r+e*Math.sin(o),n*(i+a)]);return[bH({spots:a.map(([e,t])=>s(e,t)),chart:`side`,uv:SH}),bH({spots:[s(r*.7,-.03),s(.001,-.012)],chart:`side`,uv:([e,n])=>[mV.wheel[0]+(e-t)/(r*1.4)*mV.wheel[2],mV.wheel[1]+(n-r)/(r*1.4)*mV.wheel[2]]})]}(e,t,n))),...[1,-1].flatMap(t=>e.wheels.map(n=>{let r=new cu(e.wheel+pH,_H,0,Math.PI).toNonIndexed();t<0&&r.rotateY(Math.PI),r.translate(n,e.wheel,t*(eV(e.half,n)-.24));let i=r.getAttribute(`uv`);for(let e=0;e<i.count;e++)i.setXY(e,...mV.dark);return r}))];for(let e of l)e.getAttribute(`normal`)||xH(e);let u=[1,-1].map(t=>function(e,t){let n=e.windscreen[1]-.2,r=rV(e,n)+.09,i=new vf(1,10,7).toNonIndexed().scale(.085,.075,.115).translate(n,r,t*(eV(e.half,n)+.07)),a=i.getAttribute(`uv`);for(let e=0;e<a.count;e++)a.setXY(e,...i.getAttribute(`position`).getX(e)<n-.03?mV.glass:mV.paint);return i}(e,t));return fC([s,...l,...u])}var wH=EB.van,[TH,EH]=nV(wH),eU=d3.ambulance*2/(EH-TH),tU=f3.ambulance/.965,nU=1.24,rU={x:.2,half:.72},iU=2055167,aU=1454191,oU=1.5,sU={size:2.6,strength:.75},cU=class{group=new wi;ground;drawn;constructor(e,t,n){this.ground=t,this.drawn=e.map(e=>({call:e,...function(e){let t=new wi,n=new wi,r=function(){let e=l7(64,64),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,`rgba(150,185,255,1)`),t.addColorStop(.25,`rgba(60,110,255,.55)`),t.addColorStop(1,`rgba(30,80,255,0)`),e.fillStyle=t,e.fillRect(0,0,64,64),new ru(e.canvas)}(),i=[1,-1].map(e=>function(e,t){let n=new cc({color:aU}),r=new ms({map:t,blending:2,depthWrite:!1,transparent:!0,fog:!1}),i=eV(wH.top,rU.x),a=[new su(.26,.13,rU.half-.14).translate(rU.x,i+.1,e*(rU.half+.14)/2),new su(.05,.07,.2).translate(TH-.01,1.86,e*.62),new su(.05,.06,.14).translate(EH+.07,.72,e*.3)],o=new tc(r);return o.position.set(rU.x,i+.12,e*rU.half*.7),o.scale.setScalar(sU.size),{parts:[new q(fC(a),n),o],lamp:{lens:n,glow:r}}}(e,r)),a=uC(.2,.09,rU.half*2,rU.x,eV(wH.top,rU.x)-.02,0,2764079);n.add(new q(CH(wH),e),new q(a,pC),...i.flatMap(e=>e.parts)),n.scale.set(eU,nU,tU);let o=new q(vL(),_L());return o.position.y=.03,o.scale.set(d3.ambulance*2*1.12,1,2.9),t.add(o,n),{group:t,lamps:i.map(e=>e.lamp)}}(n())}));for(let{group:e}of this.drawn)this.group.add(e)}update(e,t){for(let{call:{vehicle:n},group:r,lamps:i}of this.drawn){if(r.visible=e.includes(n)&&n.distance>0,!r.visible)continue;let{x:a,z:o,heading:s,lift:c=0}=n;r.position.set(a,this.ground.height(a,o)+c,o),r.rotation.y=-s,i.forEach(({lens:e,glow:n},r)=>{let i=(t*oU+r/2)%1<.5;e.color.setHex(i?iU:aU),n.opacity=i?sU.strength:0})}}},lU=new H;function uU(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;lU.copy(t),lU[r]=0,lU.normalize();let l=.5*o/(o+s),u=1-lU.angleTo(e)/c;return Math.sign(lU[n])===1?u*l:s/(o+s)+l+l*(1-u)}var dU=class e extends su{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new H,c=new H,l=new H(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new H,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=uU(m,c,`z`,`y`,i,n),f[a+1]=1-uU(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-uU(m,c,`z`,`y`,i,n),f[a+1]=1-uU(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-uU(m,c,`x`,`z`,i,e),f[a+1]=uU(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-uU(m,c,`x`,`z`,i,e),f[a+1]=1-uU(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-uU(m,c,`x`,`y`,i,e),f[a+1]=1-uU(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=uU(m,c,`x`,`y`,i,e),f[a+1]=1-uU(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},fU={across:11,side:4.4,ends:4.4,dark:.4},pU=90,mU=fU.side+fU.ends+fU.dark,hU=`#1c2529`,gU=`#17191a`;function _U(e,t,n,r,i,a){e.box(t,r,n-t,i,hU);for(let o=t+a;o<n-.3;o+=a)e.box(o-.03,r,.06,i,`#2f393d`);e.box(t,r+i*.72,n-t,.03,`#39454a`)}var vU=`#0f7a4b`,yU=`#f2c21a`,bU=`#eceae0`,xU={length:10.8,width:2.5,height:4.3,floor:.28,wheels:{at:[-2.6,3],radius:.5},side(e,t){e.box(0,0,t,4.4,yU),e.box(2.6,0,t-2.6,4.4,bU),e.box(5.4,0,t-5.4,4.4,vU),_U(e,.5,t-.15,2.72,.95,1.5),_U(e,1.6,t-.15,1.05,1.05,1.5),e.box(t-2,.3,1.25,1.95,hU),e.box(t-1.4,.3,.05,1.95,`#cfd3d2`),e.box(0,0,t,.18,`#2a2e2f`)},front(e){e.box(0,0,2.5,4.4,vU),e.box(.12,.95,2.26,1.35,hU),e.box(.12,2.75,2.26,1.05,hU),e.box(.3,2.34,1.9,.34,`#0c0e0f`),e.g.fillStyle=`#ffb52e`,e.g.font=`700 ${.27*e.density}px Avenir Next, Segoe UI, Roboto, sans-serif`,e.g.textAlign=`center`,e.g.fillText(`An Lár`,1.25*e.density,(e.wall-2.42)*e.density);for(let t of[.28,2.22])e.round(t,.62,.14,`#f7f5ea`);e.box(.8,.38,.9,.18,`#f0efe9`)},back(e){e.box(0,0,2.5,4.4,yU),e.box(.3,2.8,1.9,.85,hU),e.box(.35,.5,1.8,1,`#c79d12`);for(let t of[.2,2.3])e.box(t-.09,.9,.18,.5,`#b3221d`)}},SU=`#c9cdd1`,CU=`#5b2a73`;function wU(e){e.box(0,0,2.5,4.4,SU),e.box(.15,1,2.1,1.75,hU),e.box(0,0,2.5,.45,CU);for(let t of[.35,2.05])e.round(t,.72,.13,`#f7f5ea`)}var TU={length:d3.tram*2/5-.35,width:2.4,height:3.4,floor:.2,wheels:{at:[],radius:0},side(e,t){e.box(0,0,t,4.4,SU),e.box(0,.62,t,.09,yU),e.box(0,0,t,.45,CU),_U(e,.25,t-.25,1.05,1.5,1.35);for(let t of[2,5.4])e.box(t,.25,1.3,2.35,`#1f282c`),e.box(t+.62,.25,.05,2.35,SU)},front:wU,back:wU};function EU({length:e,side:t,front:n,back:r}){let i=l7(fU.across*pU,mU*pU);i.fillStyle=gU,i.fillRect(0,0,i.canvas.width,i.canvas.height);let a=(e,t,n)=>{i.save(),i.translate(e*pU,t*pU),n(new C7(i,fU.side,pU)),i.restore()};a(0,0,n=>t(n,e)),a(0,fU.side,n),a(4,fU.side,r);let o=new ru(i.canvas);return o.colorSpace=Et,o.anisotropy=8,o}var eW=(e,t)=>[e/fU.across,1-t/mU],tW=eW(5,mU-fU.dark/2);function nW(e,{length:t,width:n}){let r=e.index?e.toNonIndexed():e,[i,a]=[r.getAttribute(`position`),r.getAttribute(`normal`)],o=new Float32Array(i.count*2);for(let e=0;e<i.count;e+=3){let r=[0,1,2].map(t=>[0,1,2].reduce((n,r)=>n+a.getComponent(e+r,t),0)),[s,c,l]=r.map(Math.abs);for(let a=e;a<e+3;a++){let[e,u,d]=[i.getX(a),i.getY(a),i.getZ(a)],f=c>s&&c>l?tW:l>=s?eW(e+t/2,fU.side-u):eW((r[0]>0?0:4)+d*Math.sign(-r[0]||1)+n/2,fU.side*2-u);o.set(f,a*2)}}return r.setAttribute(`uv`,new mo(o,2)),r}var rW=class{group=new wi;fleets;ground;constructor(e,t){this.ground=t,this.fleets=[[`bus`,xU,1],[`tram`,TU,5]].flatMap(([t,n,r])=>{let i=e.filter(e=>e.kind===t);if(!i.length)return[];let a=new rp({map:EU(n),roughness:.42,metalness:.05}),o=new ll(function(e){let{length:t,width:n,height:r,floor:i,wheels:a}=e,o=new dU(t,r-i,n,2,.16).translate(0,(r+i)/2,0),s=a.at.flatMap(e=>[-1,1].map(t=>new lu(a.radius,a.radius,.3,18).rotateX(Math.PI/2).translate(e,a.radius,t*(n/2-.13))));for(let e of s){let{count:t}=e.getAttribute(`position`);e.setAttribute(`uv`,new mo(new Float32Array(Array.from({length:t},()=>tW).flat()),2))}return rC([nW(o,e),...s.map(e=>e.toNonIndexed())])}(n),a,i.length*r),s=new ll(vL(),_L(),i.length*r);return o.frustumCulled=s.frustumCulled=!1,this.group.add(o,s),[{vehicles:i,body:o,shade:s,size:n}]})}update(){for(let{vehicles:e,body:t,shade:n,size:r}of this.fleets){let i=e.filter(e=>e.distance>0).flatMap(lx);i.forEach(({x:e,z:i,heading:a},o)=>{let s=this.ground.height(e,i);hC(t,o,{x:e,y:s,z:i,turn:-a}),hC(n,o,{x:e,y:s+.03,z:i,turn:-a,scale:[r.length*1.08,1,r.width*1.35]})});for(let e of[t,n])e.count=i.length,e.instanceMatrix.needsUpdate=!0}}},iW=130,aW=v7?512:2048,oW=vS.map(e=>new G(e)),sW=[`hatchback`,`suv`,`hatchback`,`saloon`,`suv`,`hatchback`,`suv`];function cW({map:e,finish:t}){let n=new rp({map:e,roughnessMap:t,metalnessMap:t,roughness:1,metalness:1});return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`
      #ifdef USE_COLOR
        diffuseColor.rgb *= mix(vec3(1.0), vColor.rgb, min(1.0, 1.7 * texture2D(roughnessMap, vRoughnessMapUv).r));
      #endif`)},n}var lW=new Map,uW,dW=({kind:e,tint:t})=>e===`van`?`van`:sW[Math.floor(t*97)%sW.length],fW=class{group=new wi;ground;meshes;parked;vehicles;transit;ambulances;onRoad;constructor(e,t,n,r,i){this.ground=r,this.vehicles=e.filter(e=>e.kind===`car`||e.kind===`van`),this.transit=new rW(e.filter(e=>e.kind===`bus`||e.kind===`tram`),r),this.onRoad=e,this.ambulances=new cU(t,r,()=>function(e){if(uW)return uW;let t=uH(EB.van,`van`,aW/2,!0);return t.map.anisotropy=t.finish.anisotropy=e,uW=cW(t)}(i)),this.group.add(this.transit.group,this.ambulances.group),this.parked=n.filter(e=>e.kind===`parked-car`||e.kind===`parked-van`).map((e,t)=>({kind:e.kind===`parked-van`?`van`:`car`,x:e.x,z:e.z,heading:Math.PI+(e.angle??0),tint:t*.37%1})),this.meshes={hatchback:this.build(`hatchback`,i),suv:this.build(`suv`,i),saloon:this.build(`saloon`,i),van:this.build(`van`,i)}}update(e){this.transit.update(),this.ambulances.update(this.onRoad,performance.now()/1e3);for(let t of Object.keys(this.meshes)){let n=this.all(t).filter(t=>Math.hypot(t.x-e.x,t.z-e.z)<iW);n.forEach((e,n)=>{let r=this.ground.height(e.x,e.z),i=-e.heading,[a,o]=this.meshes[t],[s,c]=nV(EB[t]);hC(o,n,{x:e.x,y:r,z:e.z,turn:i}),o.setColorAt(n,oW[Math.floor(e.tint*oW.length)]),hC(a,n,{x:e.x,y:r+.03,z:e.z,turn:i,scale:[(c-s)*1.16,1,2.7]})});for(let e of this.meshes[t])e.count=n.length,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}}all(e){return[...this.vehicles,...this.parked].filter(t=>dW(t)===e)}build(e,t){let n=this.all(e).length,r=[new ll(vL(),_L(),n),new ll(CH(EB[e]),function(e,t){let n=lW.get(e);if(n)return n;let r=uH(EB[e],e,aW);r.map.anisotropy=r.finish.anisotropy=t;let i=cW(r);return lW.set(e,i),i}(e,t),n)];n&&r[1].setColorAt(0,oW[0]);for(let e of r)e.frustumCulled=!1;return this.group.add(...r),r}},[pW,mW]=[150,1],hW=new G(0xffc861),gW=40,_W=[{short:.09,rise:0,bright:0},{short:.02,rise:0,bright:.9},{short:.012,rise:.12,bright:.85},{short:.012,rise:.35,bright:.25},{short:.012,rise:1,bright:0}],vW={here:.15,further:.04},yW=1.7,bW={seconds:.22,most:2},xW=.16,SW=class{seconds=1;light;positions=new K(new Float32Array(_W.length*41*3),3);ground;way=null;shown=null;aside=new H;stood=new H;constructor(e){this.ground=e;let t=[],n=[];_W.forEach(({bright:e},r)=>{for(let i=0;i<=gW;i++){n.push(...hW,e);let a=r*41+i,o=a+gW+1;i<gW&&r<_W.length-1&&t.push(a,a+1,o,a+1,o+1,o)}});let r=new rs;r.setAttribute(`position`,this.positions.setUsage(on)),r.setAttribute(`color`,new K(n,4)),r.setIndex(t),this.light=new q(r,new cc({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,fog:!1})),this.light.frustumCulled=!1,this.light.renderOrder=1,this.light.visible=!1}get moving(){return this.way!==null}next(e,t,n){this.shown!==null&&e!==this.shown&&!this.way&&t>0&&!n&&(this.way={from:this.shown,to:e,share:0}),this.shown=e;let{way:r}=this;return r?(r.share+=(e===r.to?1:-1)*t/this.seconds,r.share<=0||r.share>=1?(this.way=null,null):{near:r.from,far:r.to,metres:pW*(mW/pW)**r.share}):null}steady(e,t,n,r){this.shown!==null&&t!==this.shown&&this.aside.subVectors(this.stood,e),(r||n===0||this.aside.length()>bW.most)&&this.aside.setScalar(0),this.aside.multiplyScalar(Math.exp(-n/bW.seconds)),e.add(this.aside),this.stood.copy(e)}lay(e,t){let[n,r,i,a]=[new H,new H,new H,new H];e.matrixWorld.extractBasis(n,r,i);let o=new H().setFromMatrixPosition(e.matrixWorld),s=vW.here+vW.further*t;_W.forEach(({short:e,rise:c},l)=>{for(let u=0;u<=gW;u++){let d=(u/gW*2-1)*(yW*t+1);a.copy(o).addScaledVector(i,-t*(1-e)).addScaledVector(n,d);for(let e=0;e<2;e++)a.addScaledVector(r,(this.ground.height(a.x,a.z)+xW-a.y)/r.y);a.addScaledVector(r,c*s),this.positions.setXYZ(l*41+u,a.x,a.y,a.z)}}),this.positions.needsUpdate=!0}},CW=3356474,wW=50,TW={nearest:3,furthest:19,most:4},EW=.02,eG=8;function tG(e,t){let n=e.distanceTo(t)*EW,r=r=>new H().lerpVectors(e,t,r).setY(e.y+(t.y-e.y)*r-n*4*r*(1-r));return Array.from({length:eG},(e,t)=>[r(t/eG),r((t+1)/eG)]).flat()}function nG(e,t,n){let r=e.filter(e=>e.kind===`lamp-pole`).map(e=>new H(e.x,n.height(e.x,e.z)+wI.wiresAt,e.z)),i=t.filter(e=>e.use===`house`).flatMap(e=>{let t=n.height(...e.polygon[0])+iw(e)-.25;return(e.fronts??[]).map(([e,n,r,i])=>new H((e+r)/2,t,(n+i)/2))}),a=r.flatMap((e,t)=>{let n=r[t+1],a=n&&n.distanceTo(e)<wW?[-.3,0,.3].flatMap(t=>tG(e.clone().setY(e.y+t),n.clone().setY(n.y+t))):[],o=i.map(t=>({house:t,far:Math.hypot(t.x-e.x,t.z-e.z)})).filter(({far:e})=>e>TW.nearest&&e<TW.furthest).sort((e,t)=>e.far-t.far).slice(0,TW.most);return[...a,...o.flatMap(({house:t})=>tG(e,t))]});return new tu(new rs().setFromPoints(a),new gl({color:CW}))}var rG=1.62,iG=new H(0,-.37,-.62),aG=new H(0,-.4,-.76),oG=new H(.2,-1.3,-.5),sG=.3;function cG(){let e=new tp({side:1,depthWrite:!1,uniforms:{low:{value:new G(lS)},high:{value:new G(uS)}},vertexShader:`varying vec3 way; void main() { way = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      varying vec3 way; uniform vec3 low; uniform vec3 high;
      void main() {
        vec3 d = normalize(way);
        float cloud = sin(d.x * 7.0 + sin(d.z * 5.0) * 1.7) * sin(d.z * 9.0 + d.x * 3.0) * 0.5 + 0.5;
        float up = smoothstep(0.0, 0.7, d.y);
        vec3 air = mix(low, high, up * (0.55 + cloud * 0.45));
        gl_FragColor = vec4(d.y < -0.02 ? low * 0.42 : air, 1.0);
        #include <colorspace_fragment>
      }`}),t=new q(new vf(700,24,12),e);return t.renderOrder=-1,t}var lG=()=>new Promise(e=>setTimeout(e)),[uG,dG,fG,pG,mG]=[.2,.35,.55,.7,.85],hG=[uG,dG,fG,pG,mG],gG=.12,_G=.08,vG=1500,yG=1.5,bG=.04,xG={near:1.6,far:2.6},SG=class e{camera=new xm(66,1,_G,vG);renderer;scene=new oa;rig=new Ci;bars=new wi;fronts=new Map;hands;views={};simulation;wave;dome;sun;fly=null;liveliness=+!matchMedia(`(prefers-reduced-motion: reduce)`).matches;constructor(e,t,n){this.simulation=t,this.renderer=new uy({antialias:!n,powerPreference:`high-performance`}),e.append(this.renderer.domElement),this.dome=n?function(){let e=new q(new vf(700,32,16),new tp({side:1,depthWrite:!1,uniforms:{sun:{value:oz}},fragmentShader:fz,vertexShader:`varying vec3 way; void main() { way = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`}));return e.renderOrder=-1,e}():cG(),this.rig.add(this.camera,this.bars),this.wave=new SW(t.ground),this.scene.add(this.dome,this.rig,this.wave.light),n?(this.sun={light:new pz(this.renderer),finish:new Cz(this.renderer)},this.scene.fog=_z(),this.scene.environmentIntensity=sz,this.scene.add(this.sun.light.light,this.sun.light.light.target)):this.overcast()}static async open(t,n,r,i,a,o){let s=new e(t,i,a),c=new Set,l=0;for(let e of s.build(n,r)){let t=hG.find(e=>e>l)??1;l=e??l+(t-l)*gG,o(l),v7&&S7(s.renderer,s.scene,c,512),await lG()}a?await s.takeHold():s.bars.add(function(){let e=[-1,1].flatMap(e=>[rI([[e*.2,.02,.02],[e*.26,.02,.04],[e*.32,.015,.07]],.017,1842720),rI([[e*.17,.01,-.02],[e*.24,0,-.05],[e*.3,-.01,-.03]],.006,fS)]);return new q(fC([rI([[-.21,.02,.02],[-.1,.012,0],[0,.005,-.01],[.1,.012,0],[.21,.02,.02]],.0135,pS),...e,rI([[0,.01,-.01],[0,-.05,.02],[0,-.14,.03]],.02,pS),lC(new vf(.026,12,8,0,Math.PI*2,0,Math.PI/2).translate(-.11,.024,0),fS),lC(new yf(.34,.021,8,36).rotateY(Math.PI/2).translate(0,-.72,-.2),1776927),lC(new su(.1,.012,.26).translate(0,-.35,-.2),pS)]),pC)}());for(let e of s.warmUp())await lG();return v7&&S7(s.renderer,s.scene,c),s}*build(e,t){let{simulation:n}=this,{ground:r}=n,i=!!this.sun,a=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),o=i?{surface:e=>sB(e,a),edge:EO(new rp({color:0x9b9892,roughness:.85,side:2}),{strength:.34}),paint:cB}:function(e){return{surface:t=>{let{map:n,metres:r,slabs:i}=function(e,t){let{image:n,metres:r,slabs:i}=g7[e]();return{map:_7(n,t),metres:r,slabs:i}}(t,e),a=new ap({map:n});return{look:i?aF(a,{...i,metres:r}):a,metres:r}},edge:new ap({color:gS,side:2}),paint:e=>new ap({color:e})}}(a),s=[...e.site.buildings.filter(e=>e.use!==`house`).flatMap(e=>e.fronts??[]),...e.photos.fronts.map(e=>e.line)];this.scene.add(function(e,t,n,r){let i=[`footpath`,`grass`].map(e=>t.surface(e)),a=i[0].metres,{x0:o,z0:s,step:c,nx:l,nz:u,heights:d}=e.grid,f=[],p=[];d.forEach((e,t)=>{let[n,r]=[o+t%l*c,s+Math.floor(t/l)*c];f.push(n,e-sF,r),p.push(n/a,r/a)});let[m,h]=[[],[]];for(let e=0;e<u-1;e++)for(let t=0;t<l-1;t++){let i=e*l+t,[a,u]=[o+(t+.5)*c,s+(e+.5)*c];(s+e*c<r||n.some(e=>yF(e,a,u)<c)?m:h).push(i,i+l,i+1,i+1,i+l,i+l+1)}let g=new rs;return g.setAttribute(`position`,new K(f,3)),g.setAttribute(`uv`,new K(p,2)),g.setIndex([...m,...h]),g.computeVertexNormals(),g.addGroup(0,m.length,0),g.addGroup(m.length,h.length,1),new q(g,i.map(e=>e.look))}(r,o,s,e.place.gardensFrom)),yield;let{fronts:c,bodies:l,covered:u}=e.photos,d=e.site.buildings.map(e=>({...e,height:l[e.id]??e.height})),f=e.site.buildings.filter(e=>!(e.id in l)),p=i?fw(f,r).filter(({building:e,slot:t})=>e.use!==`house`&&!u.includes(t)):[],m=p.map(e=>e.front);this.scene.add(rF(d,e.site.context.filter(e=>!rP.includes(e.id)),r,a,m,i?SD:void 0)),yield uG;for(let t of mP(e.site,r,a,i?1:sG))this.scene.add(t),yield;if(yield dG,p.length)for(let e of dk(p,t,a))e.length&&this.scene.add(...e),yield;this.scene.add(function(e,t,n,r,i){let a=new wi,o=fw(e,r).filter(e=>!n.includes(e.slot)),s=o.filter(e=>e.building.use===`house`);a.add(function(e,t,n){let r={w:SS.width*72,h:SS.height*72},i=l7(CS*r.w,5*r.h);for(let e=0;e<CS*5;e++)i.save(),i.translate(e%CS*r.w,Math.floor(e/CS)*r.h),i.beginPath(),i.rect(0,0,r.w,r.h),i.clip(),nC(i,T9[e%CS],e+1,e>=CS*TS),i.restore();let a=[],o=[];for(let[n,{building:r,width:i,height:s,matrix:c}]of[...e,...t].entries()){let t=T9.indexOf(iS(r)),l=Math.max(1,Math.round(i/SS.width)),u=Math.min(1,s/SS.height);for(let d=0;d<l;d++){let f=n>=e.length?TS:(r.id+d*3+Math.floor(d/3))%wS;for(let[e,n]of[[0,1],[0,0],[1,0],[0,1],[1,0],[1,1]]){let r=new H(((d+e)/l-.5)*i,n*s,.03).applyMatrix4(c);a.push(r.x,r.y,r.z),o.push((t+e)/CS,1-(f+1-n*u)/5)}}}let s=new ru(y7(i).canvas);s.colorSpace=Et,s.anisotropy=n;let c=new rs;return c.setAttribute(`position`,new K(a,3)),c.setAttribute(`uv`,new K(o,2)),c.computeVertexNormals(),new q(c,new ap({map:s}))}(s,fw(e,r,`sides`),i));for(let e of hw(o.filter(e=>e.building.use!==`house`),t)){e.texture.anisotropy=i;let t=new rs;t.setAttribute(`position`,new K(e.positions,3)),t.setAttribute(`uv`,new K(e.uvs,2)),t.computeVertexNormals(),a.add(new q(t,new ap({map:e.texture})))}return a.add(new q(fC(o.flatMap(_w)),pC)),a.add(function(e,t){let n=l7(4,64),r=n.createLinearGradient(0,0,0,64);r.addColorStop(0,`rgba(0,0,0,0.38)`),r.addColorStop(1,`rgba(0,0,0,0)`),n.fillStyle=r,n.fillRect(0,0,4,64);let i=[],a=[];for(let{width:n,matrix:r}of e){let e=Math.ceil(n/lw);for(let o=0;o<e;o++)for(let[s,c]of[[0,0],[0,.5],[1,.5],[0,0],[1,.5],[1,0],[0,.5],[0,1],[1,1],[0,.5],[1,1],[1,.5]]){let l=new H(((o+s)/e-.5)*n,0,c*1.1).applyMatrix4(r);i.push(l.x,t.height(l.x,l.z)+b5.footpath+.02,l.z),a.push(.5,1-c)}}let o=new rs;return o.setAttribute(`position`,new K(i,3)),o.setAttribute(`uv`,new K(a,2)),new q(o,new cc({map:new ru(n.canvas),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-40}))}(o,r)),a}(f,e.facades,[...u,...p.map(e=>e.slot)],r,a),function(e,t,n){let r=new wi,i=new om,a=[];for(let{photo:o,line:[s,c,l,u],height:d,below:f}of e){let e=Math.hypot(l-s,u-c),p=(s+l)/2,m=(c+u)/2,h=new W().makeRotationY(-Math.atan2(u-c,l-s)).setPosition(p,t.height(p,m)+b5.footpath,m),g=o?oR:sR;if(a.push(lC(new su(e,d+1,aR).translate(0,(d-1)/2,-3.5),g).applyMatrix4(h),lC(new su(e,.04,6.65).translate(0,d,-3.675),_S).applyMatrix4(h)),!o){a.push(lC(new su(e,.12,.1).translate(0,d-.5,.05),cR).applyMatrix4(h));continue}let _=new gr;sc(()=>i.loadAsync(`photos/${o}`)).then(e=>{_.image=e,_.needsUpdate=!0},()=>console.error(`Photo missing: public/photos/${o}`)),_.colorSpace=Et,_.anisotropy=n;let v=new gf(e,d+f).translate(0,(d-f)/2,lR).applyMatrix4(h);r.add(new q(v,new ap({map:_})))}return a.length&&r.add(new q(fC(a),pC)),r}(c,r,a)),this.scene.add(function(e,t){let n=Z(41),r=[],i=[],a=tI,o=TF[0],s=!1;for(let[c,l,u,d]of e){let e=Math.hypot(u-c,d-l),f=Math.ceil(e/bF),p=e/f,m=-Math.atan2(d-l,u-c);for(let e=0;e<f;e++){a+=p;let h=(e+.5)/f,[g,_]=[c+(u-c)*h,l+(d-l)*h],v=t.height(g,_),y=(e,t,n,i,a,o)=>r.push(lC(new su(e,t,n).translate(i,a+t/2,0),o).rotateY(m).translate(g,v,_));if(a>tI&&p>wF.width){a=0,o=TF[Math.floor(n()*TF.length)],s=n()<nI;for(let e of[-1,1])y(CF.width,CF.height+xF,CF.width,p/2*e,-.4,o),y(CF.width+.08,.08,CF.width+.08,p/2*e,CF.height,EF);for(let e of[.15,wF.height-.1])y(p-CF.width,.04,.03,0,e,pS);for(let e=0;e<wF.bars;e++)y(.02,wF.height-.1,.02,((e+.5)/wF.bars-.5)*(p-CF.width),.1,pS)}else y(p+.04,SF.height+xF,SF.depth,0,-.4,o),y(p+.04,.07,SF.depth+.08,0,SF.height,EF),s&&(y(p,.5,.26,0,SF.height+.02,xS[2]),i.push({x:g,z:_,y:v+SF.height,turn:m,scale:[p/bF,.9+n()*.2,1]}))}}let c=new wi,l=sN([-.45,-.15,.15,.45].flatMap(e=>[.24,.46].map(t=>new H(e,t,0))),Z(31),{middle:new H(0,.1,0),reach:.62,spread:.17,size:.17,sprays:20,greens:eI});return c.add(new q(fC(r),pC),..._C(i).map(e=>vC(l,cN,e))),c}(e.site.walls,r),function(e,t){let n=new wi,r=new cc({map:function(){let e=l7(768,256),{width:t,height:n}=e.canvas;e.fillStyle=`#f4f3ef`,e.fillRect(0,0,t,n),e.fillStyle=`#1f5f5b`,e.fillRect(0,0,t,28),e.fillRect(0,n-28,t,28),e.font=`600 84px "Avenir Next", "Segoe UI", Roboto, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`End of the model`,t/2,n/2);let r=new ru(e.canvas);return r.colorSpace=Et,r.wrapS=h,r}(),transparent:!0,opacity:SR,side:2});for(let[i,a]of e){let e=Math.hypot(a[0]-i[0],a[1]-i[1]),[o,s]=[(a[0]-i[0])/e,(a[1]-i[1])/e],[c,l]=[s*yR,-o*yR],[u,d]=[i[0]-o*_R+c,i[1]-s*_R+l],[f,p]=[a[0]+o*_R+c,a[1]+s*_R+l],m=e+_R*2,h=Math.max(1,Math.round(m/xR)),[g,_]=[t.height(u,d)+bR,t.height(f,p)+bR],v=new rs;v.setAttribute(`position`,new K([u,g,d,f,_,p,f,_+vR,p,u,g+vR,d],3)),v.setAttribute(`uv`,new K([0,0,h,0,h,1,0,1],2)),v.setIndex([0,1,2,0,2,3]),n.add(new q(v,r))}return n}(e.place.ends,r)),yield fG;for(let s of[`after`,`before`]){n.mode=s;let{scheme:c,vehicles:l,calls:u,walkers:d}=n.street,f=[...e.site.items,...c.items],p=new iR(d,t,r),m=new fW(l,u,f,r,a),h=new wi;this.scene.add(h),this.views[s]={group:h,people:p,traffic:m,around:null},yield;for(let e of _F(c.surfaces,r,o))h.add(e),yield;for(let e of hP(c,r))h.add(e);h.add(vF(c.markings,r,o)),yield,h.add(nG(f,e.site.buildings,r)),h.add(bL(f,c.surfaces,r,this.liftAt,i?TB:void 0),p.group,m.group),yield,i&&h.add(hB(r,(e,t)=>{let r=n.surfaceAt(e,t);return r&&{material:r.material,lift:b5[r.material]}},a)),yield s===`after`?pG:mG}i&&(yield*this.light(e.place.lightFrom))}resize(e,t,n){this.renderer.setPixelRatio(n),this.renderer.setSize(e,t),this.camera.aspect=e/t,this.camera.fov=e>t?62:74,this.camera.updateProjectionMatrix(),this.sun?.finish.resize(Math.round(e*n),Math.round(t*n))}get eyeHeight(){return this.rig.position.y-this.simulation.bike.y}get barsShown(){return this.bars.visible}get changing(){return this.wave.moving}render(e,t,n=0){let{bike:r,mode:i}=this.simulation,a=this.liveliness===0||this.fly!==null,o=n4(r.way);this.rig.position.set(r.x,r.y+(r.way===`bike`?rG:o.eye),r.z),this.wave.steady(this.rig.position,i,n,a);let s=this.wave.next(i,n,a);for(let e of s?[s.near,s.far]:[i])this.views[e].people.update(this.simulation.streets[e].walkers,this.liftAt,this.rig.position),this.views[e].traffic.update(r);this.rig.rotation.set(0,-r.heading-Math.PI/2,0);let c=En.smoothstep(r.onFoot,0,1),l=c<1?function(e,t,n,r){let i=Math.min(1,Math.abs(t)/dR)*r,a=e/uR*Math.PI*2,o=Math.sin(a),s=i*n,c=hR(pR,e,40)*i;return{x:o*.022*i+c*.09,y:Math.cos(a*2)*.011*i+hR(fR,e,10)*.026*s,z:Math.sin(a*2)*.012*i,pitch:hR(fR,e,20)*.017*s+Math.cos(a*2+.6)*.0025*i,yaw:c*.022+Math.sin(a+.5)*.004*i,roll:o*.013*i+hR(fR,e,30)*.01*s,bars:c*.13+o*.018*i,rattle:hR(fR,e+.5,10)*.009*s}}(r.travelled,r.speed,r.roughness,(1-c)*this.liveliness):gR(r.travelled,r.speed,r.roughness*this.liveliness,o);this.camera.position.set(l.x,l.y,l.z),this.bars.position.lerpVectors(this.sun?aG:iG,oG,c),this.bars.position.y+=l.rattle,this.bars.visible=c<1,this.showFront(r.way,r.steer,l.rattle),this.camera.rotation.set(t-.08+l.pitch,-e-l.yaw,-r.lean*.6-l.roll,`YXZ`),this.bars.rotation.set(.12,-r.steer*.32-l.bars,-r.lean,`YXZ`),this.fly&&this.takeOff(this.fly),this.dome.position.copy(this.rig.position),this.sun?.light.follow(r,r.heading+e);let u=()=>s?this.drawBoth(s):this.draw(i);this.sun?this.sun.finish.render(this.camera,u):u()}draw(e){for(let t of[`before`,`after`])this.views[t].group.visible=t===e;this.sun&&(this.scene.environment=this.views[e].around),this.renderer.render(this.scene,this.camera)}drawBoth({near:e,far:t,metres:n}){let{camera:r,renderer:i,dome:a}=this,{near:o,far:s}=r,c=i.getContext(),l=s*(n-o)/(n*(s-o)),u=(e,t,n,i)=>{Object.assign(r,{near:e,far:t}),r.updateProjectionMatrix(),a.onBeforeRender=()=>c.depthRange(...n),this.draw(i),c.depthRange(0,1)},d=a.material;u(n,s,[l,1],t),i.autoClear=d.colorWrite=!1,this.rig.updateMatrixWorld(!0),this.wave.lay(r,n),this.wave.light.visible=!0,u(o,n,[0,l],e),this.wave.light.visible=!1,i.autoClear=d.colorWrite=!0,a.onBeforeRender=()=>{},Object.assign(r,{near:o,far:s}),r.updateProjectionMatrix()}takeOff(e){this.rig.updateMatrixWorld(!0);let t=this.camera.getWorldPosition(new H),n=e({at:t,turned:this.camera.getWorldQuaternion(new er)});this.rig.position.copy(n.at),this.rig.rotation.set(0,0,0),this.camera.position.set(0,0,0),this.camera.quaternion.copy(n.turned),this.rig.updateMatrixWorld(!0),this.bars.visible=!1;for(let e of this.fronts.values())e.visible=!1;this.setHeight(Math.max(0,n.at.y-t.y))}add(e){this.scene.add(e)}setHeight(e){this.camera.near=_G+e*bG,this.camera.far=vG+e*yG,this.camera.updateProjectionMatrix();let{fog:t}=this.scene;if(!(t instanceof aa))return;let n=_z();t.near=n.near+e*xG.near,t.far=n.far+e*xG.far}showFront(e,t,n){if(!this.fronts.has(e)){let t=function(e,t){let n=new wi;if(e===`buggy`&&n.add(gI(function(){let e=new vf(.3,28,14,0,Math.PI*2,0,Math.PI/2);return[fI([[-.25,-.56,-.9],[-.23,-.5,-.86],[0,-.49,-.85],[.23,-.5,-.86],[.25,-.56,-.9]],.016,aI),lC(e.scale(.78,.95,1).translate(0,-.86,-1.22),oI),...[-.32,0,.32].map(e=>lC(new yf(.3,.006,6,32,Math.PI).scale(.785,.955,1).rotateX(e).translate(0,-.86,-1.22),pS)),uC(.42,.36,.36,0,-1.22,-1.2,sI),...hI(e=>[fI(mI([[.25,-.56,-.9],[.26,-.95,-1.1],[.24,-1.46,-1.62]],e),.013,pS),fI(mI([[.26,-.95,-1.1],[.27,-1.2,-.98],[.27,-1.46,-.88]],e),.013,pS),pI(.12,.022,[e*.29,-1.48,-.88]),pI(.09,.02,[e*.24,-1.51,-1.62])])]}()),..._I(t,[.14,-.487,-.85])),e===`wheelchair`&&n.add(gI(hI(e=>[fI(mI([[.1,-.62,-.05],[.11,-.57,-.4],[.12,-.56,-.74],[.12,-.62,-.83]],e),.075,lI),fI(mI([[.12,-.6,-.8],[.12,-.8,-.87],[.12,-1.02,-.92]],e),.056,lI),lC(new vf(.076,20,14).scale(1,.95,1.1).translate(e*.12,-.615,-.82),lI),uC(.09,.08,.25,e*.12,-1.12,-.98,uI),uC(.14,.015,.2,e*.12,-1.135,-.98,pS),uC(.05,.03,.3,e*.25,-.53,-.25,aI),fI(mI([[.25,-.53,-.4],[.25,-.7,-.5],[.23,-1.1,-.86]],e),.013,fS),pI(.3,.018,[e*.31,-.88,-.05]),pI(.265,.008,[e*.345,-.88,-.05],fS)]))),e===`scooter`){let e=new wi;e.name=iI,e.position.set(0,-.36,-.64),e.add(gI([fI([[-.21,0,0],[0,0,0],[.21,0,0]],.012,fS),...hI(e=>[fI([[e*.11,0,0],[e*.21,0,0]],.017,cI)]),fI([[0,.01,0],[0,-.35,-.04],[0,-.68,-.08]],.016,fS),uC(.05,.06,.05,0,-.04,0,cI),pI(.055,.016,[0,-.68,-.1])]),..._I(t,[.16,.004,0],dI)),n.add(e,gI([uC(.11,.025,.42,0,-1.02,-.42,cI)]))}return n}(e,this.hands);this.sun&&gz(t),this.fronts.set(e,t),this.rig.add(t)}for(let[t,n]of this.fronts)n.visible=t===e;let r=this.fronts.get(e);r.position.y=n;let i=r.getObjectByName(iI);i&&(i.rotation.y=-t*.4)}liftAt=(e,t)=>{let n=this.simulation.surfaceAt(e,t);return n?b5[n.material]:0};overcast(){this.scene.fog=new aa(lS,dS.fogNear,dS.fogFar),this.scene.environment=function(e){let t=new oa;t.add(cG());let n=new _g(e),{texture:r}=n.fromScene(t,0,1,1e3);return n.dispose(),r}(this.renderer);let e=new wm(0xffffff,dS.sun);e.position.set(-40,100,60),this.scene.add(new lm(dS.sky,dS.ground,dS.ambient),e)}*light(e){gz(this.scene),yield,this.sun?.light.follow({x:e[0],z:e[1]},0);for(let t of[`after`,`before`]){for(let e of[`before`,`after`])this.views[e].group.visible=e===t;this.views[t].around=vz(this.renderer,this.scene,e),yield}}async takeHold(){this.hands=await az();let e=function(e){let t=new rp({color:0xb9bcbf,metalness:1,roughness:.24}),n=new rp({color:1316119,roughness:.4,metalness:.4}),r=new rp({color:1919562,roughness:.3,metalness:.3}),i=new rp({color:1710619,roughness:.92}),a=new wi,o=(e,t,n)=>a.add(new q(new bf((e=>new xu(e.map(e=>new H(...e))))(e),40,t,14),n)),s=[[0,.004,-.012],[.07,.006,-.008],[.15,.014,.006],[.21,.017,.028],TR,[.35,.013,.085]];for(let r of[-1,1]){o(nz(s,r),CR,t),o(nz([[.205,.0168,.026],TR,[.352,.013,.086]],r),wR,i),o(nz([[.165,.012,.004],[.185,.006,-.02],[.225,.004,-.03],[.29,.004,-.008],[.33,.004,.012]],r),.005,t),o(nz([[.16,.006,-.006],[.12,.002,-.06],[.06,-.03,-.085],[.02,-.13,-.05]],r),.0026,i),a.add(new q(new su(.034,.03,.036).translate(r*.172,.013,.004),n));let c=e(r);c.position.set(TR[0]*r,TR[1]+.004,TR[2]),c.rotation.set(ez,-r*ER,0,`YXZ`),a.add(c)}o([[0,.012,-.015],[0,-.05,-.012],[0,-.12,-.036]],.0145,t),o([[0,-.11,-.033],[0,-.2,-.065],[0,-.3,-.1]],.021,r),o([[0,-.15,-.045],[0,-.22,.2],[0,-.29,.5]],.0165,r),o([[0,-.27,-.09],[0,-.55,.12],[0,-.85,.36]],.019,r);for(let e of[-1,1])o(nz([[.012,-.3,-.1],[.05,-.37,-.125],[.052,-.73,-.24]],e),.011,r);a.add(new q(new lu(.021,.021,.05,20).rotateZ(Math.PI/2).translate(0,.004,-.012),n)),a.add(new q(new vf(.027,24,12,0,6.3,0,1.5).translate(-.105,.022,0),t));let c=new yf(.335,.019,14,64).rotateY(Math.PI/2).translate(0,-.73,-.24),l=new lu(.372,.372,.052,48,1,!0,-1.1,2.5).rotateZ(Math.PI/2).translate(0,-.73,-.24);return n.side=2,a.add(new q(c,i),new q(l,n)),a}(this.hands);gz(e),this.bars.add(e)}*warmUp(){for(let e of[`after`,`before`])this.simulation.mode=e,this.wave.light.visible=!0,this.render(0,0),this.wave.light.visible=!1,yield}},CG={x:300,z:100},wG=v7?1024:2048,TG={near:-6,beyond:1.5};function EG(e,t,{left:n,top:r,right:i,bottom:a}){let o=new OffscreenCanvas(wG,wG),s=o.getContext(`2d`);if(!s)throw Error(`This browser cannot draw the map`);xy(s,{...e,size:{width:wG,height:wG,centre:wG/2,middle:wG/2,dots:1}},{...CG,scale:wG/6400,turn:0},fy);let c=new ru(o);c.colorSpace=Et,c.anisotropy=4;let l=new gf(6400,6400,128,128).rotateX(-Math.PI/2).translate(CG.x,0,CG.z),u=l.attributes.position;for(let e=0;e<u.count;e++){let[o,s]=[u.getX(e),u.getZ(e)],c=o>n&&o<i&&s>r&&s<a;u.setY(e,t.height(o,s)+(c?TG.near:TG.beyond))}let d=new cc({map:c});return{mesh:new q(l,d),dispose:()=>[l,d,c].forEach(e=>e.dispose())}}var eK={least:.9,most:2},tK={share:.25,count:7},nK=e=>mu(`data/${e}.json`);async function rK(e){let[t,n,r,i,a,o]=await Promise.all([e(nK(`place`)),e(nK(`site`)),e(nK(`before`)),e(nK(`after`)),e(nK(`facades`)),e(nK(`photo-fronts`))]);return{place:t,site:n,schemes:{before:r,after:i},facades:a,photos:o}}(async function(){let e=document.getElementById(`view`),t=document.getElementById(`thumb-area`),n=document.getElementById(`stick`),r=document.getElementById(`knob`),i=new URLSearchParams(location.search);i.has(`arriving`)&&l3();let[a,o]=[null,0],s=()=>a?.progress(tK.share*o/tK.count),c=async e=>{let t=await e;return o++,s(),t},l=Promise.all([rK(c),c(c7())]),u=await nK(`plan`),d=u.areas.find(e=>!e.href);if(!d)throw Error(`The plan does not say which part this page shows`);a=new u3(u,d),s();let f=e3(i,u)?await t3.open(u):null,[p,h]=await l,g=new r7(p),_=await SG.open(e,p,h,g,i.has(`look`)?i.get(`look`)===`sunny`:!v7,e=>a.progress(tK.share+(1-tK.share)*e));(function(e,t){let{bike:n}=e,r=(e,n)=>t.has(e)?Number(t.get(e)):n,i=t.has(`facing`)?Number(t.get(`facing`))*Math.PI/180:n.heading;e.setMode(t.get(`mode`)===`after`?`after`:`before`);let a=t.get(`way`);r4(a)&&e.setWay(a),e.jump(r(`x`,n.x),r(`z`,n.z),i)})(g,i),v7&&function(e,t,n){e.addEventListener(`webglcontextrestored`,()=>{let{bike:e,mode:r}=t,i=e.heading*180/Math.PI;for(let[t,a]of Object.entries({mode:r,way:e.way,x:e.x.toFixed(1),z:e.z.toFixed(1),facing:i.toFixed(0)}))n.set(t,a);location.search=n.toString()})}(_.renderer.domElement,g,i);let v=new m(e,t,X(`open-ways`),n,r),y=new C4(g,p,u,function(e,t,n,r){return({area:i,at:[a,o],heading:s})=>{e.renderer.setAnimationLoop(null),n.show(i),e.renderer.forceContextLoss();let c=s*180/Math.PI;for(let[e,n]of Object.entries({mode:t.mode,way:t.bike.way,x:a.toFixed(1),z:o.toFixed(1),facing:c.toFixed(0),arriving:``}))r.set(e,n);location.replace(new URL(`${i.href}?${r}`,location.href))}}(_,g,a,i)),b=Math.min(devicePixelRatio,eK.most),x=document.querySelector(`footer`),S=()=>_.resize(innerWidth,innerHeight-x.offsetHeight,b);addEventListener(`resize`,S),new ResizeObserver(S).observe(x),S();let C=[],w=i.has(`inspect`);(w||i.has(`log`))&&(window.street={simulation:g,scene:_,sound:y.sound,frames:C});let T=i.has(`still`);T&&(document.getElementById(`hint`).hidden=!0);let E=null,D=performance.now(),O=0;_.renderer.setAnimationLoop(e=>{let t=Math.min((e-D)/1e3,.25);D=e,w&&function(e,t){if(e.push(t),e.length%30)return;let n=e.slice(-60),r=document.getElementById(`rate`);r.hidden=!1,r.textContent=`${Math.round(n.length/n.reduce((e,t)=>e+t,0))} fps`}(C,t);let n=v.read(t);T||g.advance(t,n),_.render(v.lookX,v.lookY,t),E?.mark(innerWidth,innerHeight-x.offsetHeight),y.update(),_.changing||(O=t>.022222222222222223?O+1:Math.max(0,O-1))>45&&b>eK.least&&(b=Math.max(eK.least,b*.8),O=0,S())}),f&&await async function(e){if(a?.progress(1),e.offerSkip(),await e.shown(),!e.skipped){let t=EG(e.picture,g.ground,p.place.map);_.add(t.mesh);let n=new u2(document.querySelector(`#marks`),e.picture,g.ground,_.camera),r=performance.now(),i=new Promise(t=>{_.fly=i=>{let a=performance.now(),o=n.next((a-r)/1e3,i,innerHeight-x.offsetHeight);return r=a,(n.done||e.skipped)&&t(),o}});E=n,e.lift(),await i,n.end(),t.mesh.removeFromParent(),t.dispose(),E=null,_.fly=null,_.setHeight(0)}e.finish()}(f),document.body.classList.add(`ready`),a.finish()})().catch(e=>{console.error(e),document.body.classList.add(`failed`),X(`loading-tip`).textContent=`The street could not be loaded. Please reload the page.`});